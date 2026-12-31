/* File 2: prototype bấm được, dùng lại các màn của file duyệt */
var SCR = {
  /* v207: màn mới theo bảng map hành động theo trạng thái */
  /* v1219 */ kcq1: ['Kháng cáo quyết định – 1 văn bản bị kháng cáo', function () { return h(Kcq1, { dc: 0 }); }], kcq2: ['Kháng cáo quyết định – 2 căn cứ', function () { return h(Kcq2, { dc: 0 }); }], kcq3: ['Kháng cáo quyết định – 3 lý do và yêu cầu', function () { return h(Kcq3, { dc: 0 }); }], kcq4: ['Kháng cáo quyết định – 4 tài liệu', function () { return h(Kcq4, { dc: 0 }); }], kcq5: ['Kháng cáo quyết định – 5 xem lại và ký gửi', function () { return h(Kcq5, { dc: 0 }); }],
  kcd1: ['Kháng cáo quyết định đình chỉ – 1 văn bản bị kháng cáo', function () { return h(Kcq1, { dc: 1 }); }], kcd2: ['Kháng cáo quyết định đình chỉ – 2 căn cứ', function () { return h(Kcq2, { dc: 1 }); }], kcd3: ['Kháng cáo quyết định đình chỉ – 3 lý do và yêu cầu', function () { return h(Kcq3, { dc: 1 }); }], kcd4: ['Kháng cáo quyết định đình chỉ – 4 tài liệu', function () { return h(Kcq4, { dc: 1 }); }], kcd5: ['Kháng cáo quyết định đình chỉ – 5 xem lại và ký gửi', function () { return h(Kcq5, { dc: 1 }); }],
  kc1: ['Nộp đơn kháng cáo – 1 văn bản bị kháng cáo', Kc1], kc2: ['Nộp đơn kháng cáo – 2 phạm vi', function () { return h(Kc2); }], kc3: ['Nộp đơn kháng cáo – 3 lý do và yêu cầu', function () { return h(Kc3); }], kc4: ['Nộp đơn kháng cáo – 4 tài liệu', Kc4], kc5: ['Nộp đơn kháng cáo – 5 xem lại và ký gửi', Kc5], kcOk: ['Nộp đơn kháng cáo – đã gửi', KcOk],
  kcs1: ['Sửa đổi, bổ sung đơn kháng cáo – 1 yêu cầu của Tòa án và đơn cũ', Kcs1], kcs2: ['Sửa đổi, bổ sung đơn kháng cáo – 2 sửa nội dung', function () { return h(Kcs2); }], kcs3: ['Sửa đổi, bổ sung đơn kháng cáo – 3 tài liệu', Kcs3], kcs4: ['Sửa đổi, bổ sung đơn kháng cáo – 4 xem lại và ký gửi', Kcs4], kcsOk: ['Sửa đổi, bổ sung đơn kháng cáo – đã gửi', KcsOk],
  kqh1: ['Kháng cáo quá hạn – 1 yêu cầu của Tòa án', Kqh1], kqh2: ['Kháng cáo quá hạn – 2 lý do', function () { return h(Kqh2); }], kqh3: ['Kháng cáo quá hạn – 3 chứng cứ trở ngại', Kqh3], kqh4: ['Kháng cáo quá hạn – 4 xem lại và ký gửi', Kqh4], kqhOk: ['Kháng cáo quá hạn – đã gửi', KqhOk],
  ykc1: ['Ý kiến về kháng cáo – 1 vụ án và kháng cáo', Ykc1], ykc2: ['Ý kiến về kháng cáo – 2 nội dung ý kiến', function () { return h(Ykc2); }], ykc3: ['Ý kiến về kháng cáo – 3 tài liệu', Ykc3], ykc4: ['Ý kiến về kháng cáo – 4 xem lại và ký gửi', Ykc4], ykcOk: ['Ý kiến về kháng cáo – đã gửi', YkcOk],
  cc1: ['Cung cấp TL, CC theo yêu cầu – 1 yêu cầu của Tòa', Cc1], cc2: ['Cung cấp TL, CC theo yêu cầu – 2 tài liệu', function () { return h(Cc2); }], cc3: ['Cung cấp TL, CC theo yêu cầu – 3 xem lại và ký số', Cc3], ccOk: ['Cung cấp TL, CC theo yêu cầu – đã gửi', CcOk],
  bpt1: ['Đề nghị thay đổi, áp dụng bổ sung biện pháp khẩn cấp tạm thời – 1 biện pháp đang áp dụng', function () { return h(Bx1, { k: 't' }); }], bpt2: ['Đề nghị thay đổi, áp dụng bổ sung biện pháp khẩn cấp tạm thời – 2 nội dung thay đổi', function () { return h(Bx2, { k: 't' }); }], bpt3: ['Đề nghị thay đổi, áp dụng bổ sung biện pháp khẩn cấp tạm thời – 3 tài liệu', function () { return h(Bx3, { k: 't' }); }], bpt4: ['Đề nghị thay đổi, áp dụng bổ sung biện pháp khẩn cấp tạm thời – 4 xem lại và ký gửi', function () { return h(Bx4, { k: 't' }); }], bptOk: ['Đề nghị thay đổi, áp dụng bổ sung biện pháp khẩn cấp tạm thời – đã gửi', function () { return h(BxOk, { k: 't' }); }],
  bph1: ['Đề nghị hủy bỏ biện pháp khẩn cấp tạm thời – 1 biện pháp đang áp dụng', function () { return h(Bx1, { k: 'h' }); }], bph2: ['Đề nghị hủy bỏ biện pháp khẩn cấp tạm thời – 2 căn cứ hủy bỏ', function () { return h(Bx2, { k: 'h' }); }], bph3: ['Đề nghị hủy bỏ biện pháp khẩn cấp tạm thời – 3 tài liệu', function () { return h(Bx3, { k: 'h' }); }], bph4: ['Đề nghị hủy bỏ biện pháp khẩn cấp tạm thời – 4 xem lại và ký gửi', function () { return h(Bx4, { k: 'h' }); }], bphOk: ['Đề nghị hủy bỏ biện pháp khẩn cấp tạm thời – đã gửi', function () { return h(BxOk, { k: 'h' }); }],
  pbs1: ['Bổ sung hồ sơ đơn phản tố – 1 yêu cầu của Tòa án', function () { return PbsS1M('PT'); }], pbs2: ['Bổ sung hồ sơ đơn phản tố – 2 tài liệu', function () { return PbsS2M('PT'); }], pbs3: ['Bổ sung hồ sơ đơn phản tố – 3 sửa nội dung', function () { return h(PbsS3M, { loai: 'PT' }); }], pbs4: ['Bổ sung hồ sơ đơn phản tố – 4 xem lại và ký gửi', function () { return PbsS4M('PT'); }], pbsOk: ['Bổ sung hồ sơ đơn phản tố – đã gửi', PbsOk],
  caseDetailHoan: ['Chi tiết vụ án – đề nghị hoãn phiên tòa (tab Đơn)', CaseDetailHoan],
  splash: ['Màn chào', Splash], login: ['Đăng nhập', Login],
  /* v662: Đăng ký tài khoản theo web /dang-ky */
  dkCn: ['Đăng ký tài khoản – Cá nhân: Thông tin cá nhân', function () { return h(DkCn); }], dkCnLoi: ['Đăng ký tài khoản – Cá nhân: bấm Tiếp theo khi chưa nhập', function () { return h(DkCn, { loi: true }); }], dkCnTonTai: ['Đăng ký tài khoản – Cá nhân: tài khoản đã tồn tại', function () { return h(DkCn, { tonTai: true }); }],
  dkTc: ['Đăng ký tài khoản – Tổ chức: Thông tin tổ chức', function () { return h(DkTc); }], dkTcLoi: ['Đăng ký tài khoản – Tổ chức: bấm Tiếp theo khi chưa nhập', function () { return h(DkTc, { loi: true }); }], dkTcTonTai: ['Đăng ký tài khoản – Tổ chức: tài khoản đã tồn tại', function () { return h(DkTc, { tonTai: true }); }],
  dkNdd: ['Đăng ký tài khoản – Tổ chức: Người đại diện pháp luật', function () { return h(DkNdd); }], dkNddXm: ['Đăng ký tài khoản – Người đại diện: đã xác minh', function () { return h(DkNdd, { tt: 'da' }); }], dkNddLoi: ['Đăng ký tài khoản – Người đại diện: xác minh thất bại', function () { return h(DkNdd, { tt: 'loi' }); }],
  dkMk: ['Đăng ký tài khoản – Cá nhân: Mật khẩu', function () { return h(DkMk, { loai: 'cn' }); }], dkMkLoi: ['Đăng ký tài khoản – Mật khẩu: chưa đạt, không khớp', function () { return h(DkMk, { loai: 'cn', loi: true }); }], dkMkTc: ['Đăng ký tài khoản – Tổ chức: Mật khẩu', function () { return h(DkMk, { loai: 'tc' }); }],
  dk2Lop: ['Đăng ký tài khoản – Cá nhân: Xác thực hai yếu tố', function () { return h(Dk2Lop, { loai: 'cn' }); }], dk2LopMa: ['Đăng ký tài khoản – Xác thực hai yếu tố: mã dự phòng', function () { return h(Dk2Lop, { loai: 'cn', ma: true }); }], dk2LopTc: ['Đăng ký tài khoản – Tổ chức: Xác thực hai yếu tố', function () { return h(Dk2Lop, { loai: 'tc' }); }],
  dkCk: ['Đăng ký tài khoản – Cá nhân: Cam kết', function () { return h(DkCk, { loai: 'cn' }); }], dkCkLoi: ['Đăng ký tài khoản – Cam kết: lỗi khi tạo tài khoản', function () { return h(DkCk, { loai: 'cn', loi: true }); }], dkCkTc: ['Đăng ký tài khoản – Tổ chức: Cam kết', function () { return h(DkCk, { loai: 'tc' }); }],
  dkOk: ['Đăng ký tài khoản – Đăng ký thành công', DkOk],
  home: ['Trang chủ', function () { return Home(false); }], homeAll: ['Việc cần làm – xem tất cả', function () { return Home(true); }], tasks: ['Việc cần làm (màn riêng)', function () { return h(TasksAll); }],
  notifications: ['Thông báo', Notifications], /* v648: theo web /thong-bao */ notificationsOld: ['Thông báo – đã cuộn tải thông báo cũ hơn', function () { return h(NotiScr, { cu: 1 }); }], notificationsUnread: ['Thông báo – tab Chưa đọc', function () { return h(NotiScr, { tab: 'unread' }); }] /* v651 */, notificationsSearch: ['Thông báo – tìm không thấy', function () { return h(NotiScr, { tim: 'hòa giải' }); }], notificationsEmpty: ['Thông báo – không có thông báo', function () { return h(NotiScr, { rong: 1 }); }], notiSettings: ['Thông báo – Cài đặt thông báo', NotiSettings], notiFilter: ['Thông báo – Bộ lọc', function () { return h(NotiScr, { boLoc: 1 }); }], notiSettingsWarn: ['Thông báo – Cài đặt: tắt cả hai loại, cảnh báo', function () { return h(NotiScr, { caiDat: 'canhBao' }); }],
  /* v199: Quản lý lịch, phiên tòa theo web /lich – thay toàn bộ thiết kế cũ */
  calPersonal: ['Lịch tố tụng – Tháng', function () { return h(LcScr); }], calList: ['Lịch tố tụng – Danh sách', function () { return h(LcScr, { mode: 'list' }); }],
  calEmpty: ['Lịch tố tụng – ngày không có sự kiện', function () { return h(LcScr, { rong: true }); }], calEvent: ['Lịch – Chi tiết sự kiện lịch', function () { return h(LcScr, { ev: true }); }],
  calDue: ['Lịch – Buổi phải dự', function () { return h(LcScr, { tab: 'du' }); }], calDueClash: ['Lịch – Cảnh báo trùng lịch (màn riêng)', function () { return h(LcTrungScr); }] /* v1075 trung lich man rieng */,
  calPast: ['Lịch – Phiên đã diễn ra', function () { return h(LcScr, { tab: 'qua' }); }], calRemind: ['Lịch – Cài đặt nhắc lịch', function () { return h(LcNhacScr); }],
  hearingDetail: ['Chi tiết phiên tòa – chưa phản hồi', function () { return h(LcDetailMoi); }], hearingDetailDone: ['Chi tiết phiên – đã xác nhận có mặt, trực tuyến', function () { return h(LcDetailMoi, { done: true, online: true }); }],
  hearingDetailPost: ['Chi tiết phiên tòa – đã hoãn (khẩn)', function () { return h(LcDetailMoi, { hoan: true }); }], hearingHistory: ['Chi tiết phiên tòa – lịch sử tố tụng', function () { return h(LcDetail, { hoan: true, sheet: 'ls' }); }],
  hearingRules: ['Chi tiết phiên – nội quy phiên trực tuyến', function () { window.__lcTu = null; return h(LcDetailMoi, { v: 'done', sheet: 'nq' }); }],
  attendReply: ['Phản hồi tham dự – xác nhận có mặt', function () { return h(LcReply); }], attendAbsent: ['Phản hồi tham dự – báo vắng mặt', function () { return h(LcReply, { vang: true }); }], attendAbsentErr: ['Phản hồi tham dự – báo vắng, thiếu thông tin', function () { return h(LcReply, { vang: true, err: true }); }],
  waitingRoom: ['Phòng chờ trực tuyến', function () { return h(LcRoom); }], waitingRoomErr: ['Phòng chờ – đường truyền chưa đạt', function () { return h(LcRoom, { loi: true }); }],
  services2: ['Tab Dịch vụ và hỗ trợ', function () { return DvTab(); }], /* v473 */
  records: ['Theo dõi vụ án, vụ việc', function () { return Records('brand'); }], applications: ['Danh sách đơn và tiến trình', Applications], applicationsGdt: ['Danh sách đơn – tab Giám đốc thẩm, tái thẩm', ApplicationsGdt], applicationsEmpty: ['Danh sách đơn – chưa có đơn nào', ApplicationsEmpty], appConfirmMore: ['Danh sách đơn – xác nhận nộp thêm đơn', AppConfirmMore], appDetail: ['Chi tiết đơn', AppDetail], appDetailNdNhap: ['Chi tiết đơn – nội dung nhập thông tin', function () { return h(DonChiTiet, { nd: 'nhap' }); }], appDetailNdFile: ['Chi tiết đơn – nội dung tải đơn có sẵn', function () { return h(DonChiTiet, { nd: 'file' }); }], /* v238 */ appDetailSign: ['Chi tiết đơn – chờ ký số', function () { return AppDetailSign(false); }], appDetailSignReady: ['Chi tiết đơn – đủ chữ ký, nộp đơn', function () { return AppDetailSign(true); }], appDetailAccepted: ['Chi tiết đơn – đã thụ lý vụ án', AppDetailAccepted], appDetailFee: ['Chi tiết đơn – nộp tạm ứng án phí', function () { return AppDetailFee(false); }], appDetailFeeLate: ['Chi tiết đơn – tạm ứng án phí quá hạn', function () { return AppDetailFee(true); }], appDetailReturned: ['Chi tiết đơn – trả lại đơn', AppDetailReturned],
  /* v350 (13/11/2026): Quản lý đơn nhóm 1 */
  bs1: ['Bổ sung, sửa đổi hồ sơ – bước 1 lý do', function () { return h(Bs1); }], bs2: ['Bổ sung, sửa đổi hồ sơ – bước 2 tài liệu, ghi chú', Bs2], bs4: ['Bổ sung, sửa đổi hồ sơ – bước 3 xem lại và ký gửi', Bs4], bsOk: ['Bổ sung, sửa đổi hồ sơ – đã gửi', BsOk], bsAgain: ['Chi tiết đơn – đã bổ sung hồ sơ trước đó', BsAgain], appLaiSd: ['Chi tiết đơn – xác nhận nộp thêm bản sửa đổi, bổ sung', function () { return AppLai('sd'); }], appLaiTr: ['Chi tiết đơn – xác nhận nộp thêm đơn thay đổi, rút một phần', function () { return AppLai('tr'); }], appLaiBp: ['Chi tiết đơn – xác nhận tạo thêm yêu cầu BPKCTT', function () { return AppLai('bp'); }], appKn: ['Chi tiết đơn – khiếu nại văn bản tố tụng', function () { return h(DonChiTiet, { kn: 'con' }); }], appKnHet: ['Chi tiết đơn – khiếu nại văn bản, hết thời hiệu', function () { return h(DonChiTiet, { kn: 'het' }); }], appBsHet: ['Chi tiết đơn – bổ sung hồ sơ đã hết hạn', AppBsHet], appBsDaNop: ['Chi tiết đơn – đã nộp bản sửa đổi, chờ Tòa án xem xét', AppBsDaNop], applicationsPtEmpty: ['Danh sách đơn – Đơn phản tố, yêu cầu độc lập chưa có đơn', function () { return h(QdList, { kind: 'phanto', rong: 1, kv: 'C', hv: 'A' }); }] /* v647 (G05-010): theo bố cục mới như G05-007, bỏ thanh tab cũ */, applicationsErr: ['Danh sách đơn – lỗi tải', function () { return h(QdList, { loi: 1 }); }], appDetailErr: ['Chi tiết đơn – lỗi tải', function () { return h(DonChiTiet, { loi: 1 }); }], appDetailNotFound: ['Chi tiết đơn – không tìm thấy đơn', function () { return h(DonChiTiet, { loi: 'ko' }); }], appTabErrDs: ['Chi tiết đơn – lỗi tải tab Danh sách đơn', function () { return h(DonChiTiet, { tab0: 'ds', tabLoi: 1 }); }], appTabErrTl: ['Chi tiết đơn – lỗi tải tab Tài liệu', function () { return h(DonChiTiet, { tab0: 'tl', tabLoi: 1 }); }], appTabErrVb: ['Chi tiết đơn – lỗi tải tab Văn bản tống đạt', function () { return h(DonChiTiet, { tab0: 'vb', tabLoi: 1 }); }],
  mediation: ['Hòa giải đối thoại', function () { return h(Mediation); }], mediationDetail: ['Hòa giải – chi tiết (chờ trả lời lựa chọn)', function () { return h(MediationDetail); }],
  mediationEmpty: ['Hòa giải – chưa có hồ sơ', function () { return h(MediationEmpty); }], mediationDone: ['Hòa giải – chi tiết (hòa giải thành)', function () { return h(MediationDone); }],
  hgReply: ['Hòa giải – trả lời lựa chọn', function () { return h(HgReply, { b: 1 }); }], hgReply2: ['Hòa giải – trả lời: xem lại và ký gửi', function () { return h(HgReply, { b: 2 }); }], hgReplyNo: ['Hòa giải – trả lời: không đồng ý', function () { return h(HgReply, { b: 1, loai: 'khong' }); }], hgReplyView: ['Hòa giải – chi tiết lựa chọn', function () { return h(HgReplyXem, {}); }], hgReplyViewNo: ['Hòa giải – chi tiết lựa chọn (không đồng ý)', function () { return h(HgReplyXem, { khong: true }); }], hgReplyViewDt: ['Đối thoại – chi tiết lựa chọn', function () { return h(HgReplyXem, { dt: true }); }], hgReplyViewNhieu: ['Hòa giải – chi tiết lựa chọn (có đồng nguyên đơn)', function () { return h(HgReplyXem, { nhieu: true }); }],
  mediationTbTai: ['Hòa giải – Thông báo/Tống đạt đang tải', function () { return h(HgDetail, { tab0: 'tb', tbTai: true }); }], mediationCd: ['Hòa giải – chi tiết (đã chỉ định Hòa giải viên)', function () { return h(HgDetail, { ma: 'HG-2026-0015' }); }], mediationDtPhien: ['Đối thoại – chi tiết (đã xếp lịch phiên)', function () { return h(HgDetail, { ma: 'DT-2026-0004' }); }], mediationHoan: ['Hòa giải – chi tiết (hoãn phiên họp)', function () { return h(HgDetail, { ma: 'HG-2026-0010' }); }], mediationGiu: ['Hòa giải – chi tiết (giữ nguyên quyết định công nhận)', function () { return h(HgDetail, { ma: 'HG-2026-0007' }); }], mediationTl: ['Hòa giải – chi tiết (đã thụ lý)', function () { return h(HgDetail, { ma: 'HG-2026-0003' }); }], mediationTra: ['Đối thoại – chi tiết (đã trả lại đơn)', function () { return h(HgDetail, { ma: 'DT-2026-0002' }); }], mediationCtTai: ['Hòa giải – chi tiết: đang tải', function () { return h(HgDetail, { tai: true }); }], mediationChuaTt: ['Hòa giải – chi tiết (chưa cập nhật trạng thái)', function () { return h(HgDetail, { chuaTt: true }); }], hgLich: ['Đối thoại – lịch phiên họp', function () { return h(HgDetail, { ma: 'DT-2026-0004', lichMo: 'kh' }); }], hgLichTuyen: ['Đối thoại – lịch phiên họp (trực tuyến)', function () { return h(HgDetail, { ma: 'DT-2026-0004', lichMo: 'tuyen' }); }], hgLichTt: ['Đối thoại – lịch phiên họp (trực tiếp)', function () { return h(HgDetail, { ma: 'DT-2026-0004', lichMo: 'tt' }); }], hgLichThieu: ['Đối thoại – lịch phiên họp (thiếu thông tin)', function () { return h(HgDetail, { ma: 'DT-2026-0004', lichMo: 'thieu' }); }], mediationTai: ['Hòa giải – đang tải danh sách', function () { return h(HgList, { tai: true }); }], mediationKhong: ['Hòa giải – không có hồ sơ phù hợp', function () { return h(HgList, { q0: 'HG-2025' }); }], mediationErr: ['Hòa giải – lỗi tải danh sách (v348)', function () { return h(HgList, { loi: true }); }], mediationErrMa: ['Hòa giải – chi tiết: mã hồ sơ không hợp lệ (v348)', function () { return h(HgDetail, { loi: 'ma' }); }],
  mediationErrTai: ['Hòa giải – chi tiết: lỗi tải (v348)', function () { return h(HgDetail, { loi: 'tai' }); }], mediationNotFound: ['Hòa giải – chi tiết: không tìm thấy (v348)', function () { return h(HgDetail, { loi: 'kt' }); }],
  mediationTbEmpty: ['Hòa giải – Thông báo/Tống đạt trống (v348)', function () { return h(HgDetail, { tab0: 'tb', tbRong: true }); }], mediationTbErr: ['Hòa giải – Thông báo/Tống đạt lỗi tải (v348)', function () { return h(HgDetail, { tab0: 'tb', tbLoi: true }); }],
  mediationTtEmpty: ['Hòa giải – chưa có tiến trình (v348)', function () { return h(HgDetail, { ttRong: true }); }], mediationHet: ['Hòa giải – việc cần làm đã hết hạn (v348)', function () { return h(HgDetail, { ma: 'HG-2026-0021' }); }],
  mediationPhien: ['Hòa giải – chi tiết (đã xếp lịch phiên)', function () { return h(HgDetail, { ma: 'HG-2026-0012' }); }], mediationPhienNoLink: ['Đối thoại – chi tiết (chưa có lịch phiên họp)', function () { return h(HgDetail, { ma: 'DT-2026-0004', khongLich: true }); }],
  hgDelayNoPhien: ['Hòa giải – đề nghị hoãn phiên: chưa có phiên', function () { return h(HgDelay, { b: 1, khongPhien: true }); }],
  mediationDetailDt: ['Đối thoại – chi tiết (chờ trả lời lựa chọn) (v348)', function () { return h(HgDetail, { ma: 'DT-2026-0006' }); }],
  hgReplyDt: ['Đối thoại – trả lời lựa chọn', function () { return h(HgReply, { b: 1, dt: true }); }], hgReplyDt2: ['Đối thoại – trả lời: xem lại và ký gửi', function () { return h(HgReply, { b: 2, dt: true }); }], hgChangeDt: ['Đối thoại – đề nghị thay đổi đối thoại viên', function () { return h(HgChange, { b: 1, dt: true }); }], hgChangeDt2: ['Đối thoại – đề nghị thay đổi: xem lại và ký gửi', function () { return h(HgChange, { b: 2, dt: true }); }], hgChangeViewDt: ['Đối thoại – chi tiết đề nghị thay đổi đối thoại viên', function () { return h(HgChangeXem, { dt: true }); }], hgDelayDt: ['Đối thoại – đề nghị hoãn phiên', function () { return h(HgDelay, { b: 1, dt: true }); }], hgDelayDt2: ['Đối thoại – đề nghị hoãn phiên: xem lại và ký gửi', function () { return h(HgDelay, { b: 2, dt: true }); }], hgDelayViewDt: ['Đối thoại – chi tiết đề nghị hoãn phiên', function () { return h(HgDelayXem, { dt: true }); }],
  hgChange: ['Hòa giải – đề nghị thay đổi hòa giải viên', function () { return h(HgChange, { b: 1 }); }], hgChange2: ['Hòa giải – đề nghị thay đổi: xem lại và ký gửi', function () { return h(HgChange, { b: 2 }); }], hgChangeView: ['Hòa giải – chi tiết đề nghị thay đổi hòa giải viên', function () { return h(HgChangeXem, {}); }], hgChangeViewKhong: ['Hòa giải – chi tiết đề nghị thay đổi (không có tài liệu)', function () { return h(HgChangeXem, { khongTep: true }); }], hgDelay: ['Hòa giải – đề nghị hoãn phiên', function () { return h(HgDelay, { b: 1 }); }], hgDelay2: ['Hòa giải – đề nghị hoãn phiên: xem lại và ký gửi', function () { return h(HgDelay, { b: 2 }); }], hgDelayView: ['Hòa giải – chi tiết đề nghị hoãn phiên', function () { return h(HgDelayXem, {}); }], hgDelayViewKhong: ['Hòa giải – chi tiết đề nghị hoãn phiên (không có tài liệu)', function () { return h(HgDelayXem, { khongTep: true }); }], hgDelayViewMoi: ['Hòa giải – chi tiết đề nghị hoãn phiên (vừa gửi)', function () { return h(HgDelayXem, { moi: true }); }], hgReview: ['Hòa giải – đề nghị xem xét lại QĐ công nhận', function () { return h(HgReview, { b: 1 }); }], hgReview2: ['Hòa giải – đề nghị xem xét lại: xem lại và ký gửi', function () { return h(HgReview, { b: 2 }); }], hgReviewKhong: ['Hòa giải – đề nghị xem xét lại: chưa có quyết định', function () { return h(HgReview, { b: 1, khongQd: true }); }], hgReviewView: ['Hòa giải – chi tiết đề nghị xem xét lại', function () { return h(HgReviewXem, {}); }], hgReviewViewKhong: ['Hòa giải – chi tiết đề nghị xem xét lại (không có tài liệu)', function () { return h(HgReviewXem, { khongTep: true }); }], hgReviewViewMoi: ['Hòa giải – chi tiết đề nghị xem xét lại (vừa gửi)', function () { return h(HgReviewXem, { moi: true }); }],
  evidence1: ['Giao nộp tài liệu – bước 1', Evidence1], evidence2: ['Giao nộp tài liệu – bước 2', function () { return Evidence2(false); }], evidence2err: ['Giao nộp tài liệu – bước 2, lỗi', function () { return Evidence2(true); }], evidence3: ['Giao nộp tài liệu – bước 3, xem lại và ký số', Evidence3], evidenceOk: ['Giao nộp tài liệu – đã giao nộp', EvidenceOk],
  cases: ['Vụ án của tôi', Cases], casesEmpty: ['Vụ án của tôi – chưa có vụ án', CasesEmpty], caseDetailPaused: ['Thông tin vụ án – tạm đình chỉ', CaseDetailPaused], caseDetailReview: ['Thông tin vụ án – xem xét lại GĐT, TT', CaseDetailReview], caseCopy: ['Yêu cầu sao chụp – tài liệu đương sự khác', function () { return h(CaseCopy, { nguon: 'duong_su' }); }], caseCopyCourt: ['Yêu cầu sao chụp – tài liệu Tòa án thu thập', function () { return h(CaseCopy, { nguon: 'toa_an' }); }], caseCopyOk: ['Yêu cầu sao chụp – đã gửi', CaseCopyOk], caseDetail: ['Thông tin vụ án', CaseDetail], proceedings: ['Vụ việc của tôi', Proceedings], /* v397 */ dyc1: ['Đơn yêu cầu khác – 1 loại yêu cầu và vụ án', function () { return h(Dyc1, {}); }], dyc1_gd: ['Đơn yêu cầu khác – 1 chọn sẵn giám định, định giá (Đề nghị về chi phí tố tụng)', function () { return h(Dyc1, { k: 'gd' }); }], dyc1_bs: ['Đơn yêu cầu khác – 1 chọn sẵn bổ sung đương sự', function () { return h(Dyc1, { k: 'bs' }); }], dyc2_hoan: ['Đơn yêu cầu khác – 2 nội dung: hoan', function () { return h(Dyc2, { k: 'hoan' }); }], dyc2_bs: ['Đơn yêu cầu khác – 2 nội dung: bs', function () { return h(Dyc2, { k: 'bs' }); }], dyc2_tt: ['Đơn yêu cầu khác – 2 nội dung: tt', function () { return h(Dyc2, { k: 'tt' }); }], dyc2_xt: ['Đơn yêu cầu khác – 2 nội dung: xt', function () { return h(Dyc2, { k: 'xt' }); }], dyc2_tl: ['Đơn yêu cầu khác – 2 nội dung: tl', function () { return h(Dyc2, { k: 'tl' }); }], dyc2_gd: ['Đơn yêu cầu khác – 2 nội dung: gd', function () { return h(Dyc2, { k: 'gd' }); }], dyc2_thtt: ['Đơn yêu cầu khác – 2 nội dung: thtt', function () { return h(Dyc2, { k: 'thtt' }); }], dyc2_tdc: ['Đơn yêu cầu khác – 2 nội dung: tdc', function () { return h(Dyc2, { k: 'tdc' }); }], dycCp: ['Đơn yêu cầu khác – 3 chi phí tố tụng (giám định)', DycCp], dyc3: ['Đơn yêu cầu khác – 3 tài liệu', function () { return h(Dyc3, {}); }], dyc3g: ['Đơn yêu cầu khác – 4 tài liệu (giám định)', function () { return h(Dyc3, { gd: true }); }], dyc4: ['Đơn yêu cầu khác – 4 xem lại và ký gửi', function () { return h(Dyc4, {}); }], dyc4g: ['Đơn yêu cầu khác – 5 xem lại và ký gửi (giám định)', function () { return h(Dyc4, { gd: true }); }], dycOk: ['Đơn yêu cầu khác – đã gửi', DycOk], nyyk1: ['Ý kiến về yêu cầu của người yêu cầu – 1 thông báo của Tòa án', function () { return h(Yk1, { k: 'nyc' }); }], nyyk2: ['Ý kiến về yêu cầu của người yêu cầu – 2 ý kiến', function () { return h(Yk2, { k: 'nyc' }); }], nyyk3: ['Ý kiến về yêu cầu của người yêu cầu – 3 tài liệu', function () { return h(Yk3, { k: 'nyc' }); }], nyyk4: ['Ý kiến về yêu cầu của người yêu cầu – 4 xem lại và ký gửi', function () { return h(Yk4, { k: 'nyc' }); }], nyykOk: ['Ý kiến về yêu cầu của người yêu cầu – gửi thành công', function () { return h(YkOk, { k: 'nyc' }); }], kkyk1: ['Ý kiến về yêu cầu khởi kiện – 1 thông báo của Tòa án', function () { return h(Yk1, { k: 'kk' }); }], kkyk2: ['Ý kiến về yêu cầu khởi kiện – 2 ý kiến', function () { return h(Yk2, { k: 'kk' }); }], kkyk3: ['Ý kiến về yêu cầu khởi kiện – 3 tài liệu', function () { return h(Yk3, { k: 'kk' }); }], kkyk4: ['Ý kiến về yêu cầu khởi kiện – 4 xem lại và ký gửi', function () { return h(Yk4, { k: 'kk' }); }], kkykOk: ['Ý kiến về yêu cầu khởi kiện – gửi thành công', function () { return h(YkOk, { k: 'kk' }); }], ndyk1: ['Ý kiến về yêu cầu của nguyên đơn – 1 thông báo của Tòa án', function () { return h(Yk1, { k: 'nd' }); }], ndyk2: ['Ý kiến về yêu cầu của nguyên đơn – 2 ý kiến', function () { return h(Yk2, { k: 'nd' }); }], ndyk3: ['Ý kiến về yêu cầu của nguyên đơn – 3 tài liệu', function () { return h(Yk3, { k: 'nd' }); }], ndyk4: ['Ý kiến về yêu cầu của nguyên đơn – 4 xem lại và ký gửi', function () { return h(Yk4, { k: 'nd' }); }], ndykOk: ['Ý kiến về yêu cầu của nguyên đơn – gửi thành công', function () { return h(YkOk, { k: 'nd' }); }], /* v396 */ psDonDetail: ['Chi tiết đơn yêu cầu phá sản, phục hồi', PsDonChiTiet], psDonDetailDs: ['Chi tiết đơn phá sản – tab Danh sách đơn (nháp văn bản)', function () { return h(PsDonChiTiet, { tab0: 'ds' }); }], ps05_1Khoa: ['PHPS ND-05 – 1 chưa gửi được', function () { return h(Ps1, { m: 'nd05', khoa: true }); }], psLoiLoai: ['PHPS – không mở được văn bản', function () { return h(PsLoi, {}); }], psLoiDon: ['PHPS – không tìm thấy đơn', function () { return h(PsLoi, { loi: 'ko' }); }], /* v395 */ ps03_1: ['PHPS ND-03 – 1 người gửi', function () { return h(Ps1, { m: 'nd03' }); }], ps03_2: ['PHPS ND-03 – 2 nội dung', function () { return h(Ps2, { m: 'nd03' }); }], ps03_3: ['PHPS ND-03 – 3 tài liệu', function () { return h(Ps3, { m: 'nd03' }); }], ps03_4: ['PHPS ND-03 – 4 xem lại và ký gửi', function () { return h(Ps4, { m: 'nd03' }); }], ps03Ok: ['PHPS ND-03 – đã gửi', function () { return h(PsOk, { m: 'nd03' }); }], ps04_1: ['PHPS ND-04 – 1 người gửi', function () { return h(Ps1, { m: 'nd04' }); }], ps04_2: ['PHPS ND-04 – 2 nội dung', function () { return h(Ps2, { m: 'nd04' }); }], ps04_3: ['PHPS ND-04 – 3 tài liệu', function () { return h(Ps3, { m: 'nd04' }); }], ps04_4: ['PHPS ND-04 – 4 xem lại và ký gửi', function () { return h(Ps4, { m: 'nd04' }); }], ps04Ok: ['PHPS ND-04 – đã gửi', function () { return h(PsOk, { m: 'nd04' }); }], ps05_1: ['PHPS ND-05 – 1 người gửi', function () { return h(Ps1, { m: 'nd05' }); }], ps05_2: ['PHPS ND-05 – 2 nội dung', function () { return h(Ps2, { m: 'nd05' }); }], ps05_3: ['PHPS ND-05 – 3 tài liệu', function () { return h(Ps3, { m: 'nd05' }); }], ps05_4: ['PHPS ND-05 – 4 xem lại và ký gửi', function () { return h(Ps4, { m: 'nd05' }); }], ps05Ok: ['PHPS ND-05 – đã gửi', function () { return h(PsOk, { m: 'nd05' }); }], ps06_1: ['PHPS ND-06 – 1 người gửi', function () { return h(Ps1, { m: 'nd06' }); }], ps06_2: ['PHPS ND-06 – 2 nội dung', function () { return h(Ps2, { m: 'nd06' }); }], ps06_3: ['PHPS ND-06 – 3 tài liệu', function () { return h(Ps3, { m: 'nd06' }); }], ps06_4: ['PHPS ND-06 – 4 xem lại và ký gửi', function () { return h(Ps4, { m: 'nd06' }); }], ps06Ok: ['PHPS ND-06 – đã gửi', function () { return h(PsOk, { m: 'nd06' }); }],  proceedingDetail: ['Thông tin vụ việc', ProceedingDetail],
  appealDetail: ['Chi tiết đơn kháng cáo', AppealDetail],
  /* v352 (13/11/2026): Quản lý đơn nhóm 3 – kháng cáo */
  appealSua: ['Chi tiết đơn kháng cáo – Tòa án yêu cầu sửa đổi, bổ sung', function () { return AppealDetail({ st: 'sua' }); }], appealLai: ['Chi tiết đơn kháng cáo – xác nhận nộp thêm bản sửa đổi', function () { return AppealDetail({ st: 'suaLai', dlg: { title: 'Nộp thêm bản sửa đổi, bổ sung đơn?', desc: h(F, null, 'Bạn đã nộp bản sửa đổi, bổ sung đối với đơn ', h('span', { className: 'kcx-ma' }, 'TN-20261025-0015.'), ' Nộp thêm sẽ tạo một bản ghi mới gửi đến Tòa án, không làm thay đổi đơn ban đầu. Bạn\u00a0có\u00a0muốn\u00a0tiếp\u00a0tục\u00a0không?'), ok: 'Tiếp tục nộp thêm', go: 'kcs1' } }); }], appealQuaHan: ['Chi tiết đơn kháng cáo – kháng cáo quá hạn', function () { return AppealDetail({ st: 'quaHan' }); }], appealTamUng: ['Chi tiết đơn kháng cáo – nộp tạm ứng án phí phúc thẩm', function () { return AppealDetail({ st: 'tamUng' }); }], appealTamUngHet: ['Chi tiết đơn kháng cáo – hết hạn nộp tạm ứng án phí phúc thẩm', function () { return AppealDetail({ st: 'tamUngHet' }); }], appealDxl: ['Chi tiết đơn kháng cáo – đang xử lý', function () { return AppealDetail({ st: 'dxl' }); }], appealThuLy: ['Chi tiết đơn kháng cáo – đã thụ lý phúc thẩm', function () { return AppealDetail({ st: 'thuLy' }); }], appealTraLai: ['Chi tiết đơn kháng cáo – đã trả lại đơn', function () { return AppealDetail({ st: 'traLai' }); }], appealRut: ['Chi tiết đơn kháng cáo – người nộp đã rút đơn', function () { return AppealDetail({ st: 'rut' }); }], appealTai: ['Chi tiết đơn kháng cáo – đang tải', function () { return AppealDetail({ loi: 'tai' }); }], appealNhap: ['Chi tiết đơn kháng cáo – đơn đang lưu tạm', function () { return AppealDetail({ st: 'nhap' }); }], appealKy: ['Chi tiết đơn kháng cáo – chờ ký số', function () { return AppealDetail({ st: 'ky' }); }], appealNotFound: ['Chi tiết đơn kháng cáo – không tìm thấy', function () { return AppealDetail({ loi: 'ko' }); }], appealErr: ['Chi tiết đơn kháng cáo – lỗi tải', function () { return AppealDetail({ loi: 1 }); }], kct1: ['Thay đổi, rút kháng cáo – 1 chọn việc', function () { return h(Kct1); }], kct2: ['Thay đổi, rút kháng cáo – 2 nội dung thay đổi', function () { return h(Kct2, { loai: 'td' }); }], kct2err: ['Thay đổi, bổ sung, rút kháng cáo – 2 chưa nhập nội dung', function () { return h(Kct2, { loai: 'td', err: true }); }], kct2rmpErr: ['Thay đổi, bổ sung, rút kháng cáo – 2 chưa nhập phần muốn rút', function () { return h(Kct2, { loai: 'rmp', err: true }); }], kct2rmp: ['Thay đổi, rút kháng cáo – 2 rút một phần', function () { return h(Kct2, { loai: 'rmp' }); }], kct2rtb: ['Thay đổi, rút kháng cáo – 2 rút toàn bộ', function () { return h(Kct2, { loai: 'rtb' }); }], kct3: ['Thay đổi, rút kháng cáo – 3 xác nhận và ký gửi', function () { return Kct3('td'); }], kct3rmp: ['Thay đổi, rút kháng cáo – 3 rút một phần', function () { return Kct3('rmp'); }], kct3rtb: ['Thay đổi, rút kháng cáo – 3 rút toàn bộ', function () { return Kct3('rtb'); }], kctOk: ['Thay đổi, rút kháng cáo – đã gửi', function () { return KctOk('td'); }], kctOkrmp: ['Rút một phần kháng cáo – đã gửi', function () { return KctOk('rmp'); }], kctOkrtb: ['Rút toàn bộ kháng cáo – đã gửi', function () { return KctOk('rtb'); }], gdtDetail: ['Chi tiết đơn giám đốc thẩm, tái thẩm', GdtDetail], ptDetail: ['Chi tiết đơn phản tố', function () { return PtDetail(false); }], ptDetailReturned: ['Chi tiết đơn phản tố – trả lại đơn', function () { return PtDetail(true); }],
  /* v351 (13/11/2026): Quản lý đơn nhóm 2 – phản tố, yêu cầu độc lập */
  ycDetail: ['Đơn yêu cầu độc lập – đã đưa vào vụ án', function () { return PtDetail({ loai: 'YC', st: 'vaoVA' }); }], ycBs: ['Đơn yêu cầu độc lập – Tòa án yêu cầu sửa đổi, bổ sung', function () { return PtDetail({ loai: 'YC', st: 'bs' }); }], ycRut: ['Đơn yêu cầu độc lập – đã rút đơn', function () { return PtDetail({ loai: 'YC', st: 'rut' }); }], ptTn: ['Đơn phản tố – đã tiếp nhận, chờ xử lý', function () { return PtDetail({ st: 'tn' }); }], ptLaiTd: ['Đơn phản tố – xác nhận nộp thêm đơn thay đổi, bổ sung', function () { return PtDetail({ st: 'vaoVA', hoi: 1 }); }], ycLaiTd: ['Đơn yêu cầu độc lập – xác nhận nộp thêm đơn thay đổi, bổ sung', function () { return PtDetail({ loai: 'YC', st: 'vaoVA', hoi: 1 }); }], ptKnChan: ['Đơn phản tố – đã khiếu nại việc trả lại đơn, không nộp thêm', function () { return PtDetail({ st: 'traKn' }); }], ycKnChan: ['Đơn yêu cầu độc lập – đã khiếu nại việc trả lại đơn, không nộp thêm', function () { return PtDetail({ loai: 'YC', st: 'traKn' }); }], ptTai: ['Đơn phản tố – đang tải', function () { return PtDetail({ loi: 'tai' }); }], ycDetailReturned: ['Chi tiết đơn yêu cầu độc lập – trả lại đơn', function () { return PtDetail({ loai: 'YC', st: 'tra' }); }], ptChoRut: ['Đơn phản tố – chờ xử lý yêu cầu rút đơn', function () { return PtDetail({ st: 'choRut' }); }], ptBs: ['Đơn phản tố – Tòa án yêu cầu sửa đổi, bổ sung', function () { return PtDetail({ st: 'bs' }); }], ptBsHet: ['Đơn phản tố – bổ sung hồ sơ đã hết hạn', function () { return PtDetail({ st: 'bsHet' }); }], ptAu: ['Đơn phản tố – nộp tạm ứng án phí', function () { return PtDetail({ st: 'au' }); }], ptAuHet: ['Đơn phản tố – hết hạn nộp tạm ứng án phí', function () { return PtDetail({ st: 'auHet' }); }], ptKy: ['Đơn phản tố – chưa gửi, chờ ký số', function () { return PtDetail({ st: 'ky' }); }], ptTraHet: ['Đơn phản tố – trả lại đơn, hết hạn khiếu nại', function () { return PtDetail({ st: 'traHet' }); }], ptVaoVA: ['Đơn phản tố – đã đưa vào vụ án', function () { return PtDetail({ st: 'vaoVA' }); }], ptLaiBs: ['Đơn phản tố – xác nhận nộp thêm đơn', function () { return ptLai('PT', 'hồ sơ bổ sung, sửa đổi', 'pbs1'); }], ptRutChan: ['Đơn phản tố – không còn ở trạng thái được rút', function () { return PtDetail({ st: 'tra', snack: '!Đơn không còn ở trạng thái được rút.' }); }], ptNotFound: ['Đơn phản tố – không tìm thấy đơn', function () { return PtDetail({ loi: 'ko' }); }], ptErr: ['Đơn phản tố – lỗi tải', function () { return PtDetail({ loi: 1 }); }], ybs1: ['Bổ sung hồ sơ đơn yêu cầu độc lập – 1', function () { return PbsS1M('YC'); }], ybs2: ['Bổ sung hồ sơ đơn yêu cầu độc lập – 2', function () { return PbsS2M('YC'); }], ybs3: ['Bổ sung hồ sơ đơn yêu cầu độc lập – 3', function () { return h(PbsS3M, { loai: 'YC' }); }], ybs4: ['Bổ sung hồ sơ đơn yêu cầu độc lập – 4 ký gửi', function () { return PbsS4M('YC'); }], ybsOk: ['Bổ sung hồ sơ đơn yêu cầu độc lập – đã gửi', function () { return h(PtDaGui, { loai: 'YC', title: 'Đã gửi hồ sơ bổ sung', text: 'Tòa án sẽ kiểm tra hồ sơ bổ sung và thông báo kết quả qua Hộp thư tống đạt.' }); }], pbs2err: ['Bổ sung hồ sơ đơn phản tố – 2 chưa có tài liệu', function () { return PbsS2M('PT', true); }], prd1: ['Rút đơn phản tố – 1 đơn cần rút', function () { return Prd1M('PT'); }], prd2: ['Rút đơn phản tố – 2 lý do', function () { return h(Prd2M, { loai: 'PT' }); }], prd2err: ['Rút đơn phản tố – 2 lỗi', function () { return h(Prd2M, { loai: 'PT', err: 1 }); }], prd3: ['Rút đơn phản tố – 3 ký gửi', function () { return Prd3M('PT'); }], prdOk: ['Rút đơn phản tố – đã gửi', function () { return PrdOk('PT'); }], prdVA1: ['Rút toàn bộ yêu cầu phản tố – 1', function () { return Prd1M('PT', 1); }], prdVA2: ['Rút toàn bộ yêu cầu phản tố – 2', function () { return h(Prd2M, { loai: 'PT', va: 1 }); }], prdVA3: ['Rút toàn bộ yêu cầu phản tố – 3', function () { return Prd3M('PT', 1); }], prdVAOk: ['Rút toàn bộ yêu cầu phản tố – đã gửi', function () { return PrdOk('PT'); }], yrd1: ['Rút đơn yêu cầu độc lập – 1', function () { return Prd1M('YC'); }], yrd2: ['Rút đơn yêu cầu độc lập – 2', function () { return h(Prd2M, { loai: 'YC' }); }], yrd3: ['Rút đơn yêu cầu độc lập – 3', function () { return Prd3M('YC'); }], yrdOk: ['Rút đơn yêu cầu độc lập – đã gửi', function () { return PrdOk('YC'); }], ptd1: ['Điều chỉnh yêu cầu phản tố – 1 loại điều chỉnh', function () { return h(Ptd1M, { loai: 'PT' }); }], ptd1khoa: ['Điều chỉnh yêu cầu phản tố – 1 loại bị khóa', function () { return h(Ptd1M, { loai: 'PT', khoa: 1 }); }], ptd2: ['Thay đổi, bổ sung yêu cầu phản tố – 2', function () { return h(Ptd2M, { loai: 'PT' }); }], ptd2err: ['Thay đổi, bổ sung yêu cầu phản tố – 2 chưa thay đổi', function () { return h(Ptd2M, { loai: 'PT', err: 1 }); }], ptdR2: ['Rút một phần yêu cầu phản tố – 2', function () { return h(Ptd2M, { loai: 'PT', rut: 1 }); }], ptdR3: ['Rút một phần yêu cầu phản tố – 3 lý do', function () { return h(Ptd3M, { loai: 'PT', rut: 1 }); }], ptdR4: ['Rút một phần yêu cầu phản tố – 4 tài liệu', function () { return Ptd4M({ loai: 'PT', rut: 1 }); }], ptdR5: ['Rút một phần yêu cầu phản tố – 5 ký gửi', function () { return Ptd5M({ loai: 'PT', rut: 1 }); }], ptdROk: ['Rút một phần yêu cầu phản tố – đã gửi', function () { return PtdOk('PT', 1); }], /* v1231 */ ptd3: ['Thay đổi, bổ sung yêu cầu phản tố – 3 lý do', function () { return h(Ptd3M, { loai: 'PT' }); }], ptd4: ['Thay đổi, bổ sung yêu cầu phản tố – 4 tài liệu', function () { return Ptd4M({ loai: 'PT' }); }], ptd5: ['Thay đổi, bổ sung yêu cầu phản tố – 5 ký gửi', function () { return Ptd5M({ loai: 'PT' }); }], ptdOk: ['Thay đổi, bổ sung yêu cầu phản tố – đã gửi', function () { return PtdOk('PT'); }], ytd1: ['Điều chỉnh yêu cầu độc lập – 1', function () { return h(Ptd1M, { loai: 'YC' }); }], ytd2: ['Thay đổi, bổ sung yêu cầu độc lập – 2', function () { return h(Ptd2M, { loai: 'YC' }); }], ytdR2: ['Rút một phần yêu cầu độc lập – 2', function () { return h(Ptd2M, { loai: 'YC', rut: 1 }); }], ytdR3: ['Rút một phần yêu cầu độc lập – 3 lý do', function () { return h(Ptd3M, { loai: 'YC', rut: 1 }); }], ytdR4: ['Rút một phần yêu cầu độc lập – 4 tài liệu', function () { return Ptd4M({ loai: 'YC', rut: 1 }); }], ytdR5: ['Rút một phần yêu cầu độc lập – 5 ký gửi', function () { return Ptd5M({ loai: 'YC', rut: 1 }); }], ytdROk: ['Rút một phần yêu cầu độc lập – đã gửi', function () { return PtdOk('YC', 1); }], /* v1232 */ ytd3: ['Thay đổi, bổ sung yêu cầu độc lập – 3', function () { return h(Ptd3M, { loai: 'YC' }); }], ytd4: ['Thay đổi, bổ sung yêu cầu độc lập – 4', function () { return Ptd4M({ loai: 'YC' }); }], ytd5: ['Thay đổi, bổ sung yêu cầu độc lập – 5', function () { return Ptd5M({ loai: 'YC' }); }], ytdOk: ['Thay đổi, bổ sung yêu cầu độc lập – đã gửi', function () { return PtdOk('YC'); }], pkn1: ['Khiếu nại trả lại đơn phản tố – 1 nội dung', function () { return h(Pkn1M, { loai: 'PT' }); }], pkn2: ['Khiếu nại trả lại đơn phản tố – 2 tài liệu', function () { return Pkn2M('PT'); }], pkn3: ['Khiếu nại trả lại đơn phản tố – 3 ký gửi', function () { return Pkn3M('PT'); }], pknOk: ['Khiếu nại trả lại đơn phản tố – đã gửi', function () { return PknOk('PT'); }], pknChan: ['Khiếu nại trả lại đơn phản tố – không thể khiếu nại', PknChan], ykn1: ['Khiếu nại trả lại đơn yêu cầu độc lập – 1', function () { return h(Pkn1M, { loai: 'YC' }); }], ykn2: ['Khiếu nại trả lại đơn yêu cầu độc lập – 2', function () { return Pkn2M('YC'); }], ykn3: ['Khiếu nại trả lại đơn yêu cầu độc lập – 3', function () { return Pkn3M('YC'); }], yknOk: ['Khiếu nại trả lại đơn yêu cầu độc lập – đã gửi', function () { return PknOk('YC'); }],
  /* 03/11/2026 (v147): đơn liên quan tạo từ Chi tiết đơn (s5.js) */
  mg1: ['Miễn, giảm án phí – bước 1', function () { return h(Mg1); }], mg2: ['Miễn, giảm án phí – bước 2', function () { return h(Mg2); }], mg3: ['Miễn, giảm án phí – bước 3', Mg3], mg4: ['Miễn, giảm án phí – bước 4 ký gửi', Mg4], mgLate: ['Miễn, giảm án phí – quá hạn', MgLate], mgDenied: ['Miễn, giảm án phí – không có quyền', MgDenied],
  rd1: ['Rút đơn – bước 1', Rd1], rd2: ['Rút đơn – bước 2 lý do và hệ quả', function () { return h(Rd2); }], rd3: ['Rút đơn – bước 3 ký gửi', Rd3], rdOk: ['Rút đơn – đã gửi', RdOk], rdAgain: ['Rút đơn – xác nhận tạo thêm', RdAgain],
  sd1: ['Sửa đơn theo yêu cầu – bước 1', Sd1], sd2: ['Sửa đơn theo yêu cầu – bước 2', Sd2], sd3: ['Sửa đơn theo yêu cầu – bước 3', Sd3], sd4: ['Sửa đơn theo yêu cầu – bước 4 ký gửi', Sd4], sdOk: ['Sửa đơn theo yêu cầu – đã gửi', SdOk], sdNone: ['Sửa đơn theo yêu cầu – chưa có yêu cầu', SdNone],
  tr1: ['Thay đổi, rút yêu cầu – bước 1', function () { return h(Tr1); }], tr2: ['Thay đổi, rút yêu cầu – bước 2', function () { return h(Tr2); }], tr3: ['Thay đổi, rút yêu cầu – bước 3', function () { return h(Tr3); }], tr4: ['Thay đổi, rút yêu cầu – bước 4', Tr4], tr5: ['Thay đổi, rút yêu cầu – bước 5 ký gửi', Tr5], trOk: ['Thay đổi, rút yêu cầu – đã gửi', TrOk],
  bp1: ['Đơn yêu cầu áp dụng biện pháp khẩn cấp tạm thời – bước 1', function () { return h(Bp1); }], bp2: ['Đơn yêu cầu áp dụng biện pháp khẩn cấp tạm thời – bước 2', function () { return h(Bp2); }], bp3: ['Đơn yêu cầu áp dụng biện pháp khẩn cấp tạm thời – bước 3', function () { return h(Bp3); }], bp4: ['Đơn yêu cầu áp dụng biện pháp khẩn cấp tạm thời – bước 4 ký gửi', Bp4], bpOk: ['Đơn yêu cầu áp dụng biện pháp khẩn cấp tạm thời – đã gửi', BpOk], bpNone: ['Đơn yêu cầu áp dụng biện pháp khẩn cấp tạm thời – chưa thể yêu cầu', BpNone],
  sg0: ['Sao gửi tài liệu – chọn lần giao nộp', function () { return h(Sg0); }], sg0Rong: ['Sao gửi tài liệu – chưa có lần giao nộp', function () { return h(Sg0, { rong: true }); }], /* v1152 */
  sg1: ['Sao gửi tài liệu – bước 1', function () { return h(Sg1); }], sg2: ['Sao gửi tài liệu – bước 2', Sg2], sg3: ['Sao gửi tài liệu – bước 3', Sg3], sg4: ['Sao gửi tài liệu – bước 4', function () { return h(Sg4); }], sg5: ['Sao gửi tài liệu – bước 5', Sg5], sg6: ['Sao gửi tài liệu – bước 6 ký gửi', Sg6], sgOk: ['Sao gửi tài liệu – đã gửi', SgOk],
  /* 03/11/2026 (v145): Nghĩa vụ tài chính vẽ lại theo web /nghia-vu-tai-chinh (s5.js) */
  finance: ['Nghĩa vụ tài chính – Phải nộp', Finance], financeDone: ['Nghĩa vụ tài chính – Đã nộp, được miễn', FinanceDone], financeEmpty: ['Nghĩa vụ tài chính – chưa có khoản', FinanceEmpty], financeErr: ['Nghĩa vụ tài chính – lỗi tải', FinanceErr],
  financeDetail: ['Chi tiết khoản', FinanceDetail], financeDetailReduced: ['Chi tiết khoản – được giảm', nvDetailOf(1)], financeDetailUnknown: ['Chi tiết khoản – chưa xác định số tiền', nvDetailOf(2)], financeDetailProxy: ['Chi tiết khoản – quá hạn, nộp thay', nvDetailOf(3)], financeDetailPaid: ['Chi tiết khoản – đã nộp', nvDetailOf(4)], financeDetailExempt: ['Chi tiết khoản – được miễn', nvDetailOf(5)],
  financePay: ['Nộp tiền – xác nhận khoản', FinancePay], financePayOpen: ['Nộp tiền – đã mở Cổng DVCQG', FinancePayOpen], financePayClosed: ['Nộp tiền – khoản đã được xác nhận', FinancePayClosed],
  inbox: ['Hộp thư tống đạt', function () { return Inbox(); }], mailDetail: ['Văn bản tống đạt', MailDetail],
  inboxErr: ['Hộp thư – lỗi tải danh sách (v345)', function () { return h(InboxScr, { loi: true }); }],
  mailDetailErr: ['Văn bản tống đạt – lỗi tải (v345)', function () { return h(MailDetailScr, { loi: true }); }], mailDetailGiu: ['Văn bản tống đạt – mở từ Việc cần làm, giữ chưa đọc (v345)', function () { return h(MailDetailScr, { i: 9, giu: true }); }],
  mailDetailNoFile: ['Văn bản tống đạt – chưa có bản số hóa (v345)', function () { return h(MailDetailScr, { i: 2, noFile: true }); }], mailDetailThay: ['Văn bản tống đạt – đã có văn bản mới hơn (v345)', function () { return h(MailDetailScr, { i: 0, thay: true }); }],
  mailDetailViec: ['Văn bản tống đạt – việc cần làm ngoài nhóm (v345)', function () { return h(MailDetailScr, { i: 5, viec: 'co' }); }], mailDetailViecHet: ['Văn bản tống đạt – hết hạn nộp tạm ứng án phí (v345)', function () { return h(MailDetailScr, { i: 5, viec: 'het' }); }],
  mailCtaBs: ['Văn bản tống đạt – gợi ý Bổ sung hồ sơ (v345)', function () { return h(MailDetailScr, { i: 7, cta: 'bosung' }); }], mailCtaAp: ['Văn bản tống đạt – gợi ý Thanh toán tạm ứng án phí (v345)', function () { return h(MailDetailScr, { i: 7, cta: 'anphi' }); }],
  mailCtaTt: ['Văn bản tống đạt – gợi ý Triệu tập (v345)', function () { return h(MailDetailScr, { i: 14, cta: 'trieu' }); }], mailCtaKq: ['Văn bản tống đạt – gợi ý Trích lục, bản sao (v345)', function () { return h(MailDetailScr, { i: 7, cta: 'ketqua' }); }],
  mailCtaNoHs: ['Văn bản tống đạt – không xác định được hồ sơ (v345)', function () { return h(MailDetailScr, { i: 7, khongHs: true }); }], attachment: ['Xem tệp PDF', Attachment], attachmentErr: ['Xem tệp – không mở được', AttachmentErr],
  personal: ['Cá nhân', Personal], account: ['Thông tin tài khoản – Cá nhân', function () { return h(Account); }], accountSua: ['Thông tin tài khoản – Cá nhân: sửa liên hệ', function () { return h(Account, { sua: true }); }], accountOtp: ['Thông tin tài khoản – Nhập mã xác thực lưu liên hệ', function () { return h(Account, { sua: true, otp: true }); }], accountQr: ['Thông tin tài khoản – Đổi thiết bị (quét QR)', function () { return h(Account, { daBat: true, buoc: 'qrDoi' }); }], accountMaDp: ['Thông tin tài khoản – Mã dự phòng', function () { return h(Account, { daBat: true, buoc: 'ma' }); }], account2faBat: ['Bật xác thực hai yếu tố – Quét mã QR', function () { return h(Acc2LopBat); }], account2faBatMa: ['Bật xác thực hai yếu tố – Mã dự phòng', function () { return h(Acc2LopBat, { ma: true }); }], /* v293 */ accountDaBat: ['Thông tin tài khoản – Đã bật xác thực hai yếu tố', function () { return h(Account, { daBat: true }); }] /* v292: mặc định đã là chưa bật */, accountSapHet: ['Thông tin tài khoản – Sắp hết mã dự phòng', function () { return h(Account, { con: 2 }); }], accountOrg: ['Thông tin tài khoản – Tổ chức', function () { return h(Account, { loai: 'tc' }); }], accountOrgThem: ['Thông tin tài khoản – Tổ chức: thêm người đại diện', function () { return h(Account, { loai: 'tc', them: true }); }], /* v290 */ contact: ['Chỉnh sửa liên hệ', Contact], verify: ['Xác thực liên hệ', Verify], review: ['Rà soát thông tin', Review],
  commit: ['Giao dịch điện tử – cần xác nhận lại vai trò (tình huống phụ)', function () { return h(Commit); }], commitNone: ['Giao dịch điện tử – chưa xác nhận cam kết', function () { return h(GdScr, { none: true }); }], commitOk: ['Giao dịch điện tử – đã xác nhận đủ', function () { return h(GdScr, { ok: true }); }], commitRegs: ['Giao dịch điện tử – danh sách quy định', function () { return h(GdScr, { ok: true, qd: true }); }], commitForm: ['Cam kết giao dịch điện tử – xác nhận lại (tình huống phụ)', function () { return h(CkForm); }], commitFormNew: ['Cam kết giao dịch điện tử – lần đầu', function () { return h(CkForm, { moi: true }); }], sign: ['Chữ ký số – phương thức và chứng thư', function () { return h(SignScr); }], signNone: ['Chữ ký số – chưa có chứng thư, chưa đặt mặc định', function () { return h(SignScr, { none: true }); }], signErr: ['Chữ ký số – lỗi tải thông tin', function () { return h(SignScr, { err: true }); }], signDelDef: ['Chữ ký số – xác nhận xóa mặc định', function () { return h(SignScr, { top: h(QdConfirm, { title: 'Xóa phương thức ký mặc định?', text: 'Bạn có chắc muốn xóa mặc định của tài khoản cá nhân?', ok: 'Xóa', danger: true, go: 'back', snack: 'Đã xóa phương thức ký mặc định' }) }); }], signDelCert: ['Chữ ký số – xác nhận xóa chứng thư', function () { return h(SignScr, { top: h(QdConfirm, { title: 'Xóa chứng thư khỏi danh sách?', text: 'Chứng thư HOÀNG DƯƠNG · VNPT-CA · 5401…A7C2 sẽ không còn được chọn sẵn ở bước ký. Nếu đang là mặc định, mặc định đó sẽ cần chọn lại chứng thư.', ok: 'Xóa', danger: true, go: 'back', snack: 'Đã xóa chứng thư khỏi danh sách' }) }); }], signHist: ['Chữ ký số – lịch sử ký', function () { return h(SignScr, { tab: 'ls' }); }], signHistOpen: ['Chữ ký số – lịch sử ký, xem tệp', function () { return h(SignScr, { tab: 'ls', open: true }); }], signHistEmpty: ['Chữ ký số – lịch sử ký trống', function () { return h(SignScr, { tab: 'ls', rong: true }); }], signHistBad: ['Chữ ký số – khoảng ngày không hợp lệ', function () { return h(SignScr, { tab: 'ls', sai: true }); }], cert: ['Khai báo chứng thư số – ký số từ xa', function () { return h(Cert); }], certCa: ['Khai báo chứng thư số – đã chọn nhà cung cấp', function () { return h(Cert, { ca: true }); }], signFile: ['Thử ký tệp (chỉ bản chạy thử)', SignFile],
  method: ['Phương thức giao dịch điện tử', function () { return h(Method); }], methodEmpty: ['Phương thức – chưa có hồ sơ đang mở', function () { return h(MethodEmpty); }], methodNone: ['Phương thức – Tòa chưa cập nhật', function () { return h(MethodNone); }], methodErr: ['Phương thức – lỗi tải', function () { return h(MethodErr); }],
  ptSus1: ['Tạm chuyển giấy – bước 1 lý do', function () { return h(PtWz1, { k: 'sus' }); }], ptSus2: ['Tạm chuyển giấy – bước 2 phương thức thay thế', function () { return h(PtWz2, { k: 'sus' }); }], ptSus3: ['Tạm chuyển giấy – bước 3 xác nhận', function () { return h(PtWz3, { k: 'sus' }); }], ptSusOk: ['Tạm chuyển giấy – đã gửi (chờ Tòa duyệt)', function () { return h(PtOk, { k: 'sus' }); }], ptSusNow: ['Tạm chuyển giấy – áp dụng ngay', function () { return h(PtOk, { k: 'sus', ngay: true }); }],
  ptCan1: ['Giấy đến khi kết thúc – bước 1 lý do', function () { return h(PtWz1, { k: 'can' }); }], ptCan2: ['Giấy đến khi kết thúc – bước 2 phương thức thay thế', function () { return h(PtWz2, { k: 'can' }); }], ptCan3: ['Giấy đến khi kết thúc – bước 3 xác nhận', function () { return h(PtWz3, { k: 'can' }); }], ptCanOk: ['Giấy đến khi kết thúc – đã gửi (chờ Tòa duyệt)', function () { return h(PtOk, { k: 'can' }); }], ptCanNow: ['Giấy đến khi kết thúc – áp dụng ngay', function () { return h(PtOk, { k: 'can', ngay: true }); }],
  password: ['Đổi mật khẩu', Password], faq: ['Câu hỏi thường gặp', function () { return h(Faq); }], faqNhom: ['Câu hỏi thường gặp – câu hỏi của một chủ đề', function () { return h(FaqScr, { nh: 'n189' }); }], answer: ['Câu hỏi – mở câu trả lời', function () { return h(Answer); }],
  faqHelped: ['Câu hỏi – đã chọn Hữu ích', function () { return h(FaqScr, { mo: 1, st: 'huuIch' }); }], faqFbForm: ['Câu hỏi – nhập góp ý Cần cải thiện', function () { return h(FaqScr, { mo: 1, st: 'nhap' }); }], faqFbDone: ['Câu hỏi – đã gửi góp ý', function () { return h(FaqScr, { mo: 1, st: 'gopY' }); }],
  faqGuest: ['Câu hỏi – chưa đăng nhập (nhắc đăng nhập)', function () { return h(FaqScr, { guest: true, mo: 1, st: 'login' }); }], faqNone: ['Câu hỏi – không tìm thấy', function () { return h(FaqScr, { q: 'phá sản' }); }], faqErr: ['Câu hỏi – lỗi tải', function () { return h(FaqScr, { loi: true }); }],
  faqMine: ['Câu hỏi – Góp ý của tôi', function () { return h(FaqScr, { tab: 'gy' }); }], faqMineEmpty: ['Câu hỏi – chưa có góp ý', function () { return h(FaqScr, { tab: 'gy', gyRong: true }); }], ratings: ['Đánh giá mức độ hài lòng', function () { return h(Ratings); }], rating: ['Đánh giá – chấm sao hồ sơ', function () { return h(Rating); }], ratingOk: ['Đánh giá – cảm ơn', RatingOk],
  ratingsEmpty: ['Đánh giá – không có hồ sơ chờ', function () { return h(DgScr, { rong: true }); }], ratingsSent: ['Đánh giá – đã gửi', function () { return h(DgScr, { tab: 'gui' }); }], ratingsPortal: ['Đánh giá Cổng – chưa đánh giá kỳ này', function () { return h(DgScr, { tab: 'cong' }); }], ratingsPortalDone: ['Đánh giá Cổng – đã đánh giá kỳ này', function () { return h(DgScr, { tab: 'cong', congSt: 'da' }); }], ratingsPortalEdit: ['Đánh giá Cổng – sửa đánh giá', function () { return h(DgScr, { tab: 'cong', congSt: 'sua' }); }],
  ratingsPublic: ['Đánh giá – kết quả công khai', function () { return h(DgScr, { tab: 'ck' }); }], ratingsPublicNone: ['Đánh giá – chưa công bố kết quả', function () { return h(DgScr, { tab: 'ck', ckNone: true }); }], ratingsErr: ['Đánh giá – lỗi tải dữ liệu (từng tab)', function () { return h(DgScr, { loi: true }); }], ratingsGuest: ['Đánh giá – chưa đăng nhập', function () { return h(DgScr, { guest: true, tab: 'cho' }); }],
  /* v338: luồng lỗi theo web */ ratingErrDa: ['Đánh giá – gửi lỗi: đã đánh giá hồ sơ (v338)', function () { return h(Rating, { loi: DG_LOI.da }); }], ratingErrHet: ['Đánh giá – gửi lỗi: hết hạn đánh giá (v338)', function () { return h(Rating, { loi: DG_LOI.het }); }], ratingErrHs: ['Đánh giá – gửi lỗi: hồ sơ chưa hoàn thành (v338)', function () { return h(Rating, { loi: DG_LOI.hs }); }], ratingsPortalDaCo: ['Đánh giá Cổng – gửi lỗi: đã có phiếu kỳ này (v338)', function () { return h(DgScr, { tab: 'cong', congLoi: 'daCo' }); }], ratingsPortalDong: ['Đánh giá Cổng – sửa lỗi: kỳ đã kết thúc (v338)', function () { return h(DgScr, { tab: 'cong', congSt: 'sua', congLoi: 'dong' }); }], ratingsPublicLow: ['Đánh giá – kết quả công khai, Cổng dưới ngưỡng lượt (v338)', function () { return h(DgScr, { tab: 'ck', ckLow: true }); }],
  complaints: ['Khiếu nại — Tố cáo (hành chính)', function () { return h(Complaints); }], choose: ['Chọn thủ tục', Choose], complaintForm: ['Khai đơn khiếu nại, tố cáo', ComplaintForm], complaintDetail: ['Khiếu nại HC – đang giải quyết', function () { return h(ComplaintDetail); }], withdraw: ['Rút đơn khiếu nại', function () { return h(KnRut2); }],
  complaintsTt: ['Khiếu nại — Tố cáo (trong tố tụng)', function () { return h(KnHome, { tab: 'tt' }); }], complaintsEmpty: ['Khiếu nại — chưa có hồ sơ', function () { return h(KnHome, { rong: true }); }], complaintsDraftDel: ['Khiếu nại tố tụng – xóa bản nháp', function () { return h(KnHome, { tab: 'tt', top: h(QdConfirm, { title: 'Xóa bản nháp', text: 'Bạn có chắc chắn muốn xóa bản nháp này không? Dữ liệu đã nhập sẽ không thể khôi phục.', ok: 'Xóa nháp', go: 'back', snack: 'Đã xóa bản nháp.', onOk: function () { KNTT_XOA[window.__knttXoa || 'Bản nháp|Khiếu nại hành vi của Thẩm phán'] = 1; } /* v578 lỗi 4 */ }) }); }],
  complaintDetailTc: ['Tố cáo HC – đã có kết quả', function () { return h(KnHcDetail, { k: 'tc' }); }], complaintDetailRut: ['Khiếu nại HC – đề nghị rút đơn', function () { return h(KnHcDetail, { k: 'rut' }); }], complaintDetailCg0: ['Khiếu nại HC – lưu theo dõi (nút như web)', function () { return h(KnHcDetail, { grp: ['Lưu theo dõi', 'neutral'] }); }], complaintDetailCg1: ['Khiếu nại HC – đã gửi — chờ tiếp nhận (nút như web)', function () { return h(KnHcDetail, { grp: ['Đã gửi — chờ tiếp nhận', 'warning'] }); }], complaintDetailCg2: ['Khiếu nại HC – đang kiểm tra điều kiện thụ lý (nút như web)', function () { return h(KnHcDetail, { grp: ['Đang kiểm tra điều kiện thụ lý', 'warning'] }); }], complaintDetailCg4: ['Khiếu nại HC – chờ trả kết quả (nút như web)', function () { return h(KnHcDetail, { grp: ['Chờ trả kết quả', 'warning'] }); }], complaintDetailCg5: ['Khiếu nại HC – đã có kết quả (nút như web)', function () { return h(KnHcDetail, { grp: ['Đã có kết quả', 'success'] }); }], complaintDetailCg6: ['Khiếu nại HC – không thụ lý (nút như web)', function () { return h(KnHcDetail, { grp: ['Không thụ lý', 'danger'] }); }], complaintDetailCg9: ['Khiếu nại HC – tạm đình chỉ giải quyết (nút như web)', function () { return h(KnHcDetail, { grp: ['Tạm đình chỉ giải quyết', 'neutral'] }); }], complaintDetailKpa: ['Kiến nghị, phản ánh – không có nút hành động', function () { return h(KnHcDetail, { kpa: true }); }] /* v399 */, complaintTt: ['Hồ sơ tố tụng – đang xử lý', function () { return h(KnTtDetail3); }], complaintTtDone: ['Hồ sơ tố tụng – đã có kết quả', function () { return h(KnTtDetail3, { kq: true }); }],
  withdrawTc: ['Rút đơn tố cáo', function () { return h(KnRut2, { tc: true }); }], withdrawConfirm: ['Rút đơn – đã ký số đơn rút', function () { return h(KnRut2, { ky: true, ld: 'Vấn đề đã được Tòa án khắc phục, tôi không còn yêu cầu giải quyết.' }); }],
  knSecond: ['Khiếu nại lần hai (hành chính)', function () { return h(KnSecond); }], knSecondTt: ['Khiếu nại lần hai (tố tụng)', function () { return h(KnSecond, { tt: true }); }], knNext: ['Tố cáo tiếp', function () { return h(KnNext); }], knOpinion: ['Cho ý kiến dự thảo kết luận', function () { return h(KnOpinion); }],
  kr1: ['Khiếu nại trả lại đơn – bước 1', Kr1], kr2: ['Khiếu nại trả lại đơn – bước 2', function () { return h(Kr2); }], kr3: ['Khiếu nại trả lại đơn – bước 3', Kr3], kr4: ['Khiếu nại trả lại đơn – bước 4 ký gửi', function () { return h(Kr4); }], krOk: ['Khiếu nại trả lại đơn – đã gửi', KrOk],
  px6Ky: ['Đơn phản tố – 6 đã ký số', function () { return h(Px6M, { k: 'pt', da: 1 }); }], px3Rong: ['Đơn phản tố – 3 không có đương sự khác', function () { return h(Px3M, { k: 'pt', rong: 1 }); }],
  pxTai: ['Đơn phản tố – đang tải vụ án', function () { return h(PxTai, { k: 'pt' }); }], pxLoi: ['Đơn phản tố – không tải được vụ án', function () { return h(PxTai, { k: 'pt', loi: 1 }); }], pxNo: ['Đơn phản tố – chưa thể nộp', function () { return h(PxChanM, { k: 'pt', i: 4 }); }], pxThieu: ['Đơn phản tố – thiếu vụ án', function () { return h(PxChanM, { k: 'pt', i: -1 }); }],
  pbs3Rong: ['Bổ sung hồ sơ – 3 để trống nội dung', function () { return h(PbsS3M, { loai: 'PT', rong: 1 }); }], prd2ngan: ['Rút đơn phản tố – 2 trình bày quá ngắn', function () { return h(Prd2M, { loai: 'PT', err: 'o' }); }],
  ptd1err: ['Điều chỉnh yêu cầu phản tố – 1 chưa chọn', function () { return h(Ptd1M, { loai: 'PT', err: 1 }); }], ptd3err: ['Thay đổi, bổ sung yêu cầu phản tố – 3 chưa chọn lý do', function () { return h(Ptd3M, { loai: 'PT', err: 1 }); }], ptd3khac: ['Thay đổi, bổ sung yêu cầu phản tố – 3 lý do khác chưa trình bày', function () { return h(Ptd3M, { loai: 'PT', err: 'k' }); }],
  ptdR2err: ['Rút một phần yêu cầu phản tố – 2 trùng yêu cầu', function () { return h(Ptd2M, { loai: 'PT', rut: 1, err: 1 }); }], pkn1err: ['Khiếu nại trả lại đơn phản tố – 1 lỗi', function () { return h(Pkn1M, { loai: 'PT', err: 1 }); }],
  yxTai: ['Đơn yêu cầu độc lập – đang tải vụ án', function () { return h(PxTai, { k: 'yc' }); }], yxLoi: ['Đơn yêu cầu độc lập – không tải được vụ án', function () { return h(PxTai, { k: 'yc', loi: 1 }); }], yxNo: ['Đơn yêu cầu độc lập – chưa thể nộp', function () { return h(PxChanM, { k: 'yc', i: 4 }); }], yxThieu: ['Đơn yêu cầu độc lập – thiếu vụ án', function () { return h(PxChanM, { k: 'yc', i: -1 }); }],
  yrdVA1: ['Rút toàn bộ yêu cầu yêu cầu độc lập – 1', function () { return Prd1M('YC', 1); }], yrdVA2: ['Rút toàn bộ yêu cầu yêu cầu độc lập – 2', function () { return h(Prd2M, { loai: 'YC', va: 1 }); }], yrdVA3: ['Rút toàn bộ yêu cầu yêu cầu độc lập – 3', function () { return Prd3M('YC', 1); }], yrdVAOk: ['Rút toàn bộ yêu cầu yêu cầu độc lập – đã gửi', function () { return PrdOk('YC'); }],
  px1: ['Đơn phản tố – 1 giải thích', function () { return h(Px1M, { k: 'pt' }); }], px1Fee: ['Đơn phản tố – 1 giải thích, chưa nộp tạm ứng', function () { return h(Px1M, { k: 'pt', phi: true }); }], px2: ['Đơn phản tố – 2 thông tin vụ án', function () { return h(Px2M, { k: 'pt' }); }], px3: ['Đơn phản tố – 3 các bên', function () { return h(Px3M, { k: 'pt' }); }], px3Err: ['Đơn phản tố – 3 chưa chọn bên', function () { return h(Px3M, { k: 'pt', err: true }); }], px4: ['Đơn phản tố – 4 nội dung yêu cầu', function () { return h(Px4M, { k: 'pt' }); }], px4Err: ['Đơn phản tố – 4 lỗi bắt buộc', function () { return h(Px4M, { k: 'pt', err: true }); }], px5: ['Đơn phản tố – 5 tài liệu', function () { return h(Px5M, { k: 'pt' }); }], px6: ['Đơn phản tố – 6 xem lại và ký gửi', function () { return h(Px6M, { k: 'pt' }); }], pxOk: ['Đơn phản tố – gửi thành công', function () { return h(PxOkM, { k: 'pt' }); }], pxStage: ['Đơn phản tố – chặn: qua giai đoạn', function () { return h(PxChanM, { k: 'pt', i: 0 }); }], pxNoRight: ['Đơn phản tố – chặn: không có quyền', function () { return h(PxChanM, { k: 'pt', i: 1 }); }], pxJudged: ['Đơn phản tố – chặn: đã có bản án', function () { return h(PxChanM, { k: 'pt', i: 2 }); }], pxLate: ['Đơn phản tố – chặn: quá hạn', function () { return h(PxChanM, { k: 'pt', i: 3 }); }], yx1: ['Đơn yêu cầu độc lập – 1 giải thích', function () { return h(Px1M, { k: 'yc' }); }], yx1Fee: ['Đơn yêu cầu độc lập – 1 giải thích, chưa nộp tạm ứng', function () { return h(Px1M, { k: 'yc', phi: true }); }], yx2: ['Đơn yêu cầu độc lập – 2 thông tin vụ án', function () { return h(Px2M, { k: 'yc' }); }], yx3: ['Đơn yêu cầu độc lập – 3 các bên', function () { return h(Px3M, { k: 'yc' }); }], yx3Err: ['Đơn yêu cầu độc lập – 3 chưa chọn bên', function () { return h(Px3M, { k: 'yc', err: true }); }], yx4: ['Đơn yêu cầu độc lập – 4 nội dung yêu cầu', function () { return h(Px4M, { k: 'yc' }); }], yx4Err: ['Đơn yêu cầu độc lập – 4 lỗi bắt buộc', function () { return h(Px4M, { k: 'yc', err: true }); }], yx5: ['Đơn yêu cầu độc lập – 5 tài liệu', function () { return h(Px5M, { k: 'yc' }); }], yx6: ['Đơn yêu cầu độc lập – 6 xem lại và ký gửi', function () { return h(Px6M, { k: 'yc' }); }], yxOk: ['Đơn yêu cầu độc lập – gửi thành công', function () { return h(PxOkM, { k: 'yc' }); }], yxStage: ['Đơn yêu cầu độc lập – chặn: qua giai đoạn', function () { return h(PxChanM, { k: 'yc', i: 0 }); }], yxNoRight: ['Đơn yêu cầu độc lập – chặn: không có quyền', function () { return h(PxChanM, { k: 'yc', i: 1 }); }], yxJudged: ['Đơn yêu cầu độc lập – chặn: đã có bản án', function () { return h(PxChanM, { k: 'yc', i: 2 }); }], yxLate: ['Đơn yêu cầu độc lập – chặn: quá hạn', function () { return h(PxChanM, { k: 'yc', i: 3 }); }], pyk1: ['Ý kiến về phản tố – 1 thông báo của Tòa án', function () { return h(Yk1, { k: 'pt' }); }], pyk2: ['Ý kiến về phản tố – 2 ý kiến', function () { return h(Yk2, { k: 'pt' }); }], pyk2Err: ['Ý kiến về phản tố – 2 chưa chọn ý kiến', function () { return h(Yk2, { k: 'pt', err: true }); }], pyk3: ['Ý kiến về phản tố – 3 tài liệu', function () { return h(Yk3, { k: 'pt' }); }], pyk4: ['Ý kiến về phản tố – 4 xem lại và ký gửi', function () { return h(Yk4, { k: 'pt' }); }], pykOk: ['Ý kiến về phản tố – gửi thành công', function () { return h(YkOk, { k: 'pt' }); }], pykAgain: ['Ý kiến về phản tố – đã nộp trước đó', function () { return h(VuAnChiTiet, { vaiTro: 'Người có quyền lợi, nghĩa vụ liên quan', top: h(F, null, h(VaVaiTro, { vt: 'lq' }), h(QdConfirm, { title: 'Bạn đã nộp ý kiến trước đó', text: 'Bạn đã nộp ý kiến cho đơn này trước đó. Bạn có muốn tiếp tục nộp thêm ý kiến mới không?', ok: 'Tiếp tục nộp thêm', cancel: 'Không', go: 'replace:pyk1' })) }); }], yyk1: ['Ý kiến về YCĐL – 1 thông báo của Tòa án', function () { return h(Yk1, { k: 'yc' }); }], yyk2: ['Ý kiến về YCĐL – 2 ý kiến', function () { return h(Yk2, { k: 'yc' }); }], yyk2Err: ['Ý kiến về YCĐL – 2 chưa chọn ý kiến', function () { return h(Yk2, { k: 'yc', err: true }); }], yyk3: ['Ý kiến về YCĐL – 3 tài liệu', function () { return h(Yk3, { k: 'yc' }); }], yyk4: ['Ý kiến về YCĐL – 4 xem lại và ký gửi', function () { return h(Yk4, { k: 'yc' }); }], yykOk: ['Ý kiến về YCĐL – gửi thành công', function () { return h(YkOk, { k: 'yc' }); }], yykAgain: ['Ý kiến về YCĐL – đã nộp trước đó', function () { return h(VuAnChiTiet, { vaiTro: 'Bị đơn', top: h(F, null, h(VaVaiTro, { vt: 'bd' }), h(QdConfirm, { title: 'Bạn đã nộp ý kiến trước đó', text: 'Bạn đã nộp ý kiến cho đơn này trước đó. Bạn có muốn tiếp tục nộp thêm ý kiến mới không?', ok: 'Tiếp tục nộp thêm', cancel: 'Không', go: 'replace:yyk1' })) }); }], caseDetailDefendant: ['Chi tiết vụ án – vai trò bị đơn (nộp phản tố, ý kiến)', function () { return h(VuAnChiTiet, { vaiTro: 'Bị đơn', top: h(VaVaiTro, { vt: 'bd' }) }); }], caseDetailRelated: ['Chi tiết vụ án – người có QL, NV liên quan (nộp YCĐL, ý kiến)', function () { return h(VuAnChiTiet, { vaiTro: 'Người có quyền lợi, nghĩa vụ liên quan', top: h(VaVaiTro, { vt: 'lq' }) }); }], caseDetailPending: ['Chi tiết vụ án – bị đơn, đang có đơn chờ xử lý', function () { return h(VuAnChiTiet, { vaiTro: 'Bị đơn', top: h(VaVaiTro, { vt: 'bd', cho: true }) }); }], gx1: ['Đề nghị giám đốc thẩm – 1 bản án, quyết định', function () { return h(Gx1, {}); }], gx1Bang: ['Đề nghị giám đốc thẩm – 1 bảng chọn vụ án', function () { return h(Gx1, { mo: true }); }], gx1Trong: ['Đề nghị giám đốc thẩm – 1 chưa chọn vụ án', function () { return h(Gx1, { ch0: true, ch0k: true }); }], gx1Loi: ['Đề nghị giám đốc thẩm – 1 chưa chọn vụ án, bấm Tiếp theo', function () { return h(Gx1, { ch0: true }); }], gx1Nay: ['Đề nghị giám đốc thẩm – 1 hôm nay là ngày cuối', function () { return h(Gx1, { ch: 1, nay: '05-11-2025' }); }], gx1Qua: ['Đề nghị giám đốc thẩm – 1 bản án quá thời hạn', function () { return h(Gx1, { ch: 3 }); }], gx1Vo: ['Đề nghị giám đốc thẩm – 1 bản án vô thời hạn', function () { return h(Gx1, { ch: 2 }); }], gx1Manual: ['Đề nghị giám đốc thẩm – 1 nhập thông tin bản án', function () { return h(Gx1, { tu: true }); }], gx1ManDu: ['Đề nghị giám đốc thẩm – 1 nhập thông tin bản án, đã nhập đủ', function () { return h(Gx1, { tu: true, v0: { so: '18/2026/DS-PT', ten: 'Tranh chấp hợp đồng vay tài sản', ngay: '15-09-2026', loai: 'Dân sự', toa: 'Tòa án nhân dân cấp cao tại Hà Nội', dt: 'Người khởi kiện' } }); }], gx1ManErr: ['Đề nghị giám đốc thẩm – 1 nhập thông tin bản án, thiếu thông tin', function () { return h(Gx1, { tu: true, loi: true }); }], gx1ManNgan: ['Đề nghị giám đốc thẩm – 1 nhập thông tin bản án, nhập quá ngắn', function () { return h(Gx1, { tu: true, v0: { so: '45', ten: 'Đất', ngay: '15-09-2026', loai: 'Dân sự', toa: 'Tòa án nhân dân cấp cao tại Hà Nội', dt: 'Người khởi kiện' } }); }], gx1Trung: ['Đề nghị giám đốc thẩm – 1 nhập thông tin bản án, trùng vụ án của tôi', function () { return h(Gx1, { tu: true, v0: { so: '45/2025/DS-PT' } }); }], gx1TrungLoi: ['Đề nghị giám đốc thẩm – 1 nhập thông tin bản án, trùng vụ án, đã đóng hộp báo', function () { return h(Gx1, { tu: true, daDong: true, v0: { so: '45/2025/DS-PT' } }); }], gx1Fixed: ['Đề nghị giám đốc thẩm – 1 bản án mặc định theo vụ án', function () { return h(Gx1, { co: true }); }], gx1Empty: ['Đề nghị giám đốc thẩm – 1 không có bản án', function () { return h(Gx1, { rong: true }); }], gx1FixEmpty: ['Đề nghị giám đốc thẩm – 1 vụ án không có bản án', function () { return h(Gx1, { co: true, rong: true }); }], gxNhap: ['Đề nghị giám đốc thẩm – 1 khôi phục bản nháp', function () { return h(Gx1, { ch: 1, top: h(AutoSnack, { m: 'Đã khôi phục dữ liệu từ bản nháp. Bạn có thể tiếp tục chỉnh sửa.' }) }); }], gx2: ['Đề nghị giám đốc thẩm – 2 căn cứ đề nghị', function () { return h(Gx2, {}); }], gx2Trong: ['Đề nghị giám đốc thẩm – 2 căn cứ đề nghị, chưa chọn', function () { return h(Gx2, { trong: true }); }], gx2Err: ['Đề nghị giám đốc thẩm – 2 chưa chọn căn cứ, bấm Tiếp theo', function () { return h(Gx2, { loi: true }); }], gx2Hc: ['Đề nghị giám đốc thẩm – 2 căn cứ đề nghị, vụ án hành chính', function () { return h(Gx2, { hc: true }); }], gx3: ['Đề nghị giám đốc thẩm – 3 nội dung đề nghị', function () { return h(Gx3, {}); }], gx3Trong: ['Đề nghị giám đốc thẩm – 3 nội dung đề nghị, chưa nhập', function () { return h(Gx3, { trong: true }); }], gx3Err: ['Đề nghị giám đốc thẩm – 3 nội dung quá ngắn', function () { return h(Gx3, { loi: true }); }], gx3Hc: ['Đề nghị giám đốc thẩm – 3 nội dung đề nghị, vụ án hành chính', function () { return h(Gx3, { hc: true }); }], gx4: ['Đề nghị giám đốc thẩm – 4 tài liệu kèm theo', function () { return h(Gx4, {}); }], gx4Trong: ['Đề nghị giám đốc thẩm – 4 tài liệu kèm theo, chưa có tài liệu bổ sung', function () { return h(Gx4, { trong: true }); }], gx4Tay: ['Đề nghị giám đốc thẩm – 4 tài liệu, bản án tự nhập', function () { return h(Gx4, { tay: true, thieu: true, trong: true }); }], gx4Du: ['Đề nghị giám đốc thẩm – 4 tài liệu, bản án tự nhập, đã tải đủ', function () { return h(Gx4, { tay: true }); }], gx4Err: ['Đề nghị giám đốc thẩm – 4 thiếu bản sao bản án', function () { return h(Gx4, { tay: true, loi: true }); }], gx5: ['Đề nghị giám đốc thẩm – 5 xem lại và ký gửi', function () { return h(Gx5, {}); }], gx5Ky: ['Đề nghị giám đốc thẩm – 5 đã ký số', function () { return h(Gx5, { daKy: true }); }], gx5Qua: ['Đề nghị giám đốc thẩm – 5 xem lại, quá thời hạn', function () { return h(Gx5, { qua: true }); }], gx5Tay: ['Đề nghị giám đốc thẩm – 5 xem lại, bản án tự nhập', function () { return h(Gx5, { tay: true }); }], gxOk: ['Đề nghị giám đốc thẩm – đã gửi đơn', function () { return h(GxOk); }], gxAgain: ['Đề nghị giám đốc thẩm – đã nộp đơn cho bản án này', function () { return h(GxAgain); }], tx1: ['Đề nghị tái thẩm – 1 bản án, quyết định', function () { return h(Tx1, {}); }], tx1Bang: ['Đề nghị tái thẩm – 1 bảng chọn vụ án', function () { return h(Tx1, { mo: true }); }], tx1Trong: ['Đề nghị tái thẩm – 1 chưa chọn vụ án', function () { return h(Tx1, { ch0: true, ch0k: true }); }], tx1Loi: ['Đề nghị tái thẩm – 1 chưa chọn vụ án, bấm Tiếp theo', function () { return h(Tx1, { ch0: true }); }], tx1Manual: ['Đề nghị tái thẩm – 1 nhập thông tin bản án', function () { return h(Tx1, { tu: true }); }], tx1ManErr: ['Đề nghị tái thẩm – 1 nhập thông tin bản án, thiếu thông tin', function () { return h(Tx1, { tu: true, loi: true }); }], tx1ManDu: ['Đề nghị tái thẩm – 1 nhập thông tin bản án, đã nhập đủ', function () { return h(Tx1, { tu: true, v0: { so: '18/2026/DS-PT', ten: 'Tranh chấp hợp đồng vay tài sản', ngay: '15-09-2026', loai: 'Dân sự', toa: 'Tòa án nhân dân cấp cao tại Hà Nội', dt: 'Người khởi kiện' } }); }], tx1ManNgan: ['Đề nghị tái thẩm – 1 nhập thông tin bản án, nhập quá ngắn', function () { return h(Tx1, { tu: true, v0: { so: '45', ten: 'Đất', ngay: '15-09-2026', loai: 'Dân sự', toa: 'Tòa án nhân dân cấp cao tại Hà Nội', dt: 'Người khởi kiện' } }); }], tx1Trung: ['Đề nghị tái thẩm – 1 nhập thông tin bản án, trùng vụ án của tôi', function () { return h(Tx1, { tu: true, v0: { so: '45/2025/DS-PT' } }); }], tx1Fixed: ['Đề nghị tái thẩm – 1 bản án mặc định theo vụ án', function () { return h(Tx1, { co: true }); }], tx1Empty: ['Đề nghị tái thẩm – 1 không có bản án', function () { return h(Tx1, { rong: true }); }], tx1FixEmpty: ['Đề nghị tái thẩm – 1 vụ án không có bản án', function () { return h(Tx1, { co: true, rong: true }); }], txNhap: ['Đề nghị tái thẩm – 1 khôi phục bản nháp', function () { return h(Tx1, { ch: 1, top: h(AutoSnack, { m: 'Đã khôi phục dữ liệu từ bản nháp. Bạn có thể tiếp tục chỉnh sửa.' }) }); }], tx2: ['Đề nghị tái thẩm – 2 căn cứ đề nghị', function () { return h(Tx2, {}); }], tx2Qua: ['Đề nghị tái thẩm – 2 căn cứ đề nghị, quá hạn', function () { return h(Tx2, { ng: '15-10-2025' }); }], tx2Trong: ['Đề nghị tái thẩm – 2 căn cứ đề nghị, chưa nhập', function () { return h(Tx2, { trong: true }); }], tx2Bang: ['Đề nghị tái thẩm – 2 bảng chọn căn cứ đề nghị', function () { return h(Tx2, { mo: true }); }], tx2Nay: ['Đề nghị tái thẩm – 2 căn cứ đề nghị, hôm nay là ngày cuối', function () { return h(Tx2, { ng: '04-11-2025' }); }], tx2Err: ['Đề nghị tái thẩm – 2 thiếu căn cứ', function () { return h(Tx2, { loi: true }); }], tx2Hc: ['Đề nghị tái thẩm – 2 căn cứ đề nghị, vụ án hành chính', function () { return h(Tx2, { hc: true }); }], tx3: ['Đề nghị tái thẩm – 3 nội dung đề nghị', function () { return h(Tx3, {}); }], tx3Err: ['Đề nghị tái thẩm – 3 nội dung quá ngắn', function () { return h(Tx3, { loi: true }); }], tx3Trong: ['Đề nghị tái thẩm – 3 nội dung đề nghị, chưa nhập', function () { return h(Tx3, { trong: true }); }], tx3Hc: ['Đề nghị tái thẩm – 3 nội dung đề nghị, vụ án hành chính', function () { return h(Tx3, { hc: true }); }], tx4: ['Đề nghị tái thẩm – 4 tài liệu kèm theo', function () { return h(Tx4, {}); }], tx4Trong: ['Đề nghị tái thẩm – 4 tài liệu kèm theo, chưa có tài liệu bổ sung', function () { return h(Tx4, { trong: true }); }], tx4Du: ['Đề nghị tái thẩm – 4 tài liệu, bản án tự nhập, đã tải đủ', function () { return h(Tx4, { tay: true }); }], tx4Tay: ['Đề nghị tái thẩm – 4 tài liệu, bản án tự nhập', function () { return h(Tx4, { tay: true, thieu: true, trong: true }); }], tx4Err: ['Đề nghị tái thẩm – 4 thiếu tài liệu', function () { return h(Tx4, { tay: true, loi: true }); }], tx5: ['Đề nghị tái thẩm – 5 xem lại và ký số', function () { return h(Tx5, {}); }], tx5Ky: ['Đề nghị tái thẩm – 5 đã ký số', function () { return h(Tx5, { daKy: true }); }], tx5Tay: ['Đề nghị tái thẩm – 5 xem lại, bản án tự nhập', function () { return h(Tx5, { tay: true }); }], tx5Qua: ['Đề nghị tái thẩm – 5 xem lại, quá hạn đề nghị', function () { return h(Tx5, { qua: true }); }], txOk: ['Đề nghị tái thẩm – đã gửi đơn', function () { return h(TxOk); }], txAgain: ['Đề nghị tái thẩm – đã nộp đơn cho bản án này', function () { return h(TxAgain); }], grgdt1: ['Rút đơn GĐT – 1 đơn cần rút', function () { return h(Gr1, { k: 'gdt' }); }], grgdt2: ['Rút đơn GĐT – 2 lý do và hệ quả', function () { return h(Gr2, { k: 'gdt' }); }], grgdt2Err: ['Rút đơn GĐT – 2 chưa chọn lý do', function () { return h(Gr2, { k: 'gdt', err: true }); }], grgdt3: ['Rút đơn GĐT – 3 xác nhận và ký gửi', function () { return h(Gr3, { k: 'gdt' }); }], gsgdt1: ['Sửa đổi, bổ sung đơn GĐT – 1 bản án và thông báo', function () { return h(Gs1, { k: 'gdt' }); }], gsgdt2: ['Sửa đổi, bổ sung đơn GĐT – 2 nội dung', function () { return h(Gs2, { k: 'gdt' }); }], gsgdt2Err: ['Sửa đổi, bổ sung đơn GĐT – 2 nội dung quá ngắn', function () { return h(Gs2, { k: 'gdt', err: true }); }], gsgdt3: ['Sửa đổi, bổ sung đơn GĐT – 3 tài liệu', function () { return h(Gs3, { k: 'gdt' }); }], gsgdt4: ['Sửa đổi, bổ sung đơn GĐT – 4 xem lại và ký nộp', function () { return h(Gs4, { k: 'gdt' }); }], gsgdtOk: ['Sửa đổi, bổ sung đơn GĐT – đã gửi', function () { return h(GsOk, { k: 'gdt' }); }], grtt1: ['Rút đơn Tái thẩm – 1 đơn cần rút', function () { return h(Gr1, { k: 'tt' }); }], grtt2: ['Rút đơn Tái thẩm – 2 lý do và hệ quả', function () { return h(Gr2, { k: 'tt' }); }], grtt2Err: ['Rút đơn Tái thẩm – 2 chưa chọn lý do', function () { return h(Gr2, { k: 'tt', err: true }); }], grtt3: ['Rút đơn Tái thẩm – 3 xác nhận và ký gửi', function () { return h(Gr3, { k: 'tt' }); }], gstt1: ['Sửa đổi, bổ sung đơn Tái thẩm – 1 bản án và thông báo', function () { return h(Gs1, { k: 'tt' }); }], gstt2: ['Sửa đổi, bổ sung đơn Tái thẩm – 2 nội dung', function () { return h(Gs2, { k: 'tt' }); }], gstt2Err: ['Sửa đổi, bổ sung đơn Tái thẩm – 2 nội dung quá ngắn', function () { return h(Gs2, { k: 'tt', err: true }); }], gstt3: ['Sửa đổi, bổ sung đơn Tái thẩm – 3 tài liệu', function () { return h(Gs3, { k: 'tt' }); }], gstt4: ['Sửa đổi, bổ sung đơn Tái thẩm – 4 xem lại và ký nộp', function () { return h(Gs4, { k: 'tt' }); }], gsttOk: ['Sửa đổi, bổ sung đơn Tái thẩm – đã gửi', function () { return h(GsOk, { k: 'tt' }); }], grgdt1sua: ['Rút đơn GĐT – 1 khi đang có yêu cầu sửa đổi', function () { return h(Gr1, { k: 'gdt', sua: true }); }], grgdt2sua: ['Rút đơn GĐT – 2 hệ quả có yêu cầu sửa đổi đang mở', function () { return h(Gr2, { k: 'gdt', sua: true }); }], gdtDetailFix: ['Chi tiết đơn GĐT – Tòa án yêu cầu sửa đổi, bổ sung', function () { return h(GdtDetail, { sua: true }); }],
  /* v353 (13/11/2026): Quản lý đơn nhóm 4 – giám đốc thẩm, tái thẩm */
  gdtNhap: ['Chi tiết đơn GĐT – đơn đang lưu tạm', function () { return h(GdtDetail, { st: 'nhap' }); }], gdtTt: ['Chi tiết đơn tái thẩm', function () { return h(GdtDetail, { st: 'tn', tt: 1 }); }], gdtLai: ['Chi tiết đơn GĐT – xác nhận nộp thêm bản sửa đổi', function () { return h(GdtDetail, { st: 'suaLai', dlg: { title: 'Nộp thêm bản sửa đổi, bổ sung đơn?', desc: h(F, null, 'Bạn đã nộp bản sửa đổi, bổ sung đối với đơn ', h('span', { className: 'kcx-ma' }, 'TN-20261029-0020.'), ' Nộp thêm sẽ tạo một bản ghi mới gửi đến Tòa án, không làm thay đổi đơn ban đầu. Bạn\u00a0có\u00a0muốn\u00a0tiếp\u00a0tục\u00a0không?'), ok: 'Tiếp tục nộp thêm', go: 'gsgdt1' } }); }], gdtSuaHet: ['Chi tiết đơn GĐT – Bổ sung bị khóa (quá hạn)', function () { return h(GdtDetail, { st: 'suaHet' }); }], gdtTaiChinh: ['Chi tiết đơn GĐT – Nộp tiền, Đề nghị miễn, giảm án phí', function () { return h(GdtDetail, { st: 'taiChinh' }); }], gdtTn: ['Chi tiết đơn GĐT – đã tiếp nhận, chờ xử lý', function () { return h(GdtDetail, { st: 'tn' }); }], gdtVks: ['Chi tiết đơn GĐT – hồ sơ đang ở Viện kiểm sát', function () { return h(GdtDetail, { st: 'vks' }); }], gdtKn: ['Chi tiết đơn GĐT – đã kháng nghị', function () { return h(GdtDetail, { st: 'kn' }); }], gdtTraLai: ['Chi tiết đơn GĐT – Tòa án trả lại đơn, còn hạn khiếu nại', function () { return h(GdtDetail, { st: 'traLai' }); }], gdtTraLaiHet: ['Chi tiết đơn GĐT – Tòa án trả lại đơn, hết hạn khiếu nại', function () { return h(GdtDetail, { st: 'traLaiHet' }); }], gdtKo: ['Chi tiết đơn GĐT – đơn không được chấp nhận', function () { return h(GdtDetail, { st: 'ko' }); }], gdtRut: ['Chi tiết đơn GĐT – đã gửi yêu cầu rút đơn', function () { return h(GdtDetail, { st: 'rut' }); }], gdtTai: ['Chi tiết đơn GĐT – đang tải', function () { return h(GdtDetail, { loi: 'tai' }); }], gdtNotFound: ['Chi tiết đơn GĐT – không tìm thấy', function () { return h(GdtDetail, { loi: 'ko' }); }], gdtErr: ['Chi tiết đơn GĐT – lỗi tải', function () { return h(GdtDetail, { loi: 1 }); }], gsgdt1Sap: ['Sửa đổi, bổ sung đơn GĐT – 1 hạn còn ≤3 ngày', function () { return h(Gs1, { k: 'gdt', han: 'sap' }); }], gsgdt1Qua: ['Sửa đổi, bổ sung đơn GĐT – 1 quá hạn', function () { return h(Gs1, { k: 'gdt', han: 'qua' }); }], gsgdt1Vo: ['Sửa đổi, bổ sung đơn GĐT – 1 vô thời hạn', function () { return h(Gs1, { k: 'gdt', han: 'vo' }); }], gsgdt3Err: ['Sửa đổi, bổ sung đơn GĐT – 3 thiếu tên, loại tài liệu', function () { return h(Gs3, { k: 'gdt', err: 1 }); }], grgdtChan: ['Rút đơn GĐT – đơn đã có kết quả', GrChan], grgdt1nhap: ['Rút đơn GĐT – 1 nạp lại bản nháp', function () { return h(Gr1, { k: 'gdt', nhap: 1 }); }], aid: ['Trợ giúp pháp lý – tra cứu điểm', function () { return h(AidScr); }], aidNone: ['Trợ giúp pháp lý – không tìm thấy điểm', function () { return h(AidScr, { rong: true }); }], aidCond: ['Trợ giúp pháp lý – điều kiện miễn phí', function () { return h(AidScr, { tab: 'dk' }); }], aidCondNone: ['Trợ giúp pháp lý – không tìm thấy diện', function () { return h(AidScr, { tab: 'dk', q: 'abcxyz' }); }], aidCondErr: ['Trợ giúp pháp lý – lỗi tải diện', function () { return h(AidScr, { tab: 'dk', loi: true }); }], aidPoint: ['Chi tiết điểm trợ giúp', function () { return h(AidPoint); }], news: ['Tin tức', News], article: ['Nội dung bài viết', Article],
  guidesPortal: ['Hướng dẫn sử dụng Cổng', function () { return Guides('Hướng dẫn sử dụng Cổng', ['Tài liệu', 'Video']); }], guidePortal: ['Nội dung hướng dẫn', function () { return Guide('Nội dung hướng dẫn'); }],
  guidesProc: ['Hướng dẫn thủ tục', function () { return Guides('Hướng dẫn thủ tục', ['Bài hướng dẫn', 'Tra cứu Tòa án']); }], guideProc: ['Thông tin thủ tục', function () { return Guide('Thông tin thủ tục', 'Tra cứu Tòa án'); }],
  draftNoRep: ['Nộp đơn – tổ chức chưa có người đại diện (v323)', DraftNoRep],
  draftAsk: ['Nộp đơn – hỏi đơn soạn dở', DraftAsk], sub1Doi: ['Nộp đơn – bước 1, hỏi Đổi loại việc? (v324)', Sub1Doi], sub4Doi: ['Nộp đơn – bước 4, hỏi Đổi cách nhập nội dung đơn? (v324)', Sub4Doi], sub3Trung: ['Nộp đơn – bước 3, trùng đương sự (v325)', Sub3Trung], sub4Yc: ['Nộp đơn – bước 4, có yêu cầu + giá trị kê khai (v327)', Sub4Yc], sub6Lai: ['Nộp đơn – bước 6, xác nhận lại đơn đã có người ký (v328)', Sub6Lai], sub7Tc: ['Nộp đơn – bước 7, ký số của tổ chức (v330)', Sub7Tc], sub7TcBan: ['Nộp đơn – bước 7, tổ chức – hồ sơ đang có người ký (v330)', Sub7TcBan], sub7TcLoi: ['Nộp đơn – bước 7, tổ chức – không tải được tiến độ ký (v330)', Sub7TcLoi], draftLoad: ['Mở đơn nháp – đang tải (v332)', DraftLoad], draftLoadErr: ['Mở đơn nháp – không tải được (v332)', DraftLoadErr], sub1: ['Nộp đơn – bước 1, Loại đơn (đơn mới)', Sub1], sub1d: ['Nộp đơn – bước 1, đơn soạn dở', Sub1Draft], sub2: ['Nộp đơn – bước 2, Người khởi kiện', Sub2], sub3: ['Nộp đơn – bước 3, Người bị kiện', Sub3], sub4: ['Nộp đơn – bước 4, Nội dung', Sub4],
  sub5: ['Nộp đơn – bước 5, Tài liệu', Sub5], sub6: ['Nộp đơn – bước 6, Xem lại', Sub6], sub7: ['Nộp đơn – bước 7, Ký số', Sub7], signDialog: ['Nộp đơn – bước 7, bảng Ký số hồ sơ', SignDialog], success: ['Nộp đơn thành công', Success],
  /* 03/11/2026: Cấp trích lục, bản sao (4 bước) */
  tl1: ['Trích lục – bước 1, từ vụ án của tôi', function () { return h(Tl1); }], tl1k: ['Trích lục – bước 1, nhập thông tin bản án', function () { return h(Tl1, { tuKhai: true }); }],
  tl2: ['Trích lục – bước 2, loại và hình thức nhận', function () { return h(Tl2); }], tl2k: ['Trích lục – bước 2 (nhập thông tin bản án)', function () { return h(Tl2, { tuKhai: true }); }],
  tl3: ['Trích lục – bước 3, tư cách (xác minh tự động)', function () { return h(Tl3); }], tl3k: ['Trích lục – bước 3, tư cách (tự khai)', function () { return h(Tl3, { tuKhai: true }); }],
  tl4: ['Trích lục – bước 4, xem lại và gửi', function () { return h(Tl4); }], tlOk: ['Trích lục – đã gửi yêu cầu', function () { return h(TlOk); }],
  copyList: ['Theo dõi yêu cầu trích lục, bản sao', function () { return h(TlyList); }], copyListEmpty: ['Theo dõi trích lục – chưa có yêu cầu', function () { return h(TlyList, { rong: true }); }],
  copyDetail: ['Yêu cầu trích lục – đang giải quyết', function () { return h(TlyDetail, { k: 'dang' }); }], copyDetailSupp: ['Yêu cầu trích lục – yêu cầu bổ sung', function () { return h(TlyDetail, { k: 'bs' }); }], copyDetailFee: ['Yêu cầu bản sao – nghĩa vụ tài chính', function () { return h(TlyDetail, { k: 'nv' }); }],
  copyDetailDone: ['Yêu cầu bản sao – đã cấp', function () { return h(TlyDetail, { k: 'cap' }); }], copyDetailRejected: ['Yêu cầu trích lục – từ chối cấp', function () { return h(TlyDetail, { k: 'tc' }); }], copyDetailDraft: ['Yêu cầu bản sao – bản nháp', function () { return h(TlyDetail, { k: 'nhap' }); }], copyDraftDelete: ['Yêu cầu – xác nhận xóa nháp', function () { return h(TlyDetail, { k: 'nhap', xoa: true }); }],
  copySupp: ['Yêu cầu trích lục – nộp tài liệu bổ sung', function () { return h(TlySupp); }], copySuppLate: ['Yêu cầu trích lục – bổ sung quá hạn', function () { return h(TlySupp, { qua: true }); }], copyWithdraw: ['Yêu cầu – rút yêu cầu', function () { return h(TlyWithdraw); }],
  chooseTc: ['Chọn thủ tục – nhóm Tố cáo', function () { return h(ChooseKn, { nhom: 'tc' }); }]
};
/* 03/11/2026: các luồng khiếu nại, tố cáo, kiến nghị – màn có hook chạy qua KScr */
[['khc', 'Khiếu nại hành chính'], ['ktc', 'Tố cáo'], ['kpa', 'Kiến nghị, phản ánh']].forEach(function (x) {
  var k = x[0], st = knhSteps(k), fs = [Knh1, Knh2, Knh3, Knh4, Knh5];
  fs.forEach(function (f, i) { SCR[k + (i + 1)] = [x[1] + ' – bước ' + (i + 1) + ', ' + st[i], function () { return h(KScr, { f: f, k: k }); }]; });
  SCR[k + 'Ok'] = [x[1] + ' – đã gửi đơn', function () { return h(KScr, { f: KnhOk, k: k }); }];  /* v705 (duyệt 01-12): đơn đã ký số – bước 1–4 chỉ xem, bước 5 đã ký */
  fs.forEach(function (f, i) { SCR[k + (i + 1) + 'Ky'] = [x[1] + ' – bước ' + (i + 1) + ', đơn đã ký số' + (i < 4 ? ' – chỉ xem' : ''), function () { return h(KScr, { f: f, k: k, o: { ky: true } }); }]; });
});
[['kqd', 'Quyết định tố tụng'], ['khv', 'Hành vi người tiến hành tố tụng'], ['ktv', 'Tố cáo trong vụ án']].forEach(function (x) {
  var k = x[0], st = knvSteps(k), fs = [Knv1, Knv2, Knv3, Knv4];
  fs.forEach(function (f, i) { SCR[k + (i + 1)] = [x[1] + ' – bước ' + (i + 1) + ', ' + st[i], function () { return h(KScr, { f: f, k: k }); }]; });
});
/* v185: biến thể theo web – lần hai (L), không gắn vụ án (Kg), mở từ Hộp thư (1Tong), chưa có vụ án (1Empty), hết thời hiệu (1Het) */
[['kqd', 'Quyết định tố tụng', ['L']], ['khv', 'Hành vi người tiến hành tố tụng', ['L', 'Kg']], ['ktv', 'Tố cáo trong vụ án', ['L', 'Kg']]].forEach(function (x) {
  var k = x[0], st = knvSteps(k), fs = [Knv1, Knv2, Knv3, Knv4];
  x[2].forEach(function (sf) {
    var o = sf === 'L' ? { lan2: true } : { kg: true }, nm = sf === 'L' ? (k === 'ktv' ? 'tố cáo lần hai' : 'khiếu nại lần hai') : 'không gắn vụ án';
    fs.forEach(function (f, i) { SCR[k + (i + 1) + sf] = [x[1] + ' (' + nm + ') – bước ' + (i + 1) + ', ' + st[i], function () { return h(KScr, { f: f, k: k, o: o }); }]; });
  });
});
SCR.kqd1Tong = ['Quyết định tố tụng – bước 1, mở từ Hộp thư tống đạt', function () { return h(KScr, { f: Knv1, k: 'kqd', o: { tong: true } }); }];
/* v400 */ SCR.kqd1Doi = ['Quyết định tố tụng – bước 1, bảng chọn đơn hoặc vụ án', function () { return h(KScr, { f: Knv1, k: 'kqd', o: { doi: true } }); }];
SCR.kqd1Vb = ['Quyết định tố tụng – bước 1, bảng chọn quyết định, văn bản', function () { return h(KScr, { f: Knv1, k: 'kqd', o: { vbMo: true } }); }]; /* v403 */
/* v411: bỏ màn kqd1Kc (nhóm văn bản không chọn được) */
SCR.kqd1Sap = ['Quyết định tố tụng – bước 1, văn bản sắp hết thời hiệu', function () { return h(KScr, { f: Knv1, k: 'kqd', o: { sap: true } }); }];
SCR.kqd1Don = ['Quyết định tố tụng – bước 1, khiếu nại việc trả lại đơn', function () { return h(KScr, { f: Knv1, k: 'kqd', o: { don: true } }); }];
SCR.kqd3Don = ['Quyết định tố tụng – bước 3, khiếu nại việc trả lại đơn', function () { return h(KScr, { f: Knv3, k: 'kqd', o: { don: true } }); }];
SCR.kqd4Don = ['Quyết định tố tụng – bước 4, khiếu nại việc trả lại đơn', function () { return h(KScr, { f: Knv4, k: 'kqd', o: { don: true } }); }];
SCR.kqd1Loi = ['Quyết định tố tụng – bước 1, lỗi tải danh sách', function () { return h(KScr, { f: Knv1, k: 'kqd', o: { loi: true } }); }];
SCR.kqdNhapLoi = ['Quyết định tố tụng – không mở được bản nháp', KqdNhapLoi];
SCR.kqd1Empty = ['Quyết định tố tụng – bước 1, chưa có văn bản còn hạn', function () { return h(KScr, { f: Knv1, k: 'kqd', o: { rong: true } }); }];
SCR.khv1Doi = ['Hành vi người tiến hành tố tụng – bước 1, bảng chọn vụ án liên quan', function () { return h(KScr, { f: Knv1, k: 'khv', o: { vaMo: true } }); }]; /* v412 */
SCR.ktv1Doi = ['Tố cáo trong vụ án – bước 1, bảng chọn vụ án liên quan', function () { return h(KScr, { f: Knv1, k: 'ktv', o: { vaMo: true } }); }];
SCR.complaintTtL2 = ['Hồ sơ tố tụng – hồ sơ khiếu nại lần hai', function () { return h(KnTtDetail3, { l2: true }); }]; /* v444 */
SCR.complaintDetailTt = ['Khiếu nại HC – tab Tiến trình giải quyết', function () { return h(KnHcDetail, { tab0: 'tt' }); }]; /* v446 */
SCR.complaintDetailLoi = ['Khiếu nại HC – gửi không thành công', function () { return h(KnHcDetail, { grp: ['Gửi không thành công', 'danger'] }); }]; /* v452 */
SCR.withdrawLoi = ['Rút đơn – bấm gửi khi chưa nhập lý do, chưa ký', function () { return h(KnRut2, { tr: true }); }]; /* v453 */
SCR.withdrawOrg = ['Rút đơn – tài khoản tổ chức', function () { return h(KnRut2, { org: true }); }];
/* v458: soạn đơn tố cáo tiếp */ (function () { var st = knhSteps('ktc'); [Knh1, Knh2, Knh3, Knh4, Knh5].forEach(function (f, i) { SCR['ktc' + (i + 1) + 'T'] = ['Tố cáo tiếp – bước ' + (i + 1) + ', ' + st[i], function () { return h(KScr, { f: f, k: 'ktc', o: { tiep: true } }); }]; }); })();
SCR.complaintsTtL2Gui = ['Khiếu nại tố tụng – có hồ sơ lần hai đã gửi', function () { return h(KnHome, { tab: 'tt', l2Gui: true }); }]; /* v461 */
SCR.khv1Het = ['Hành vi người tiến hành tố tụng – bước 1, hết thời hiệu', function () { return h(KScr, { f: Knv1, k: 'khv', o: { het: true } }); }];
/* v186: Đăng ký người bảo vệ (web /dang-ky-nguoi-bao-ve) – d: đương sự đăng ký cho mình, n: người bảo vệ tự đăng ký */
SCR.defenders = ['Đăng ký người bảo vệ – danh sách', function () { return h(BvList); }];
SCR.defendersEmpty = ['Đăng ký người bảo vệ – chưa có đăng ký', function () { return h(BvList, { rong: true }); }];
SCR.defendersCatBot = ['Đăng ký người bảo vệ – danh sách quá 1.000 đăng ký', function () { return h(BvList, { catBot: true }); }]; /* v699 */
[['d', 'đương sự đăng ký'], ['n', 'người bảo vệ tự đăng ký']].forEach(function (x) {
  var r = x[0], fs = [Bv1, Bv2, Bv3, Bv4, Bv5];
  fs.forEach(function (f, i) { SCR['bv' + r + (i + 1)] = ['Đăng ký người bảo vệ (' + x[1] + ') – bước ' + (i + 1) + ', ' + BV_STEPS[r][i], function () { return h(f, { r: r }); }]; });
});
SCR.bvd1Err = ['Đăng ký người bảo vệ (đương sự) – bước 1, chưa chọn đơn/vụ án', function () { return h(Bv1, { r: 'd', err: true }); }];
SCR.bvd2Xt = ['Đăng ký người bảo vệ (đương sự) – bước 2, đã xác thực người bảo vệ', function () { return h(Bv2, { r: 'd', xt: true }); }];
SCR.bvd2Err = ['Đăng ký người bảo vệ (đương sự) – bước 2, chưa xác thực', function () { return h(Bv2, { r: 'd', err: true }); }];
SCR.bvn1Empty = ['Đăng ký người bảo vệ (người bảo vệ) – bước 1, chưa nhập định danh', function () { return h(Bv1, { r: 'n', rong: true }); }];
SCR.bvn2Err = ['Đăng ký người bảo vệ (người bảo vệ) – bước 2, lỗi nhập liệu', function () { return h(Bv2, { r: 'n', err: true }); }];
SCR.bvn2Ld = ['Đăng ký người bảo vệ (người bảo vệ) – bước 2, tư cách Đại diện lao động', function () { return h(Bv2, { r: 'n', tc: 'DAI_DIEN_LAO_DONG' }); }];
SCR.bvd4Nhap = ['Đăng ký người bảo vệ – bản nháp, bước 4 Xem lại', function () { return h(Bv4, { r: 'd', nhap: true }); }];
SCR.bvd5KyLai = ['Đăng ký người bảo vệ – bước 5, cần ký lại', function () { return h(Bv5, { r: 'd', kyLai: true }); }];
SCR.bvOk = ['Đăng ký người bảo vệ – nộp thành công', BvOk];
SCR.defenderView = ['Đăng ký người bảo vệ – xem (đã gửi)', function () { return h(BvXem, { tt: 'DA_GUI' }); }];
SCR.defenderViewOk = ['Đăng ký người bảo vệ – xem (chấp nhận)', function () { return h(BvXem, { tt: 'CHAP_NHAN' }); }];
SCR.defenderViewNo = ['Đăng ký người bảo vệ – xem (từ chối)', function () { return h(BvXem, { tt: 'TU_CHOI' }); }];
SCR.defenderPreview = ['Đăng ký người bảo vệ – xem đăng ký (bước ký số)', BvPreview];
/* v202: danh sách đơn theo loại – chọn từ dòng mở rộng ở Theo dõi vụ án, vụ việc */
QD_KIND.forEach(function (k) { SCR['appK_' + k[0]] = ['Danh sách đơn – ' + k[1], function () { return h(QdList, { kind: k[0], kv: 'C', hv: 'A' }); }]; });
SCR.kvaOk = ['Khiếu nại trong vụ án – đã gửi đơn', function () { return h(KvaOk); }];
SCR.kqd2Don = ['Quyết định tố tụng – bước 2, khiếu nại việc trả lại đơn', function () { return h(KScr, { f: Knv2, k: 'kqd', o: { don: true } }); }]; /* v400 */
SCR.kvaOkDon = ['Khiếu nại việc trả lại đơn – đã gửi đơn', function () { return h(KvaOk, { don: true }); }];
SCR.kvaOkTc = ['Tố cáo trong vụ án – đã gửi đơn', function () { return h(KvaOk, { tc: true }); }];
SCR.kvaOkL = ['Khiếu nại lần hai – đã gửi đơn', function () { return h(KvaOk, { lan2: true }); }];
SCR.kvaOkLTc = ['Tố cáo lần hai – đã gửi đơn', function () { return h(KvaOk, { lan2: true, tc: true }); }];
SCR.kvaOkErr = ['Khiếu nại, tố cáo trong vụ án – đã lưu, gửi lỗi', function () { return h(KvaOk, { loi: true }); }];
var KN_IDS = ['khc', 'ktc', 'kpa'].reduce(function (a, k) { return a.concat([1, 2, 3, 4, 5].map(function (n) { return k + n; })); }, []).concat(['kqd', 'khv', 'ktv'].reduce(function (a, k) { return a.concat([1, 2, 3, 4].map(function (n) { return k + n; })); }, []));
var KNV_IDS = [['kqd', ['L']], ['khv', ['L', 'Kg']], ['ktv', ['L', 'Kg']]].reduce(function (a, x) { x[1].forEach(function (sf) { [1, 2, 3, 4].forEach(function (n) { a.push(x[0] + n + sf); }); }); return a; }, []);
/* 04/11/2026 (v205): nhóm màn soạn đơn theo danh sách đích khi Lưu nháp */
var NHAP_KK = ['sub1', 'sub1d', 'sub2', 'sub3', 'sub4', 'sub5', 'sub6', 'sub7', 'mg1', 'mg2', 'mg3', 'mg4', 'rd1', 'rd2', 'rd3', 'sd1', 'sd2', 'sd3', 'sd4', 'tr1', 'tr2', 'tr3', 'tr4', 'tr5', 'bp1', 'bp2', 'bp3', 'bp4', 'kr1', 'kr2', 'kr3', 'kr4'].join('|');
var NHAP_GDT = ['grgdt', 'gsgdt', 'grtt', 'gstt'].reduce(function (a, k) { return a.concat([k + 1, k + 2, k + '2Err', k + 3, k + 4]); }, ['grgdt1sua', 'grgdt2sua']).concat(['gx', 'tx'].reduce(function (a, k) { return a.concat([k + 1, k + '1Manual', k + '1Fixed', k + '1Empty', k + 2, k + '2Err', k + 3, k + '3Err', k + 4, k + 5, k + 'Again']); }, [])).join('|');
var NHAP_PT = ['px', 'yx'].reduce(function (a, k) { return a.concat([k + 1, k + '1Fee', k + 2, k + 3, k + '3Err', k + 4, k + '4Err', k + 5, k + 6]); }, []).concat(['pyk', 'yyk'].reduce(function (a, k) { return a.concat([k + 1, k + 2, k + '2Err', k + 3, k + 4]); }, [])).join('|');
var NHAP_KNHC = KN_IDS.filter(function (x) { return /^(khc|ktc|kpa)/.test(x); }).join('|');
var WZ_IDS = ['tl1', 'tl1k', 'tl2', 'tl2k', 'tl3', 'tl3k', 'tl4'].concat(KN_IDS, KNV_IDS, ['kqd1Tong', 'kqd1Empty', 'khv1Het']);
var NHAP_KNTT = KN_IDS.filter(function (x) { return /^(kqd|khv|ktv)/.test(x); }).concat(KNV_IDS, ['kqd1Tong', 'kqd1Empty', 'khv1Het']).join('|');
Object.keys(SHEETS).forEach(function (k) { SCR['sh:' + k] = [SHEETS[k][0] + ' (bảng chọn)', null]; });
var TABS = { home: 1, records: 1, inbox: 1, personal: 1 };
var GROUPS2 = [
  ['Khởi động', ['splash', 'login', 'dkCn', 'dkCnLoi', 'dkCnTonTai', 'dkCnThoat', 'dkTc', 'dkTcLoi', 'dkTcTonTai', 'dkNdd', 'dkNddXm', 'dkNddLoi', 'dkMk', 'dkMkLoi', 'dkMkTc', 'dk2Lop', 'dk2LopMa', 'dk2LopTc', 'dkCk', 'dkCkLoi', 'dkCkTc', 'dkOk']],
  ['Đơn liên quan (từ Chi tiết đơn)', ['mg1', 'mg2', 'mg3', 'mg4', 'mgLate', 'mgDenied', 'rd1', 'rd2', 'rd3', 'rdOk', 'rdAgain', 'sd1', 'sd2', 'sd3', 'sd4', 'sdOk', 'sdNone', 'tr1', 'tr2', 'tr3', 'tr4', 'tr5', 'trOk', 'bp1', 'bp2', 'bp3', 'bp4', 'bpOk', 'bpNone', 'sg0', 'sg0Rong', 'sg1', 'sg2', 'sg3', 'sg4', 'sg5', 'sg6', 'sgOk']],
  ['Trang chủ', ['home', 'services2', 'tasks', 'homeAll', 'notifications', 'notificationsUnread', 'notificationsOld', 'notificationsSearch', 'notificationsEmpty', 'notiFilter', 'notiSettings', 'notiSettingsWarn']],
  ['Lịch', ['calPersonal', 'calList', 'calEmpty', 'calEvent', 'calDue', 'calDueClash', 'calPast', 'calRemind', 'hearingDetail', 'hearingDetailDone', 'hearingDetailPost', 'hearingHistory', 'hearingRules', 'attendReply', 'attendAbsent', 'attendAbsentErr', 'waitingRoom', 'waitingRoomErr']],
  ['Theo dõi vụ án, vụ việc', ['records'].concat(QD_KIND.map(function (k) { return 'appK_' + k[0]; }), ['applications', 'applicationsGdt', 'applicationsEmpty', 'appConfirmMore', 'sh:application-list', 'appDetail', 'appDetailSign', 'appDetailSignReady', 'appDetailAccepted', 'appDetailFee', 'appDetailFeeLate', 'appDetailReturned', 'bs1', 'bs2', 'bs4', 'bsOk', 'bsAgain', 'appLaiSd', 'appLaiTr', 'appLaiBp', 'appKn', 'appKnHet', 'appBsHet', 'appBsDaNop', 'applicationsPtEmpty', 'applicationsErr', 'appDetailErr', 'appDetailNotFound', 'appTabErrDs', 'appTabErrTl', 'appTabErrVb', 'appDetailNdNhap', 'appDetailNdFile', 'appealDetail', 'appealSua', 'appealLai', 'appealQuaHan', 'appealTamUng', 'appealTamUngHet', 'appealDxl', 'appealThuLy', 'appealTraLai', 'appealRut', 'appealNhap', 'appealKy', 'appealTai', 'appealNotFound', 'appealErr', 'kct1', 'kct2', 'kct2err', 'kct2rmp', 'kct2rmpErr', 'kct2rtb', 'kct3', 'kct3rmp', 'kct3rtb', 'kctOk', 'kctOkrmp', 'kctOkrtb', 'gdtDetail', 'gdtNhap', 'gdtTt', 'gdtLai', 'gdtSuaHet', 'gdtTaiChinh', 'gdtTn', 'gdtVks', 'gdtKn', 'gdtTraLai', 'gdtTraLaiHet', 'gdtKo', 'gdtRut', 'gdtTai', 'gdtNotFound', 'gdtErr', 'gsgdt1Sap', 'gsgdt1Qua', 'gsgdt1Vo', 'gsgdt3Err', 'grgdtChan', 'grgdt1nhap', 'ptDetail', 'ptDetailReturned', 'ycDetail', 'ycBs', 'ycRut', 'ycDetailReturned', 'ptTn', 'ptLaiTd', 'ycLaiTd', 'ptKnChan', 'ycKnChan', 'ptTai', 'ptChoRut', 'ptBs', 'ptBsHet', 'ptAu', 'ptAuHet', 'ptKy', 'ptTraHet', 'ptVaoVA', 'ptLaiBs', 'ptRutChan', 'ptNotFound', 'ptErr', 'ybs1', 'ybs2', 'ybs3', 'ybs4', 'ybsOk', 'pbs2err', 'prd1', 'prd2', 'prd2err', 'prd3', 'prdOk', 'prdVA1', 'prdVA2', 'prdVA3', 'prdVAOk', 'yrd1', 'yrd2', 'yrd3', 'yrdOk', 'yrdVA1', 'yrdVA2', 'yrdVA3', 'yrdVAOk', 'ptd1', 'ptd1khoa', 'ptd2', 'ptd2err', 'ptdR2', 'ptdR3', 'ptdR4', 'ptdR5', 'ptdROk', 'ptd3', 'ptd4', 'ptd5', 'ptdOk', 'ytd1', 'ytd2', 'ytdR2', 'ytdR3', 'ytdR4', 'ytdR5', 'ytdROk', 'ytd3', 'ytd4', 'ytd5', 'ytdOk', 'pkn1', 'pkn2', 'pkn3', 'pknOk', 'pknChan', 'ykn1', 'ykn2', 'ykn3', 'yknOk', 'mediation', 'mediationEmpty', 'mediationDetail', 'mediationDone', 'hgLich', 'hgLichTuyen', 'hgLichTt', 'hgLichThieu', 'hgReply', 'hgReply2', 'hgReplyNo', 'hgReplyDt2', 'hgReplyView', 'hgReplyViewNo', 'hgReplyViewDt', 'hgReplyViewNhieu', 'hgChange', 'hgChange2', 'hgChangeDt2', 'hgChangeView', 'hgChangeViewKhong', 'hgChangeViewDt', 'hgDelay', 'hgDelayView', 'hgDelay2', 'hgDelayDt2', 'hgDelayViewKhong', 'hgDelayViewMoi', 'hgDelayViewDt', 'hgReview', 'mediationErr', 'mediationTai', 'mediationKhong', 'mediationTbTai', 'mediationCd', 'mediationDtPhien', 'mediationHoan', 'mediationGiu', 'mediationTl', 'mediationTra', 'mediationCtTai', 'mediationChuaTt', 'mediationErrMa', 'mediationErrTai', 'mediationNotFound', 'mediationTbEmpty', 'mediationTbErr', 'mediationTtEmpty', 'mediationHet', 'mediationPhien', 'mediationPhienNoLink', 'hgDelayNoPhien', 'mediationDetailDt', 'hgReplyDt', 'hgChangeDt', 'hgDelayDt', 'sh:mediation', 'evidence1', 'evidence2', 'evidence2err', 'evidence3', 'evidenceOk', 'cases', 'caseDetail', 'casesEmpty', 'caseDetailPaused', 'caseDetailReview', 'caseCopy', 'caseCopyCourt', 'caseCopyOk', 'proceedings', 'proceedingDetail', 'finance', 'financeDone', 'financeEmpty', 'financeErr', 'financeDetail', 'financeDetailReduced', 'financeDetailUnknown', 'financeDetailProxy', 'financeDetailPaid', 'financeDetailExempt', 'financePay', 'financePayOpen', 'financePayClosed'])],
  ['Hộp thư tống đạt', ['inbox', 'mailDetail', 'attachment', 'attachmentErr', 'inboxErr', 'mailDetailErr', 'mailDetailGiu', 'mailDetailNoFile', 'mailDetailThay', 'mailDetailViec', 'mailDetailViecHet', 'mailCtaBs', 'mailCtaAp', 'mailCtaTt', 'mailCtaKq', 'mailCtaNoHs']],
  ['Cá nhân', ['personal', 'account', 'accountSua', 'accountOtp', 'accountQr', 'accountMaDp', 'account2faBat', 'account2faBatMa', 'accountDaBat', 'accountSapHet', 'accountOrg', 'accountOrgThem', /* v290: bỏ contact, verify, review khỏi luồng */ 'commit', 'commitNone', 'commitOk', 'commitRegs', 'commitForm', 'commitFormNew', 'sign', 'signNone', 'signErr', 'signDelDef', 'signDelCert', 'signHist', 'signHistOpen', 'signHistEmpty', 'signHistBad', 'cert', 'certCa', 'signFile', 'method', 'methodEmpty', 'methodNone', 'methodErr', 'ptSus1', 'ptSus2', 'ptSus3', 'ptSusOk', 'ptSusNow', 'ptCan1', 'ptCan2', 'ptCan3', 'ptCanOk', 'ptCanNow', 'password', 'faq', 'faqNhom', 'answer', 'faqHelped', 'faqFbForm', 'faqFbDone', 'faqGuest', 'faqNone', 'faqErr', 'faqMine', 'faqMineEmpty', 'ratings', 'rating', 'ratingOk', 'ratingsEmpty', 'ratingsSent', 'ratingsPortal', 'ratingsPortalDone', 'ratingsPortalEdit', 'ratingsPublic', 'ratingsPublicNone', 'ratingsGuest', 'ratingsErr', 'ratingErrDa', 'ratingErrHet', 'ratingErrHs', 'ratingsPortalDaCo', 'ratingsPortalDong', 'ratingsPublicLow']],
  ['Giám đốc thẩm, tái thẩm', ['grgdt1', 'grgdt2', 'grgdt2Err', 'grgdt3', 'gsgdt1', 'gsgdt2', 'gsgdt2Err', 'gsgdt3', 'gsgdt4', 'gsgdtOk', 'grtt1', 'grtt2', 'grtt2Err', 'grtt3', 'gstt1', 'gstt2', 'gstt2Err', 'gstt3', 'gstt4', 'gsttOk', 'grgdt1sua', 'grgdt2sua', 'gdtDetailFix', 'gx1', 'gx1Bang', 'gx1Trong', 'gx1Loi', 'gx1Nay', 'gx1Qua', 'gx1Vo', 'gx1Manual', 'gx1ManDu', 'gx1ManErr', 'gx1ManNgan', 'gx1Trung', 'gx1TrungLoi', 'gx1Fixed', 'gx1Empty', 'gx1FixEmpty', 'gxNhap', 'gx2', 'gx2Trong', 'gx2Err', 'gx2Hc', 'gx3', 'gx3Trong', 'gx3Err', 'gx3Hc', 'gx4', 'gx4Trong', 'gx4Tay', 'gx4Du', 'gx4Err', 'gx5', 'gx5Ky', 'gx5Qua', 'gx5Tay', 'gxOk', 'gxAgain', 'tx1', 'tx1Bang', 'tx1Trong', 'tx1Loi', 'tx1Manual', 'tx1ManDu', 'tx1ManErr', 'tx1ManNgan', 'tx1Trung', 'tx1Fixed', 'tx1Empty', 'tx1FixEmpty', 'txNhap', 'tx2', 'tx2Trong', 'tx2Bang', 'tx2Nay', 'tx2Qua', 'tx2Err', 'tx2Hc', 'tx3', 'tx3Trong', 'tx3Err', 'tx3Hc', 'tx4', 'tx4Trong', 'tx4Tay', 'tx4Du', 'tx4Err', 'tx5', 'tx5Ky', 'tx5Qua', 'tx5Tay', 'txOk', 'txAgain']],
  ['Phản tố, yêu cầu độc lập', ['px1', 'px1Fee', 'px2', 'px3', 'px3Err', 'px4', 'px4Err', 'px5', 'px6', 'pxOk', 'pxStage', 'pxNoRight', 'pxJudged', 'pxLate', 'yx1', 'yx1Fee', 'yx2', 'yx3', 'yx3Err', 'yx4', 'yx4Err', 'yx5', 'yx6', 'yxOk', 'yxStage', 'yxNoRight', 'yxJudged', 'yxLate', 'pyk1', 'pyk2', 'pyk2Err', 'pyk3', 'pyk4', 'pykOk', 'pykAgain', 'yyk1', 'yyk2', 'yyk2Err', 'yyk3', 'yyk4', 'yykOk', 'yykAgain', 'caseDetailDefendant', 'caseDetailRelated', 'caseDetailPending']],
  ['Đăng ký người bảo vệ', ['defenders', 'defendersCatBot', 'defendersEmpty', 'bvd1', 'bvd1Err', 'bvd2', 'bvd2Xt', 'bvd2Err', 'bvd3', 'bvd4', 'bvd4Nhap', 'bvd5', 'bvd5KyLai', 'bvn1', 'bvn1Empty', 'bvn2', 'bvn2Err', 'bvn2Ld', 'bvn3', 'bvn4', 'bvn5', 'bvOk', 'defenderView', 'defenderViewOk', 'defenderViewNo', 'defenderPreview']],
  ['Dịch vụ', ['complaints', 'complaintsTt', 'complaintsEmpty', 'complaintsDraftDel', 'choose', 'chooseTc', 'complaintDetail', 'complaintDetailTt', 'complaintDetailLoi', 'complaintDetailTc', 'complaintDetailRut', 'complaintTt', 'complaintTtDone', 'complaintTtL2', 'withdraw', 'withdrawTc', 'withdrawConfirm', 'withdrawLoi', 'withdrawOrg', 'knSecond', 'knSecondTt', 'knNext', 'knOpinion', 'kr1', 'kr2', 'kr3', 'kr4', 'krOk', 'aid', 'aidNone', 'aidCond', 'aidCondNone', 'aidCondErr', 'aidPoint', 'news', 'article', 'guidesPortal', 'guidePortal', 'guidesProc', 'guideProc']],
  ['Cấp trích lục, bản sao', ['tl1', 'tl1k', 'tl2', 'tl2k', 'tl3', 'tl3k', 'tl4', 'tlOk', 'copyList', 'copyListEmpty', 'copyDetail', 'copyDetailSupp', 'copyDetailFee', 'copyDetailDone', 'copyDetailRejected', 'copyDetailDraft', 'copyDraftDelete', 'copySupp', 'copySuppLate', 'copyWithdraw']],
  ['Khiếu nại, tố cáo – soạn đơn', KN_IDS.concat(['khcOk', 'ktcOk', 'kpaOk', 'kvaOk'])],
  ['Khiếu nại, tố cáo trong vụ án – lần hai, không gắn vụ án, trạng thái', ['kqd1Doi', 'kqd1Vb', 'kqd1Sap', 'kqd1Don', 'kqd2Don', 'kqd3Don', 'kqd4Don', 'kvaOkDon', 'kqd1Loi', 'kqdNhapLoi', 'kqd1Tong', 'kqd1Empty', 'khv1Het', 'khv1Doi', 'ktv1Doi'].concat(KNV_IDS, ['kvaOkTc', 'kvaOkL', 'kvaOkLTc', 'kvaOkErr'])],
  ['Vụ án – Đơn yêu cầu khác, ý kiến về đơn khởi kiện (v397)', ['dyc1', 'dyc1_gd', 'dyc1_bs', 'dyc2_hoan', 'dyc2_bs', 'dyc2_tt', 'dyc2_xt', 'dyc2_tl', 'dyc2_gd', 'dyc2_thtt', 'dyc2_tdc', 'dycCp', 'dyc3', 'dyc3g', 'dyc4', 'dyc4g', 'dycOk', 'nyyk1', 'nyyk2', 'nyyk3', 'nyyk4', 'nyykOk', 'kkyk1', 'kkyk2', 'kkyk3', 'kkyk4', 'kkykOk', 'ndyk1', 'ndyk2', 'ndyk3', 'ndyk4', 'ndykOk']],
  ['Văn bản phát sinh đơn phá sản, phục hồi (v395)', ['psDonDetail', 'psDonDetailDs', 'ps05_1Khoa', 'psLoiLoai', 'psLoiDon', 'ps03_1', 'ps03_2', 'ps03_3', 'ps03_4', 'ps04_1', 'ps04_2', 'ps04_3', 'ps04_4', 'ps05_1', 'ps05_2', 'ps05_3', 'ps05_4', 'ps06_1', 'ps06_2', 'ps06_3', 'ps06_4', 'ps03Ok', 'ps04Ok', 'ps05Ok', 'ps06Ok']],
  ['Hành động theo trạng thái (v207)', ['kc1', 'kc2', 'kc3', 'kc4', 'kc5', 'kcOk', 'kcq1', 'kcq2', 'kcq3', 'kcq4', 'kcq5', 'kcd1', 'kcd2', 'kcd3', 'kcd4', 'kcd5', 'kcs1', 'kcs2', 'kcs3', 'kcs4', 'kcsOk', 'kqh1', 'kqh2', 'kqh3', 'kqh4', 'kqhOk', 'ykc1', 'ykc2', 'ykc3', 'ykc4', 'ykcOk', 'cc1', 'cc2', 'cc3', 'ccOk', 'bpt1', 'bpt2', 'bpt3', 'bpt4', 'bptOk', 'bph1', 'bph2', 'bph3', 'bph4', 'bphOk', 'pbs1', 'pbs2', 'pbs3', 'pbs4', 'pbsOk', 'caseDetailHoan']],
  ['Nộp đơn khởi kiện', ['draftNoRep', 'draftAsk', 'draftLoad', 'draftLoadErr', 'sub1', 'sub1d', 'sub1Doi', 'sub2', 'sub3', 'sub3Trung', 'sub4', 'sub4Doi', 'sub4Yc', 'sub5', 'sub6', 'sub6Lai', 'sub7', 'sub7Tc', 'sub7TcBan', 'sub7TcLoi', 'signDialog', 'success']]];
/* màn nền khi nhảy thẳng tới một màn từ danh sách */
var BASE = { dkCn: 'login', dkCnLoi: 'login', dkCnTonTai: 'login', dkTc: 'login', dkTcLoi: 'login', dkTcTonTai: 'login', dkNdd: 'dkTc', dkNddXm: 'dkTc', dkNddLoi: 'dkTc', dkMk: 'dkCn', dkMkLoi: 'dkCn', dkMkTc: 'dkNdd', dk2Lop: 'dkMk', dk2LopMa: 'dkMk', dk2LopTc: 'dkMkTc', dkCk: 'dk2Lop', dkCkLoi: 'dk2Lop', dkCkTc: 'dk2LopTc', dkOk: 'login', /* v662 */ gdtNhap: 'applicationsGdt', gdtTt: 'applicationsGdt', gdtLai: 'applicationsGdt', gdtSuaHet: 'applicationsGdt', gdtTaiChinh: 'applicationsGdt', gdtTn: 'applicationsGdt', gdtVks: 'applicationsGdt', gdtKn: 'applicationsGdt', gdtTraLai: 'applicationsGdt', gdtTraLaiHet: 'applicationsGdt', gdtKo: 'applicationsGdt', gdtRut: 'applicationsGdt', gdtTai: 'applicationsGdt', gdtNotFound: 'applicationsGdt', gdtErr: 'applicationsGdt', gsgdt1Sap: 'gdtDetailFix', gsgdt1Qua: 'gdtDetailFix', gsgdt1Vo: 'gdtDetailFix', gsgdt3Err: 'gsgdt2', grgdtChan: 'gdtDetail', grgdt1nhap: 'gdtDetail', appealSua: 'applications', appealLai: 'applications', appealQuaHan: 'applications', appealTamUng: 'applications', appealTamUngHet: 'applications', appealDxl: 'applications', appealThuLy: 'applications', appealTraLai: 'applications', appealRut: 'applications', appealTai: 'applications', appealNhap: 'applications', appealKy: 'applications', appealNotFound: 'applications', appealErr: 'applications', kct1: 'appealDetail', kct2: 'kct1', kct2err: 'kct1', kct2rmpErr: 'kct1', kct2rmp: 'kct1', kct2rtb: 'kct1', kct3: 'kct2', kct3rmp: 'kct2rmp', kct3rtb: 'kct2rtb', kctOk: 'appealDetail', kctOkrmp: 'appealDetail', kctOkrtb: 'appealDetail', ycDetail: 'applications', ycDetailReturned: 'applications', ptChoRut: 'applications', ptBs: 'applications', ptBsHet: 'applications', ptAu: 'applications', ptAuHet: 'applications', ptKy: 'applications', ptTraHet: 'applications', ptVaoVA: 'applications', ptLaiBs: 'applications', ptRutChan: 'applications', ptNotFound: 'applications', ptErr: 'applications', ycBs: 'applications', ycRut: 'applications', ptTn: 'applications', ptLaiTd: 'applications', ycLaiTd: 'applications', ptKnChan: 'applications', ycKnChan: 'applications', ptTai: 'applications', ybs1: 'ycBs', ybs2: 'ybs1', ybs3: 'ybs2', ybs4: 'ybs3', ybsOk: 'ycDetail', pbs2err: 'pbs1', prd1: 'ptDetail', prd2: 'prd1', prd2err: 'prd1', prd3: 'prd2', prdOk: 'ptDetail', prdVA1: 'ptVaoVA', prdVA2: 'prdVA1', prdVA3: 'prdVA2', prdVAOk: 'ptVaoVA', yrd1: 'ycDetail', yrd2: 'yrd1', yrd3: 'yrd2', yrdOk: 'ycDetail', yrdVA1: 'ycDetail', yrdVA2: 'yrdVA1', yrdVA3: 'yrdVA2', yrdVAOk: 'ycDetail', ptd1: 'ptDetail', ptd1khoa: 'ptDetail', ptd2: 'ptd1', ptd2err: 'ptd1', ptdR2: 'ptd1', ptdR3: 'ptdR2', ptdR4: 'ptdR3', ptdR5: 'ptdR4', ptdROk: 'ptDetail', ptd3: 'ptd2', ptd4: 'ptd3', ptd5: 'ptd4', ptdOk: 'ptDetail', ytd1: 'ycDetail', ytd2: 'ytd1', ytdR2: 'ytd1', ytdR3: 'ytdR2', ytdR4: 'ytdR3', ytdR5: 'ytdR4', ytdROk: 'ycDetail', ytd3: 'ytd2', ytd4: 'ytd3', ytd5: 'ytd4', ytdOk: 'ycDetail', pkn1: 'ptDetailReturned', pkn2: 'pkn1', pkn3: 'pkn2', pknOk: 'ptDetailReturned', pknChan: 'ptTraHet', ykn1: 'ycDetailReturned', ykn2: 'ykn1', ykn3: 'ykn2', yknOk: 'ycDetailReturned', bs1: 'appDetail', bs2: 'bs1', bs4: 'bs2', bsOk: 'appDetail', bsAgain: 'applications', appLaiSd: 'applications', appLaiTr: 'applications', appLaiBp: 'applications', appKn: 'applications', appKnHet: 'applications', appBsHet: 'applications', appBsDaNop: 'applications', applicationsPtEmpty: 'records', applicationsErr: 'records', appDetailErr: 'applications', appDetailNotFound: 'applications', appTabErrDs: 'applications', appTabErrTl: 'applications', appTabErrVb: 'applications', draftLoad: 'applications', draftLoadErr: 'applications', /* v332 */ complaintsTt: 'home', complaintsEmpty: 'home', complaintsDraftDel: 'complaintsTt', complaintDetailTc: 'complaints', complaintDetailRut: 'complaints', complaintTt: 'complaintsTt', complaintTtDone: 'complaintsTt', withdrawTc: 'complaintDetailTc', withdrawConfirm: 'complaintDetail', knSecond: 'complaintDetail', knSecondTt: 'complaintTtDone', knNext: 'complaintDetailTc', knOpinion: 'complaintDetailTc', kr1: 'appDetailReturned', kr2: 'kr1', kr3: 'kr2', kr4: 'kr3', krOk: 'appDetailReturned', casesEmpty: 'records', caseDetailPaused: 'cases', caseDetailReview: 'cases', caseCopy: 'caseDetail', caseCopyCourt: 'caseDetail', caseCopyOk: 'caseDetail', appealDetail: 'applications', gdtDetail: 'applicationsGdt', ptDetail: 'applications', ptDetailReturned: 'applications', mg1: 'appDetailFee', mg2: 'mg1', mg3: 'mg2', mg4: 'mg3', mgLate: 'appDetailFeeLate', mgDenied: 'appDetailFee', rd1: 'appDetail', rd2: 'rd1', rd3: 'rd2', rdOk: 'appDetail', rdAgain: 'appDetail', sd1: 'appDetail', sd2: 'sd1', sd3: 'sd2', sd4: 'sd3', sdOk: 'appDetail', sdNone: 'appDetail', tr1: 'appDetail', tr2: 'tr1', tr3: 'tr2', tr4: 'tr3', tr5: 'tr4', trOk: 'appDetail', bp1: 'appDetail', bp2: 'bp1', bp3: 'bp2', bp4: 'bp3', bpOk: 'appDetail', bpNone: 'appDetail', sg0: 'caseDetail', sg0Rong: 'caseDetail', sg1: 'caseDetail', sg2: 'sg1', sg3: 'sg2', sg4: 'sg3', sg5: 'sg4', sg6: 'sg5', sgOk: 'caseDetail', appDetailSign: 'applications', appDetailSignReady: 'applications', appDetailAccepted: 'applications', appDetailFee: 'applications', appDetailFeeLate: 'applications', appDetailReturned: 'applications', applicationsGdt: 'records', applicationsEmpty: 'records', appConfirmMore: 'records', financeDone: 'records', financeEmpty: 'records', financeErr: 'records', financeDetailReduced: 'finance', financeDetailUnknown: 'finance', financeDetailProxy: 'finance', financeDetailPaid: 'financeDone', financeDetailExempt: 'financeDone', financePay: 'financeDetail', financePayOpen: 'financeDetail', financePayClosed: 'financeDetail', 'sh:application-list': 'applications', 'sh:mediation': 'mediationDetail',
  applications: 'records', appDetail: 'applications', appDetailNdNhap: 'applications', appDetailNdFile: 'applications', mediation: 'records', mediationDetail: 'mediation', mediationEmpty: 'records', mediationDone: 'mediation', hgReply: 'mediationDetail', hgReplyNo: 'mediationDetail', hgReplyView: 'mediationCd', hgReply2: 'hgReply', hgReplyDt2: 'hgReplyDt', hgReplyViewNo: 'mediationTl', hgReplyViewDt: 'mediationDtPhien', hgReplyViewNhieu: 'mediationDetail', hgChange: 'mediationCd', hgChange2: 'hgChange', hgChangeView: 'mediationCd', hgChangeViewKhong: 'mediationCd', hgChangeDt2: 'hgChangeDt', hgChangeViewDt: 'mediationDtPhien', hgDelay: 'mediationPhien', hgDelay2: 'hgDelay', hgDelayView: 'mediationHoan', hgDelayViewKhong: 'mediationHoan', hgDelayViewMoi: 'mediationPhien', hgDelayDt2: 'hgDelayDt', hgDelayViewDt: 'mediationDtPhien', hgReview: 'mediationDone', mediationTbTai: 'mediation', mediationCd: 'mediation', mediationDtPhien: 'mediation', mediationHoan: 'mediation', mediationGiu: 'mediation', mediationTl: 'mediation', mediationTra: 'mediation', mediationCtTai: 'mediation', mediationChuaTt: 'mediation', hgLich: 'mediation', hgLichTuyen: 'mediation', hgLichTt: 'mediation', hgLichThieu: 'mediation', mediationErr: 'records', mediationTai: 'records', mediationKhong: 'records', mediationErrMa: 'mediation', mediationErrTai: 'mediation', mediationNotFound: 'mediation', mediationTbEmpty: 'mediation', mediationTbErr: 'mediation', mediationTtEmpty: 'mediation', mediationHet: 'mediation', mediationPhien: 'mediation', mediationPhienNoLink: 'mediation', hgDelayNoPhien: 'mediationPhien', mediationDetailDt: 'mediation', hgReplyDt: 'mediationDetailDt', hgChangeDt: 'mediationDtPhien', hgDelayDt: 'mediationDtPhien', evidence1: 'records', evidence2: 'evidence1', evidence3: 'evidence2', evidenceOk: 'records', cases: 'records', caseDetail: 'cases', proceedings: 'records', proceedingDetail: 'proceedings', finance: 'records', financeDetail: 'finance',
  defenders: 'records', defendersEmpty: 'records', bvd1: 'defenders', bvd1Err: 'defenders', bvd2: 'bvd1', bvd2Xt: 'bvd1', bvd2Err: 'bvd1', bvd3: 'bvd2', bvd4: 'bvd3', bvd4Nhap: 'defenders', bvd5: 'bvd4', bvd5KyLai: 'bvd4', bvn1: 'defenders', bvn1Empty: 'defenders', bvn2: 'bvn1', bvn2Err: 'bvn1', bvn2Ld: 'bvn1', bvn3: 'bvn2', bvn4: 'bvn3', bvn5: 'bvn4', bvOk: 'defenders', defenderView: 'defenders', defenderViewOk: 'defenders', defenderViewNo: 'defenders', defenderPreview: 'bvd5',
  calList: 'home', calEmpty: 'home', calEvent: 'home', calDue: 'home', calDueClash: 'calDue', calPast: 'home', calRemind: 'calPersonal', hearingDetail: 'calDue', hearingDetailDone: 'calDue', hearingDetailPost: 'calDue', hearingHistory: 'hearingDetailPost', hearingRules: 'hearingDetailDone', attendReply: 'hearingDetail', attendAbsent: 'hearingDetail', attendAbsentErr: 'hearingDetail', waitingRoom: 'hearingDetailDone', waitingRoomErr: 'hearingDetailDone',
  mailDetail: 'inbox', attachment: 'mailDetail', inboxErr: 'inbox', mailDetailErr: 'inbox', mailDetailGiu: 'home', mailDetailNoFile: 'inbox', mailDetailThay: 'inbox', mailDetailViec: 'inbox', mailDetailViecHet: 'inbox', mailCtaBs: 'inbox', mailCtaAp: 'inbox', mailCtaTt: 'inbox', mailCtaKq: 'inbox', mailCtaNoHs: 'inbox', attachmentErr: 'mailDetail', account: 'personal', accountSua: 'personal', accountOtp: 'personal', accountQr: 'personal', accountMaDp: 'personal', account2faBat: 'account', account2faBatMa: 'account', accountDaBat: 'personal', accountSapHet: 'personal', accountOrg: 'personal', accountOrgThem: 'personal', commit: 'personal', commitNone: 'personal', commitOk: 'personal', commitRegs: 'personal', commitForm: 'commit', commitFormNew: 'home', sign: 'personal', method: 'personal', password: 'personal', faq: 'personal', ratings: 'personal', methodEmpty: 'personal', methodNone: 'personal', methodErr: 'personal', ptSus1: 'method', ptSus2: 'ptSus1', ptSus3: 'ptSus2', ptSusOk: 'method', ptSusNow: 'method', ptCan1: 'method', ptCan2: 'ptCan1', ptCan3: 'ptCan2', ptCanOk: 'method', ptCanNow: 'method', answer: 'faq', faqHelped: 'faq', faqFbForm: 'faq', faqFbDone: 'faq', faqGuest: 'login', faqNone: 'faq', faqErr: 'faq', faqMine: 'faq', faqMineEmpty: 'faq', rating: 'ratings', ratingOk: 'ratings', ratingsEmpty: 'personal', ratingsSent: 'personal', ratingsPortal: 'personal', ratingsPortalDone: 'personal', ratingsPortalEdit: 'personal', ratingsPublic: 'personal', ratingsPublicNone: 'personal', ratingsGuest: 'login', ratingsErr: 'personal', ratingErrDa: 'ratings', ratingErrHet: 'ratings', ratingErrHs: 'ratings', ratingsPortalDaCo: 'personal', ratingsPortalDong: 'personal', ratingsPublicLow: 'personal', px1: 'caseDetail', px1Fee: 'caseDetail', px2: 'caseDetail', px3: 'caseDetail', px3Err: 'caseDetail', px4: 'caseDetail', px4Err: 'caseDetail', px5: 'caseDetail', px6: 'caseDetail', pxOk: 'caseDetail', pxStage: 'caseDetail', pxNoRight: 'caseDetail', pxJudged: 'caseDetail', pxLate: 'caseDetail', yx1: 'caseDetail', yx1Fee: 'caseDetail', yx2: 'caseDetail', yx3: 'caseDetail', yx3Err: 'caseDetail', yx4: 'caseDetail', yx4Err: 'caseDetail', yx5: 'caseDetail', yx6: 'caseDetail', yxOk: 'caseDetail', yxStage: 'caseDetail', yxNoRight: 'caseDetail', yxJudged: 'caseDetail', yxLate: 'caseDetail', pyk1: 'caseDetail', pyk2: 'caseDetail', pyk2Err: 'caseDetail', pyk3: 'caseDetail', pyk4: 'caseDetail', pykOk: 'caseDetail', pykAgain: 'caseDetail', yyk1: 'caseDetail', yyk2: 'caseDetail', yyk2Err: 'caseDetail', yyk3: 'caseDetail', yyk4: 'caseDetail', yykOk: 'caseDetail', yykAgain: 'caseDetail', caseDetailDefendant: 'cases', caseDetailRelated: 'cases', caseDetailPending: 'cases', gx1: 'applicationsGdt', gx1Manual: 'applicationsGdt', gx1Fixed: 'applicationsGdt', gx1Empty: 'applicationsGdt', gx2: 'applicationsGdt', gx2Err: 'applicationsGdt', gx3: 'applicationsGdt', gx3Err: 'applicationsGdt', gx4: 'applicationsGdt', gx5: 'applicationsGdt', gxOk: 'applicationsGdt', gxAgain: 'applicationsGdt', gx1Bang: 'applicationsGdt', gx1Trong: 'applicationsGdt', gx1Loi: 'applicationsGdt', gx1Nay: 'applicationsGdt', gx1Qua: 'applicationsGdt', gx1Vo: 'applicationsGdt', gx1ManDu: 'applicationsGdt', gx1ManErr: 'applicationsGdt', gx1ManNgan: 'applicationsGdt', gx1Trung: 'applicationsGdt', gx1TrungLoi: 'applicationsGdt', gx1FixEmpty: 'applicationsGdt', gxNhap: 'applicationsGdt', gx2Trong: 'applicationsGdt', gx2Hc: 'applicationsGdt', gx3Trong: 'applicationsGdt', gx3Hc: 'applicationsGdt', gx4Trong: 'applicationsGdt', gx4Tay: 'applicationsGdt', gx4Du: 'applicationsGdt', gx4Err: 'applicationsGdt', gx5Ky: 'applicationsGdt', gx5Qua: 'applicationsGdt', gx5Tay: 'applicationsGdt', tx1: 'applicationsGdt', tx1Manual: 'applicationsGdt', tx1Fixed: 'applicationsGdt', tx1Empty: 'applicationsGdt', tx2: 'applicationsGdt', tx2Err: 'applicationsGdt', tx3: 'applicationsGdt', tx3Err: 'applicationsGdt', tx4: 'applicationsGdt', tx5: 'applicationsGdt', txOk: 'applicationsGdt', txAgain: 'applicationsGdt', tx1Bang: 'applicationsGdt', tx1Trong: 'applicationsGdt', tx1Loi: 'applicationsGdt', tx1ManDu: 'applicationsGdt', tx1ManErr: 'applicationsGdt', tx1ManNgan: 'applicationsGdt', tx1Trung: 'applicationsGdt', tx1FixEmpty: 'applicationsGdt', txNhap: 'applicationsGdt', tx2Trong: 'applicationsGdt', tx2Bang: 'applicationsGdt', tx2Nay: 'applicationsGdt', tx2Qua: 'applicationsGdt', tx2Hc: 'applicationsGdt', tx3Trong: 'applicationsGdt', tx3Hc: 'applicationsGdt', tx4Trong: 'applicationsGdt', tx4Tay: 'applicationsGdt', tx4Du: 'applicationsGdt', tx4Err: 'applicationsGdt', tx5Ky: 'applicationsGdt', tx5Qua: 'applicationsGdt', tx5Tay: 'applicationsGdt', grgdt1: 'gdtDetail', grgdt2: 'gdtDetail', grgdt2Err: 'gdtDetail', grgdt3: 'gdtDetail', gsgdt1: 'gdtDetail', gsgdt2: 'gdtDetail', gsgdt2Err: 'gdtDetail', gsgdt3: 'gdtDetail', gsgdt4: 'gdtDetail', gsgdtOk: 'gdtDetail', grtt1: 'gdtDetail', grtt2: 'gdtDetail', grtt2Err: 'gdtDetail', grtt3: 'gdtDetail', gstt1: 'gdtDetail', gstt2: 'gdtDetail', gstt2Err: 'gdtDetail', gstt3: 'gdtDetail', gstt4: 'gdtDetail', gsttOk: 'gdtDetail', grgdt1sua: 'gdtDetail', grgdt2sua: 'gdtDetail', gdtDetailFix: 'applicationsGdt', aidNone: 'home', aidCond: 'home', aidCondNone: 'home', aidCondErr: 'home', cert: 'sign', certCa: 'sign', signFile: 'sign', signNone: 'personal', signErr: 'personal', signDelDef: 'sign', signDelCert: 'sign', signHist: 'personal', signHistOpen: 'personal', signHistEmpty: 'personal', signHistBad: 'personal', choose: 'complaints', chooseTc: 'complaints' };
QD_KIND.forEach(function (k) { BASE['appK_' + k[0]] = 'records'; });
/* v397 */ [["dyc1", "caseDetail"], ["dyc1_gd", "caseDetail"], ["dyc1_bs", "caseDetail"], ["dycOk", "caseDetail"], ["nyyk1", "caseDetail"], ["nyykOk", "caseDetail"], ["kkyk1", "caseDetail"], ["kkykOk", "caseDetail"], ["ndyk1", "caseDetail"], ["ndykOk", "caseDetail"], ["dyc2_hoan", "dyc1"], ["dyc2_bs", "dyc1"], ["dyc2_tt", "dyc1"], ["dyc2_xt", "dyc1"], ["dyc2_tl", "dyc1"], ["dyc2_gd", "dyc1"], ["dyc2_thtt", "dyc1"], ["dyc2_tdc", "dyc1"], ["dycCp", "dyc2_gd"], ["dyc3", "dyc2_tt"], ["dyc3g", "dycCp"], ["dyc4", "dyc3"], ["dyc4g", "dyc3g"], ["nyyk2", "nyyk1"], ["nyyk3", "nyyk2"], ["nyyk4", "nyyk3"], ["kkyk2", "kkyk1"], ["kkyk3", "kkyk2"], ["kkyk4", "kkyk3"], ["ndyk2", "ndyk1"], ["ndyk3", "ndyk2"], ["ndyk4", "ndyk3"]].forEach(function (x) { BASE[x[0]] = x[1]; });
/* v395 */ ['03', '04', '05', '06'].forEach(function (q) { for (var i = 1; i <= 4; i++) BASE['ps' + q + '_' + i] = i === 1 ? 'proceedingDetail' : 'ps' + q + '_' + (i - 1); BASE['ps' + q + 'Ok'] = 'proceedingDetail'; });
/* v396 */ BASE.psDonDetail = 'appK_phasan'; BASE.psDonDetailDs = 'appK_phasan'; BASE.ps05_1Khoa = 'proceedingDetail'; BASE.psLoiLoai = 'appK_phasan'; BASE.psLoiDon = 'appK_phasan';
/* v207 */ [['kc', 5, 'cases'], ['kcq', 5, 'cases'], ['kcd', 5, 'cases'], ['kcs', 4, 'appK_khangcao'], ['kqh', 4, 'appK_khangcao'], ['ykc', 4, 'appK_khangcao'], ['cc', 3, 'cases'], ['bpt', 4, 'cases'], ['bph', 4, 'cases'], ['pbs', 4, 'appK_phanto']].forEach(function (x) { for (var i = 1; i <= x[1]; i++) BASE[x[0] + i] = i === 1 ? x[2] : x[0] + (i - 1); BASE[x[0] + 'Ok'] = x[2]; });
BASE.caseDetailHoan = 'cases';
KNV_IDS.forEach(function (id) { BASE[id] = /^k..1/.test(id) ? (/L$/.test(id) ? 'complaintTtDone' : 'choose') : id.replace(/(\d)(L|Kg)$/, function (m, d, s) { return String(d - 1) + s; }); });
['kqd1Tong', 'kqd1Empty', 'khv1Het', 'khv1Doi', 'ktv1Doi'].forEach(function (id) { BASE[id] = 'choose'; });
/* v400 */ ['kqd1Doi', 'kqd1Vb', 'kqd1Sap', 'kqd1Don', 'kqd1Loi'].forEach(function (id) { BASE[id] = 'choose'; }); BASE.kqd2Don = 'kqd1Don'; BASE.kqd3Don = 'kqd2Don'; BASE.kvaOkDon = 'complaintsTt'; BASE.kqd4Don = 'kqd3Don'; BASE.kqdNhapLoi = 'complaintsTt';
['kvaOkTc', 'kvaOkL', 'kvaOkLTc', 'kvaOkErr'].forEach(function (id) { BASE[id] = 'complaintsTt'; });
KN_IDS.forEach(function (id) { BASE[id] = /1$/.test(id) ? 'choose' : id.replace(/\d$/, function (d) { return String(d - 1); }); });
Object.assign(BASE, { copyList: 'home', copyListEmpty: 'home', copyDetail: 'copyList', copyDetailSupp: 'copyList', copyDetailFee: 'copyList', copyDetailDone: 'copyList', copyDetailRejected: 'copyList', copyDetailDraft: 'copyList', copyDraftDelete: 'copyDetailDraft', copySupp: 'copyDetailSupp', copySuppLate: 'copyDetailSupp', copyWithdraw: 'copyDetail', tl2: 'tl1', tl2k: 'tl1k', tl3: 'tl2', tl3k: 'tl2k', tl4: 'tl3' });


/* v595 25/11/2026: 55 tình trạng vụ án (DM_TRANGTHAI × DM_TINHTRANG) – hành động theo MATRAN_BIEUMAU_HANHDONG, Tạo đơn theo luật web */
(function () {
  var DM = [{"vs": "VS-01", "gs": "GS-01", "t": "Đã thụ lý — chuẩn bị xét xử", "viec": [["ACTION_029", "Nộp văn bản ghi ý kiến đối với yêu cầu của người yêu cầu", "Nộp ý kiến", "pen", "nyyk1"], ["ACTION_030", "Nộp văn bản ghi ý kiến đối với yêu cầu khởi kiện", "Nộp ý kiến", "pen", "kkyk1"], ["ACTION_031", "Nộp văn bản ghi ý kiến đối với yêu cầu của nguyên đơn", "Nộp ý kiến", "pen", "ndyk1"], ["ACTION_032", "Rút đơn khởi kiện", "Rút đơn khởi kiện", "logout", "rd1"], ["ACTION_042", "Nộp đơn phản tố", "Nộp đơn phản tố", "pen", "px1"], ["ACTION_043", "Nộp đơn yêu cầu độc lập", "Nộp đơn yêu cầu độc lập", "pen", "yx1"], ["ACTION_132", "Khiếu nại văn bản, thông báo tố tụng khác", "Khiếu nại", "alert", "choose"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-02", "t": "Đã có QĐ đưa vụ án ra xét xử", "viec": [["ACTION_002", "Tham dự phiên tòa theo giấy triệu tập", "Xem lịch phiên tòa", "calendar", "caseDetailHear"], ["ACTION_036", "Tham dự phiên họp, hòa giải", "Xem lịch", "calendar", "caseDetailHear"], ["HOAN_PHIEN_TOA", "Đề nghị hoãn phiên tòa", "Đề nghị hoãn phiên tòa", "pen", "dyc2_hoan"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-03", "t": "Đang xét xử", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-07", "t": "Đang hòa giải trong tố tụng", "viec": [["ACTION_036", "Tham dự phiên họp, hòa giải", "Xem lịch", "calendar", "caseDetailHear"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-08", "t": "Đã hòa giải thành — chờ QĐ công nhận", "viec": [["ACTION_054", "Thay đổi ý kiến về sự thỏa thuận", "Thay đổi ý kiến", "pen", null], ["ACTION_132", "Khiếu nại văn bản, thông báo tố tụng khác", "Khiếu nại", "alert", "choose"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-10", "t": "Đã có QĐ đưa ra xét xử theo thủ tục rút gọn", "viec": [["ACTION_003", "Tham dự phiên tòa theo giấy triệu tập", "Xem lịch phiên tòa", "calendar", "caseDetailHear"], ["ACTION_015", "Khiếu nại việc trả lại đơn khởi kiện", "Khiếu nại", "alert", "choose"], ["HOAN_PHIEN_TOA", "Đề nghị hoãn phiên tòa", "Đề nghị hoãn phiên tòa", "pen", "dyc2_hoan"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-11", "t": "Phiên tòa hoãn", "viec": [["ACTION_002", "Tham dự phiên tòa theo giấy triệu tập", "Xem lịch phiên tòa", "calendar", "caseDetailHear"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-12", "t": "Phiên tòa tạm ngừng", "viec": [["ACTION_002", "Tham dự phiên tòa theo giấy triệu tập", "Xem lịch phiên tòa", "calendar", "caseDetailHear"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-14", "t": "Tiếp tục giải quyết", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-15", "t": "Chuyển từ rút gọn sang thủ tục thông thường", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-16", "t": "Đã thụ lý phúc thẩm", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": true}, {"vs": "VS-01", "gs": "GS-17", "t": "Đã có QĐ đưa ra xét xử phúc thẩm", "viec": [["ACTION_005", "Tham dự phiên tòa phúc thẩm", "Xem lịch phiên tòa", "calendar", "caseDetailHear"], ["HOAN_PHIEN_TOA", "Đề nghị hoãn phiên tòa", "Đề nghị hoãn phiên tòa", "pen", "dyc2_hoan"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": true}, {"vs": "VS-01", "gs": "GS-18", "t": "Phiên tòa phúc thẩm hoãn", "viec": [["ACTION_002", "Tham dự phiên tòa theo giấy triệu tập", "Xem lịch phiên tòa", "calendar", "caseDetailHear"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": true}, {"vs": "VS-01", "gs": "GS-25", "t": "Đang thông báo tìm kiếm", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-28", "t": "Yêu cầu bổ sung tài liệu, chứng cứ", "viec": [["ACTION_010", "Cung cấp tài liệu, chứng cứ theo yêu cầu của Tòa án", "Cung cấp tài liệu, chứng cứ", "upload", "cc1"], ["ACTION_025", "Bổ sung tài liệu, chứng cứ", "Bổ sung tài liệu, chứng cứ", "upload", "evidence1"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-29", "t": "Đã giải quyết kháng cáo đối với QĐ tạm đình chỉ/đình chỉ", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-30", "t": "Đã giải quyết khiếu nại về QĐ xét xử theo thủ tục rút gọn", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-31", "t": "Bổ sung người tham gia tố tụng", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-33", "t": "Đình chỉ một phần yêu cầu — vụ án tiếp tục", "viec": [["ACTION_014", "Kháng cáo quyết định đình chỉ", "Kháng cáo", "scale", "kcd1"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-34", "t": "Đã có QĐ mở phiên họp giải quyết kháng cáo QĐ tạm đình chỉ/đình chỉ", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-35", "t": "Đã chuyển hồ sơ cho Tòa án khác", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-36", "t": "Đã nhập vụ án", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-37", "t": "Đã tách vụ án", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "GS-38", "t": "Đã xác định lại / chuyển loại vụ án, vụ việc", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "VPH-01", "t": "Phục hồi: Đã thụ lý đơn phục hồi", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "VPH-02", "t": "Phục hồi: Đang thực hiện phương án phục hồi", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "VPH-04", "t": "Phục hồi: Đã chuyển sang thủ tục phá sản", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "VPS-01", "t": "Đã thụ lý đơn", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "VPS-02", "t": "Đã mở thủ tục phá sản", "viec": [["ACTION_056", "Đề nghị miễn, giảm tạm ứng án phí", "Đề nghị miễn, giảm", "wallet", "mg1"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị miễn, giảm tạm ứng án phí", "mg1", "wallet", "Sau thụ lý", null], ["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "VPS-04", "t": "Đang triệu tập Hội nghị chủ nợ", "viec": [["ACTION_036", "Tham dự phiên họp, hòa giải", "Xem lịch", "calendar", "caseDetailHear"], ["ACTION_040", "Tham dự phiên tòa theo giấy triệu tập", "Xem lịch phiên tòa", "calendar", "caseDetailHear"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "VPS-05", "t": "Đã có Nghị quyết Hội nghị chủ nợ", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "VPS-06", "t": "Áp dụng thủ tục phục hồi", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-01", "gs": "VPS-07", "t": "Đang thực hiện phương án phục hồi", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", null]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", null]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-02", "gs": "GS-04", "t": "Đã tuyên án/ra quyết định sơ thẩm", "viec": [["ACTION_004", "Kháng cáo bản án, quyết định sơ thẩm", "Kháng cáo", "scale", "kc1"], ["ACTION_006", "Kháng cáo quyết định giải quyết việc dân sự", "Kháng cáo", "scale", "kcq1"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."]]]], "pt": false}, {"vs": "VS-02", "gs": "GS-13", "t": "Bản án/quyết định đã được sửa chữa, bổ sung", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."]]]], "pt": false}, {"vs": "VS-02", "gs": "VPS-03", "t": "Không mở thủ tục phá sản", "viec": [["ACTION_056", "Đề nghị miễn, giảm tạm ứng án phí", "Đề nghị miễn, giảm", "wallet", "mg1"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị miễn, giảm tạm ứng án phí", "mg1", "wallet", "Sau thụ lý", null], ["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."]]]], "pt": false}, {"vs": "VS-02", "gs": "VPS-08", "t": "Đã tuyên bố phá sản", "viec": [["ACTION_058", "[ACTION_058 – chưa có tên trong DM_HANHDONG]", "[Nhãn nút]", "file", null]], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."]]]], "pt": false}, {"vs": "VS-03", "gs": "GS-09", "t": "Đã công nhận sự thỏa thuận", "viec": [["ACTION_001", "Đề nghị xem xét theo thủ tục giám đốc thẩm", "Đề nghị giám đốc thẩm", "scale", "gx1"], ["ACTION_055", "Đề nghị xem xét theo thủ tục tái thẩm", "Đề nghị tái thẩm", "scale", "tx1"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."]]]], "pt": false}, {"vs": "VS-03", "gs": "GS-21", "t": "Đã tuyên án phúc thẩm — có hiệu lực ngay", "viec": [["ACTION_001", "Đề nghị xem xét theo thủ tục giám đốc thẩm", "Đề nghị giám đốc thẩm", "scale", "gx1"], ["ACTION_055", "Đề nghị xem xét theo thủ tục tái thẩm", "Đề nghị tái thẩm", "scale", "tx1"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."]]]], "pt": true}, {"vs": "VS-03", "gs": "GS-23", "t": "Đã có quyết định GĐT/tái thẩm", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."]]]], "pt": false}, {"vs": "VS-03", "gs": "GS-24", "t": "Đã có QĐ buộc thi hành án hành chính", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."]]]], "pt": false}, {"vs": "VS-03", "gs": "GS-27", "t": "Bản án/quyết định đã có hiệu lực pháp luật", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."]]]], "pt": false}, {"vs": "VS-03", "gs": "GS-32", "t": "Không công nhận kết quả hòa giải thành ngoài Tòa án", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."]]]], "pt": false}, {"vs": "VS-03", "gs": "GS-40", "t": "Bản án phúc thẩm đã được sửa chữa, bổ sung", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."]]]], "pt": true}, {"vs": "VS-04", "gs": "GS-05", "t": "Tạm đình chỉ", "viec": [["ACTION_007", "Kháng cáo quyết định tạm đình chỉ", "Kháng cáo", "scale", "kcd1"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-04", "gs": "GS-19", "t": "Tạm đình chỉ xét xử phúc thẩm", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Yêu cầu rút đơn khởi kiện", "rd1", "logout", "Trước và sau thụ lý", null], ["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", null]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Yêu cầu áp dụng biện pháp khẩn cấp tạm thời", "bp1", "shield", "Trước và sau thụ lý", null], ["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": true}, {"vs": "VS-05", "gs": "GS-06", "t": "Đình chỉ", "viec": [["ACTION_001", "Đề nghị xem xét theo thủ tục giám đốc thẩm", "Đề nghị giám đốc thẩm", "scale", "gx1"], ["ACTION_014", "Kháng cáo quyết định đình chỉ", "Kháng cáo", "scale", "kcd1"], ["ACTION_033", "Kháng cáo quyết định đình chỉ giải quyết việc dân sự", "Kháng cáo", "scale", "kcd1"], ["ACTION_055", "Đề nghị xem xét theo thủ tục tái thẩm", "Đề nghị tái thẩm", "scale", "tx1"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."]]]], "pt": false}, {"vs": "VS-05", "gs": "GS-20", "t": "Đình chỉ xét xử phúc thẩm", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."]]]], "pt": true}, {"vs": "VS-05", "gs": "GS-26", "t": "Đình chỉ việc xét đơn yêu cầu", "viec": [["ACTION_033", "Kháng cáo quyết định đình chỉ giải quyết việc dân sự", "Kháng cáo", "scale", "kcd1"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."]]]], "pt": false}, {"vs": "VS-05", "gs": "VPH-03", "t": "Phục hồi: Đã đình chỉ thủ tục phục hồi", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."]]]], "pt": false}, {"vs": "VS-05", "gs": "VPS-09", "t": "Đã đình chỉ thủ tục phá sản", "viec": [["ACTION_059", "[ACTION_059 – chưa có tên trong DM_HANHDONG]", "[Nhãn nút]", "file", null]], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."]]]], "pt": false}, {"vs": "VS-05", "gs": "VPS-11", "t": "Đã đình chỉ thủ tục phục hồi", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", "Vụ án không ở trong giai đoạn giải quyết — không thể giao nộp/sao gửi tài liệu, chứng cứ."]]]], "pt": false}, {"vs": "VS-06", "gs": "GS-22", "t": "Đang xét lại theo GĐT/tái thẩm", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-06", "gs": "GS-39", "t": "Phiên tòa GĐT/tái thẩm hoãn", "viec": [["ACTION_002", "Tham dự phiên tòa theo giấy triệu tập", "Xem lịch phiên tòa", "calendar", "caseDetailHear"]], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}, {"vs": "VS-06", "gs": "VPS-10", "t": "Đang xem xét lại, kháng nghị", "viec": [], "tao": [["Đơn liên quan đến vụ án", "do", [["Thay đổi, rút một phần yêu cầu khởi kiện", "tr1", "swap", "Sau thụ lý", "Chỉ thao tác được khi vụ án ở trạng thái \"Đang giải quyết\" hoặc \"Tạm đình chỉ\"."]]], ["Đơn liên quan biện pháp khẩn cấp tạm thời", "xanh", [["Đề nghị thay đổi biện pháp đang áp dụng", "bpt1", "pen", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null], ["Đề nghị hủy bỏ biện pháp đang áp dụng", "bph1", "x", "Sau thụ lý · chỉ hiện khi có quyết định áp dụng biện pháp còn hạn", null]]], ["Đơn liên quan án phí, lệ phí, chi phí tố tụng", "vang", [["Đề nghị về chi phí tố tụng", "dyc1_gd", "wallet", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Đơn yêu cầu khác", "luc", [["Đơn yêu cầu, đề nghị khác trong tố tụng", "dyc1", "file", "Sau thụ lý", "Chỉ được nộp đơn yêu cầu khác khi vụ án ở trạng thái \"Đang giải quyết\"."]]], ["Giao nộp và sao gửi tài liệu, chứng cứ", "luc", [["Giao nộp tài liệu, chứng cứ cho vụ án", "evidence2", "filePlus", "Sau thụ lý", null], ["Sao gửi tài liệu, chứng cứ cho đương sự khác", "sg1", "send", "Sau thụ lý", null]]]], "pt": false}], VSN = {"VS-01": "Đang giải quyết", "VS-02": "Đã tuyên án - trong thời hạn kháng cáo", "VS-03": "Bản án/quyết định có hiệu lực pháp luật", "VS-04": "Tạm đình chỉ", "VS-05": "Đình chỉ", "VS-06": "Đang xét lại (GĐT/tái thẩm)"}, VST = {"VS-01": "info", "VS-02": "warning", "VS-03": "success", "VS-04": "warning", "VS-05": "neutral", "VS-06": "info"}, ids = [];
  DM.forEach(function (d, i) {
    var ma = 'DM-2026-' + (1001 + i);
    VA.push({ ma: ma, gs: d.gs, lv: 'DS', loai: 'Dân sự', tt: [VSN[d.vs], VST[d.vs]], tinh: [d.t, d.vs === 'VS-04' || d.gs === 'GS-28' ? 'warning' : d.vs === 'VS-05' || d.vs === 'VS-03' ? 'neutral' : 'info'], t: 'Tranh chấp hợp đồng vay tài sản', vt: 'Nguyên đơn',
      cap: d.pt ? [['Sơ thẩm', 'done'], ['Phúc thẩm', 'cur']] : [['Sơ thẩm', d.vs === 'VS-03' || d.vs === 'VS-05' ? 'done' : 'cur']], toa: COURT1, thuLy: '15-10-2026', go: 'dm' + i });
    var mk = function (x) { return function () {
      window.__vaSel = { ma: ma, ten: 'Tranh chấp hợp đồng vay tài sản' };
      var top = d.vs === 'VS-04' ? h('div', { className: 'nv-call nv-call-warning va5-tdc' }, h(T.Icon, { name: 'alert' }), h('div', null, h('p', null, h('b', null, 'Vụ án đang tạm đình chỉ giải quyết (Điều 214, 215 BLTTDS) '), 'Thời hạn tố tụng tạm dừng tính. Đương sự có quyền yêu cầu Tòa án tiếp tục giải quyết vụ án khi lý do tạm đình chỉ không còn.'), Btn('Đề nghị tiếp tục giải quyết vụ án', 'primary', { size: 'sm', icon: 'pen', 'data-pt-go': 'dyc1' })))
        : d.vs === 'VS-06' ? h(NvCall, { tone: 'info', title: 'Vụ án đang được xem xét lại theo thủ tục Giám đốc thẩm/Tái thẩm' }, 'Bản án/quyết định đang được Tòa án cấp có thẩm quyền xem xét lại theo quyết định kháng nghị. Việc thi hành án có thể bị tạm đình chỉ theo quyết định của người có thẩm quyền kháng nghị.') : null;
      return h(VuAnChiTiet, Object.assign({ ma: ma, top: top, noFee: true, dmViec: d.viec, dmTao: d.tao }, x));
    }; };
    SCR['dm' + i] = [d.vs + ' · ' + d.gs + ' – ' + d.t, mk({})];
    SCR['dm' + i + 't'] = [d.vs + ' · ' + d.gs + ' – ' + d.t + ' – Tạo đơn liên quan', mk({ tab0: 'don', taoMo: true })];
    BASE['dm' + i] = 'cases'; BASE['dm' + i + 't'] = 'dm' + i; ids.push('dm' + i, 'dm' + i + 't');
  });
  /* v606 (25-11-2026): mẫu vụ án đã nhập vào hồ sơ khác (web vu-an/index.tsx – maHoSoNhapVao) */
  (function () { var x = VA.filter(function (v) { return v.gs === 'GS-36'; })[0]; if (x) { x.nhapVao = 'DS-2026-0012'; x.ghim = 1; VA.splice(VA.indexOf(x), 1); VA.splice(1, 0, x); } })();
  var gi = -1; GROUPS2.forEach(function (g, k) { if (gi < 0 && g[1].indexOf('cases') >= 0) gi = k; });
  GROUPS2.splice(gi < 0 ? GROUPS2.length : gi + 1, 0, ['Vụ án – Trạng thái và tình trạng giải quyết (55 tình trạng)', ids]);
})();
SCR.vaBangMau = ['Status-color – bảng màu trạng thái, tình trạng Vụ án và Đơn (v604)', function () { return h(ScBangMau); }]; BASE.vaBangMau = 'cases';
GROUPS2.forEach(function (g) { if (/55 tình trạng/.test(g[0])) g[1].unshift('vaBangMau'); });
/* luật bấm: [màn ('*' = mọi màn), nhãn (bắt đầu bằng '=' là khớp đúng, '' là mọi phần tử), đích, giới hạn trong vùng] */
/* v266: đích bấm các thông báo chuyển vào NOTI_GO (s1.js) để nhấn giữ chọn không bị điều hướng */
var R = [
  ['ptSusOk|ptSusNow|ptCanOk|ptCanNow', '=Đóng', 'backTo:method'],
  ['*', '=Quay lại', 'back'], ['*', '=Đóng', 'back'],
  ['*', '=Trang chủ', 'tab:home', '.tp-nav'], ['*', '=Hồ sơ', 'tab:records', '.tp-nav'], /* 03/11/2026 (v161): theo tên tab mới */ ['*', '=Nộp đơn', 'sub1', '.tp-nav'], ['*', '=Hộp thư', 'tab:inbox', '.tp-nav'], ['*', '=Cài đặt', 'tab:personal', '.tp-nav'],
  ['*', 'Thông báo', 'notifications', '.tp-home-top'], ['*', '=Lịch', 'calPersonal', '.tp-home-top'],
  ['login', 'Đăng ký ngay', 'dkCn'], /* v662 */ ['login', '=Đăng nhập', 'tab:home'], ['login', 'Tài khoản định danh điện tử', 'tab:home'], ['login', 'Về trang chủ', 'tab:home'],
  ['home', 'Cấp trích lục, bản sao', 'copyList'], ['home', 'Khiếu nại, tố cáo', 'complaints'], ['home', 'Phản ánh, kiến nghị', 'choose'], ['home', 'Trợ giúp pháp lý', 'aid'], ['home', '=Xem tất cả', 'tasks', '.ph-blk-head'], /* 03/11/2026: Xem tất cả → màn riêng Việc cần làm */
  ['homeAll', 'Cấp trích lục, bản sao', 'copyList'], ['homeAll', 'Khiếu nại, tố cáo', 'complaints'], ['homeAll', 'Phản ánh, kiến nghị', 'choose'], ['homeAll', 'Trợ giúp pháp lý', 'aid'], ['homeAll', 'Thu gọn', 'replace:home'],
  ['home|homeAll', 'Văn bản tống đạt có thời hạn', 'mailDetail'], ['home|homeAll', 'Bổ sung tài liệu, chứng cứ', 'evidence1'], ['home|homeAll', 'Theo dõi tạm ứng án phí', 'dvcqgExt'],
  ['home|homeAll', 'Ký số đơn khởi kiện', 'sub7'], ['home|homeAll', 'Xác nhận đơn đồng yêu cầu', 'appDetail'], ['home|homeAll', 'Xác nhận tham dự phiên tòa', 'attendReply'],
  ['home|homeAll', 'Lịch hòa giải, đối thoại', 'mediationDetail'], ['home|homeAll', 'Đánh giá mức độ hài lòng', 'rating'],
  ['home|homeAll', 'Xác nhận cam kết ngay', 'commitFormNew'], /* v165: Trang chủ vào thẳng màn Cam kết */ ['commit', 'Xác nhận cam kết ngay', 'commitForm'], ['commitNone', 'Xác nhận cam kết ngay', 'commitFormNew'], ['home|homeAll', '=Xem lịch đầy đủ', 'calPersonal'], ['home|homeAll', '=Xem chi tiết', 'cases', '.tp-event'],
  ['sub2|sub3|sub4|sub5|sub6|sub7', '=1. Loại đơn', 'replace:sub1d', '.ph-stepbar'], ['sub1|sub1d|sub2|sub3|sub4|sub5|sub6|sub7', '=2. Người khởi kiện', 'replace:sub2', '.ph-stepbar'], ['sub1|sub1d|sub2|sub3|sub4|sub5|sub6|sub7', '=3. Người bị kiện', 'replace:sub3', '.ph-stepbar'], ['sub1|sub1d|sub2|sub3|sub4|sub5|sub6|sub7', '=4. Nội dung', 'replace:sub4', '.ph-stepbar'], ['sub1|sub1d|sub2|sub3|sub4|sub5|sub6|sub7', '=5. Tài liệu', 'replace:sub5', '.ph-stepbar'], ['sub1|sub1d|sub2|sub3|sub4|sub5|sub6|sub7', '=6. Xem lại', 'replace:sub6', '.ph-stepbar'], ['sub1|sub1d|sub2|sub3|sub4|sub5|sub6|sub7', '=7. Ký số', 'replace:sub7', '.ph-stepbar'],
  ['home|homeAll', '=Xem thêm', 'news'], 
  ['home|homeAll', 'Nộp đơn ngay', function () { return laTC() ? 'draftNoRep' : 'draftAsk'; }] /* v333: hộp chưa có người đại diện chỉ ở tài khoản tổ chức */ /* v323: tài khoản tổ chức chưa có người đại diện – hộp chặn trước hộp đơn soạn dở */, ['draftNoRep', '=Khai báo người đại diện', 'replace:accountOrg', '.ph-norep'], ['home|homeAll', 'Nộp đơn khởi kiện', 'draftAsk', '.tp-qa, .tp-tile'], ['home|homeAll', 'Hồ sơ của tôi', 'tab:records'], ['home|homeAll', 'Lịch của tôi', 'calPersonal'],
  ['home|homeAll', '=Lịch tố tụng', 'calPersonal', '.tp-tile'], ['home|homeAll', '=Cấp trích lục, bản sao', 'copyList', '.tp-tile'] /* v193: vào thẳng màn Theo dõi yêu cầu */, ['home|homeAll', '=Chữ ký số', 'sign', '.tp-tile'], ['home|homeAll', '=Phương thức giao dịch', 'method', '.tp-tile'], ['home|homeAll', '=Đánh giá', 'ratings', '.tp-tile'],
  ['home|homeAll', '=Tra cứu hồ sơ', 'tab:records', '.tp-tile'], ['home|homeAll', '=Lịch xét xử', 'calPersonal', '.tp-tile'], ['home|homeAll', '=Văn bản tống đạt', 'inbox', '.tp-tile'],
  ['home|homeAll', '=Đăng ký lịch tiếp công dân', 'tcd', '.tp-tile'] /* v1229 */, ['home|homeAll', '', 'article', '.tp-news'],
  ['sh:application-list', '', 'sheet:applications', '.tp-dlg .tp-menu2'],
  ['sh:mediation', 'Vụ việc hòa giải, đối thoại', 'sheet:mediation'], ['sh:mediation', 'Lịch hòa giải, đối thoại', 'sheet:calPersonal'],
  /* v266: 5 luật bấm của Trung tâm thông báo chuyển vào NOTI_GO (s1.js) */
  ['records', 'Hòa giải, đối thoại', 'mediation'], ['records', 'Giao nộp tài liệu, chứng cứ', 'evidence1'], ['records', 'Vụ án, vụ việc của tôi', 'cases'] /* v275 */, ['records', 'Vụ việc phục hồi phá sản', 'proceedings'] /* v276 */, ['records', 'Nghĩa vụ tài chính', 'finance'], ['records', 'Đăng ký người bảo vệ', 'defenders'],
  ['applications|applicationsGdt|applicationsEmpty|appConfirmMore', 'Nộp đơn mới', 'draftAsk'], /* v146: thẻ đơn tự gắn đích (data-pt-go) */
  ['evidence2err', '=Tiếp theo', 'evidence3'],
  ['sg0Rong', 'Giao nộp tài liệu, chứng cứ', 'evidence2'], /* v1152 */
  ['cases', 'Xem vụ án', 'caseDetail'], 
  ['proceedings', 'Xem chi tiết', 'proceedingDetail'], ['finance', 'Xem chi tiết', 'financeDetail'],
  ['inbox', '', 'mailDetail', '.ph-mail2-hit'], ['mailDetail', 'Van-ban-07.pdf', 'attachment'], ['mailDetail', 'Sửa đổi, bổ sung đơn khởi kiện', 'sub1'],
  ['personal', 'Lịch tố tụng', 'calPersonal'] /* 09-12, v776: khớp một phần vì nút có dòng mô tả */, ['personal', 'Thông tin tài khoản', 'account'], ['personal', '=Hồ sơ cá nhân', 'account'], ['personal', '=Hồ sơ tổ chức', 'account'] /* v337 */, ['personal', 'Cam kết giao dịch điện tử', 'commit'] /* 04-12: luôn demo trường hợp cam kết lại */, /* v166: đồng nhất với Trang chủ – bản lần đầu; v310: mở thẳng màn có Lịch sử giao dịch điện tử (đã xác nhận) */ ['personal', 'Quản lý chữ ký số', 'sign'], ['personal', 'Phương thức giao dịch điện tử', 'method'],
  ['personal', 'Đổi mật khẩu', 'password'], ['personal', 'Câu hỏi thường gặp', 'faq'], ['personal', 'Đánh giá mức độ hài lòng', 'ratings'], ['personal', 'Đăng xuất', 'reset:login'],
  /* v290: Chỉnh sửa liên hệ sửa tại chỗ trong màn account (theo web) – bỏ luồng contact → verify → review */
  ['sign', 'Khai báo chứng thư số', 'cert'], ['sign', 'Thử ký tệp', 'signFile'], ['sign|signNone', 'Khai báo chứng thư', 'cert'],
  ['password', '=Đổi mật khẩu', 'backTo:personal'], ['password', '=Hủy', 'back'],
  ['news', 'Xem chi tiết', 'article'], ['article', 'Xem hướng dẫn sử dụng Cổng', 'guidesPortal'],
  ['guidesPortal', '', 'guidePortal', '.tp-menu2'], ['guidesProc', '', 'guideProc', '.tp-menu2'],
  ['draftAsk', '=Tiếp tục', 'replace:sub1d', '.ph-draft'], ['draftAsk', '=Bắt đầu mới', 'replace:sub1', '.ph-draft'], ['sub1|sub1d', '=Tiếp theo', 'sub2'], ['sub2', '=Tiếp theo', 'sub3'], ['sub3', '=Tiếp theo', 'sub4'], ['sub4', '=Tiếp theo', 'sub5'], ['sub5', '=Tiếp theo', 'sub6'], ['sub6', '=Tiếp theo', 'sub7'],
  ['success', 'Xem tại Quản lý đơn', 'reset:records,applications'], ['success', 'Về trang chủ', 'tab:home'],
  /* 03/11/2026: trích lục, khiếu nại, tố cáo, giao nộp tài liệu */
  /* 04/11/2026 (v205): Lưu nháp → về danh sách của chức năng (đơn: Danh sách đơn và tiến trình đúng loại đơn) + thanh thông báo */
  ['tr1|tr2|tr2Tep|tr2Bang|tr2BangErr|tr2Ky|tr3|tr4|tr4Err|tr5', '=Lưu nháp', 'goSnack:appDetail|Đã lưu nháp đơn thay đổi, rút yêu cầu.', '.tp-appbar'],
  [NHAP_KK, '=Lưu nháp', 'goSnack:appK_khoikien|Đã lưu nháp đơn.', '.tp-appbar'],
  [NHAP_GDT, '=Lưu nháp', 'goSnack:appK_gdt|Đã lưu nháp đơn.', '.tp-appbar'],
  [NHAP_PT, '=Lưu nháp', 'goSnack:appK_phanto|Đã lưu nháp đơn.', '.tp-appbar'],
  ['tl1|tl1k|tl2|tl2k|tl3|tl3k|tl4', '=Lưu nháp', 'goSnack:copyList|Đã lưu nháp yêu cầu.', '.tp-appbar'],
  [NHAP_KNHC, '=Lưu nháp', 'goSnack:complaints|Đã lưu nháp đơn.', '.tp-appbar'],
  [NHAP_KNTT, '=Lưu nháp', 'goSnack:complaintsTt|Đã lưu nháp đơn.', '.tp-appbar'],
  ['kct1|kct2|kct2err|kct2rmp|kct2rmpErr|kct2rtb|kct3|kct3rmp|kct3rtb|kc1|kc2|kc3|kc4|kc5|kcq1|kcq2|kcq3|kcq4|kcq5|kcd1|kcd2|kcd3|kcd4|kcd5|kcs1|kcs2|kcs3|kcs4|kqh1|kqh2|kqh3|kqh4|ykc1|ykc2|ykc3|ykc4', '=Lưu nháp', 'goSnack:appK_khangcao|Đã lưu nháp đơn.', '.tp-appbar'], ['pbs1|pbs2|pbs3|pbs4', '=Lưu nháp', 'goSnack:appK_phanto|Đã lưu nháp đơn.', '.tp-appbar'], ['cc1|cc2|cc3|bpt1|bpt2|bpt3|bpt4|bph1|bph2|bph3|bph4', '=Lưu nháp', 'goSnack:cases|Đã lưu nháp đơn.', '.tp-appbar'], ['dyc1|dyc1_gd|dyc1_bs|dyc2_hoan|dyc2_bs|dyc2_tt|dyc2_xt|dyc2_tl|dyc2_gd|dyc2_thtt|dyc2_tdc|dycCp|dyc3|dyc3g|dyc4|dyc4g|nyyk1|nyyk2|nyyk3|nyyk4|kkyk1|kkyk2|kkyk3|kkyk4|ndyk1|ndyk2|ndyk3|ndyk4', '=Lưu nháp', 'goSnack:caseDetail|Đã lưu nháp đơn.', '.tp-appbar'], /* v397 */ ['ps03_1|ps03_2|ps03_3|ps03_4|ps04_1|ps04_2|ps04_3|ps04_4|ps05_1|ps05_2|ps05_3|ps05_4|ps06_1|ps06_2|ps06_3|ps06_4', '=Lưu nháp', 'goSnack:proceedingDetail|Đã lưu nháp văn bản.', '.tp-appbar'], /* v395 */ /* v207 */
  ['bvd4|bvn4|bvd4Nhap', '=Lưu nháp', 'goSnack:defenders|Đã lưu nháp đăng ký DKBV-2026-000131.', '.tp-appbar'],
  ['appealErr', 'Thử lại', 'replace:appealDetail'], ['gdtErr', 'Thử lại', 'replace:gdtDetail'],
  ['tlOk', 'Về danh sách yêu cầu', 'reset:home,copyList'], ['tlOk', 'Về trang chủ', 'tab:home'],
  ['khcOk|ktcOk|kpaOk', 'Xem chi tiết hồ sơ', 'reset:home,complaints,complaintDetail'], ['khcOk|ktcOk|kpaOk', 'Về danh sách hồ sơ', 'reset:home,complaints'], ['kvaOk|kvaOkTc|kvaOkL|kvaOkLTc|kvaOkErr|kvaOkDon', 'Xem chi tiết hồ sơ', 'reset:home,complaintsTt,complaintTt'], ['kvaOk|kvaOkTc|kvaOkL|kvaOkLTc|kvaOkErr|kvaOkDon', 'Về danh sách hồ sơ', 'reset:home,complaintsTt']];
/* phần tử tương tác tại chỗ (chuyển tab, chip, chọn…) không cần báo */
var LOCAL = '.vka-mo, .lg-loai button, .acc-l, .acc-form .tp-select-btn, .ckb-x, .sf-pill, .sf-chip, .gd-qdk, .sc-all, .sc-goiy button, .mg-opt, .qd-sap-btn, .qd-band-link, .qd-band-x, .qd-star, .nv-loc-btn, .ib-empty-act, .ib-chip2, .ib-pl-it, .ib-tool-b, .ib-xoa-loc, .ib-chip, .dt-tabs button, .dt-docs button, .vk-tabs button, .ph-dem button, .ctx-gh, .ph-boxlist button, .ph-opt button, .ph-tls button, .ph-tlr button, .ph-pd button, .ph-lvr-it, .ph-xn, .ph-ky button, .ph-ky-sheet button, .ph-rv2 button, .ph-tl-row button, .ph-tl-list li, .ph-gt-pre, .ph-gt-sheet button, .dm-sum-hit, .dm-del, .dm-cf button, .ph-mail2-btn, .ph-ibar-btn, .ph-ibar-sort, .ph-doc button, .ph-doc li, .ph-lib-sheet button, .ph-up2-it, .ph-rep-add, .ph-rep-del, .ph-co-sheet button, .ph-radio, .ph-co-add, .ph-co-del, .ph-proc2 .tp-menu2-item, .ph-lv-item, .ph-pick-it, .tp-notice-x, .tp-tab, .tp-seg button, .tp-seg-btn, .tp-qbar-chip, .tp-hs-act, .tp-mail-star, .tp-copy, .tp-check, .tp-stars button, .tp-select-btn, .tp-field-trail, .tp-acc-head, .tp-acc-radio, .tp-sec-head, .tp-role, .tp-cal-grid button, .tp-cal-week button, .tp-icon-btn, .tp-fs-head, .pt-chk, input, textarea, label'; /* v313: .pt-chk – nút kiểm tra dữ liệu tại chỗ, chỉ chuyển màn khi hợp lệ */
var CAND = 'button, .tp-file';
LOCAL += ', .lc9-loc, .lc9-lk';
LOCAL += ', .tg2-hit'; /* 13-12: Chi tiết điểm trợ giúp mở bằng bảng từ đáy */ /* 09-12 demo Lịch: nút xử lý tại chỗ */
function labelOf(el) { return (el.getAttribute('aria-label') || el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim(); }
function resolve(id, el) {
  if (el.matches('.tp-hs-act, .tp-mail-star, .tp-mail-act')) return null;
  var lab = labelOf(el);
  for (var i = 0; i < R.length; i++) {
    var r = R[i], sc = r[0];
    if (sc !== '*' && sc.split('|').indexOf(id) < 0) continue;
    var within = r[3] || ((sc.indexOf('sh:') === 0 || sc === 'signDialog') ? '.tp-dlg' : null);
    if (within && !el.closest(within)) continue;
    var k = r[1];
    if (k.charAt(0) === '=' ? lab === k.slice(1) : (k === '' || lab.indexOf(k) >= 0)) return typeof r[2] === 'function' ? r[2]() : r[2];
  }
  return null;
}

/* v355: màn trạng thái nhóm 5 (W01–W17) và trình tự đề nghị xem xét lại QĐ công nhận nhóm 6 */
Object.assign(SCR, {
  mg1DaGui: ['Miễn, giảm án phí – 1 đã nộp đơn trước (hộp thoại)', function () { return h(Mg1, { daGui: 1 }); }],
  mg1Ky: ['Miễn, giảm án phí – 1 đã ký số, khóa sửa', function () { return h(Mg1, { ky: 1 }); }],
  mg1Sap: ['Miễn, giảm án phí – 1 hạn sắp hết', function () { return h(Mg1, { han: 'sap' }); }],
  mg3Err: ['Miễn, giảm án phí – 3 tài liệu thiếu tên, loại', function () { return h(Mg3, { err: 1 }); }],
  rd3Chan: ['Rút đơn – 3 người không thuộc nhóm khởi kiện', function () { return h(Rd3, { chan: 1 }); }],
  rd2Kt: ['Rút đơn – 2 bấm Tiếp theo còn ô bắt buộc trống', function () { return h(Rd2, { trong: 1 }); }], rd2Phi: ['Rút đơn – 2 đơn có thông báo tạm ứng án phí', function () { return h(Rd2, { phi: 1 }); }],
  bp2Ky: ['Đơn yêu cầu áp dụng biện pháp khẩn cấp tạm thời – 2 đã ký số, khóa sửa', function () { return h(Bp2, { ky: 1 }); }],
  bp2Khac: ['Đơn yêu cầu áp dụng biện pháp khẩn cấp tạm thời – 2 biện pháp khác', function () { return h(Bp2, { khac: 1 }); }],
  bp3Err: ['Đơn yêu cầu áp dụng biện pháp khẩn cấp tạm thời – 3 tài liệu thiếu loại', function () { return h(Bp3, { err: 1 }); }],
  sd1Qua: ['Sửa đơn theo yêu cầu – 1 quá hạn', function () { return h(Sd1, { han: 'qua' }); }],
  sd1Vo: ['Sửa đơn theo yêu cầu – 1 không quy định hạn', function () { return h(Sd1, { han: 'vo' }); }],
  sd2Tep: ['Sửa đơn theo yêu cầu – 2 đơn gốc là tệp', function () { return h(Sd2, { tep: 1 }); }],
  sd2TepErr: ['Sửa đơn theo yêu cầu – 2 đơn gốc là tệp, lỗi', function () { return h(Sd2, { tep: 1, err: 1 }); }],
  sd3Err: ['Sửa đơn theo yêu cầu – 3 tài liệu thiếu tên, loại', function () { return h(Sd3, { err: 1 }); }],
  trChanThuLy: ['Thay đổi, rút yêu cầu – chặn: vụ án đã thụ lý', function () { return h(TrChan, { k: 'thuLy' }); }],
  trChanVaiTro: ['Thay đổi, rút yêu cầu – chặn: không phải người khởi kiện', function () { return h(TrChanVa, { k: 'vaiTro' }); }],
  trChanKhongDon: ['Thay đổi, rút yêu cầu – chặn: vụ án không có đơn liên kết', function () { return h(TrChanVa, { k: 'khongDon' }); }],
  trChanChuaNhan: ['Thay đổi, rút yêu cầu – chặn: đơn chưa tiếp nhận', function () { return h(TrChan, { k: 'chuaNhan' }); }],
  tr2Bang: ['Thay đổi, rút yêu cầu – 2 bảng nhập yêu cầu', function () { return h(Tr2, { bang: 1 }); }],
  tr2BangErr: ['Thay đổi, rút yêu cầu – 2 bảng nhập yêu cầu, lỗi', function () { return h(Tr2, { bang: 1, err: 1 }); }],
  tr2Tep: ['Thay đổi, rút yêu cầu – 2 đơn khởi kiện tải lên', function () { return h(Tr2, { tep: 1 }); }],
  tr2Ky: ['Thay đổi, rút yêu cầu – 2 đã ký số, khóa sửa', function () { return h(Tr2, { eform: 1, ky: 1 }); }],
  tr4Err: ['Thay đổi, rút yêu cầu – 4 tài liệu thiếu loại', function () { return h(Tr4, { err: 1 }); }],
});
GROUPS2.forEach(function (g) {
  if (g[0] === 'Đơn liên quan (từ Chi tiết đơn)') g[1].push('mg1DaGui', 'mg1Ky', 'mg1Sap', 'mg3Err', 'rd2Kt', 'rd2Phi', 'rd3Chan', 'bp2Ky', 'bp2Khac', 'bp3Err', 'sd1Qua', 'sd1Vo', 'sd2Tep', 'sd2TepErr', 'sd3Err', 'trChanThuLy', 'trChanChuaNhan', 'trChanVaiTro', 'trChanKhongDon', 'tr2Bang', 'tr2BangErr', 'tr2Tep', 'tr2Ky', 'tr4Err');
  if (g[0] === 'Theo dõi vụ án, vụ việc') { var j = g[1].indexOf('hgReview'); g[1].splice(j + 1, 0, 'hgReview2', 'hgReviewKhong', 'hgReviewView', 'hgReviewViewKhong', 'hgReviewViewMoi'); }
});
Object.assign(BASE, { mg1DaGui: 'appDetailFee', mg1Ky: 'appDetailFee', mg1Sap: 'appDetailFee', mg3Err: 'mg2', rd3Chan: 'rd2', rd2Kt: 'rd1', rd2Phi: 'rd1', bp2Ky: 'bp1', bp2Khac: 'bp1', bp3Err: 'bp2', sd1Qua: 'appDetail', sd1Vo: 'appDetail', sd2Tep: 'sd1', sd2TepErr: 'sd1', sd3Err: 'sd2', trChanThuLy: 'appDetail', trChanChuaNhan: 'appDetail', trChanVaiTro: 'caseDetail', trChanKhongDon: 'caseDetail', tr2Bang: 'tr1', tr2BangErr: 'tr1', tr2Tep: 'tr1', tr2Ky: 'tr1', tr4Err: 'tr3', hgReview2: 'hgReview', hgReviewKhong: 'mediationDone', hgReviewView: 'mediationGiu', hgReviewViewKhong: 'mediationGiu', hgReviewViewMoi: 'mediationDone' });


/* v357: màn đã gửi khiếu nại lần hai, tố cáo tiếp, ý kiến dự thảo kết luận (web: thẻ kết quả) */
Object.assign(SCR, {
  knSecondOk: ['Khiếu nại lần hai (hành chính) – đã gửi', function () { return h(KnTiepOk, { title: 'Đã gửi đơn khiếu nại lần hai', goc: 'KN-2026-0012', ve: 'complaintDetail' }); }],
  knSecondTtOk: ['Khiếu nại lần hai (tố tụng) – đã gửi', function () { return h(KnTiepOk, { title: 'Đã gửi đơn khiếu nại lần hai', goc: 'KNTT-2026-0009', ve: 'complaintTtDone' }); }],
  knNextOk: ['Tố cáo tiếp – đã gửi', function () { return h(KnTiepOk, { title: 'Đã gửi văn bản tố cáo tiếp', goc: 'TC-2026-0004', ve: 'complaintDetailTc' }); }],
  knOpinionOk: ['Cho ý kiến dự thảo kết luận – đã gửi', function () { return h(KnTiepOk, { title: 'Đã gửi ý kiến về dự thảo kết luận', goc: 'TC-2026-0004', ve: 'complaintDetailTc' }); }]
});
GROUPS2.forEach(function (g) { var j = g[1].indexOf('knOpinion'); if (j >= 0) g[1].splice(j + 1, 0, 'knSecondOk', 'knSecondTtOk', 'knNextOk', 'knOpinionOk'); });
Object.assign(BASE, { knSecondOk: 'complaintDetail', knSecondTtOk: 'complaintTtDone', knNextOk: 'complaintDetailTc', knOpinionOk: 'complaintDetailTc' });


/* v358: trạng thái nút hành động trong văn bản tống đạt */
Object.assign(SCR, {
  mailDetailChuaLink: ['Văn bản tống đạt – nút chưa có đường dẫn (chức năng đang được cập nhật)', function () { return h(MailDetailScr, { i: 1 }); }],
  mailDetailKhoa: ['Văn bản tống đạt – nút bị khóa, không có lý do từ hệ thống', function () { return h(MailDetailScr, { i: 0, khoa: true }); }]
});
GROUPS2.forEach(function (g) { var j = g[1].indexOf('mailDetailThay'); if (j >= 0) g[1].splice(j + 1, 0, 'mailDetailChuaLink', 'mailDetailKhoa'); });
Object.assign(BASE, { mailDetailChuaLink: 'inbox', mailDetailKhoa: 'inbox' });


/* v368: màn trạng thái Khiếu nại — Tố cáo (danh sách) theo web */
Object.assign(SCR, {
  complaintsNhap: ['Khiếu nại HC – đơn chưa lưu (đang khai)', function () { return h(KnHome, { nhap: 1 }); }],
  complaintsNhapKy: ['Khiếu nại HC – đơn chưa lưu (đã ký số, chưa gửi)', function () { return h(KnHome, { nhap: 'ky' }); }],
  complaintsTim: ['Khiếu nại HC – tìm không thấy hồ sơ', function () { return h(KnHome, { q: 'KN-2099' }); }],
  complaintsTai: ['Khiếu nại — Tố cáo – đang tải', function () { return h(KnHome, { tai: 1 }); }],
  complaintsErr: ['Khiếu nại HC – lỗi tải danh sách', function () { return h(KnHome, { loi: 1 }); }],
  complaintsLoc: ['Khiếu nại HC – bộ lọc', function () { return h(KnHome, { locMo: 1 }); }], /* v467 */
  complaintsTtErr: ['Khiếu nại tố tụng – lỗi tải danh sách', function () { return h(KnHome, { tab: 'tt', loi: 1 }); }],
  complaintsTtGui: ['Khiếu nại tố tụng – có hồ sơ đang gửi', function () { return h(KnHome, { tab: 'tt', dangGui: 1 }); }],
  complaintsTtLoc: ['Khiếu nại tố tụng – bộ lọc', function () { return h(KnHome, { tab: 'tt', locMo: 1 }); }],
  complaintsTtLocErr: ['Khiếu nại tố tụng – bộ lọc, Từ ngày sau Đến ngày', function () { return h(KnHome, { tab: 'tt', locMo: 1, locLoi: 1 }); }],
  complaintsTtL2Khoa: ['Khiếu nại tố tụng – lần hai hết điều kiện', function () { return h(KnHome, { tab: 'tt', lan2: 'khoa' }); }],
  complaintsTtL2Da: ['Khiếu nại tố tụng – đã gửi lần hai', function () { return h(KnHome, { tab: 'tt', lan2: 'da' }); }],
  complaintsTtLocTaiLoi: ['Khiếu nại tố tụng – đổi Bộ lọc, tải lỗi (v578)', function () { return h(KnHome, { tab: 'tt', taiLoi: 'loc' }); }],
  complaintsTtTimTaiLoi: ['Khiếu nại tố tụng – tìm kiếm, tải lỗi (v578)', function () { return h(KnHome, { tab: 'tt', taiLoi: 'tim' }); }],
  complaintsTtNhapL2: ['Khiếu nại tố tụng – nháp lần hai', function () { return h(KnHome, { tab: 'tt', nhapLan2: 'con' }); }],
  complaintsTtNhapL2Het: ['Khiếu nại tố tụng – nháp lần hai hết điều kiện', function () { return h(KnHome, { tab: 'tt', nhapLan2: 'het' }); }]
});
GROUPS2.forEach(function (g) { var j = g[1].indexOf('complaintsDraftDel'); if (j >= 0) g[1].splice.apply(g[1], [j + 1, 0].concat(['complaintsNhap', 'complaintsNhapKy', 'complaintsTim', 'complaintsTai', 'complaintsErr', 'complaintsLoc', 'complaintsTtErr', 'complaintsTtGui', 'complaintsTtLoc', 'complaintsTtLocErr', 'complaintsTtL2Khoa', 'complaintsTtL2Da', 'complaintsTtNhapL2', 'complaintsTtL2Gui', 'complaintsTtNhapL2Het', 'complaintsTtLocTaiLoi', 'complaintsTtTimTaiLoi'])); });
Object.assign(BASE, { complaintsNhap: 'home', complaintsNhapKy: 'home', complaintsTim: 'home', complaintsTai: 'home', complaintsErr: 'home', complaintsLoc: 'home', complaintsTtErr: 'home', complaintsTtGui: 'home', complaintsTtLoc: 'home', complaintsTtLocErr: 'home', complaintsTtL2Khoa: 'home', complaintsTtL2Da: 'home', complaintsTtNhapL2: 'home', complaintsTtNhapL2Het: 'home', complaintsTtLocTaiLoi: 'home', complaintsTtTimTaiLoi: 'home' });

function baseOf(id) {
  var b = BASE[id];
  if (b) return baseOf(b).concat([b]);
  if (TABS[id] || id === 'splash' || id === 'login') return [];
  return ['home'];
}
/* v573 (người dùng 23/11 "sửa luôn" – trắng màn Bổ sung, sửa đổi hồ sơ bước 4): vài hàm màn (bs4, dycCp, xxl4) gọi React.useState… ngay trong thân hàm;
   trước đây renderScreen gọi hàm màn như hàm thường nên trạng thái đó nằm chung với khung Proto → sang màn có số trạng thái khác thì React báo lỗi #310, trắng cả prototype.
   Nay mọi màn vẽ qua thành phần ManHinh (một kiểu cố định; đổi màn thì khung pt-phone đổi key nên vẽ mới) – hàm màn vẫn được gọi không tham số như cũ */
function ManHinh(p) { return SCR[p.id][1](); }
function veMan(id) { return h(ManHinh, { id: id }); }
function renderScreen(stack) {
  var id = stack[stack.length - 1];
  if (id.indexOf('sh:') === 0) {
    var k = id.slice(3), s = SHEETS[k], below = null;
    for (var i = stack.length - 2; i >= 0; i--) if (stack[i].indexOf('sh:') !== 0) { below = stack[i]; break; }
    return MenuSheet(s[0], s[1], s[2], veMan(below || 'home'));
  }
  return veMan(id);
}

/* "Đi tới màn bất kỳ": ô chọn có gõ tìm (combobox), chia nhóm theo GROUPS2 */
function fold(t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); }
function optId(s) { return 'pt-opt-' + s.replace(/[^a-zA-Z0-9-]/g, '-'); }
/* v1148: mã màn theo file tổng hợp (mã không kèm tab đứng đầu) */
var MA_MAN = {"splash":["G01-001"],"login":["G01-002"],"dkCn":["G01-003"],"dkCnLoi":["G01-004"],"dkCnTonTai":["G01-005"],"dkCnThoat":["G01-006"],"dkTc":["G01-007"],"dkTcLoi":["G01-008"],"dkTcTonTai":["G01-009"],"dkNdd":["G01-010"],"dkNddXm":["G01-011"],"dkNddLoi":["G01-012"],"dkMk":["G01-013"],"dkMkLoi":["G01-014"],"dkMkTc":["G01-015"],"dk2Lop":["G01-016"],"dk2LopMa":["G01-017"],"dk2LopTc":["G01-018"],"dkCk":["G01-019"],"dkCkLoi":["G01-020"],"dkCkTc":["G01-021"],"dkOk":["G01-022"],"home":["G02-001"],"allFn":["G02-002"],"navNew":["G02-003"],"homeAll":["G02-004"],"notifications":["G03-001"],"notificationsOld":["G03-002"],"notificationsSearch":["G03-003"],"notificationsEmpty":["G03-004"],"notiSettings":["G03-005"],"notiSettingsWarn":["G03-006"],"notificationsUnread":["G03-007"],"notiFilter":["G03-008"],"draftNoRep":["G04-001"],"draftAsk":["G04-002"],"sub1":["G04-003"],"sub1d":["G04-004"],"sub1Doi":["G04-005"],"sub2":["G04-006"],"sub2Thoat":["G04-007"],"sub3":["G04-008"],"sub3Trung":["G04-009"],"sub4":["G04-010"],"sub4Doi":["G04-011"],"sub4Yc":["G04-012"],"sub5":["G04-013"],"sub6":["G04-014"],"sub6Lai":["G04-015"],"sub7":["G04-016"],"sub7Tc":["G04-017"],"sub7TcBan":["G04-018"],"sub7TcLoi":["G04-019"],"sub1Kt":["G04-020"],"sub1Ln":["G04-021"],"sub1Tt":["G04-022"],"sub1Vds":["G04-023"],"sub1Hc":["G04-024"],"sub1Ps":["G04-025"],"sub1Dct":["G04-026"],"sub2Thieu":["G04-027"],"sub2Mot":["G04-028"],"sub2Vds":["G04-029"],"sub2Ds":["G04-030"],"sub2Them":["G04-031"],"sub2MatMang":["G04-032"],"sub2Ps":["G04-033"],"sub2PsTc":["G04-034"],"sub2TcNhieu":["G04-035"],"sub2TcRong":["G04-036"],"sub2TcCu":["G04-037"],"sub2Dd":["G04-038"],"sub2DdThem":["G04-039"],"sub2DdLuu":["G04-040"],"sub2DdTep":["G04-041"],"sub2Trung":["G04-042"],"sub3Kt":["G04-043"],"sub3Mot":["G04-044"],"sub3Ds":["G04-045"],"sub3Cq":["G04-046"],"sub3Hc":["G04-047"],"sub3Ps":["G04-048"],"sub3Tc":["G04-049"],"sub4Kt":["G04-050"],"sub4File":["G04-051"],"sub4TepLoi":["G04-052"],"sub4MatMang":["G04-053"],"sub5Kt":["G04-054"],"sub5MatMang":["G04-055"],"sub5DmTai":["G04-056"],"sub5Kho":["G04-057"],"sub5KhoLoi":["G04-058"],"sub5KhoRong":["G04-059"],"sub5Xem":["G04-060"],"sub6Kt":["G04-061"],"sub6Thieu":["G04-062"],"sub6TaiToa":["G04-063"],"sub6DaiDien":["G04-064"],"sub6Tc":["G04-065"],"sub6TcPs":["G04-066"],"sub6BenRong":["G04-067"],"sub6Ct":["G04-068"],"sub6TaiDon":["G04-069"],"sub6ChuaTaiDon":["G04-070"],"sub6KhongTep":["G04-071"],"sub6XnLoi":["G04-072"],"sub1x":["G04-073"],"sub2x":["G04-074"],"sub3x":["G04-075"],"sub4x":["G04-076"],"sub5x":["G04-077"],"sub6x":["G04-078"],"sub7Tai":["G04-079"],"sub7Loi":["G04-080"],"sub7Ban":["G04-081"],"sub7ChuaTep":["G04-082"],"sub7ChuaXn":["G04-083"],"sub7Dong":["G04-084"],"sub7TcKhongDd":["G04-085"],"sub7TcHetDd":["G04-086"],"signPhan":["G04-087"],"signKhongTra":["G04-088"],"signCho":["G04-089"],"signTuChoi":["G04-090"],"signKyCaLoi":["G04-091"],"signLoiKhac":["G04-092"],"signBan":["G04-093"],"signCaTai":["G04-094"],"signCaLoi":["G04-095"],"signRong":["G04-096"],"signTc":["G04-097"],"signTcTai":["G04-098"],"signTcLoi":["G04-099"],"sub7GuiLoi":["G04-100"],"success":["G04-101"],"draftLoad":["G04-102"],"draftLoadErr":["G04-103"],"sub2Kt":["G04-104"],"appK_khoikien":["G05-001"],"sh:application-list":["G05-002"],"appK_viecdansu":["G05-003"],"appK_phasan":["G05-004"],"appK_khangcao":["G05-005"],"appK_gdt":["G05-006"],"appK_phanto":["G05-007"],"applicationsEmpty":["G05-008"],"appConfirmMore":["G05-009"],"applicationsPtEmpty":["G05-010"],"applicationsErr":["G05-011"],"appSaoLoi":["G05-012"],"appLoaiKoRo":["G05-013"],"appKcThieuVb":["G05-014"],"applicationsLoading":["G05-015"],"appDetail":["G06-001","G06-030","G06-031","G06-032"],"bs1":["G06-002"],"bs2":["G06-003"],"bs4":["G06-005"],"bsOk":["G06-006"],"appDetailSign":["G06-007","G06-033","G06-034"],"appDetailSignReady":["G06-008"],"appDetailAccepted":["G06-009","G06-035"],"appDetailFee":["G06-010"],"appDetailFeeLate":["G06-011"],"appDetailReturned":["G06-012"],"bsAgain":["G06-013"],"appLaiSd":["G06-016"],"appLaiTr":["G06-017"],"appLaiBp":["G06-018"],"appKn":["G06-019"],"appKnHet":["G06-020"],"appBsHet":["G06-021"],"appBsDaNop":["G06-022"],"appDetailErr":["G06-023"],"appDetailNotFound":["G06-024"],"appTabErrDs":["G06-025"],"appTabErrTl":["G06-026"],"appTabErrVb":["G06-027"],"appDetailNdFile":["G06-028"],"appTabVb":["G06-029"],"appDetailLoading":["G06-036"],"appDetailFeeVo":["G06-037"],"appDetailFeeChuaTb":["G06-038"],"appVcl":["G06-039"],"appVclQua":["G06-040"],"appVclChan":["G06-041"],"appNhacViec":["G06-042"],"appDetailSignToChuc":["G06-043"],"appDetailSignTai":["G06-044"],"appDetailSignLoi":["G06-045"],"appDetailSignDong":["G06-046"],"appDetailSignDongLoi":["G06-047"],"appBenRong":["G06-048"],"appDetailNdTai":["G06-049"],"appDetailNdRong":["G06-050"],"appDetailNdLoiDl":["G06-051"],"appDetailNdLoiXem":["G06-052"],"appDetailNdLoiTai":["G06-053"],"appTabTaiDs":["G06-054"],"appTabRongDs":["G06-055"],"appTaoMo":["G06-056"],"appTaoVuAn":["G06-057"],"appTaoKhoa":["G06-058"],"appDetailDaNop":["G06-059"],"appTabTaiTl":["G06-062"],"appTabRongTl":["G06-063"],"appTabTaiVb":["G06-064"],"appTabRongVb":["G06-065"],"appTabTaiLs":["G06-066"],"appTabErrLs":["G06-067"],"appDetailNbv":["G06-068"],"appDetailReturnedNbv":["G06-069"],"mg1":["G07-001"],"mg2":["G07-002"],"mg3":["G07-003"],"mg4":["G07-004","G07-012"],"mg3Err":["G07-005"],"mgLate":["G07-007"],"mgDenied":["G07-008"],"mg1DaGui":["G07-009"],"mg1Ky":["G07-010"],"mg1Sap":["G07-011"],"rd1":["G08-001"],"rd2":["G08-002"],"rd3":["G08-003"],"rd3Chan":["G08-004"],"rdOk":["G08-005"],"rdAgain":["G08-006"],"sd1":["G09-001"],"sd2":["G09-002"],"sd3":["G09-003"],"sd4":["G09-004"],"sd3Err":["G09-005"],"sd2Tep":["G09-006"],"sd2TepErr":["G09-007"],"sdOk":["G09-008"],"sdNone":["G09-009"],"sd1Qua":["G09-010"],"sd1Vo":["G09-011"],"tr1":["G10-001"],"tr2":["G10-002"],"tr3":["G10-003"],"tr4":["G10-004"],"tr5":["G10-005"],"tr4Err":["G10-006"],"tr2Bang":["G10-007"],"tr2BangErr":["G10-008"],"tr2Tep":["G10-009"],"tr2Ky":["G10-010"],"trOk":["G10-011"],"trChanThuLy":["G10-012"],"trChanChuaNhan":["G10-013"],"bp1":["G11-001"],"bp2":["G11-002"],"bp3":["G11-003"],"bp4":["G11-004"],"bp3Err":["G11-005"],"bp2Ky":["G11-006"],"bp2Khac":["G11-007"],"bpOk":["G11-008"],"bpNone":["G11-009"],"sg1":["G12-001"],"sg2":["G12-002"],"sg3":["G12-003"],"sg4":["G12-004"],"sg5":["G12-005"],"sg6":["G12-006"],"sgOk":["G12-007"],"kr1":["G13-001"],"kr2":["G13-002"],"kr3":["G13-003"],"kr4":["G13-004"],"krOk":["G13-005"],"appealDetail":["G14-001","G14-020","G14-021","G14-022"],"kct1":["G14-002"],"kct2":["G14-003"],"kct3":["G14-004"],"kct2rmp":["G14-005"],"kct3rmp":["G14-006"],"kct2rtb":["G14-007"],"kct3rtb":["G14-008"],"kctOk":["G14-009"],"kctOkrmp":["G14-010"],"kctOkrtb":["G14-011"],"appealSua":["G14-012"],"appealLai":["G14-013"],"appealQuaHan":["G14-014"],"appealTamUng":["G14-015"],"appealNhap":["G14-016"],"appealKy":["G14-017"],"appealNotFound":["G14-018"],"appealErr":["G14-019"],"gdtDetail":["G15-001","G15-061","G15-062","G15-063"],"gsgdt3Err":["G15-002"],"grgdtChan":["G15-003"],"grgdt1nhap":["G15-004"],"gdtNhap":["G15-005"],"gdtTt":["G15-006","G15-064"],"gdtLai":["G15-007"],"gdtSuaHet":["G15-008"],"gdtTaiChinh":["G15-009"],"gdtNotFound":["G15-010"],"gdtErr":["G15-011"],"gsgdt1Sap":["G15-012"],"gsgdt1Qua":["G15-013"],"gsgdt1Vo":["G15-014"],"gdtDetailFix":["G15-015"],"gx1":["G15-016"],"gx1Manual":["G15-017"],"gx1Fixed":["G15-018"],"gx1Empty":["G15-019"],"gx2":["G15-020"],"gx2Err":["G15-021"],"gx3":["G15-022"],"gx3Err":["G15-023"],"gx4":["G15-024"],"gx5":["G15-025"],"gxOk":["G15-026"],"gxAgain":["G15-027"],"tx1":["G15-028"],"tx1Manual":["G15-029"],"tx1Fixed":["G15-030"],"tx1Empty":["G15-031"],"tx2":["G15-032"],"tx2Err":["G15-033"],"tx3":["G15-034"],"tx3Err":["G15-035"],"tx4":["G15-036"],"tx5":["G15-037"],"txOk":["G15-038"],"txAgain":["G15-039"],"grgdt1":["G15-040"],"grgdt2":["G15-041"],"grgdt2Err":["G15-042"],"grgdt3":["G15-043"],"gsgdt1":["G15-045"],"gsgdt2":["G15-046"],"gsgdt2Err":["G15-047"],"gsgdt3":["G15-048"],"gsgdt4":["G15-049"],"gsgdtOk":["G15-050"],"grtt1":["G15-051"],"grtt2":["G15-052"],"grtt2Err":["G15-053"],"grtt3":["G15-054"],"gstt1":["G15-056"],"gstt2":["G15-057"],"gsttOk":["G15-058"],"grgdt1sua":["G15-059"],"grgdt2sua":["G15-060"],"ptDetail":["G16-001","G16-058","G16-059","G16-060","G16-061"],"prd1":["G16-002"],"prd2":["G16-003"],"prd3":["G16-004"],"prd2err":["G16-005"],"prdOk":["G16-006"],"ptd1":["G16-007"],"ptd2":["G16-008"],"ptd3":["G16-009"],"ptd4":["G16-010"],"ptd5":["G16-011"],"ptd2err":["G16-012"],"ptdR2":["G16-013"],"ptd1khoa":["G16-014"],"ptdOk":["G16-015"],"ptDetailReturned":["G16-016","G16-062"],"pkn1":["G16-017"],"pkn2":["G16-018"],"pkn3":["G16-019"],"ykn3":["G16-020"],"pknOk":["G16-021"],"ycDetail":["G16-022","G16-063","G16-064","G16-065"],"ybs1":["G16-023"],"ybs2":["G16-024"],"ybs3":["G16-025"],"ybs4":["G16-026"],"pbs2err":["G16-027"],"ybsOk":["G16-028"],"yrd1":["G16-029"],"yrd2":["G16-030"],"yrd3":["G16-031"],"yrdOk":["G16-032"],"ytd1":["G16-033"],"ytd2":["G16-034"],"ytd3":["G16-035"],"ytd4":["G16-036"],"ytd5":["G16-037"],"ytdOk":["G16-038"],"ycDetailReturned":["G16-039"],"ykn1":["G16-040"],"yknOk":["G16-041"],"ptChoRut":["G16-042"],"ptBs":["G16-043"],"ptBsHet":["G16-044"],"ptAu":["G16-045"],"ptAuHet":["G16-046"],"ptKy":["G16-047"],"ptTraHet":["G16-048"],"pknChan":["G16-049"],"ptVaoVA":["G16-050"],"prdVA1":["G16-051"],"prdVA2":["G16-052"],"prdVA3":["G16-053"],"ptLaiBs":["G16-054"],"ptRutChan":["G16-055","G16-066","G16-067","G16-068","G16-069"],"ptNotFound":["G16-056"],"ptErr":["G16-057"],"ptDetailConfirm":["G16-070"],"mediation":["G17-001"],"mediationDetail":["G17-002","G17-037"],"mediationDoc":["G17-003"],"hgReply":["G17-004"],"hgReplyNo":["G17-005"],"hgChange":["G17-006"],"hgDelay":["G17-007"],"hgDelayView":["G17-008"],"mediationDocNoFile":["G17-009"],"sh:mediation":["G17-010"],"mediationDone":["G17-011","G17-038"],"hgReplyView":["G17-012"],"hgReview":["G17-013"],"hgr2":["G17-014"],"hgr3":["G17-015"],"hgr4":["G17-016"],"hgrOk":["G17-017"],"hgr3err":["G17-018"],"hgr2err":["G17-019"],"hgr1Nhap":["G17-020"],"hgr1Qua":["G17-021"],"mediationErrMa":["G17-022"],"mediationErrTai":["G17-023"],"mediationNotFound":["G17-024"],"mediationTbEmpty":["G17-025","G17-039"],"mediationTbErr":["G17-026"],"mediationTtEmpty":["G17-027"],"mediationHet":["G17-028"],"mediationPhien":["G17-029"],"hgDelayNoPhien":["G17-030"],"mediationDetailDt":["G17-031","G17-040"],"hgReplyDt":["G17-032"],"hgChangeDt":["G17-033"],"hgDelayDt":["G17-034"],"mediationEmpty":["G17-035"],"mediationErr":["G17-036"],"evidence1":["G18-001"],"evidence2":["G18-002"],"evidence3":["G18-003"],"evidence2Thoat":["G18-004"],"evidence2err":["G18-005"],"evidenceOk":["G18-006"],"evidence1Chon":["G18-007"],"evidence1Loi":["G18-008"],"evidence1Tim":["G18-009"],"evidence1Tim2":["G18-010"],"evidence1Tai":["G18-011"],"evidence1LoiTai":["G18-012"],"evidence1Rong":["G18-013"],"evidence2Tai":["G18-014"],"evidence2Nhap":["G18-015"],"evidence2errDong":["G18-016"],"evidence2TepLoi":["G18-017"],"evidence3Tao":["G18-018"],"evidence3LoiTao":["G18-019"],"evidence3Qua":["G18-020"],"evidence3DaKy":["G18-021"],"evidence3Gui":["G18-022"],"evidence3GuiLoi":["G18-023"],"evidenceChan1":["G18-024"],"evidenceChan2":["G18-025"],"defenders":["G19-001"],"bvd1":["G19-002"],"bvd2":["G19-003"],"bvd3":["G19-004"],"bvd4":["G19-005"],"bvd5":["G19-006"],"defenderPreview":["G19-007"],"bvd5KyLai":["G19-008"],"bvn4":["G19-009"],"bvn5":["G19-010"],"bvd2Xt":["G19-011"],"bvd2Err":["G19-012"],"bvd1Err":["G19-013"],"bvd4Nhap":["G19-014"],"bvn1":["G19-015"],"bvn2":["G19-016"],"bvn2Err":["G19-017"],"bvn2Ld":["G19-018"],"bvn1Empty":["G19-019"],"bvOk":["G19-020"],"defenderView":["G19-021","G19-025"],"defenderViewOk":["G19-022","G19-026"],"defenderViewNo":["G19-023","G19-027"],"defendersEmpty":["G19-024"],"defendersCatBot":["G19-028"],"cases":["G20-001"],"caseDetail":["G20-002"],"dyc1_tt":["G20-003"],"caseDetailPaused":["G20-004","G20-095","G20-096","G20-097","G20-098","G20-099","G20-100","G20-101"],"caseDetailReview":["G20-005"],"caseDetailHear":["G20-006"],"caseDetailJudged":["G20-007","G20-102","G20-103","G20-104"],"caseDetailJudgedTab":["G20-008"],"caseDetailDismissed":["G20-009","G20-105","G20-106","G20-107","G20-108","G20-109"],"caseDetailLoading":["G20-010"],"caseDetailErr":["G20-011"],"caseDetailCcHom":["G20-012"],"caseDetailCcQua":["G20-013"],"caseDetailNoFee":["G20-014"],"caseDetailGoiY":["G20-015","G20-110","G20-111","G20-112"],"caseDetailGoiYQua":["G20-016"],"caseDetailGoiYKhoa":["G20-017"],"caseDetailYcdl":["G20-018","G20-113"],"caseDetailNoJudg":["G20-019"],"caseDetailDefendantKhoa":["G20-020"],"caseDetailRelatedKhoa":["G20-021"],"caseDetailDon":["G20-022"],"caseDetailDonTt":["G20-023"],"caseDetailDonEmpty":["G20-024"],"caseDetailDonKhoa":["G20-025"],"caseDetailTao":["G20-026"],"caseDetailTaoKhoa":["G20-027"],"caseDetailTaoBd":["G20-028"],"caseDetailStages":["G20-029"],"caseDetailStagesKq":["G20-030"],"caseDetailStagesKhoa":["G20-031","G20-114","G20-115","G20-116","G20-117","G20-118","G20-119"],"caseDetailStagesLoad":["G20-032","G20-120"],"caseDetailStagesErr":["G20-033","G20-121"],"caseDetailStagesEmpty":["G20-034","G20-122","G20-123","G20-124"],"caseDetailHearLoad":["G20-035"],"caseDetailHearErr":["G20-036"],"caseDetailHearEmpty":["G20-037"],"caseDetailHearOnline":["G20-038"],"caseDetailHearDone":["G20-039"],"caseDetailHearAbsent":["G20-040"],"caseDetailHearExpired":["G20-041"],"caseDetailHearPost":["G20-042"],"caseDetailHearPaused":["G20-043"],"caseDetailHearChange":["G20-044"],"caseDetailDocs":["G20-045"],"caseDetailDocsKc":["G20-046"],"caseDetailDocsEmpty":["G20-047"],"caseDetailEvi":["G20-048"],"caseDetailEviInfo":["G20-049"],"caseDetailEviLoad":["G20-050"],"caseDetailEviErr":["G20-051"],"caseDetailEviEmpty":["G20-052"],"caseDetailJudgKhoa":["G20-053","G20-125"],"caseDetailDismissedTab":["G20-054"],"caseDetailHist":["G20-055"],"caseDetailHistLoad":["G20-056"],"caseDetailHistErr":["G20-057"],"caseDetailHistEmpty":["G20-058"],"caseDetailPtCap":["G20-059","G20-126","G20-127","G20-128"],"caseDetailGdt":["G20-060","G20-129","G20-130","G20-131","G20-132","G20-133","G20-134"],"caseDetailStLai":["G20-061","G20-135","G20-136","G20-137","G20-138","G20-139"],"caseDetailStLaiCap":["G20-062"],"caseDetailChuyenToa":["G20-063"],"caseDetailChuyenToaCap":["G20-064"],"caseDetailGop":["G20-065"],"caseDetailGopDon":["G20-066"],"caseDetailNhap":["G20-067"],"caseDetailKtg":["G20-068"],"caseDetailKtgCap":["G20-069"],"casesEmpty":["G20-070"],"casesTt":["G20-071"],"casesBanDong":["G20-072"],"casesBanMoi":["G20-073"],"casesCapPt":["G20-074"],"casesMore20":["G20-075"],"casesMoreErr":["G20-076"],"casesLoading":["G20-077"],"casesErr":["G20-078"],"casesNoMatch":["G20-079"],"casesPhien":["G20-080"],"casesTtSheet":["G20-081"],"dyc1_thtt":["G20-082"],"dyc1_loi":["G20-083"],"dyc2_tt_loi":["G20-084"],"dyc2_bs_tc":["G20-085"],"dyc2_bs_khong":["G20-086"],"dyc2_tt_ky":["G20-087"],"dycCp_loi":["G20-088"],"dyc3_loi":["G20-089"],"dyc3_rong":["G20-090"],"dyc4_da":["G20-091"],"dycTai":["G20-092"],"dycChan":["G20-093"],"caseDetailDonNhap":["G20-094"],"caseDetailEviKhoa":["G20-140","G20-141"],"vaBangMau":["G21-001"],"dm0":["G21-002","G21-112","G21-113","G21-114","G21-115","G21-116","G21-117"],"dm0t":["G21-003"],"dm1":["G21-004","G21-118","G21-119","G21-120","G21-121","G21-122","G21-123"],"dm1t":["G21-005"],"dm2":["G21-006","G21-124","G21-125","G21-126","G21-127","G21-128","G21-129"],"dm2t":["G21-007"],"dm3":["G21-008","G21-130","G21-131","G21-132","G21-133","G21-134","G21-135"],"dm3t":["G21-009"],"dm4":["G21-010","G21-136","G21-137","G21-138","G21-139","G21-140","G21-141"],"dm4t":["G21-011"],"dm5":["G21-012","G21-142","G21-143","G21-144","G21-145","G21-146","G21-147"],"dm5t":["G21-013"],"dm6":["G21-014","G21-148","G21-149","G21-150","G21-151","G21-152","G21-153"],"dm6t":["G21-015"],"dm7":["G21-016","G21-154","G21-155","G21-156","G21-157","G21-158","G21-159"],"dm7t":["G21-017"],"dm8":["G21-018","G21-160","G21-161","G21-162","G21-163","G21-164","G21-165"],"dm8t":["G21-019"],"dm9":["G21-020","G21-166","G21-167","G21-168","G21-169","G21-170","G21-171"],"dm9t":["G21-021"],"dm10":["G21-022","G21-172","G21-173","G21-174","G21-175","G21-176","G21-177"],"dm10t":["G21-023"],"dm11":["G21-024","G21-178","G21-179","G21-180","G21-181","G21-182","G21-183"],"dm11t":["G21-025"],"dm12":["G21-026","G21-184","G21-185","G21-186","G21-187","G21-188","G21-189"],"dm12t":["G21-027"],"dm13":["G21-028","G21-190","G21-191","G21-192","G21-193","G21-194","G21-195"],"dm13t":["G21-029"],"dm14":["G21-030","G21-196","G21-197","G21-198","G21-199","G21-200","G21-201"],"dm14t":["G21-031"],"dm15":["G21-032","G21-202","G21-203","G21-204","G21-205","G21-206","G21-207"],"dm15t":["G21-033"],"dm16":["G21-034","G21-208","G21-209","G21-210","G21-211","G21-212","G21-213"],"dm16t":["G21-035"],"dm17":["G21-036","G21-214","G21-215","G21-216","G21-217","G21-218","G21-219"],"dm17t":["G21-037"],"dm18":["G21-038","G21-220","G21-221","G21-222","G21-223","G21-224","G21-225"],"dm18t":["G21-039"],"dm19":["G21-040","G21-226","G21-227","G21-228","G21-229","G21-230","G21-231"],"dm19t":["G21-041"],"dm20":["G21-042","G21-232","G21-233","G21-234","G21-235","G21-236","G21-237"],"dm20t":["G21-043"],"dm21":["G21-044","G21-238","G21-239","G21-240","G21-241","G21-242","G21-243"],"dm21t":["G21-045"],"dm22":["G21-046","G21-244","G21-245","G21-246","G21-247","G21-248","G21-249"],"dm22t":["G21-047"],"dm23":["G21-048","G21-250","G21-251","G21-252","G21-253","G21-254","G21-255"],"dm23t":["G21-049"],"dm24":["G21-050","G21-256","G21-257","G21-258","G21-259","G21-260","G21-261"],"dm24t":["G21-051"],"dm25":["G21-052","G21-262","G21-263","G21-264","G21-265","G21-266","G21-267"],"dm25t":["G21-053"],"dm26":["G21-054","G21-268","G21-269","G21-270","G21-271","G21-272","G21-273"],"dm26t":["G21-055"],"dm27":["G21-056","G21-274","G21-275","G21-276","G21-277","G21-278","G21-279"],"dm27t":["G21-057"],"dm28":["G21-058","G21-280","G21-281","G21-282","G21-283","G21-284","G21-285"],"dm28t":["G21-059"],"dm29":["G21-060","G21-286","G21-287","G21-288","G21-289","G21-290","G21-291"],"dm29t":["G21-061"],"dm30":["G21-062","G21-292","G21-293","G21-294","G21-295","G21-296","G21-297"],"dm30t":["G21-063"],"dm31":["G21-064","G21-298","G21-299","G21-300","G21-301","G21-302","G21-303"],"dm31t":["G21-065"],"dm32":["G21-066","G21-304","G21-305","G21-306","G21-307","G21-308","G21-309"],"dm32t":["G21-067"],"dm33":["G21-068","G21-310","G21-311","G21-312","G21-313","G21-314","G21-315"],"dm33t":["G21-069"],"dm34":["G21-070","G21-316","G21-317","G21-318","G21-319","G21-320","G21-321"],"dm34t":["G21-071"],"dm35":["G21-072","G21-322","G21-323","G21-324","G21-325","G21-326","G21-327"],"dm35t":["G21-073"],"dm36":["G21-074","G21-328","G21-329","G21-330","G21-331","G21-332","G21-333"],"dm36t":["G21-075"],"dm37":["G21-076","G21-334","G21-335","G21-336","G21-337","G21-338","G21-339"],"dm37t":["G21-077"],"dm38":["G21-078","G21-340","G21-341","G21-342","G21-343","G21-344","G21-345"],"dm38t":["G21-079"],"dm39":["G21-080","G21-346","G21-347","G21-348","G21-349","G21-350","G21-351"],"dm39t":["G21-081"],"dm40":["G21-082","G21-352","G21-353","G21-354","G21-355","G21-356","G21-357"],"dm40t":["G21-083"],"dm41":["G21-084","G21-358","G21-359","G21-360","G21-361","G21-362","G21-363"],"dm41t":["G21-085"],"dm42":["G21-086","G21-364","G21-365","G21-366","G21-367","G21-368","G21-369"],"dm42t":["G21-087"],"dm43":["G21-088","G21-370","G21-371","G21-372","G21-373","G21-374","G21-375"],"dm43t":["G21-089"],"dm44":["G21-090","G21-376","G21-377","G21-378","G21-379","G21-380","G21-381"],"dm44t":["G21-091"],"dm45":["G21-092","G21-382","G21-383","G21-384","G21-385","G21-386","G21-387"],"dm45t":["G21-093"],"dm46":["G21-094","G21-388","G21-389","G21-390","G21-391","G21-392","G21-393"],"dm46t":["G21-095"],"dm47":["G21-096","G21-394","G21-395","G21-396","G21-397","G21-398","G21-399"],"dm47t":["G21-097"],"dm48":["G21-098","G21-400","G21-401","G21-402","G21-403","G21-404","G21-405"],"dm48t":["G21-099"],"dm49":["G21-100","G21-406","G21-407","G21-408","G21-409","G21-410","G21-411"],"dm49t":["G21-101"],"dm50":["G21-102","G21-412","G21-413","G21-414","G21-415","G21-416","G21-417"],"dm50t":["G21-103"],"dm51":["G21-104","G21-418","G21-419","G21-420","G21-421","G21-422","G21-423"],"dm51t":["G21-105"],"dm52":["G21-106","G21-424","G21-425","G21-426","G21-427","G21-428","G21-429"],"dm52t":["G21-107"],"dm53":["G21-108","G21-430","G21-431","G21-432","G21-433","G21-434","G21-435"],"dm53t":["G21-109"],"dm54":["G21-110","G21-436","G21-437","G21-438","G21-439","G21-440","G21-441"],"dm54t":["G21-111"],"kc1":["G22-001"],"kc2":["G22-002"],"kc3":["G22-003"],"kc4":["G22-004"],"kc5":["G22-005"],"kcOk":["G22-006"],"kcs1":["G22-007"],"kcs2":["G22-008"],"kcs3":["G22-009"],"kcs4":["G22-010"],"kcsOk":["G22-011"],"kqh1":["G22-012"],"kqh2":["G22-013"],"kqh3":["G22-014"],"kqh4":["G22-015"],"kqhOk":["G22-016"],"ykc1":["G22-017"],"ykc2":["G22-018"],"ykc3":["G22-019"],"ykc4":["G22-020"],"ykcOk":["G22-021"],"cc1":["G22-022"],"cc2":["G22-023"],"cc3":["G22-024"],"ccOk":["G22-025"],"bpt1":["G22-026"],"bpt2":["G22-027"],"bpt3":["G22-028"],"bpt4":["G22-029"],"bptOk":["G22-030"],"bph1":["G22-031"],"bph2":["G22-032"],"bph3":["G22-033"],"bph4":["G22-034"],"bphOk":["G22-035"],"pbsOk":["G22-036"],"caseDetailHoan":["G22-037"],"pbs3":["G22-038"],"pbs4":["G22-039"],"caseDetailDefendant":["G23-001"],"caseDetailRelated":["G23-002"],"px1":["G23-003"],"px1Fee":["G23-004"],"px2":["G23-005"],"px3":["G23-006"],"px3Err":["G23-007"],"px4":["G23-008"],"px4Err":["G23-009"],"px5":["G23-010"],"px6":["G23-011"],"pxOk":["G23-012"],"pxStage":["G23-013"],"pxNoRight":["G23-014"],"pxJudged":["G23-015"],"pxLate":["G23-016"],"yx1":["G23-017"],"yx1Fee":["G23-018"],"yx2":["G23-019"],"yx3":["G23-020"],"yx3Err":["G23-021"],"yx4":["G23-022"],"yx4Err":["G23-023"],"yx5":["G23-024"],"yx6":["G23-025"],"yxOk":["G23-026"],"yxStage":["G23-027"],"yxNoRight":["G23-028"],"yxJudged":["G23-029"],"yxLate":["G23-030"],"pyk1":["G23-031"],"pyk2":["G23-032"],"pyk2Err":["G23-033"],"pyk3":["G23-034"],"pyk4":["G23-035"],"pykOk":["G23-036"],"pykAgain":["G23-037"],"yyk1":["G23-038"],"yyk2":["G23-039"],"yyk2Err":["G23-040"],"yyk4":["G23-041"],"yykOk":["G23-042"],"yykAgain":["G23-043","G23-044","G23-045","G23-046","G23-047","G23-048","G23-049","G23-050"],"dyc1":["G24-001"],"dyc2_hoan":["G24-002"],"dyc2_bs":["G24-003"],"dyc2_tt":["G24-004"],"dyc3":["G24-005"],"dyc4":["G24-006"],"dyc2_xt":["G24-007"],"dyc2_tl":["G24-008"],"dyc2_gd":["G24-009"],"dycCp":["G24-010"],"dyc3g":["G24-011"],"dyc4g":["G24-012"],"dyc2_thtt":["G24-013"],"dyc2_tdc":["G24-014"],"dyc1_gd":["G24-015"],"dyc1_bs":["G24-016"],"dycOk":["G24-017"],"nyyk1":["G24-019"],"nyyk2":["G24-020"],"nyykOk":["G24-021"],"kkyk1":["G24-022"],"kkyk2":["G24-023"],"kkykOk":["G24-024"],"ndyk1":["G24-025"],"ndyk2":["G24-026"],"ndykOk":["G24-027"],"nyyk4":["G24-028"],"kkyk4":["G24-029"],"ndyk4":["G24-030"],"caseCopyNhap":["G25-001"],"caseCopyNhapLoad":["G25-002"],"caseCopyNhapErr":["G25-003"],"caseCopyErr":["G25-004"],"caseCopyDsLoad":["G25-005"],"caseCopyDsErr":["G25-006"],"caseCopyDsEmpty":["G25-007"],"caseCopyPreview":["G25-008"],"caseCopyPreviewKy":["G25-009"],"caseCopyPreviewLoad":["G25-010"],"caseCopyPreviewErr":["G25-011"],"caseCopyChanged":["G25-012"],"caseCopyBcErr":["G25-013"],"caseCopyTc":["G25-014"],"caseCopyCdErr":["G25-015"],"caseCopyNhacXem":["G25-016"],"caseCopy":["G25-017"],"caseCopyCourt":["G25-018"],"caseCopyOk":["G25-019"],"caseCopyPreviewErrNhap":["G25-020"],"caseCopyTdTai":["G25-021","G25-022"],"caseCopyTdLoi":["G25-023","G25-024"],"caseCopyKyCho":["G25-025","G25-026"],"caseCopyKyChoTc":["G25-027","G25-028"],"caseCopyLuuDang":["G25-029"],"caseCopyLuuLoi":["G25-030"],"caseCopyGuiLoi":["G25-031"],"proceedings":["G26-001"],"proceedingDetail":["G26-002","G26-031","G26-032","G26-033","G26-034","G26-035","G26-036","G26-037"],"psDonDetail":["G26-003","G26-028","G26-029","G26-030"],"psDonDetailDs":["G26-004"],"psLoiLoai":["G26-005"],"psLoiDon":["G26-006"],"ps05_1Khoa":["G26-007"],"ps03_1":["G26-008"],"ps03_2":["G26-009"],"ps03_3":["G26-010"],"ps03_4":["G26-011"],"ps04_1":["G26-012"],"ps04_2":["G26-013"],"ps04_3":["G26-014"],"ps04_4":["G26-015"],"ps05_1":["G26-016"],"ps05_2":["G26-017"],"ps05_3":["G26-018"],"ps05_4":["G26-019"],"ps06_1":["G26-020"],"ps06_2":["G26-021"],"ps06_3":["G26-022"],"ps06_4":["G26-023"],"ps03Ok":["G26-024"],"ps04Ok":["G26-025"],"ps05Ok":["G26-026"],"ps06Ok":["G26-027"],"psDonDetailTraLai":["G26-038"],"psDonDetailHet":["G26-039"],"finance":["G27-001"],"financeDetail":["G27-002","G27-034"],"financePayCopied":["G27-003"],"financePayCopyErr":["G27-004"],"financePayBusy":["G27-005"],"financePayNoAmount":["G27-006"],"financePayOpen":["G27-007"],"dvcqgExt":["G27-008"],"financePayClosed":["G27-009"],"financeDetailReduced":["G27-010"],"financeDetailUnknown":["G27-011","G27-035"],"financeDetailProxy":["G27-012","G27-036"],"financeDetailLs":["G27-013"],"financeDone":["G27-014"],"financeDetailPaid":["G27-015"],"financePayNoNeed":["G27-016"],"financeDetailExempt":["G27-017","G27-037"],"financeDetailPaidLs":["G27-018"],"financeEmpty":["G27-019"],"financeErr":["G27-020"],"mailDetailNopTien":["G27-021"],"financeLoading":["G27-022"],"financeKhongGap":["G27-023"],"financeFilterOn":["G27-024"],"financeDoneGiuLoai":["G27-025"],"financeSearchKhongDau":["G27-026"],"financeHsPick":["G27-027"],"financeHsPickNone":["G27-028"],"financeDoneKy90":["G27-029"],"financeDoneKy":["G27-030"],"financeMore":["G27-031"],"financeNoMatch":["G27-032"],"financeDoneTrong":["G27-033"],"tasks":["G28-001","G28-002","G28-003","G28-004","G28-005"],"calPersonal":["G29-001"],"calList":["G29-003"],"calEmpty":["G29-004"],"calEvent":["G29-005"],"calDue":["G29-006"],"hearingDetail":["G29-007"],"attendReply":["G29-008"],"attendAbsent":["G29-009"],"attendAbsentErr":["G29-010"],"attendReplyOnline":["G29-011"],"attendAbsentShort":["G29-012"],"attendAbsentLong":["G29-013"],"attendAbsentFileErr":["G29-014"],"attendAbsentFull":["G29-015"],"attendAbsentUploading":["G29-016"],"attendAbsentExpired":["G29-017"],"waitingRoomEarly":["G29-018"],"waitingRoomLive":["G29-019"],"waitingRoomNoLink":["G29-020"],"hearingDetailDone":["G29-021"],"hearingRules":["G29-022"],"waitingRoom":["G29-023"],"phongHopExt":["G29-024"],"waitingRoomErr":["G29-025"],"hearingDetailPost":["G29-026"],"hearingHistory":["G29-027"],"calDueClash":["G29-028"],"calPast":["G29-029"],"calRemind":["G29-030"],"attendAbsentFileBig":["G29-031"],"calUrgentOpen":["G29-032"],"calUrgentMany":["G29-033"],"calLoading":["G29-034"],"calErr":["G29-035"],"calMonthEmpty":["G29-036"],"calEventPost":["G29-037"],"calEventRoomLoad":["G29-038"],"calDueUrgent":["G29-039"],"calDueChange":["G29-040"],"calDueMore":["G29-041"],"calDueLoad":["G29-042"],"calDueErr":["G29-043"],"calDueEmpty":["G29-044"],"calPastDoc":["G29-045"],"calPastDocNone":["G29-046"],"calPastLoad":["G29-047"],"calPastErr":["G29-048"],"calPastEmpty":["G29-049"],"calRemindLoad":["G29-050"],"calRemindErr":["G29-051"],"calRemindSaving":["G29-052"],"calRemindSaveErr":["G29-053"],"hearingDetailExpired":["G29-054"],"hearingDetailReset":["G29-055"],"hearingDetailResetN":["G29-056"],"hearingDetailOnline":["G29-057"],"hearingDetailClash":["G29-058"],"hearingDetailPaused":["G29-059"],"hearingDetailNotReq":["G29-060"],"hearingDecree":["G29-061"],"hearingDocView":["G29-062"],"hearingDocViewLoad":["G29-063"],"hearingDocViewErr":["G29-064"],"hearingDocViewFileErr":["G29-065"],"hearingDocViewNoFile":["G29-066"],"hearingLoad":["G29-067"],"hearingErr":["G29-068"],"hearingBadLink":["G29-069"],"hearingDetailSoon":["G29-070"],"hearingDetailDoneExp":["G29-071"],"hearingDetailAbsent":["G29-072"],"hearingDetailPostN":["G29-073"],"attendReplySwitch":["G29-074"],"attendAbsentSwitch":["G29-075"],"attendAbsentUploadErr":["G29-076"],"attendSendErr":["G29-077"],"waitingRoomNoCode":["G29-078"],"aid":["G30-001"],"aidNone":["G30-002","G30-013"],"aidCond":["G30-003"],"aidCondNone":["G30-004","G30-014"],"aidCondErr":["G30-005"],"aidPoint":["G30-006"],"news":["G30-007"],"article":["G30-008"],"guidesPortal":["G30-009"],"guidePortal":["G30-010"],"guidesProc":["G30-011"],"guideProc":["G30-012"],"guidesProcTim":["G30-015"],"guidesProcRong":["G30-016"],"guidesProcTt":["G30-017"],"guideProcHs":["G30-018"],"guideProcPhi":["G30-019"],"guideProcTh":["G30-020"],"guideProcTa":["G30-021"],"guideProcTaKq":["G30-022"],"newsTim":["G30-023","G30-024","G30-025","G30-026","G30-027"],"newsLocMo":["G30-028"],"newsLoc":["G30-029"],"newsRong":["G30-030"],"aidLoc":["G30-031"],"aidTinh":["G30-032"],"aidPoint2":["G30-033"],"aidPoint3":["G30-034"],"aidCondTim":["G30-035"],"guidesPortalTl":["G30-036","G30-037","G30-038","G30-039","G30-040","G30-041"],"guidesPortalTlNhom":["G30-042"],"guidesPortalTlRong":["G30-043"],"inbox":["G31-001"],"mailDetail":["G31-002"],"attachment":["G31-003"],"attachmentErr":["G31-004"],"attachmentTai":["G31-005"],"attachmentKhongXem":["G31-006"],"inboxErr":["G31-007"],"mailDetailErr":["G31-008"],"mailDetailNoFile":["G31-009"],"mailDetailThay":["G31-010"],"mailDetailChuaLink":["G31-011"],"mailDetailKhoa":["G31-012"],"mailDetailViec":["G31-013"],"mailDetailViecHet":["G31-014"],"mailCtaBs":["G31-015"],"mailCtaAp":["G31-016"],"mailCtaTt":["G31-017"],"mailCtaKq":["G31-018"],"mailCtaNoHs":["G31-019"],"inboxPl":["G31-020"],"inboxPlQt":["G31-021"],"inboxDangLoc":["G31-022"],"inboxDangLocTu":["G31-023"],"inboxDangLocBl":["G31-024"],"inboxTai":["G31-025"],"inboxErrMay":["G31-026"],"inboxRongHt":["G31-027"],"inboxRongQt":["G31-028"],"inboxRongLt":["G31-029"],"inboxRongLoc":["G31-030"],"inboxHsTim":["G31-031"],"inboxHsTimRong":["G31-032"],"mailDetailTai":["G31-033"],"mailDetailErrMay":["G31-034"],"mailDetailDon":["G31-035"],"mailDetailXxl":["G31-036"],"xxl1":["G31-037"],"xxl2":["G31-038"],"xxl3":["G31-039"],"xxl4":["G31-040"],"xxl5":["G31-041"],"xxl2Tai":["G31-042"],"xxl1Uq":["G31-043"],"xxlOk":["G31-044"],"mailDetailXxlTiep":["G31-045"],"mailDetailXxlGui":["G31-046"],"mailDetailXxlHet":["G31-047"],"mailDetailGiu":["G31-048"],"mailDetailVk":["G31-049"],"mailDetailGtt":["G31-050"],"services2":["G32-001"],"tl1":["G33-001"],"tl2":["G33-002"],"tl3":["G33-003"],"tl4":["G33-004"],"tl4Ky":["G33-005"],"tl4Bs":["G33-006"],"tl4Dang":["G33-007"],"tl4Loi":["G33-008"],"tl4LoiNhap":["G33-009"],"tl4KyCd":["G33-010"],"tl4Gui":["G33-011"],"tl2Bs":["G33-012"],"tl2Err":["G33-013"],"tl2ErrTrang":["G33-014"],"tl2Max":["G33-015"],"tl2Tinh":["G33-016"],"tl2Tep":["G33-017"],"tl2TepErr":["G33-018"],"tl2Kho":["G33-019"],"tl2TepMax":["G33-020"],"tl1k":["G33-021"],"tl2k":["G33-022"],"tl3k":["G33-023"],"tl3kErr":["G33-024"],"tl3kTcErr":["G33-025"],"tl3kCk":["G33-026"],"tl2kQd":["G33-027"],"tl2kErr":["G33-028"],"tlOk":["G33-029"],"copyList":["G33-030"],"copyDetail":["G33-031"],"copyWithdraw":["G33-032"],"copyWithdrawKhac":["G33-033"],"copyWithdrawErrTrang":["G33-034"],"copyWithdrawErr30":["G33-035"],"copyWithdrawBusy":["G33-036"],"copyDetailSupp":["G33-037"],"copySupp":["G33-038"],"copySuppFiles":["G33-039"],"copySuppErr":["G33-040"],"copySuppKho":["G33-041"],"copySuppSheet":["G33-042"],"copyDetailFee":["G33-043"],"copyDetailDone":["G33-044"],"copyDetailRejected":["G33-045"],"copyDetailDraft":["G33-046"],"copyDraftDelete":["G33-047"],"copyDetailLoad":["G33-048"],"copyDetailErr":["G33-049"],"copyDetailNotFound":["G33-050"],"tl1Nhap":["G33-051"],"tl2Nhap":["G33-052"],"copyDetailSc":["G33-053"],"copyDetailScNhap":["G33-054"],"copyDetailRut":["G33-055"],"copyDetailSolved":["G33-056"],"copyDetailWait":["G33-057"],"copyDetailSuppLate":["G33-058"],"copySuppLate":["G33-059"],"copyDetailSuppSent":["G33-060"],"copyDetailMoved":["G33-061"],"copyDetailRutOk":["G33-062"],"tl1All":["G33-063"],"tl1NoMatch":["G33-064"],"tl1Load":["G33-065"],"tl1DsErr":["G33-066"],"tl1Empty":["G33-067"],"tl1Sel":["G33-068"],"tl1SelQd":["G33-069"],"tl1SelKhoa":["G33-070"],"tl1Err":["G33-071"],"tl1kErr":["G33-072"],"copyListEmpty":["G33-073"],"copyListMore":["G33-074"],"copyListLoad":["G33-075"],"copyListErr":["G33-076"],"copyListNoMatch":["G33-077"],"copyListSaved":["G33-078"],"tlOkBs":["G33-079"],"caseDetailBa":["G33-080"],"tl2Va":["G33-081"],"tl1Va":["G33-082"],"tl1VaChuaBa":["G33-083"],"tl1VaKt":["G33-084"],"tl1VaLoi":["G33-085"],"tl2VaBa":["G33-086"],"tl1VaBa":["G33-087"],"tl1VaNhap":["G33-088"],"copyDetailMoc":["G33-089"],"copyDetailDoneKqMo":["G33-090"],"copyDetailDoneKqTai":["G33-091"],"copyDetailDoneKqLoiMo":["G33-092"],"copyDetailDoneKqLoiTai":["G33-093"],"copyDetailDoneHsMo":["G33-094"],"copyDetailDoneHsTai":["G33-095"],"copyDetailDoneHsLoiMo":["G33-096"],"copyDetailDoneHsLoiTai":["G33-097"],"copyDraftDeleteBusy":["G33-098"],"copyDraftDeleteErr":["G33-099"],"copyWithdrawDmTai":["G33-100"],"copyWithdrawLoi":["G33-101"],"copyListLamMoi":["G33-102"],"tl1VaVbLoi":["G33-103"],"copySuppTepLoi":["G33-104"],"copySuppKhoOk":["G33-105"],"copySuppGuiLoi":["G33-106"],"tl3kUq":["G33-107"],"tl3kUqTep":["G33-108"],"tl3kUqErr":["G33-109"],"tl3kUqTepErr":["G33-110"],"tl2LoiTai":["G33-111","G33-112"],"tl2LoiKho":["G33-113","G33-114"],"tl2LoiXem":["G33-115","G33-116"],"tl4TdTai":["G33-117"],"tl4TdLoi":["G33-118"],"tl4KyCho":["G33-119"],"tl4KyChoTc":["G33-120"],"tl4LuuDang":["G33-121"],"tl4LuuLoi":["G33-122"],"complaintDetailTt":["G34-001"],"complaintsTt":["G34-002"],"complaintTt":["G34-003","G34-069","G34-070","G34-071"],"complaintTtDone":["G34-004","G34-072","G34-073","G34-074"],"knSecondTt":["G34-005"],"knSecondTtOk":["G34-006"],"complaintTtL2":["G34-007"],"complaintsTtErr":["G34-008"],"complaintsTtGui":["G34-009"],"complaintsTtLoc":["G34-010"],"complaintsTtLocErr":["G34-011"],"complaintsTtL2Khoa":["G34-012"],"complaintsTtL2Da":["G34-013"],"complaintsTtNhapL2":["G34-014"],"complaintsTtL2Gui":["G34-015"],"complaintsTtNhapL2Het":["G34-016"],"complaintsTtLocTaiLoi":["G34-017"],"complaintsTtTimTaiLoi":["G34-018"],"kqd1":["G34-019"],"kqd2":["G34-020"],"kqd3":["G34-021"],"kqd4":["G34-022"],"khv1":["G34-023"],"khv2":["G34-024"],"khv3":["G34-025"],"khv4":["G34-026"],"ktv1":["G34-027"],"ktv2":["G34-028"],"ktv3":["G34-029"],"ktv4":["G34-030"],"kvaOk":["G34-031"],"kqd1Doi":["G34-032"],"kqd1Vb":["G34-033"],"kqd1Sap":["G34-034"],"kqd1Don":["G34-035"],"kqd2Don":["G34-036"],"kqd3Don":["G34-037"],"kqd1Loi":["G34-038"],"kqd1Tong":["G34-039"],"kqd1Empty":["G34-040"],"khv1Het":["G34-041"],"khv1Doi":["G34-042"],"ktv1Doi":["G34-043"],"khv1Kg":["G34-044"],"khv2Kg":["G34-045"],"khv3Kg":["G34-046"],"khv4Kg":["G34-047"],"ktv1Kg":["G34-048"],"ktv2Kg":["G34-049"],"ktv4Kg":["G34-050"],"kvaOkDon":["G34-051"],"kqdNhapLoi":["G34-052"],"kvaOkTc":["G34-053"],"kvaOkL":["G34-054"],"kvaOkLTc":["G34-055"],"kvaOkErr":["G34-056"],"kqd1L":["G34-057"],"kqd2L":["G34-058"],"kqd3L":["G34-059"],"kqd4L":["G34-060"],"khv1L":["G34-061"],"khv2L":["G34-062"],"khv3L":["G34-063"],"khv4L":["G34-064"],"ktv1L":["G34-065"],"ktv2L":["G34-066"],"ktv3L":["G34-067"],"ktv4L":["G34-068"],"complaints":["G35-001"],"choose":["G35-002"],"chooseTc":["G35-003"],"complaintDetailLoi":["G35-004"],"complaintDetailTc":["G35-005","G35-057","G35-075"],"withdrawTc":["G35-006"],"knNext":["G35-007"],"knOpinion":["G35-008"],"knNextOk":["G35-009"],"knOpinionOk":["G35-010"],"complaintDetailRut":["G35-011","G35-058"],"complaintsDraftDel":["G35-012"],"complaintsEmpty":["G35-013"],"complaintsNhapKy":["G35-014"],"complaintsTim":["G35-015"],"complaintsTai":["G35-016"],"complaintsErr":["G35-017"],"complaintsLoc":["G35-018"],"complaintDetail":["G35-019"],"withdrawConfirm":["G35-020"],"withdrawLoi":["G35-021"],"withdrawOrg":["G35-022"],"knSecond":["G35-023"],"knSecondOk":["G35-024"],"withdraw":["G35-025"],"khc1":["G35-026"],"khc2":["G35-027"],"khc3":["G35-028"],"khc4":["G35-029"],"khc5":["G35-030"],"ktc1":["G35-031"],"ktc2":["G35-032"],"ktc3":["G35-033"],"ktc4":["G35-034"],"ktc5":["G35-035"],"kpa1":["G35-036"],"kpa2":["G35-037"],"kpa3":["G35-038"],"kpa4":["G35-039"],"kpa5":["G35-040"],"khcOk":["G35-041"],"ktcOk":["G35-042"],"kpaOk":["G35-043"],"complaintDetailCg0":["G35-044","G35-059"],"complaintDetailCg1":["G35-045"],"complaintDetailCg2":["G35-046"],"complaintDetailCg4":["G35-047"],"complaintDetailCg5":["G35-048"],"complaintDetailCg6":["G35-049"],"complaintDetailCg9":["G35-050"],"complaintDetailKpa":["G35-051"],"ktc1T":["G35-052"],"ktc2T":["G35-053"],"ktc3T":["G35-054"],"ktc4T":["G35-055"],"ktc5T":["G35-056"],"khc1Ky":["G35-060"],"khc2Ky":["G35-061"],"khc3Ky":["G35-062"],"khc4Ky":["G35-063"],"khc5Ky":["G35-064"],"ktc1Ky":["G35-065"],"ktc2Ky":["G35-066"],"ktc3Ky":["G35-067"],"ktc4Ky":["G35-068"],"ktc5Ky":["G35-069"],"kpa1Ky":["G35-070"],"kpa2Ky":["G35-071"],"kpa3Ky":["G35-072"],"kpa4Ky":["G35-073"],"kpa5Ky":["G35-074"],"faq":["G36-001"],"answer":["G36-002"],"faqHelped":["G36-003"],"faqFbForm":["G36-004"],"faqFbDone":["G36-005"],"faqNone":["G36-006"],"faqErr":["G36-007"],"faqMine":["G36-008"],"faqMineEmpty":["G36-009","G36-011"],"faqGuest":["G36-010"],"faqNhom":["G36-012"],"ratings":["G37-001"],"rating":["G37-002"],"ratingOk":["G37-003"],"ratingErrDa":["G37-004"],"ratingsEmpty":["G37-005","G37-015","G37-016","G37-017"],"ratingsSent":["G37-006"],"ratingsPortal":["G37-007"],"ratingsPortalDone":["G37-008"],"ratingsPortalEdit":["G37-009"],"ratingsPublic":["G37-010"],"ratingsPublicNone":["G37-011"],"ratingsGuest":["G37-012","G37-021","G37-022"],"ratingsErr":["G37-013","G37-018","G37-019","G37-020"],"ratingsPublicLow":["G37-014"],"personal":["G38-001"],"personalOut":["G38-002"],"account":["G39-001"],"account2faBat":["G39-002"],"account2faBatMa":["G39-003"],"accountSua":["G39-004"],"accountOtp":["G39-005"],"accountQr":["G39-006"],"accountMaDp":["G39-007"],"accountDaBat":["G39-008"],"accountSapHet":["G39-009"],"accountOrg":["G39-010"],"accountOrgThem":["G39-011"],"commit":["G40-001"],"commitForm":["G40-002"],"commitNone":["G40-003"],"commitRegs":["G40-004"],"commitFormNew":["G40-005"],"method":["G41-001","G41-014","G41-015","G41-016","G41-017"],"ptSus1":["G41-002"],"ptSus2":["G41-003"],"ptSus3":["G41-004"],"ptSusOk":["G41-005"],"ptSusNow":["G41-006"],"ptCan1":["G41-007"],"ptCan2":["G41-008"],"ptCan3":["G41-009"],"ptCanOk":["G41-010"],"ptCanNow":["G41-011"],"methodEmpty":["G41-012"],"methodErr":["G41-013"],"sign":["G42-001"],"signDelDef":["G42-002"],"signDelCert":["G42-003"],"cert":["G42-004"],"certCa":["G42-005"],"signFile":["G42-006"],"signNone":["G42-007"],"signErr":["G42-008"],"signHist":["G42-009"],"signHistOpen":["G42-010"],"signHistEmpty":["G42-011"],"signHistBad":["G42-012"],"password":["G43-001"],"contact":["G44-001"],"verify":["G44-002"],"review":["G44-003"],"qlth":["G45-001","G45-002","G45-003","G45-004"],"qlthDo":["G45-005"],"qlthVang":["G45-006"],"qlthLoai":["G45-007"],"qlthLoaiChon":["G45-008","G45-009","G45-010","G45-011"],"qlthRong":["G45-012"],"qlthTrong":["G45-013"],"qlthLoi":["G45-014"],"kdl":["G46-001","G46-002","G46-003","G46-004"],"kdlLoc":["G46-005"],"kdlChon":["G46-006"],"kdlRong":["G46-007"],"kdlDa":["G46-008"],"kdlDuoc":["G46-009"],"kdlTh":["G46-010"],"kdlCt":["G46-011","G46-012"],"kdlXoa":["G46-013"],"kdlCs":["G46-014"],"kdlCsLoi":["G46-015"],"kdlCsDs":["G46-016"],"kdlThuHoi":["G46-017"],"kdlGn":["G46-018"],"kdlGnNhieu":["G46-019"],"kdlGnTrong":["G46-020"],"kdlGnDaChon":["G46-021"],"kdlGnKy":["G46-022"],"kdlGnKyDa":["G46-023"],"kdlGnOk":["G46-024"],"hearingDetailAbsentExp":["G29-079"]};
function maKhop(s, f) { var ds = MA_MAN[s] || []; if (!f) return ds[0] || ''; for (var i = 0; i < ds.length; i++) if (fold(ds[i]).indexOf(f) === 0) return ds[i]; return ''; }
function JumpBox(p) {
  var q = React.useState(''), op = React.useState(false), act = React.useState(0);
  var inRef = React.useRef(null), listRef = React.useRef(null);
  var f = fold(q[0].trim());
  var groups = GROUPS2.map(function (g) {
    var hitGroup = f && fold(g[0]).indexOf(f) >= 0;
    return [g[0], g[1].filter(function (s) { return !f || hitGroup || fold(SCR[s][0]).indexOf(f) >= 0 || maKhop(s, f); })];
  }).filter(function (g) { return g[1].length; });
  var flat = [].concat.apply([], groups.map(function (g) { return g[1]; }));
  var ai = Math.max(0, Math.min(act[0], flat.length - 1));
  React.useEffect(function () {
    if (!op[0] || !listRef.current) return;
    var el = listRef.current.querySelector('[data-i="' + ai + '"]'); if (el) el.scrollIntoView({ block: 'nearest' });
  }, [ai, op[0]]);
  function open() { if (!op[0]) { var i = flat.indexOf(p.id); act[1](i >= 0 && !f ? i : 0); op[1](true); } }
  function pick(s) { p.onJump(s); q[1](''); op[1](false); act[1](0); }
  function onKey(e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (!op[0]) open(); else act[1](Math.min(ai + 1, flat.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (!op[0]) open(); else act[1](Math.max(ai - 1, 0)); }
    else if (e.key === 'PageDown' && op[0]) { e.preventDefault(); act[1](Math.min(ai + 8, flat.length - 1)); }
    else if (e.key === 'PageUp' && op[0]) { e.preventDefault(); act[1](Math.max(ai - 8, 0)); }
    else if (e.key === 'Enter') { if (op[0] && flat[ai]) { e.preventDefault(); pick(flat[ai]); } }
    else if (e.key === 'Escape') { e.preventDefault(); if (op[0]) op[1](false); else q[1](''); }
  }
  var keep = function (e) { e.preventDefault(); };
  var n = 0;
  return h('div', { className: 'pt-jump' },
    h('label', { htmlFor: 'pt-jump-in', className: 'pt-jump-lb' }, 'Đi tới màn bất kỳ'),
    h('div', { className: 'pt-jump-field' },
      h('input', { id: 'pt-jump-in', ref: inRef, type: 'text', role: 'combobox', autoComplete: 'off', spellCheck: false,
        'aria-expanded': op[0], 'aria-controls': 'pt-jump-list', 'aria-autocomplete': 'list',
        'aria-activedescendant': op[0] && flat[ai] ? optId(flat[ai]) : undefined,
        placeholder: 'Gõ tên hoặc mã màn để tìm…', value: q[0],
        onChange: function (e) { q[1](e.target.value); act[1](0); op[1](true); },
        onClick: open, onKeyDown: onKey, onBlur: function () { op[1](false); } }),
      h('button', { type: 'button', className: 'pt-jump-tg', tabIndex: -1, 'aria-label': op[0] ? 'Đóng danh sách màn' : 'Mở danh sách màn', 'aria-expanded': op[0],
        onMouseDown: keep, onClick: function () { if (op[0]) op[1](false); else { inRef.current.focus(); open(); } } },
        h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }, h('path', { d: 'm6 9 6 6 6-6' })))),
    op[0] ? h('div', { id: 'pt-jump-list', role: 'listbox', 'aria-label': 'Danh sách màn', className: 'pt-jump-list', ref: listRef, onMouseDown: keep },
      flat.length ? groups.map(function (g, gi) {
        return h('div', { key: g[0], role: 'group', 'aria-labelledby': 'pt-jg-' + gi },
          h('p', { id: 'pt-jg-' + gi, className: 'pt-jump-g' }, g[0]),
          g[1].map(function (s) {
            var i = n++, on = s === p.id;
            return h('div', { key: s, id: optId(s), role: 'option', 'aria-selected': on, 'data-i': i, className: 'pt-jump-o' + (i === ai ? ' pt-act' : ''),
              onMouseMove: function () { if (i !== ai) act[1](i); }, onClick: function () { pick(s); } },
              h('span', null, (function () { var ma = maKhop(s, f) || maKhop(s, ''); return ma ? h('b', { className: 'pt-jump-ma' }, ma) : null; })(), SCR[s][0]), on ? h('em', null, 'Đang xem') : null);
          }));
      }) : h('p', { className: 'pt-jump-empty' }, 'Không có màn nào khớp.')) : null,
    h('span', { className: 'pt-sr', 'aria-live': 'polite' }, op[0] && f ? flat.length + ' màn khớp' : ''));
}

/* nhớ màn đang xem (02/11/2026): lưu đường đi vào bộ nhớ trình duyệt + phần # của địa chỉ; tải lại trang thì mở đúng màn đó (màn chào chỉ hiện khi chưa có màn đã lưu) */
var KEEP = 'tatc-proto-stack';
function loadStack() {
  var raw = null;
  try { raw = decodeURIComponent((location.hash || '').slice(1)); } catch (e) {}
  if (!raw) { try { raw = localStorage.getItem(KEEP); } catch (e) {} }
  var s = raw ? raw.split('/') : null;
  return s && s.length && s.every(function (x) { return SCR[x]; }) ? s : ['splash'];
}
function saveStack(s) {
  var v = s.join('/');
  try { localStorage.setItem(KEEP, v); } catch (e) {}
  try { history.replaceState(null, '', '#' + encodeURIComponent(v)); } catch (e) {}
}
function Proto() {
  var st = React.useState(loadStack), stack = st[0], setStack = st[1];
  React.useEffect(function () { saveStack(stack); }, [stack]);
  var hot = React.useState(false), toast = React.useState(null);
  var ref = React.useRef(null), tRef = React.useRef(null);
  var id = stack[stack.length - 1];
  function act(t) {
    setStack(function (s) {
      if (t === 'back') return s.length > 1 ? s.slice(0, -1) : s;
      var p = t.split(':'), kind = p[0], arg = p.slice(1).join(':');
      if (kind === 'tab') return [arg];
      if (kind === 'reset') return arg.split(',');
      if (kind === 'replace') return s.slice(0, -1).concat([arg]);
      if (kind === 'backTo') { var j = s.lastIndexOf(arg); return j >= 0 ? s.slice(0, j + 1) : s.concat([arg]); }
      if (kind === 'veDs') { var vd = s.lastIndexOf(arg); return vd >= 0 ? s.slice(0, vd + 1) : baseOf(arg).concat([arg]); } /* về danh sách: có trong đường đi thì lùi về, chưa có thì mở mới */
      if (kind === 'sheet') { var base = s.slice(0, -1); return base.concat([arg]); }
      return s.concat([t]);
    });
  }
  function jump(t) { setStack(baseOf(t).concat([t])); }
  /* demo NDKK: chuyển màn từ mã (nút tự kiểm tra rồi mới chuyển), thông báo lỗi */
  window.__ptGo = function (to) { if (to.indexOf('goSnack:') === 0) { var gs = to.slice(8).split('|'); jump(gs[0]); snackShow(gs[1]); } else if (to.indexOf('snack:') === 0) snackShow(to.slice(6)); else act(to); };
  window.__ptSnackLoi = function (m) { snackShow('!' + m); };
  var snack = React.useState(null), sRef = React.useRef(null);
  window.__ptSnack = function (m) { snackShow(m); };
  function snackShow(msg) { snack[1](msg); clearTimeout(sRef.current); sRef.current = setTimeout(function () { snack[1](null); }, 3000); }
  function say(msg) { toast[1](msg); clearTimeout(tRef.current); tRef.current = setTimeout(function () { toast[1](null); }, 2600); }
  React.useEffect(function () {
    var root = ref.current; if (!root) return;
    root.querySelectorAll(CAND).forEach(function (el) { var t = resolve(id, el); if (t) el.setAttribute('data-pt-go', t); });
    var sc = root.querySelector('.ph-body'); if (sc) sc.scrollTop = 0;
  }, [stack]);
  /* 03/11/2026: thanh tab cuộn ngang – tab vừa chọn tự cuộn ra giữa; trình duyệt tự kẹp vị trí cuộn trong [0, tối đa] nên tab ở 2 đầu sẽ sát mép, không để khoảng trống */
  function giuaTab(t) {
    var bar = t.closest('.tp-tabs'); if (!bar || bar.scrollWidth <= bar.clientWidth || bar.closest('.va6')) return; /* v1230: Chi tiết vụ án tự canh (VaDt) */
    setTimeout(function () { var tr = t.getBoundingClientRect(), br = bar.getBoundingClientRect(); bar.scrollTo({ left: bar.scrollLeft + (tr.left + tr.width / 2) - (br.left + br.width / 2), behavior: 'smooth' }); }, 0);
  }
  function onClick(e) {
    if (id === 'splash') { act('reset:login'); return; }
    var tb = e.target.closest && e.target.closest('.tp-tab'); if (tb) giuaTab(tb);
    if (e.target.classList && e.target.classList.contains('tp-scrim')) { act('back'); return; }
    var g = e.target.closest('[data-pt-go]');
    if (g) { e.preventDefault(); var to = g.getAttribute('data-pt-go'); if (to.indexOf('snack:') === 0) snackShow(to.slice(6)); else if (to.indexOf('homeSnack:') === 0) { act('tab:home'); snackShow(to.slice(10)); } /* 03/11/2026: Lưu nháp → về Trang chủ + thanh thông báo thành công */ else if (to.indexOf('goSnack:') === 0) { var gs = to.slice(8).split('|'); jump(gs[0]); snackShow(gs[1]); } /* 04/11/2026 (v205): Lưu nháp → về danh sách của chức năng + thanh thông báo */ else { act(to); if (g.getAttribute('data-pt-snack')) snackShow(g.getAttribute('data-pt-snack')); /* 03/11/2026: đi tiếp kèm thanh thông báo */ } return; }
    var c = e.target.closest(CAND);
    if (c && !c.matches(LOCAL) && !c.closest('.tp-tabs, .tp-seg, .tp-acc, .tp-cal')) say('Thao tác này chưa nối tới màn hình nào trong bản thiết kế.');
  }
  var count = Object.keys(SCR).length;
  return h('div', { className: 'pt' + (hot[0] ? ' pt-hot' : '') },
    h('aside', { className: 'pt-side' },
      h('p', { className: 'pt-kicker' }, 'Prototype · ' + count + ' màn'),
      h('h1', null, 'App TATC'),
      h('p', { className: 'pt-now' }, h('span', null, 'Đang xem'), h('b', null, SCR[id][0])),
      h('p', { className: 'pt-path' }, stack.map(function (s) { return SCR[s][0]; }).join('  ›  ')),
      h('div', { className: 'pt-ctl' },
        h('button', { type: 'button', className: 'pt-btn', onClick: function () { act('back'); }, disabled: stack.length < 2 }, 'Quay lại màn trước'),
        h('button', { type: 'button', className: 'pt-btn', onClick: function () { if (typeof lcKhanXoa === 'function') lcKhanXoa(); setStack(['splash']); } }, 'Chạy lại từ đầu') /* 11-12: xóa cờ popup hoãn sát giờ (v920) */,
        h('label', { className: 'pt-switch' }, h('input', { id: 'pt-hot', type: 'checkbox', checked: hot[0], onChange: function (e) { hot[1](e.target.checked); } }), h('span', null, 'Hiện vùng bấm được'))),
      h('p', { className: 'pt-help' }, 'Bấm trực tiếp trên điện thoại như dùng app thật. Vùng viền xanh (khi bật) là chỗ chuyển màn. Ô nhập gõ được nhưng không lưu.'),
      h(JumpBox, { id: id, onJump: jump })),
    h('main', { className: 'pt-stage' },
      h('div', { className: 'pt-phone', ref: ref, onClickCapture: onClick, key: stack.join('/') }, renderScreen(stack),
        snack[0] ? (snack[0].charAt(0) === '!' ? h('div', { className: 'ph-snack ph-snack-loi', role: 'alert' }, h(T.Icon, { name: 'alert' }), h('span', null, snack[0].slice(1))) : h('div', { className: 'ph-snack', role: 'status' }, h(T.Icon, { name: 'checkCircle' }), h('span', null, snack[0]))) : null),
      h('p', { className: 'pt-hint', hidden: id !== 'splash' }, 'Bấm vào màn chào để sang màn Đăng nhập.'),
      h('p', { className: 'pt-toast', role: 'status', hidden: !toast[0] }, toast[0] || '')));
}
/* ===== Rà soát UI Nộp đơn khởi kiện (demo 20/11/2026): màn trạng thái, luật bấm ===== */
(function () {
  if (/[?&]tk=tc/.test(location.search)) datLoaiTK('tc'); /* mở bản thử ở tài khoản tổ chức: thêm ?tk=tc */
  /* nút Tiếp theo bước 1–5 tự kiểm tra rồi mới chuyển màn (1.18, 1.44, 1.55, 1.60, 1.66) */
  R = R.filter(function (r) { return !(r[1] === '=Tiếp theo' && /^sub[1-6]/.test(r[0])); });
  /* Lưu nháp các bước soạn đơn khởi kiện tự xử lý: Đang lưu… / lưu thất bại (1.95, 1.97) */
  R.forEach(function (r) { if (r[1] === '=Lưu nháp' && r[0] === NHAP_KK) r[0] = r[0].split('|').filter(function (s) { return !/^sub\d/.test(s); }).join('|'); });
  /* đơn đã xác nhận: Quay lại từ Bước 7 về Bước 6 chỉ xem; các bước chỉ xem nối nhau (1.81) */
  R.unshift(['sub7|sub7Tc|sub7Dong|sub7Ban|sub7Tai|sub7Loi|sub7TcKhongDd|sub7TcHetDd|sub7GuiLoi|signPhan|signHet|signBan|signCaTai|signCaLoi|signRong|signNho|signTc|signTcTai|signTcLoi|signKhongTra|signTuChoi|signKyCaLoi|signLoiKhac|signCho', '=Quay lại', 'replace:sub6x'],
    ['sub2x', '=Quay lại', 'replace:sub1x'], ['sub3x', '=Quay lại', 'replace:sub2x'], ['sub4x', '=Quay lại', 'replace:sub3x'], ['sub5x', '=Quay lại', 'replace:sub4x'], ['sub6x', '=Quay lại', 'replace:sub5x']);
  LOCAL += ', .dm-sum-tg, .ph-hd-step .tp-appbar-text, .ph-ds-tool button, .dm-edit, .nd-bo, .ph-thieu-x, .ph-goiy button, .ph-ky-caloi button, .ph-lib-tt button:not(.ph-lib-mo)';
  var M = {
    sub1Kt: ['Nộp đơn – bước 1, bấm Tiếp theo khi chưa chọn', Sub1Kt],
    sub1Ln: ['Nộp đơn – bước 1, Ly hôn – gợi ý chuyển loại việc', Sub1Don({ tt: 'a', lv: 'hn', v: 'VA-HN-1' })],
    sub1Tt: ['Nộp đơn – bước 1, Công nhận thuận tình ly hôn', Sub1Don({ tt: 'b', lv: 'vhn', v: 'VD-HN-2' })],
    sub1Vds: ['Nộp đơn – bước 1, Yêu cầu giải quyết việc dân sự', Sub1Don({ tt: 'b', lv: 'vds', v: '' })],
    sub1Hc: ['Nộp đơn – bước 1, Khởi kiện hành chính – không có Lĩnh vực', Sub1Don({ tt: 'c', lv: null, v: '' })],
    sub1Ps: ['Nộp đơn – bước 1, Phục hồi, phá sản', Sub1Don({ tt: 'd', lv: null, v: 'YCMTTPS_PHASAN' })],
    sub1Dct: ['Nộp đơn – bước 1, chọn được Đ.26.7', Sub1Don({ tt: 'a', lv: 'ds', v: 'VA-DS-7' })],
    sub2Kt: ['Nộp đơn – bước 2, bấm Tiếp theo còn ô bắt buộc trống', function () { return h(F, null, Sub2({}), h(TuKt, { b: 2 })); }],
    sub2Thieu: ['Nộp đơn – bước 2, hồ sơ tài khoản thiếu thông tin', Sub2Don(null, { thieu: true })],
    sub2Mot: ['Nộp đơn – bước 2, một người khởi kiện, không đồng khởi kiện', Sub2Don({ tt: 'a', lv: 'hn', v: 'VA-HN-1' })],
    sub2Vds: ['Nộp đơn – bước 2, Người yêu cầu (việc dân sự)', Sub2Don({ tt: 'b', lv: 'vds', v: 'VD-DS-1' })],
    sub2Ds: ['Nộp đơn – bước 2, danh sách có thanh công cụ', Sub2Don({ tt: 'a', lv: 'ds', v: 'VA-DS-3' }, { chinhInit: [{ k: 1, v: { loai: 'cn', so: CO_MAU[1].so } }], dongInit: [{ k: 1, v: { loai: 'cn', so: CO_MAU[0].so } }, { k: 2, v: { loai: 'tc', so: ORG_CO_MAU.so } }] })],
    sub2Them: ['Nộp đơn – bước 2, bảng Thêm đồng khởi kiện', Sub2Don({ tt: 'a', lv: 'ds', v: 'VA-DS-3' }, { dongMo: true })],
    sub2Ps: ['Nộp đơn – bước 2, phá sản – cá nhân', Sub2Don({ tt: 'd', lv: null, v: 'YCMTTPS_PHASAN' })],
    sub2PsTc: ['Nộp đơn – bước 2, phá sản – tổ chức', Sub2Don({ tt: 'd', lv: null, v: 'YCMTTPS_PHASAN' }, { tc: true })],
    sub2TcNhieu: ['Nộp đơn – bước 2, tổ chức – trên 10 người đại diện', Sub2Don({ tt: 'a', lv: 'ds', v: 'VA-DS-3' }, { tc: true, ndpl: NDPL_NHIEU, dd: {} })],
    sub2TcRong: ['Nộp đơn – bước 2, tổ chức – chưa có người đại diện hợp lệ', Sub2Don({ tt: 'a', lv: 'ds', v: 'VA-DS-3' }, { tc: true, ndpl: [], dd: {} })],
    sub2TcCu: ['Nộp đơn – bước 2, tổ chức – đơn nháp cũ', Sub2Don({ tt: 'a', lv: 'ds', v: 'VA-DS-3' }, { tc: true, ghiChu: 'Không còn trong danh mục người đại diện của tổ chức: Nguyễn Văn Cường.', dd: { init: [DD_CU] } })],
    sub2TcCu2: ['Nộp đơn – bước 2, tổ chức – đơn nháp cũ, chọn lại người đại diện', Sub2Don({ tt: 'a', lv: 'ds', v: 'VA-DS-3' }, { tc: true, ghiChu: 'Đã lưu trước đó: Nguyễn Văn Cường — vui lòng chọn lại trong danh sách.', dd: {} })],
    sub2Dd: ['Nộp đơn – bước 2, có người đại diện theo ủy quyền', Sub2Don({ tt: 'a', lv: 'ds', v: 'VA-DS-3' }, { dd: { init: [DD_MAU] } })],
    sub2DdThem: ['Nộp đơn – bước 2, bảng Thêm người đại diện', Sub2Don({ tt: 'a', lv: 'ds', v: 'VA-DS-3' }, { dd: { moSan: {} } })],
    sub2DdLuu: ['Nộp đơn – bước 2, Thêm người đại diện – phần 2', Sub2Don({ tt: 'a', lv: 'ds', v: 'VA-DS-3' }, { dd: { moSan: DD_SAN } })],
    sub2DdTep: ['Nộp đơn – bước 2, Thêm người đại diện – lỗi tệp minh chứng', Sub2Don({ tt: 'a', lv: 'ds', v: 'VA-DS-3' }, { dd: { moSan: Object.assign({ loiTep: '"giay-uy-quyen-scan.heic": Chỉ chấp nhận định dạng PDF, PNG, JPG.' }, DD_SAN) } })],
    sub2Trung: ['Nộp đơn – bước 2, trùng đương sự với Bước 3', Sub2Trung],
    sub3Kt: ['Nộp đơn – bước 3, bấm Tiếp theo còn thiếu', Sub3Don({ tt: 'a', lv: 'ds', v: 'VA-DS-3' }, { kt: true })],
    sub3Mot: ['Nộp đơn – bước 3, một người bị kiện cố định', Sub3Don({ tt: 'a', lv: 'hn', v: 'VA-HN-1' })],
    sub3Ds: ['Nộp đơn – bước 3, danh sách có thanh công cụ', Sub3Don({ tt: 'a', lv: 'ds', v: 'VA-DS-1' }, { bkThem: [{ ten: 'Công ty TNHH Dịch vụ Ánh Dương', loai: 'tc' }], lqCo: true, lcInit: [{ ten: 'Phạm Văn Hùng', tinh: 'Thành phố Hà Nội', xa: 'Phường Đống Đa' }] })],
    sub3Cq: ['Nộp đơn – bước 3, người bị kiện là Cơ quan', Sub3Don({ tt: 'a', lv: 'ds', v: 'VA-DS-1' }, { mau: { ten: 'Ủy ban nhân dân Phường Cầu Giấy', loai: 'cq', mo: true } })],
    sub3Hc: ['Nộp đơn – bước 3, khởi kiện hành chính', Sub3Don({ tt: 'c', lv: null, v: 'HC-1' })],
    sub3Ps: ['Nộp đơn – bước 3, phá sản – tổ chức bị yêu cầu', Sub3Don({ tt: 'd', lv: null, v: 'YCMTTPS_PHASAN' })],
    sub3Tc: ['Nộp đơn – bước 3, người bị kiện là Tổ chức', Sub3Don({ tt: 'a', lv: 'ds', v: 'VA-DS-3' }, { mau: { ten: 'Công ty TNHH Dịch vụ Ánh Dương', loai: 'tc', mo: true, dd: true } })],
    sub4Kt: ['Nộp đơn – bước 4, bấm Tiếp theo còn thiếu', Sub4Kt],
    sub4Thieu: ['Nộp đơn – bước 4, chuyển tới từ Xác nhận khi còn thiếu', Sub4Thieu],
    sub4File: ['Nộp đơn – bước 4, Tải đơn có sẵn – chưa có tệp', Sub4File],
    sub4TepLoi: ['Nộp đơn – bước 4, Tải đơn có sẵn – tệp không hợp lệ', Sub4TepLoi],
    sub5Kt: ['Nộp đơn – bước 5, tài liệu thiếu tên, loại', Sub5Kt],
    sub5TepLoi: ['Nộp đơn – bước 5, tệp tải lên không hợp lệ', Sub5TepLoi],
    sub5DmTai: ['Nộp đơn – bước 5, đang tải danh mục tài liệu', Sub5DmTai],
    sub5Kho: ['Nộp đơn – bước 5, chọn nhiều tệp từ kho', Sub5Kho('ds')],
    sub5KhoLoi: ['Nộp đơn – bước 5, kho – không tải được', Sub5Kho('loi')],
    sub5KhoRong: ['Nộp đơn – bước 5, kho – chưa có tệp phù hợp', Sub5Kho('rong')],
    sub5Xem: ['Nộp đơn – bước 5, tệp lấy từ kho có nút Xem', Sub5Xem],
    sub6Kt: ['Nộp đơn – bước 6, Xác nhận khi chưa chọn tòa án, chưa cam kết', Sub6Kt],
    sub6Thieu: ['Nộp đơn – bước 6, Xác nhận khi bước trước còn thiếu', Sub6O({ thieu: true, toa: COURT1 })],
    sub6TaiToa: ['Nộp đơn – bước 6, đang tải danh sách tòa án (1.77)', Sub6O({ taiToa: 'luon', moToa: true })],
    sub6DaiDien: ['Nộp đơn – bước 6, người khởi kiện có người đại diện', Sub6O({ daiDien: true })],
    sub6Tc: ['Nộp đơn – bước 6, tổ chức', Sub6O({ tc: true })],
    sub6TcPs: ['Nộp đơn – bước 6, tổ chức – phá sản', Sub6O({ tc: true, nd: { tt: 'd', lv: null, v: 'YCMTTPS_PHASAN' } })],
    sub6BenRong: ['Nộp đơn – bước 6, không có người bị yêu cầu', Sub6O({ ben: 'rong', nd: { tt: 'b', lv: 'vhn', v: 'VD-HN-2' } })],
    sub6Ct: ['Nộp đơn – bước 6, có loại việc chi tiết', Sub6O({ nd: { tt: 'a', lv: 'ds', v: 'VA-DS-4', ct: 'Nhãn hiệu' } })],
    sub6TaiDon: ['Nộp đơn – bước 6, nội dung là đơn có sẵn', Sub6O({ taiDon: { ten: 'Đơn khởi kiện tranh chấp hợp đồng vay', tep: 'don-khoi-kien-nguyen-minh-an.docx', loai: 'Bản chính' } })],
    sub6ChuaTaiDon: ['Nộp đơn – bước 6, đơn có sẵn chưa tải tệp', Sub6O({ taiDon: 'chua' })],
    sub6KhongTep: ['Nộp đơn – bước 6, không có tài liệu đính kèm', Sub6O({ khongTep: true })],
    sub6XnLoi: ['Nộp đơn – bước 6, xác nhận đơn thất bại', Sub6O({ xnLoi: true, toa: COURT1 })],
    sub6LuuLoi: ['Nộp đơn – bước 6, lưu nháp thất bại', Sub6O({ luuLoi: true })],
    sub1x: ['Nộp đơn – bước 1, đơn đã xác nhận – chỉ xem', SubX(1)], sub2x: ['Nộp đơn – bước 2, đơn đã xác nhận – chỉ xem', SubX(2)], sub3x: ['Nộp đơn – bước 3, đơn đã xác nhận – chỉ xem', SubX(3)],
    sub4x: ['Nộp đơn – bước 4, đơn đã xác nhận – chỉ xem', SubX(4)], sub5x: ['Nộp đơn – bước 5, đơn đã xác nhận – chỉ xem', SubX(5)], sub6x: ['Nộp đơn – bước 6, đơn đã xác nhận – chỉ xem', SubX(6)],
    sub7Tai: ['Nộp đơn – bước 7, đang tải tiến độ ký', Sub7O({ tai: true })],
    sub7Loi: ['Nộp đơn – bước 7, không tải được tiến độ ký', Sub7O({ loi: true })],
    sub7Ban: ['Nộp đơn – bước 7, hồ sơ đang có người ký', Sub7O({ ban: true })],
    sub7ChuaTep: ['Nộp đơn – bước 7, chưa có tệp đơn', Sub7O({ chuaTep: true })],
    sub7ChuaXn: ['Nộp đơn – bước 7, đơn chưa xác nhận', Sub7O({ chuaXn: true })],
    sub7Dong: ['Nộp đơn – bước 7, có người đồng khởi kiện, tổ chức khác', Sub7O({ nhom: KY_NHOM_MAU })],
    sub7TcKhongDd: ['Nộp đơn – bước 7, tổ chức chưa có người đại diện hợp lệ', Sub7O({ toChuc: true, khongDd: true })],
    sub7TcHetDd: ['Nộp đơn – bước 7, người đại diện trên đơn hết hiệu lực', Sub7O({ toChuc: true, hetDd: true })],
    signPhan: ['Nộp đơn – bảng ký, chỉ ký được một phần', Sub7O({ sheet: true, kq: 'phan' })],
    signHet: ['Nộp đơn – bảng ký, hết thời gian chờ', Sub7O({ sheet: true, kq: 'het' })],
    signKhongTra: ['Nộp đơn – bảng ký, không tra được trạng thái ký số (1.91)', Sub7O({ sheet: true, kqSan: 'khongTra' })],
    signCho: ['Nộp đơn – bảng ký, chờ xác thực trên ứng dụng ký số (1.90)', Sub7O({ sheet: true, choSan: true })], /* v538 */
    signTuChoi: ['Nộp đơn – bảng ký, Không ký được: bị từ chối (1.91)', Sub7O({ sheet: true, kqSan: 'tuChoi' })],
    signKyCaLoi: ['Nộp đơn – bảng ký, Không ký được: nhà cung cấp báo lỗi (1.91)', Sub7O({ sheet: true, kqSan: 'caLoi' })],
    signLoiKhac: ['Nộp đơn – bảng ký, Không ký được: lỗi hệ thống (1.91)', Sub7O({ sheet: true, kqSan: 'loiKhac' })],
    signBan: ['Nộp đơn – bảng ký, hồ sơ đang có người khác ký', Sub7O({ sheet: true, banKy: true })],
    signCaTai: ['Nộp đơn – bảng ký, đang tải nhà cung cấp', Sub7O({ sheet: true, caTrang: 'tai' })],
    signCaLoi: ['Nộp đơn – bảng ký, không tải được nhà cung cấp', Sub7O({ sheet: true, caTrang: 'loi' })],
    signRong: ['Nộp đơn – bảng ký, không có tệp cần ký', Sub7O({ sheet: true, rong: true })],
    signNho: ['Nộp đơn – bảng ký, ghi nhớ lựa chọn', Sub7O({ sheet: true })],
    signTc: ['Nộp đơn – bảng ký của tổ chức, tư cách ký', Sub7O({ toChuc: true, sheet: true, sheetAi: 'dd' })],
    signTcTai: ['Nộp đơn – bảng ký của tổ chức, đang tải người đại diện', Sub7O({ toChuc: true, sheet: true, sheetAi: 'dd', ddTrang: 'tai' })],
    signTcLoi: ['Nộp đơn – bảng ký của tổ chức, không tải được người đại diện', Sub7O({ toChuc: true, sheet: true, sheetAi: 'dd', ddTrang: 'loi' })],
    sub7GuiLoi: ['Nộp đơn – bước 7, gửi đơn thất bại', Sub7O({ daKy: true, guiLoi: true })]
  };
  Object.assign(SCR, M);
  GROUPS2.forEach(function (g) { if (g[0] === 'Nộp đơn khởi kiện') { var j = g[1].indexOf('signDialog'); g[1].splice.apply(g[1], [j, 0].concat(Object.keys(M))); } });
})();
/* ===== Đối chiếu web – prototype (demo 21/11/2026): hàm dùng chung đăng ký màn demo ===== */
/* cmpThem(tên nhóm GROUPS2, chèn trước mã màn (hoặc null = cuối nhóm), { mã: [tên, hàm] }, { mã: màn nền BASE }) */
function cmpThem(nhom, truoc, M, base) {
  Object.assign(SCR, M); Object.assign(BASE, base || {});
  var co = false;
  GROUPS2.forEach(function (g) { if (g[0] === nhom) { co = true; var j = truoc ? g[1].indexOf(truoc) : -1; if (j < 0) j = g[1].length; g[1].splice.apply(g[1], [j, 0].concat(Object.keys(M))); } });
  if (!co) GROUPS2.push([nhom, Object.keys(M)]);
}
/* ===== Đối chiếu web – prototype (demo 21/11/2026): màn trạng thái, luật bấm ===== */
(function () {
  var them = cmpThem;
  function nvO(i, o) { return function () { if (i != null) window.__nvSel = i; return h(NvList, o); }; }
  function nvD(i, o) { return function () { window.__nvSel = i; return FinanceDetail(o); }; }
  function nvP(i, o) { return function () { window.__nvSel = i; return FinancePay(o); }; }
  /* ---------- Đợt 2 – Nghĩa vụ tài chính ---------- */
  them('Theo dõi vụ án, vụ việc', 'financePay', {
    dvcqgExt: ['Cổng Dịch vụ công quốc gia – mở trên trình duyệt', DvcqgExt],
    mailDetailNopTien: ['Văn bản tống đạt – thông báo nộp tiền', function () { return h(MailDetailScr, { i: 9 }); }],
    financeLoading: ['Nghĩa vụ tài chính – đang tải', FinanceLoading],
    financeKhongGap: ['Nghĩa vụ tài chính – không có khoản gấp', nvO(null, { nv: nvKhongGap() })],
    financeFilterOn: ['Nghĩa vụ tài chính – đang lọc, Xóa bộ lọc', nvO(null, { loc0: { q: 'TB-2026', hs: 'all', loai: 'TAM_UNG_AP_PT', ky: 'all' } })],
    financeDoneGiuLoai: ['Nghĩa vụ tài chính – đổi nhóm giữ Loại khoản', nvO(null, { nhom: 'xong', loc0: { q: 'TB-2026', hs: 'all', loai: 'TAM_UNG_AP_ST', ky: 'all' } })],
    financeSearchKhongDau: ['Nghĩa vụ tài chính – tìm không dấu "vay tai san"', nvO(null, { loc0: { q: 'vay tai san', hs: 'all', loai: 'all', ky: 'all' } })],
    financeHsPick: ['Nghĩa vụ tài chính – chọn hồ sơ, có ô tìm', nvO(null, { nv: nvNhieuHs(), moLoc: true, moHs: true })],
    financeHsPickNone: ['Nghĩa vụ tài chính – chọn hồ sơ, không có mục khớp', nvO(null, { nv: nvNhieuHs(), moLoc: true, moHs: true, qHs: 'xyz' })],
    financeDoneKy90: ['Nghĩa vụ tài chính – Đã nộp, 90 ngày gần nhất', nvO(null, { nhom: 'xong', loc0: { q: '', hs: 'all', loai: 'all', ky: '90' } })],
    financeDoneKy: ['Nghĩa vụ tài chính – Đã nộp, Năm 2025', nvO(null, { nhom: 'xong', loc0: { q: '', hs: 'all', loai: 'all', ky: 'y2025' } })],
    financeMore: ['Nghĩa vụ tài chính – 16 khoản, cuộn tải thêm', nvO(null, { nv: nvNhieu(16) })],
    financeNoMatch: ['Nghĩa vụ tài chính – tìm không có kết quả', nvO(null, { loc0: { q: 'xyz', hs: 'all', loai: 'all', ky: 'all' } })],
    financeDoneTrong: ['Nghĩa vụ tài chính – Đã nộp, nhóm rỗng', nvO(null, { nhom: 'xong', nv: NV.filter(function (k) { return k.mo; }) })],
    financeDetailLs: ['Chi tiết khoản – được giảm, tab Lịch sử', nvD(1, { tab0: 'ls' })],
    financeDetailPaidLs: ['Chi tiết khoản – đã nộp, tab Lịch sử', nvD(4, { tab0: 'ls' })],
    financeDetailBlErr: ['Chi tiết khoản – tải biên lai lỗi', nvD(4, { blLoi: true })],
    financePayCopied: ['Nộp tiền – đã sao chép mã', nvP(0, { cp0: 'ok' })],
    financePayCopyErr: ['Nộp tiền – không sao chép được', nvP(0, { cp0: 'loi', copyLoi: true })],
    financePayBusy: ['Nộp tiền – đang xử lý', nvP(0, { ban0: true })],
    financePayNoAmount: ['Nộp tiền – khoản chưa có số tiền (lỗi máy chủ)', nvP(0, { noAmount: true })],
    financePayNoNeed: ['Nộp tiền – khoản không cần nộp', nvP(4)]
  }, { dvcqgExt: 'financePayOpen', mailDetailNopTien: 'inbox', financeLoading: 'records', financeKhongGap: 'records', financeFilterOn: 'records', financeDoneGiuLoai: 'records', financeSearchKhongDau: 'records',
    financeHsPick: 'records', financeHsPickNone: 'records', financeDoneKy90: 'records', financeDoneKy: 'records', financeMore: 'records', financeNoMatch: 'records', financeDoneTrong: 'records',
    financeDetailLs: 'finance', financeDetailPaidLs: 'financeDone', financeDetailBlErr: 'financeDone', financePayCopied: 'financeDetail', financePayCopyErr: 'financeDetail', financePayBusy: 'financeDetail',
    financePayNoAmount: 'financeDetail', financePayNoNeed: 'financeDetailPaid' });
  LOCAL += ', .nv-xoaloc, .nv-copy-btn, .nv-tai-bl, .ext-x';
})();
/* ===== Đối chiếu web – prototype (demo 21/11/2026), Đợt 1 – Trích lục, bản sao: màn demo, luật bấm ===== */
(function () {
  function C(f, o) { return function () { return h(f, o || {}); }; }
  var dd = 'Cần đối chiếu số liệu công nợ và biên bản nghiệm thu.', ld = 'Nghiên cứu hồ sơ chuẩn bị phiên tòa';
  var du = { ds0: [0], ld0: ld }; /* sao chụp: form đủ (nhận tại Tòa án) */
  function SC(o) { return C(CaseCopy, Object.assign({ nguon: 'duong_su' }, o)); }
  var M = {
    /* 1A */
    copyListMore: ['Theo dõi trích lục – 27 yêu cầu, cuộn tải thêm', C(TlyList, { nhieu: true })],
    copyListLoad: ['Theo dõi trích lục – đang tải', C(TlyList, { tai: true })],
    copyListErr: ['Theo dõi trích lục – lỗi tải', C(TlyList, { loi: 1 })],
    copyListNoMatch: ['Theo dõi trích lục – chip "Đã tiếp nhận" 0 kết quả', C(TlyList, { tt0: 'ST-02b' })],
    copyDetailLoad: ['Chi tiết yêu cầu – đang tải', C(TlyDetail, { tai: true })],
    copyDetailErr: ['Chi tiết yêu cầu – lỗi tải', C(TlyDetail, { loi: 1 })],
    copyDetailNotFound: ['Chi tiết yêu cầu – không xác định được', C(TlyDetail, { loi: 'ko' })],
    /* 1B */
    tl1Nhap: ['Trích lục – bước 1, văn bản của bản nháp đã chọn', C(Tl1, { sel: 'v3', lp: 'bs' })],
    tl2Nhap: ['Trích lục – bước 2, đã nạp bản nháp TL-2026-0035', C(Tl2, { nhap: true })],
    caseDetailBa: ['Chi tiết vụ án – tab Bản án/Quyết định', function () { return h(VuAnChiTiet, { tab0: 'judgments' }); }],
    tl2Va: ['Trích lục – bước 2, vào từ quyết định của vụ án', C(Tl2, { va: true })],
    tl2VaBa: ['Trích lục – bước 2, vào từ bản án của vụ án', C(Tl2, { va: true, chon: { ma: 'DS-2025-0098', l: 'BA', so: '[Số bản án]', loai: 'TRICH_LUC' } })], /* demo TL R49: bản án được phép trích lục → trích lục chọn sẵn (web van-ban-quy-tac.ts:48-51) */
    tl1VaBa: ['Trích lục – bước 1, quay lại từ bản án của vụ án, thông tin vụ án đã chọn', C(Tl1, { va: true, ba: true })], /* v723 R49 */
    tl1VaNhap: ['Trích lục – bước 1, bản nháp gắn vụ án, thông tin vụ án đã chọn', C(Tl1, { va: true, nhap: true })], /* demo TL R57 */
    tl1Va: ['Trích lục – bước 1, thông tin vụ án đã chọn', C(Tl1, { va: true })],
    tl1VaChuaBa: ['Trích lục – bước 1, vụ án chưa có bản án, bấm Tiếp theo', C(Tl1, { va: true, chuaBa: true, loi: true })],
    tl1VaKt: ['Trích lục – bước 1, đang kiểm tra điều kiện', C(Tl1, { va: true, kt: true })],
    tl1VaLoi: ['Trích lục – bước 1, không kiểm tra được điều kiện', C(Tl1, { va: true, loiKt: true })],
    caseCopyNhap: ['Sao chụp – đã nạp bản nháp', SC({ nhap: true })],
    caseCopyNhapLoad: ['Sao chụp – đang tải bản nháp', SC({ nhapTai: true })],
    caseCopyNhapErr: ['Sao chụp – không tải được bản nháp', SC({ nhapLoi: true })],
    copyDetailSc: ['Yêu cầu sao chụp – chờ tiếp nhận', C(TlyDetail, { k: 'sc' })],
    copyDetailScNhap: ['Yêu cầu sao chụp – bản nháp', C(TlyDetail, { k: 'nhap', sc: true })],
    /* 1C */
    copyDetailRut: ['Yêu cầu – đã rút yêu cầu', C(TlyDetail, { k: 'rut' })],
    copyDetailSolved: ['Yêu cầu – đã giải quyết', C(TlyDetail, { k: 'gq' })],
    copyDetailWait: ['Yêu cầu – chờ tiếp nhận', C(TlyDetail, { k: 'cho' })],
    copyDetailSuppLate: ['Yêu cầu – bổ sung quá hạn', C(TlyDetail, { k: 'bs', qua: true })],
    copyDetailSuppSent: ['Yêu cầu – đã gửi bổ sung', C(TlyDetail, { k: 'bs', daGui: true })],
    copyDetailMoved: ['Yêu cầu – có chuyển tòa', C(TlyDetail, { k: 'dang', chuyenToa: true })],
    copyDetailMoc: ['Yêu cầu – chưa có sự kiện, diễn biến dạng mốc', C(TlyDetail, { k: 'dang', moc: true })], /* demo TL R42 */
    /* demo TL R37: đang mở / đang tải / lỗi tệp ở khối kết quả và khối Hồ sơ bạn đã gửi */
    copyDetailDoneKqMo: ['Yêu cầu đã cấp – đang mở tệp kết quả', C(TlyDetail, { k: 'cap', kqDang: 'xem' })],
    copyDetailDoneKqTai: ['Yêu cầu đã cấp – đang tải tệp kết quả', C(TlyDetail, { k: 'cap', kqDang: 'tai' })],
    copyDetailDoneKqLoiMo: ['Yêu cầu đã cấp – không mở được tệp kết quả', C(TlyDetail, { k: 'cap', kqLoi: 'Không mở được tệp kết quả.' })],
    copyDetailDoneKqLoiTai: ['Yêu cầu đã cấp – không tải được tệp kết quả', C(TlyDetail, { k: 'cap', kqLoi: 'Không tải được tệp kết quả.' })],
    copyDetailDoneHsMo: ['Yêu cầu đã cấp – đang mở tài liệu đã gửi', C(TlyDetail, { k: 'cap', hsDang: 'xem' })],
    copyDetailDoneHsTai: ['Yêu cầu đã cấp – đang tải tài liệu đã gửi', C(TlyDetail, { k: 'cap', hsDang: 'tai' })],
    copyDetailDoneHsLoiMo: ['Yêu cầu đã cấp – không mở được tài liệu đã gửi', C(TlyDetail, { k: 'cap', hsLoi: 'Không mở được tài liệu.' })],
    copyDetailDoneHsLoiTai: ['Yêu cầu đã cấp – không tải được tài liệu đã gửi', C(TlyDetail, { k: 'cap', hsLoi: 'Không tải được tài liệu.' })],
    /* demo TL R45: xóa bản nháp – đang xử lý, lỗi (bấm Xóa bản nháp lần nữa vẫn lỗi) */
    copyDraftDeleteBusy: ['Yêu cầu – xóa nháp, đang xử lý', C(TlyDetail, { k: 'nhap', xoa: true, xoaDang: true })],
    copyDraftDeleteErr: ['Yêu cầu – xóa nháp lỗi', C(TlyDetail, { k: 'nhap', xoa: true, xoaLoi: true })],
    /* 1D */
    copyWithdrawKhac: ['Rút yêu cầu – lý do Khác, đã đánh dấu', C(TlyWithdraw, { khac: true })],
    copyWithdrawErrTrang: ['Rút yêu cầu – lỗi khoảng trắng sau khi bấm', C(TlyWithdraw, { khac: true, ct0: '      ', kt: true })],
    copyWithdrawErr30: ['Rút yêu cầu – lỗi dưới 30 ký tự sau khi bấm', C(TlyWithdraw, { khac: true, ct0: 'Nộp nhầm đơn', kt: true })],
    copyWithdrawBusy: ['Rút yêu cầu – đang xử lý', C(TlyWithdraw, { khac: true, ct0: 'Tôi đã nhận được bản sao từ Tòa án qua đường bưu chính.', ban: true })],
    copyWithdrawDmTai: ['Rút yêu cầu – đang tải danh mục lý do', C(TlyWithdraw, { dmTai: true, xn0: true })], /* demo TL R106 */
    copyWithdrawLoi: ['Rút yêu cầu – rút lỗi, giữ màn', C(TlyWithdraw, { khac: true, ct0: 'Tôi đã nhận được bản sao từ Tòa án qua đường bưu chính.', loiRut: true })], /* demo TL R107 */
    copyListLamMoi: ['Theo dõi trích lục – đang làm mới (kéo xuống)', C(TlyList, { lamMoi: true })], /* demo TL R18 */
    tl1VaVbLoi: ['Trích lục – bước 1, không tải được văn bản đã chọn', C(Tl1, { va: true, loiVb: true })], /* demo TL R55 */
    copyDetailRutOk: ['Yêu cầu – rút xong, ở lại chi tiết', C(TlyDetail, { k: 'rut', bao: 'Đã rút yêu cầu thành công.' })],
    copySuppFiles: ['Nộp bổ sung – 2 tệp, giải trình 35 ký tự', C(TlySupp, { tep0: TL_TEP_MAU, gt0: 'Gửi bổ sung bản có chứng thực chữ ký.' })],
    copySuppErr: ['Nộp bổ sung – lỗi sau khi bấm gửi', C(TlySupp, { tep0: [{ k: 1, tep: KHO[2].tep, ten: '', loai: '' }], gt0: 'Bổ sung tệp', kt: true })],
    copySuppKho: ['Nộp bổ sung – chọn từ kho, chọn nhiều', C(TlySupp, { kho: true })],
    /* demo TL R111 */
    copySuppTepLoi: ['Nộp bổ sung – tải lên có tệp quá 10 MB, sai định dạng', C(TlySupp, { thuLoi: true, tep0: [{ k: 1, tep: KHO[2].tep, ten: '', loai: '', nguon: 'tb' }], loiTai: ['Mỗi tệp tối đa 10 MB.', 'Chỉ chấp nhận tệp PDF, JPG, PNG, DOCX.'] })],
    copySuppKhoOk: ['Nộp bổ sung – vừa thêm 2 tệp từ kho', C(TlySupp, { tep0: [{ k: 1, tep: KHO[2].tep, ten: '', loai: '', nguon: 'kho' }, { k: 2, tep: KHO[3].tep, ten: '', loai: '', nguon: 'kho' }], snack0: 'Đã thêm 2 tệp từ kho dữ liệu cá nhân.' })],
    copySuppSheet: ['Nộp bổ sung – bảng sửa tài liệu', C(TlySupp, { tep0: TL_TEP_MAU, sua0: 0 })],
    copySuppGuiLoi: ['Nộp bổ sung – gửi lỗi, giữ tệp và nội dung', C(TlySupp, { tep0: TL_TEP_MAU, gt0: 'Gửi bổ sung bản có chứng thực chữ ký.', thuGuiLoi: true, loiGui0: true })], /* demo TL R113 */
    /* 1E */
    tl1All: ['Trích lục – bước 1, mở rộng tất cả', C(Tl1, { all: true })],
    tl1NoMatch: ['Trích lục – bước 1, không tìm thấy văn bản', C(Tl1, { q0: 'xyz' })],
    tl1Load: ['Trích lục – bước 1, đang tải văn bản', C(Tl1, { tai: true })],
    tl1DsErr: ['Trích lục – bước 1, lỗi tải văn bản', C(Tl1, { dsLoi: true })],
    tl1Empty: ['Trích lục – bước 1, chưa có văn bản', C(Tl1, { rong: true })],
    tl1Sel: ['Trích lục – bước 1, chọn bản án → trích lục chọn sẵn', C(Tl1, { sel: 'v1' })],
    tl1SelQd: ['Trích lục – bước 1, chọn quyết định', C(Tl1, { sel: 'v2' })],
    tl1SelKhoa: ['Trích lục – bước 1, văn bản có thẻ bản sao khóa', C(Tl1, { sel: 'v5' })],
    tl2Bs: ['Trích lục – bước 2, bản sao (không có ghi chú)', C(Tl2, { chon: { loai: 'BAN_SAO' } })],
    tl2kQd: ['Trích lục – bước 2 tự khai, Quyết định → trích lục chọn sẵn', C(Tl2, { tuKhai: true, chon: { loaiVb: 'QUYET_DINH' } })],
    tl1Err: ['Trích lục – bước 1, chưa chọn văn bản', C(Tl1, { loi: true })],
    tl1kErr: ['Trích lục – bước 1 tự khai, thiếu số và Tòa án', C(Tl1, { tuKhai: true, loi: true })],
    tl2Err: ['Trích lục – bước 2, bấm Tiếp theo khi trống', C(Tl2, { loi: true })],
    tl2ErrTrang: ['Trích lục – bước 2, tên người nhận toàn khoảng trắng', C(Tl2, { dc0: { ten: '   ' } })],
    tl2Max: ['Trích lục – bước 2, số lượng tối đa 10', C(Tl2, { sl: 10 })],
    tl2Tinh: ['Trích lục – bước 2, bảng chọn tỉnh có ô tìm', C(Tl2, { moTinh: true })],
    tl2kErr: ['Trích lục – bước 2 tự khai, ghi chú và mục đích ngắn', C(Tl2, { tuKhai: true, chon: { loaiVb: 'QUYET_DINH' }, gc0: 'Phần quyết định', md0: 'Thi hành án', ct0: 'Thi hành án', dc0: TL_DC_MAU, loi: true })],
    tl3kErr: ['Trích lục – bước 3 tự khai, chưa tích cam kết', C(Tl3, { tuKhai: true, tcach0: TL_TU_CACH[1], loi: true })],
    tl3kUq: ['Trích lục – bước 3 tự khai, Đại diện theo ủy quyền – khối Văn bản ủy quyền', C(Tl3, { tuKhai: true, tcach0: 'Đại diện theo ủy quyền', uq0: [] })], /* demo TL R70 */
    tl3kUqTep: ['Trích lục – bước 3 tự khai, Đại diện theo ủy quyền – đã có tệp', C(Tl3, { tuKhai: true, tcach0: 'Đại diện theo ủy quyền', uq0: [TL_TEP_MAU[0]] })], /* demo TL R70 */
    tl3kUqErr: ['Trích lục – bước 3 tự khai, chưa đính kèm văn bản ủy quyền', C(Tl3, { tuKhai: true, tcach0: 'Đại diện theo ủy quyền', ck0: true, uq0: [], loi: true })], /* demo TL R71 */
    tl3kUqTepErr: ['Trích lục – bước 3 tự khai, văn bản ủy quyền thiếu tên và loại', C(Tl3, { tuKhai: true, tcach0: 'Đại diện theo ủy quyền', ck0: true, uq0: [{ k: 1, tep: KHO[2].tep, ten: '', loai: '' }], loi: true })], /* demo TL R71 */
    tl3kTcErr: ['Trích lục – bước 3, tổ chức Cơ quan nhà nước, thiếu giấy giới thiệu', C(Tl3, { tuKhai: true, tc: true, tcach0: 'Cơ quan nhà nước thực hiện công vụ', loi: true })],
    /* 1F */
    tl2Tep: ['Trích lục – bước 2, 2 tài liệu', C(Tl2, { tep0: TL_TEP_MAU })],
    tl2TepErr: ['Trích lục – bước 2, tài liệu thiếu tên và loại', C(Tl2, { tep0: [{ k: 1, tep: KHO[2].tep, ten: '', loai: '' }], dc0: TL_DC_MAU, md0: 'Thi hành án', loi: true })],
    tl2Kho: ['Trích lục – bước 2, chọn từ kho', C(Tl2, { kho: true })],
    tl2TepMax: ['Trích lục – bước 2, 9/9 tệp, vượt giới hạn', C(Tl2, { tep0: tlTepNhieu(9), loiTai: 'Chỉ đính kèm tối đa 9 tệp; các tệp vượt giới hạn đã bị bỏ qua.' })],
    /* demo TL R64: lỗi máy chủ ở khối tài liệu đính kèm (bấm lại nút tương ứng cũng ra lỗi) */
    tl2LoiTai: ['Trích lục – bước 2, tải lên tệp lỗi', C(Tl2, { tep0: TL_TEP_MAU, loiMay: 'tai', loiTai: 'Không tải lên được tệp đính kèm.' })],
    tl2LoiKho: ['Trích lục – bước 2, lấy tài liệu từ kho lỗi', C(Tl2, { tep0: TL_TEP_MAU, loiMay: 'kho', loiTai: 'Không lấy được tài liệu từ kho.' })],
    tl2LoiXem: ['Trích lục – bước 2, mở tài liệu lỗi', C(Tl2, { tep0: TL_TEP_MAU, loiMay: 'xem', loiTai: 'Không mở được tài liệu.' })],
    tl3kCk: ['Trích lục – bước 3 tự khai, Công dân quan tâm – có cam kết', C(Tl3, { tuKhai: true, tcach0: TL_TU_CACH[1] })],
    /* 1G */
    tl4Ky: ['Trích lục – bước 4, đã ký đơn và tài liệu', C(Tl4, { da: true })],
    tl4Bs: ['Trích lục – bước 4, bản sao', C(Tl4, { loai: 'BAN_SAO' })],
    tl4Dang: ['Trích lục – bước 4, đang tạo đơn', C(Tl4, { dang: true })],
    tl4Loi: ['Trích lục – bước 4, không tạo được đơn', C(Tl4, { loiTao: 'Không tạo được đơn để ký số.' })],
    tl4LoiNhap: ['Trích lục – bước 4, không lưu được bản nháp trước khi ký', C(Tl4, { loiTao: 'Không lưu được bản nháp trước khi ký số.' })],
    tl4KyCd: ['Trích lục – bước 4, đã ký + đã tích cam đoan', C(Tl4, { da: true, cd: true })],
    tl4CdChuaKy: ['Trích lục – bước 4, đã tích cam đoan, chưa ký', C(Tl4, { cd: true })],
    tl4Gui: ['Trích lục – bước 4, đang gửi yêu cầu', C(Tl4, { da: true, cd: true, gui: true })],
    tl4ErrGui: ['Trích lục – bước 4, gửi lỗi', C(Tl4, { da: true, cd: true, loiGui: true })],
    tl4TdTai: ['Trích lục – bước 4, đang tải tiến độ ký', C(Tl4, { tdTai: true })], /* demo TL R76 */
    tl4TdLoi: ['Trích lục – bước 4, không tải được tiến độ ký', C(Tl4, { tdLoi: true })], /* demo TL R76 */
    tl4KyCho: ['Trích lục – bước 4, ô ký đang chờ xác nhận', C(Tl4, { dangCho: true })], /* demo TL R76 */
    tl4KyChoTc: ['Trích lục – bước 4, tổ chức, ô ký người đại diện đang chờ xác nhận', C(Tl4, { dangCho: true, tc: true })], /* demo TL R76 tổ chức */
    tl4LuuDang: ['Trích lục – bước 4, đang lưu nháp', C(Tl4, { luuDang: true })], /* demo TL R78 */
    tl4LuuLoi: ['Trích lục – bước 4, lưu nháp lỗi', function () { return h(F, null, h(Tl4, { luuLoi: true }), h(SnackKhiMo, { m: 'Không lưu được nháp.' })); }], /* demo TL R80 */
    tlOkBs: ['Bản sao – đã gửi yêu cầu', C(TlOk, { bs: true })],
    /* 1H */
    caseCopyErr: ['Sao chụp – bấm gửi khi chưa chọn đương sự, chưa nhập lý do', SC({ kt: true })],
    caseCopyDsLoad: ['Sao chụp – đang tải danh mục đương sự', SC({ dsTai: true })],
    caseCopyDsErr: ['Sao chụp – lỗi tải danh mục đương sự', SC({ dsLoi: true })],
    caseCopyDsEmpty: ['Sao chụp – chưa có đương sự khác', SC({ dsRong: true })],
    caseCopyPreview: ['Sao chụp – đã xem trước đơn, chưa ký', SC(Object.assign({ xem: 'xem' }, du))],
    caseCopyPreviewKy: ['Sao chụp – xem trước đã ký số', SC(Object.assign({ xem: 'xem', ky0: true }, du))],
    caseCopyPreviewLoad: ['Sao chụp – đang chuẩn bị bản xem trước', SC(Object.assign({ xem: 'tao' }, du))],
    caseCopyPreviewErr: ['Sao chụp – không tạo được bản xem trước', SC(Object.assign({ xem: 'loi' }, du))],
    caseCopyPreviewErrNhap: ['Sao chụp – không lưu được bản nháp trước khi ký', SC(Object.assign({ xem: 'loi', loiNhap: true }, du))], /* demo TL R95 */
    caseCopyChanged: ['Sao chụp – đã sửa sau khi xem trước', SC(Object.assign({ xem: 'doi' }, du))],
    caseCopyBcErr: ['Sao chụp – bưu chính, 6 lỗi', SC(Object.assign({ bc: true, kt: true }, du))],
    caseCopyTc: ['Sao chụp – tổ chức, 2 ô ký', SC(Object.assign({ xem: 'xem', tc: true }, du))],
    caseCopyCdErr: ['Sao chụp – bấm gửi: chưa tích cam đoan, chưa ký', SC(Object.assign({ xem: 'xem', kt: true, nhac: 'Vui lòng ký số trước khi gửi yêu cầu.' }, du))],
    caseCopyNhacXem: ['Sao chụp – bấm gửi khi chưa xem trước', SC(Object.assign({ kt: true, cd0: true, nhac: 'Vui lòng ký số trước khi gửi yêu cầu.' }, du))],
    caseCopyTdTai: ['Sao chụp – đang tải tiến độ ký', SC(Object.assign({ xem: 'xem', tdTai: true }, du))], /* demo TL R94 */
    caseCopyTdLoi: ['Sao chụp – không tải được tiến độ ký', SC(Object.assign({ xem: 'xem', tdLoi: true }, du))], /* demo TL R94 */
    caseCopyKyCho: ['Sao chụp – ô ký đang chờ xác nhận', SC(Object.assign({ xem: 'xem', dangCho: true }, du))], /* demo TL R94 */
    caseCopyKyChoTc: ['Sao chụp – tổ chức, ô ký người đại diện đang chờ xác nhận', SC(Object.assign({ xem: 'xem', tc: true, dangCho: true }, du))], /* demo TL R94 tổ chức */
    caseCopyLuuDang: ['Sao chụp – đang lưu nháp', SC(Object.assign({ luuDang: true }, du))], /* demo TL R100 */
    caseCopyLuuLoi: ['Sao chụp – lưu nháp lỗi', function () { return h(F, null, h(CaseCopy, Object.assign({ nguon: 'duong_su', luuLoi: true }, du)), h(SnackKhiMo, { m: 'Không lưu được nháp.' })); }], /* demo TL R100 */
    caseCopyGuiLoi: ['Sao chụp – gửi yêu cầu lỗi', SC(Object.assign({ xem: 'xem', ky0: true, cd0: true, guiLoi: true }, du))] /* demo TL R99 */
  };
  var B = {};
  Object.keys(M).forEach(function (k) {
    B[k] = /^copyList/.test(k) ? 'home' : /^copyDetail/.test(k) ? 'copyList' : /^copyWithdraw/.test(k) ? 'copyDetail' : /^copySupp/.test(k) ? 'copyDetailSupp'
      : /^caseCopy/.test(k) || k === 'caseDetailBa' || /^tl1Va/.test(k) || k === 'tl2Va' || k === 'tl2VaBa' ? 'caseDetail' : k === 'tl1Nhap' || k === 'tl2Nhap' ? 'copyList'
      : /^tl1/.test(k) ? 'copyList' : /^tl2k/.test(k) ? 'tl1k' : /^tl2/.test(k) ? 'tl1' : /^tl3k/.test(k) ? 'tl2k' : /^tl4/.test(k) ? 'tl3' : null;
    if (!B[k]) delete B[k];
  });
  B.caseDetailBa = 'cases'; B.copySuppLate = 'copyDetailSuppLate'; B.tl1VaNhap = 'copyList'; /* demo TL R57 */
  B.copyDraftDeleteBusy = 'copyDetailDraft'; B.copyDraftDeleteErr = 'copyDetailDraft'; /* demo TL R45 */
  cmpThem('Cấp trích lục, bản sao', null, M, B);
  /* luật bấm */
  var tlIds = ['tl1', 'tl1k', 'tl2', 'tl2k', 'tl3', 'tl3k', 'tl4'].concat(Object.keys(M).filter(function (k) { return /^tl[1-4]/.test(k) && !/^tl4Luu/.test(k); /* demo TL R78/R80: màn lưu nháp tự xử lý */ })).join('|');
  R.unshift(
    /* v724: bỏ luật bấm Lưu nháp của Trích lục – TlWz tự xử lý (Đang lưu… rồi về danh sách + dải xanh, 1G.3) */
    ['tlOkBs', 'Về danh sách yêu cầu', 'reset:home,copyList'], ['tlOkBs', 'Về trang chủ', 'tab:home'],
    ['tl2Nhap', '=Quay lại', 'replace:tl1VaNhap' /* demo TL R57: web moi-yeu-cau.tsx:883-902 */], ['tl2Va', '=Quay lại', 'replace:tl1SelQd'],
    ['tl2VaBa', '=Quay lại', 'replace:tl1VaBa'] /* demo TL R49: Quay lại về bước 1, bản án vừa vào đang chọn */,
    ['tlOk|tlOkBs', 'Xem chi tiết yêu cầu', 'reset:home,copyList,copyDetailWait'] /* demo TL R79 */,
    ['caseDetail|caseDetailBa', '=Yêu cầu cấp trích lục quyết định', 'tl2Va']); /* 1B.2: mở thẳng bước 2 (nút của VuAnChiTiet – phần vuan) */
  for (var iL = R.length - 1; iL >= 0; iL--) if (R[iL][1] === '=Lưu nháp' && /(^|\|)tl[1-4]/.test(R[iL][0])) R.splice(iL, 1); /* v724 */
  LOCAL += ', .tl-moall, .tl-xoaloc, .tl-vb, .tl-goiy button';
})();
/* ===== Đối chiếu web – prototype (demo 21/11/2026), Đợt 3 – Hộp thư tống đạt: màn demo, luật bấm ===== */
(function () {
  var L0 = IB_LOC0;
  function ib(o) { return function () { return h(InboxScr, o); }; }
  function md(o) { return function () { return h(MailDetailScr, o); }; }
  cmpThem('Hộp thư tống đạt', null, {
    mailDetailVk: ['Văn bản tống đạt – mở từ Việc cần làm', md({ i: 3, lk: true })],
    mailDetailTb: ['Văn bản tống đạt – mở từ Thông báo', md({ i: 0, lk: true })],
    mailDetailGtt: ['Văn bản tống đạt – Giấy triệu tập, mở từ Lịch', md({ i: 14, lk: true })],
    inboxPl: ['Hộp thư – Phân loại thư, ẩn số 0', ib({ fd0: 'starred', sh0: 'pl' })],
    inboxPlQt: ['Hộp thư – đang lọc nhãn, chọn thư mục thì bỏ nhãn', ib({ fd0: 'inbox', loc0: Object.assign({}, L0, { nhan: 'THONG_BAO' }), sh0: 'pl' })],
    inboxDangLoc: ['Hộp thư – dòng "Đang lọc"', ib({ loc0: Object.assign({}, L0, { hs: 'DS-2026-0012', doc: 'unread', khoang: '30', toa: COURT1 }) })],
    inboxDangLocTu: ['Hộp thư – dòng "Đang lọc", khoảng tùy chọn chỉ có Từ ngày', ib({ loc0: Object.assign({}, L0, { khoang: 'custom', tu: '2026-10-20' }) })],
    inboxDangLocBl: ['Hộp thư – bảng Bộ lọc đang lọc hồ sơ, Nhập lại', ib({ loc0: Object.assign({}, L0, { hs: 'DS-2026-0012', doc: 'unread', khoang: '30', toa: COURT1 }), sh0: 'loc' })],
    inboxTai: ['Hộp thư – đang tải danh sách', ib({ tai: true })],
    inboxErrMay: ['Hộp thư – lỗi tải, có thông báo máy chủ', ib({ loi: 'may' })],
    inboxRongHt: ['Hộp thư – thư mục Hộp thư trống', ib({ fd0: 'inbox', du: [] })],
    inboxRongQt: ['Hộp thư – thư mục Quan trọng trống', ib({ fd0: 'starred', du: [] })],
    inboxRongLt: ['Hộp thư – thư mục Đã lưu trữ trống', ib({ fd0: 'archive' })],
    inboxRongLoc: ['Hộp thư – có lọc, không có kết quả', ib({ fd0: 'inbox', q0: 'zzzz' })],
    inboxHsTim: ['Hộp thư – chọn hồ sơ trên 10 mục, có ô tìm', ib({ fd0: 'inbox', sh0: 'loc', hsThem: HT_HS_THEM, moHs: true })],
    inboxHsTimRong: ['Hộp thư – chọn hồ sơ, tìm không khớp', ib({ fd0: 'inbox', sh0: 'loc', hsThem: HT_HS_THEM, moHs: true, qHs: 'zzzz' })],
    mailDetailTai: ['Văn bản tống đạt – đang tải', md({ tai: true })],
    mailDetailErrMay: ['Văn bản tống đạt – lỗi tải, có thông báo máy chủ', md({ loi: 'may' })],
    attachmentTai: ['Xem tệp – đang tải bản số hóa', AttachmentTai],
    attachmentKhongXem: ['Xem tệp – định dạng không xem trực tiếp được', AttachmentKhongXem],
    mailDetailDon: ['Văn bản tống đạt – gắn với đơn, dòng Hồ sơ chỉ có mã đơn', md({ i: 5 })],
    mailDetailMoDau: ['Văn bản tống đạt – mở lần đầu văn bản chưa đọc', function () { IB[0].doc = false; IB[0].moLan = null; return h(MailDetailScr, { i: 0 }); }],
    mailDetailSd: ['Văn bản tống đạt – yêu cầu sửa đổi, bổ sung đơn', md({ i: 0 })],
    mailDetailXxl: ['Văn bản tống đạt – vụ việc phá sản, nút thủ tục', md({ i: IB_PS, xxl: 'moi' })],
    mailDetailXxlTiep: ['Văn bản tống đạt – vụ việc phá sản, đang soạn dở', md({ i: IB_PS, xxl: 'tiep' })],
    mailDetailXxlGui: ['Văn bản tống đạt – vụ việc phá sản, đã gửi', md({ i: IB_PS, xxl: 'gui' })],
    mailDetailXxlHet: ['Văn bản tống đạt – vụ việc phá sản, quá hạn', md({ i: IB_PS, xxl: 'het' })]
  }, { mailDetailVk: 'home', mailDetailTb: 'notifications', mailDetailGtt: 'calPersonal', inboxPl: 'inbox', inboxPlQt: 'inbox', inboxDangLoc: 'inbox', inboxDangLocTu: 'inbox', inboxDangLocBl: 'inbox',
    inboxTai: 'inbox', inboxErrMay: 'inbox', inboxRongHt: 'inbox', inboxRongQt: 'inbox', inboxRongLt: 'inbox', inboxRongLoc: 'inbox', inboxHsTim: 'inbox', inboxHsTimRong: 'inbox', mailDetailTai: 'inbox', mailDetailErrMay: 'inbox',
    attachmentTai: 'mailDetail', attachmentKhongXem: 'mailDetail', mailDetailDon: 'inbox', mailDetailMoDau: 'inbox', mailDetailSd: 'inbox', mailDetailXxl: 'inbox', mailDetailXxlTiep: 'inbox', mailDetailXxlGui: 'inbox', mailDetailXxlHet: 'inbox' });
  /* luật bấm */
  R = R.filter(function (r) { return !(r[0] === 'home|homeAll' && r[1] === '=Văn bản tống đạt'); }); /* 3A.1: luật thừa – Trang chủ không còn ô "Văn bản tống đạt" */
  R.forEach(function (r) {
    if (r[1] === 'Văn bản tống đạt có thời hạn') r[2] = 'mailDetailVk'; /* 3A.2 */
    if (r[0] === 'mailDetail' && r[1] === 'Sửa đổi, bổ sung đơn khởi kiện') r[2] = 'sd1'; /* 3D.4 */
  });
  R.unshift(
    /* 3A.2: văn bản mở từ liên kết (Trang chủ, Thông báo, Việc cần làm, Lịch, Nghĩa vụ tài chính…) – quay lại về danh sách lọc theo văn bản đó (như web) */
    /* người dùng 21/11 (3A.2): văn bản mở từ liên kết – quay lại về đúng màn nguồn (không lọc liên kết) */
    ['home|homeAll|homeHtGhim|homeHtGhimLoi', '=Mở hộp thư', 'tab:inbox']);
  LOCAL += ', .ht-ghim-h, .ht-ghim-sao, .ht-xoaloc, .ht-tai-b, .ht-thulai button, .ht-khongxem button';
})();

/* 3D.4 (22/11): màn soạn UC-116 theo mẫu Soạn đơn */
(function () {
  var N = 'Đề nghị xem xét lại quyết định mở / không mở thủ tục phá sản';
  cmpThem('Hộp thư tống đạt', null, {
    xxl1: [N + ' – 1 người gửi', function () { return h(Xxl1, {}); }],
    xxl1Uq: [N + ' – 1 người được ủy quyền', function () { return h(Xxl1, { uq: true }); }],
    xxl2: [N + ' – 2 nội dung', function () { return h(Xxl2, {}); }],
    xxl2Tai: [N + ' – 2 tải đơn có sẵn', function () { return h(Xxl2, { tai: true }); }],
    xxl3: [N + ' – 3 tài liệu', Xxl3],
    xxl4: [N + ' – 4 xem lại', Xxl4],
    xxl5: [N + ' – 5 ký số', Xxl5],
    xxlOk: [N + ' – đã gửi', XxlOk]
  }, { xxl1: 'mailDetailXxl', xxl1Uq: 'mailDetailXxl', xxl2: 'xxl1', xxl2Tai: 'xxl1', xxl3: 'xxl2', xxl4: 'xxl3', xxl5: 'xxl4', xxlOk: 'mailDetailXxl' });
  R.unshift(['xxl1|xxl1Uq|xxl2|xxl2Tai|xxl3|xxl4|xxl5', '=Lưu nháp', 'backTo:mailDetailXxlTiep', '.tp-appbar']);
})();
/* ===== Đối chiếu web – prototype (demo 21/11/2026), Đợt 4 – Vụ án: màn demo, luật bấm ===== */
(function () {
  function vl(o) { return function () { return h(VaList, o); }; }
  function va(o) { return function () { if (o.ma) window.__vaSel = { ma: o.ma, ten: (vaTim(o.ma) || {}).t }; return h(VuAnChiTiet, o); }; }
  function vt(o, top) { return function () { return h(VuAnChiTiet, Object.assign({ top: h(VaVaiTro, top) }, o)); }; }
  function lr(o) { return function () { return h(LcReply, o); }; }
  function rm(o) { return function () { return h(LcRoom, o); }; }
  var BD = 'Bị đơn', LQ = 'Người có quyền lợi, nghĩa vụ liên quan';
  cmpThem('Theo dõi vụ án, vụ việc', 'caseCopy', {
    casesTt: ['Vụ án – lọc sẵn "Tạm đình chỉ" từ Trang chủ', vl({ tt0: 'Tạm đình chỉ' })],
    casesTtSai: ['Vụ án – trạng thái lọc sẵn không có trong danh mục', vl({ tt0: 'KHONG_CO' })],
    caseDetailHear: ['Chi tiết vụ án – mở tab Lịch phiên tòa', va({ tab0: 'hearings' })],
    casesBanDong: ['Vụ án – đã đóng banner phiên tòa', vl({ banDong: true })],
    casesBanMoi: ['Vụ án – đã đóng phiên cũ, banner phiên mới', vl({ banDong: true, phienGN: VA_PGN2 })],
    casesCapPt: ['Vụ án – lọc Cấp xét xử Phúc thẩm', vl({ loc0: { cap: 2 } })],
    casesMore: ['Vụ án – 10 vụ đầu, dòng đang tải thêm', vl({ tinh: true })],
    casesMore20: ['Vụ án – sau 1 lần tải thêm, 20 vụ', vl({ tinh: true, n0: 20 })],
    casesMoreErr: ['Vụ án – lỗi khi tải thêm', vl({ moreErr: true })],
    casesLoading: ['Vụ án – đang tải', vl({ tai: 'loading' })],
    casesErr: ['Vụ án – lỗi tải danh sách', vl({ tai: 'err' })],
    casesNoMatch: ['Vụ án – tìm không có kết quả', vl({ q0: 'ABC' })],
    casesPhien: ['Vụ án – loại Hành chính: nhãn phiên 3 trạng thái', vl({ loc0: { loai: 6 }, n0: 30 })],
    caseDetailJudged: ['Chi tiết vụ án – đã có bản án, "Xem bản án"', va({ ma: 'DS-2025-0098', banAn: 'ba', judg: 'ba' })],
    caseDetailJudgedTab: ['Chi tiết vụ án – tab Bản án/Quyết định', va({ ma: 'DS-2025-0098', banAn: 'ba', judg: 'ba', tab0: 'judgments' })],
    caseDetailDismissed: ['Chi tiết vụ án – đình chỉ, "Xem quyết định đình chỉ"', va({ ma: 'DS-2026-0038', banAn: 'dc', judg: 'dc' })],
    dyc1_tt: ['Đơn yêu cầu khác – 1 chọn sẵn thu thập chứng cứ', function () { return h(Dyc1, { k: 'tt' }); }],
    /* v638: Đơn yêu cầu khác theo 16 câu đã chốt 28-11 */
    dyc1_gd_trung: ['Đơn yêu cầu khác – 1 đã gửi đề nghị cùng loại', function () { return h(Dyc1, { k: 'gd', trung: true }); }],
    dyc2_gd_loi: ['Đơn yêu cầu khác – 2 giám định, định giá: bấm Tiếp theo khi còn thiếu', function () { return h(Dyc2, { k: 'gd', err: true }); }],
    dyc3g_rong: ['Đơn yêu cầu khác – 4 giám định, định giá: chưa đính kèm tài liệu', function () { return h(Dyc3, { gd: true, rong: true }); }],
    dyc1_thtt: ['Đơn yêu cầu khác – 1 vào từ Đổi vai trò tố tụng (chỉ loại Thay đổi người tiến hành tố tụng)', function () { return h(Dyc1, { k: 'thtt' }); }],
    dyc1_loi: ['Đơn yêu cầu khác – 1 bấm Tiếp theo khi chưa chọn loại', function () { return h(Dyc1, { err: true }); }],
    dyc2_tt_loi: ['Đơn yêu cầu khác – 2 bấm Tiếp theo khi còn trống (thu thập chứng cứ)', function () { return h(Dyc2, { k: 'tt', err: true }); }],
    dyc2_bs_tc: ['Đơn yêu cầu khác – 2 bổ sung đương sự là tổ chức', function () { return h(Dyc2, { k: 'bs', tc: true }); }],
    dyc2_bs_khong: ['Đơn yêu cầu khác – 2 bổ sung đương sự, tra cứu không thấy', function () { return h(Dyc2, { k: 'bs', khong: true }); }],
    dyc2_tt_ky: ['Đơn yêu cầu khác – 2 quay lại sau khi đã ký số (chỉ xem)', function () { return h(Dyc2, { k: 'tt', ky: true }); }],
    dycCp_loi: ['Đơn yêu cầu khác – 3 chi phí, chưa tích xác nhận', function () { return h(DycCp, { err: true }); }],
    dyc3_loi: ['Đơn yêu cầu khác – 3 tài liệu thiếu tên, loại', function () { return h(Dyc3, { err: true }); }],
    dyc3_rong: ['Đơn yêu cầu khác – 3 chưa đính kèm tài liệu', function () { return h(Dyc3, { err: true, rong: true }); }],
    dyc4_da: ['Đơn yêu cầu khác – 4 xem lại, đã ký số', function () { return h(Dyc4, { da: true }); }],
    dycTai: ['Đơn yêu cầu khác – đang tải', DycTai],
    dycChan: ['Đơn yêu cầu khác – màn chặn', DycChan],
    caseDetailDonNhap: ['Chi tiết vụ án – tab Đơn, có bản nháp đơn yêu cầu khác', va({ tab0: 'don', nhapDyc: true })],
    caseDetailLoading: ['Chi tiết vụ án – đang tải', va({ tai: 'loading' })],
    caseDetailErr: ['Chi tiết vụ án – lỗi tải', va({ tai: 'err' })],
    caseDetailCcHom: ['Chi tiết vụ án – Cung cấp TLCC hết hạn hôm nay', va({ cc: 'hom' })],
    caseDetailCcQua: ['Chi tiết vụ án – Cung cấp TLCC quá hạn, khóa', va({ cc: 'qua' })],
    caseDetailNoFee: ['Chi tiết vụ án – chưa phát sinh án phí', va({ noFee: true })],
    /* v583 (24-11-2026): ca F sheet 1 Vụ án */
    casesTtSheet: ['Vụ án – bảng Trạng thái vụ án (biểu đồ tròn)', vl({ ttMo: true })],
    caseDetailGoiY: ['Chi tiết vụ án – banner gợi ý kháng cáo, nộp tiền', va({ ma: 'DS-2026-0042', banAn: 'ba', judg: 'ba', goiY: ['kc', 'tien'] })],
    caseDetailGoiYQua: ['Chi tiết vụ án – banner gợi ý hết hạn kháng cáo', va({ ma: 'DS-2026-0042', banAn: 'ba', judg: 'ba', goiY: ['qua'] })],
    caseDetailGoiYKhoa: ['Chi tiết vụ án – banner gợi ý, nút bị khóa', va({ goiY: ['tat'] })],
    caseDetailYcdl: ['Chi tiết vụ án – có yêu cầu độc lập (chấm tab Đơn)', va({ ycdl: true })],
    caseDetailNoJudg: ['Chi tiết vụ án – chưa có bản án/quyết định (ẩn tab)', va({ noJudg: true })],
    caseDetailDefendantKhoa: ['Chi tiết vụ án – bị đơn, nút Nộp đơn phản tố bị khóa', vt({ vaiTro: BD }, { vt: 'bd', khoa: true })],
    caseDetailRelatedKhoa: ['Chi tiết vụ án – người liên quan, nút Nộp đơn YCĐL bị khóa', vt({ vaiTro: LQ }, { vt: 'lq', khoa: true })],
    caseDetailDon: ['Chi tiết vụ án – tab Đơn trong vụ án', va({ tab0: 'don' })],
    caseDetailDonTt: ['Chi tiết vụ án – tab Đơn, lọc Nộp trực tiếp tại Tòa án', va({ tab0: 'don', kenh0: 'TRUC_TIEP' })],
    caseDetailDonEmpty: ['Chi tiết vụ án – tab Đơn, chưa có đơn', va({ tab0: 'don', donRong: true })],
    caseDetailDonKhoa: ['Chi tiết vụ án – tab Đơn, ghi chú khóa lần thụ lý', va({ tab0: 'don', khoaLan: true })],
    caseDetailTao: ['Chi tiết vụ án – bảng Chọn loại đơn cần tạo', va({ tab0: 'don', taoMo: true })],
    caseDetailTaoKhoa: ['Chi tiết vụ án – Chọn loại đơn, vụ án đã giải quyết (loại bị khóa)', va({ tab0: 'don', taoMo: true, taoTt: 'xong' })],
    caseDetailTaoBd: ['Chi tiết vụ án – Chọn loại đơn, bị đơn (loại bị khóa)', va({ tab0: 'don', taoMo: true, vaiTro: BD })],
    caseDetailStages: ['Chi tiết vụ án – tab Các cấp xét xử', va({ tab0: 'stages' })],
    caseDetailStagesKq: ['Chi tiết vụ án – Các cấp xét xử, có bản án sơ thẩm', va({ ma: 'DS-2025-0098', banAn: 'ba', judg: 'ba', tab0: 'stages' })],
    caseDetailStagesKhoa: ['Chi tiết vụ án – Các cấp xét xử, không tham gia lần thụ lý', va({ tab0: 'stages', stages: 'khoa' })],
    caseDetailStagesLoad: ['Chi tiết vụ án – Các cấp xét xử đang tải', va({ tab0: 'stages', tabTai: 'loading' })],
    caseDetailStagesErr: ['Chi tiết vụ án – Các cấp xét xử lỗi tải', va({ tab0: 'stages', tabTai: 'err' })],
    caseDetailStagesEmpty: ['Chi tiết vụ án – Các cấp xét xử rỗng', va({ tab0: 'stages', tabTai: 'empty' })],
    caseDetailHearLoad: ['Chi tiết vụ án – Lịch phiên tòa đang tải', va({ tab0: 'hearings', tabTai: 'loading' })],
    caseDetailHearErr: ['Chi tiết vụ án – Lịch phiên tòa lỗi tải', va({ tab0: 'hearings', tabTai: 'err' })],
    caseDetailHearEmpty: ['Chi tiết vụ án – Lịch phiên tòa rỗng', va({ tab0: 'hearings', hear: 'empty' })],
    caseDetailHearOnline: ['Chi tiết vụ án – phiên trực tuyến', va({ tab0: 'hearings', hear: 'online' })],
    caseDetailHearDone: ['Chi tiết vụ án – phiên đã xác nhận tham dự', va({ tab0: 'hearings', hear: 'done' })],
    caseDetailHearAbsent: ['Chi tiết vụ án – phiên đã báo vắng', va({ tab0: 'hearings', hear: 'absent' })],
    caseDetailHearExpired: ['Chi tiết vụ án – phiên hết hạn xác nhận', va({ tab0: 'hearings', hear: 'expired' })],
    caseDetailHearPost: ['Chi tiết vụ án – phiên đã hoãn', va({ tab0: 'hearings', hear: 'post' })],
    caseDetailHearPaused: ['Chi tiết vụ án – phiên tạm dừng', va({ tab0: 'hearings', hear: 'paused' })],
    caseDetailHearChange: ['Chi tiết vụ án – phiên đổi lịch, mở lại sau tạm ngừng', va({ tab0: 'hearings', hear: 'change' })], /* v613 (1.30a) */
    caseDetailDocs: ['Chi tiết vụ án – tab Văn bản tống đạt', va({ tab0: 'docs' })],
    caseDetailDocsKc: ['Chi tiết vụ án – Văn bản tống đạt, nút Kháng cáo', va({ ma: 'DS-2025-0098', banAn: 'ba', judg: 'ba', tab0: 'docs' })],
    caseDetailDocsEmpty: ['Chi tiết vụ án – Văn bản tống đạt rỗng', va({ tab0: 'docs', docs: 'empty' })],
    caseDetailEvi: ['Chi tiết vụ án – tab Tài liệu, chứng cứ', va({ tab0: 'evidence' })],
    caseDetailEviInfo: ['Chi tiết vụ án – Quyền tiếp cận tài liệu, chứng cứ', va({ tab0: 'evidence', eviInfo: true })],
    caseDetailEviLoad: ['Chi tiết vụ án – Tài liệu, chứng cứ đang tải', va({ tab0: 'evidence', evi: 'loading' })],
    caseDetailEviErr: ['Chi tiết vụ án – Tài liệu, chứng cứ lỗi tải', va({ tab0: 'evidence', evi: 'err' })],
    caseDetailEviEmpty: ['Chi tiết vụ án – Tài liệu, chứng cứ rỗng', va({ tab0: 'evidence', evi: 'empty' })],
    caseDetailEviKhoa: ['Chi tiết vụ án – Tài liệu, chứng cứ, hồ sơ bị khóa gửi yêu cầu', va({ tab0: 'evidence', eviKhoa: true })], /* demo TL R84 */
    caseDetailJudgKhoa: ['Chi tiết vụ án – Bản án/Quyết định, trích lục bị khóa', va({ ma: 'DS-2025-0098', banAn: 'ba', judg: 'khoa', tab0: 'judgments' })],
    caseDetailDismissedTab: ['Chi tiết vụ án – tab Bản án/Quyết định, đình chỉ', va({ ma: 'DS-2026-0038', banAn: 'dc', judg: 'dc', tab0: 'judgments' })],
    caseDetailHist: ['Chi tiết vụ án – tab Lịch sử vụ án', va({ tab0: 'process' })],
    caseDetailHistLoad: ['Chi tiết vụ án – Lịch sử vụ án đang tải', va({ tab0: 'process', tabTai: 'loading' })],
    caseDetailHistErr: ['Chi tiết vụ án – Lịch sử vụ án lỗi tải', va({ tab0: 'process', tabTai: 'err' })],
    caseDetailHistEmpty: ['Chi tiết vụ án – Lịch sử vụ án rỗng', va({ tab0: 'process', hist: 'empty' })],
    /* v637: tình huống lần thụ lý theo trang "Vụ án của tôi" bản 1.2 */
    caseDetailPtCap: ['Chi tiết vụ án – phúc thẩm, Các cấp xét xử', va({ ma: 'DS-2025-0098', tab0: 'stages' })],
    caseDetailGdt: ['Chi tiết vụ án – giám đốc thẩm, Các cấp xét xử', va({ ma: 'DS-2024-0031', tab0: 'stages' })],
    caseDetailStLai: ['Chi tiết vụ án – thụ lý sơ thẩm lại', va({ ma: 'DS-2025-0044' })],
    caseDetailStLaiCap: ['Chi tiết vụ án – thụ lý sơ thẩm lại, Các cấp xét xử', va({ ma: 'DS-2025-0044', tab0: 'stages' })],
    caseDetailChuyenToa: ['Chi tiết vụ án – đã chuyển tòa', va({ th: 'CT' })],
    caseDetailChuyenToaCap: ['Chi tiết vụ án – đã chuyển tòa, Các cấp xét xử', va({ th: 'CT', tab0: 'stages' })],
    caseDetailGop: ['Chi tiết vụ án – vụ án được gộp', va({ th: 'GOP' })],
    caseDetailGopDon: ['Chi tiết vụ án – vụ án được gộp, tab Đơn', va({ th: 'GOP', tab0: 'don' })],
    caseDetailNhap: ['Chi tiết vụ án – vụ án bị nhập', function () { var x = VA.filter(function (v) { return v.nhapVao; })[0]; window.__vaSel = { ma: x.ma, ten: x.t }; return h(VuAnChiTiet, {}); }],
    caseDetailKtg: ['Chi tiết vụ án – không tham gia lần thụ lý mới', va({ ma: 'KT-2026-0003' })],
    casesDb: ['Vụ án – các hồ sơ đặc biệt', vl({ banDong: true, chi: ['DS-2026-0061', 'DS-2025-0071', VA.filter(function (v) { return v.nhapVao; })[0].ma, 'KT-2026-0003', 'DS-2026-0082'] })],
    casesLoc: ['Vụ án – Bộ lọc', vl({ locMo: true })],
    caseDetailNv: ['Chi tiết vụ án – nhiều vụ đang hiệu lực', va({ ma: 'DS-2026-0061' })],
    caseDetailNvCap: ['Chi tiết vụ án – nhiều vụ, Các cấp xét xử', va({ ma: 'DS-2026-0061', tab0: 'stages' })],
    caseDetailQl: ['Chi tiết vụ án – hồ sơ trở về mã cũ', va({ ma: 'DS-2025-0071' })],
    caseDetailQlLs: ['Chi tiết vụ án – hồ sơ trở về mã cũ, Lịch sử vụ án', va({ ma: 'DS-2025-0071', tab0: 'process', lan0: '' })],
    caseDetailCtl: ['Chi tiết vụ án – chưa thụ lý phúc thẩm', va({ ma: 'DS-2026-0082', tab0: 'stages' })],
    caseDetailBaTat: ['Chi tiết vụ án – Bản án, quyết định, tất cả mã vụ án', va({ ma: 'DS-2025-0098', banAn: 'ba', judg: 'ba', tab0: 'judgments', lan0: '' })],
    caseDetailGdtDau: ['Chi tiết vụ án – đang xét lại', va({ ma: 'DS-2024-0031' })],
    caseDetailKtgCap: ['Chi tiết vụ án – không tham gia lần thụ lý mới, Các cấp xét xử', va({ ma: 'KT-2026-0003', tab0: 'stages' })]
  }, {});
  var bV = {};
  ['casesTt', 'casesTtSai', 'casesBanDong', 'casesBanMoi', 'casesCapPt', 'casesMore', 'casesMore20', 'casesMoreErr', 'casesLoading', 'casesErr', 'casesNoMatch', 'casesPhien', 'casesTtSheet'].forEach(function (k) { bV[k] = 'records'; });
  Object.keys(SCR).forEach(function (k) { if (/^(caseDetail|caseHear)/.test(k) && !BASE[k] && k !== 'caseDetail') bV[k] = 'cases'; });
  bV.dyc1_tt = 'caseDetail';
  Object.assign(BASE, bV);
  cmpThem('Lịch', null, {
    attendReplyOnline: ['Phản hồi tham dự – phiên trực tuyến, có Điểm cầu', lr({ online: true })],
    attendAbsentShort: ['Báo vắng mặt – chi tiết dưới 50 ký tự', lr({ vang: true, short: true })],
    attendAbsentLong: ['Báo vắng mặt – chi tiết trên 1000 ký tự', lr({ vang: true, long: true })],
    attendAbsentFileErr: ['Báo vắng mặt – tệp sai định dạng', lr({ vang: true, fileErr: true })],
    attendAbsentFileBig: ['Báo vắng mặt – tệp vượt quá 10MB', lr({ vang: true, fileBig: true })], /* v583 (1.33) */
    attendAbsentFull: ['Báo vắng mặt – đủ 3 tệp', lr({ vang: true, full: true })],
    attendAbsentUploading: ['Báo vắng mặt – đang tải tệp lên', lr({ vang: true, uploading: true })],
    attendAbsentExpired: ['Phản hồi tham dự – hết hạn xác nhận', lr({ vang: true, expired: true })],
    waitingRoomEarly: ['Phòng chờ – chưa đến giờ', rm({ tt: 'early' })],
    waitingRoomLive: ['Phòng chờ – phiên đang diễn ra', rm({ tt: 'live' })],
    waitingRoomNoLink: ['Phòng chờ – văn bản chưa có đường dẫn hợp lệ', rm({ tt: 'nolink', bam: true })],
    phongHopExt: ['Phòng xét xử trực tuyến – mở trên trình duyệt', PhongHopExt]
  }, { attendReplyOnline: 'hearingDetail', attendAbsentShort: 'hearingDetail', attendAbsentLong: 'hearingDetail', attendAbsentFileErr: 'hearingDetail', attendAbsentFull: 'hearingDetail',
    attendAbsentUploading: 'hearingDetail', attendAbsentExpired: 'hearingDetail', waitingRoomEarly: 'hearingDetail', waitingRoomLive: 'hearingDetail', waitingRoomNoLink: 'hearingDetail', phongHopExt: 'waitingRoom' });
  SCR.waitingRoomErr[0] = 'Phòng chờ – không tải được nội dung văn bản';
  /* ===== 09-12 demo Lịch: màn bổ sung theo web (lich-thieu.md) ===== */
  function lc(o) { return function () { return h(LcScr, o); }; }
  function ld(o) { return function () { window.__lcTu = null; return h(LcDetailMoi, o); }; }
  function vg(o) { return function () { return h(LcVbGoc, o); }; }
  SCR.calEmpty = [SCR.calEmpty[0], lc({ selD: 3 })]; /* mục 6: ngày đang chọn không có việc (kỳ vẫn có sự kiện) */
  cmpThem('Lịch', null, {
    calUrgentOpen: ['Lịch – cảnh báo khẩn hoãn sát giờ, mở chi tiết', lc({ khanMo: true })],
    calUrgentMany: ['Lịch – cảnh báo khẩn, nhiều phiên bị hoãn', lc({ khanN: 2, khanMo: true })],
    calLoading: ['Lịch tố tụng – đang tải lịch', lc({ tai: 'load' })],
    calErr: ['Lịch tố tụng – lỗi tải lịch', lc({ tai: 'err' })],
    calMonthEmpty: ['Lịch tố tụng – tháng không có sự kiện', lc({ rong: true })],
    calEventPost: ['Lịch – Chi tiết sự kiện lịch, phiên đã hoãn', lc({ evHoan: true })],
    calEventRoomLoad: ['Lịch – Chi tiết sự kiện lịch, đang tải thông tin phòng', lc({ ev: true, phongTai: true })],
    calDueUrgent: ['Lịch – Buổi phải dự, hộp KHẨN CẤP đổi lịch sát giờ', lc({ tab: 'du', khanDlg: true })],
    calDueChange: ['Lịch – Buổi phải dự, thay đổi lịch và kết quả', lc({ tab: 'du', doi: true })],
    calDueMore: ['Lịch – Buổi phải dự, đang tải thêm', lc({ tab: 'du', du: 'more' })],
    calDueLoad: ['Lịch – Buổi phải dự, đang tải', lc({ tab: 'du', du: 'load' })],
    calDueErr: ['Lịch – Buổi phải dự, lỗi tải', lc({ tab: 'du', du: 'err' })],
    calDueEmpty: ['Lịch – Buổi phải dự, không có buổi nào', lc({ tab: 'du', du: 'empty' })],
    calPastDoc: ['Lịch – Phiên đã diễn ra, văn bản phát sinh', function () { return h(LcVbPs); }],
    calPastDocNone: ['Lịch – Phiên đã diễn ra, văn bản chưa tống đạt', function () { return h(LcVbPs, { chua: true }); }],
    calPastLoad: ['Lịch – Phiên đã diễn ra, đang tải', lc({ tab: 'qua', quaTt: 'load' })],
    calPastErr: ['Lịch – Phiên đã diễn ra, lỗi tải', lc({ tab: 'qua', quaTt: 'err' })],
    calPastEmpty: ['Lịch – Phiên đã diễn ra, chưa có buổi nào', lc({ tab: 'qua', quaTt: 'empty' })],
    calRemindLoad: ['Lịch – Cài đặt nhắc lịch, đang tải cài đặt', function () { return h(LcNhacScr, { nhac: 'load' }); }],
    calRemindErr: ['Lịch – Cài đặt nhắc lịch, lỗi tải cài đặt', function () { return h(LcNhacScr, { nhac: 'err' }); }],
    calRemindSaving: ['Lịch – Cài đặt nhắc lịch, đang lưu', function () { return h(LcNhacScr, { nhac: 'luu' }); }],
    calRemindSaveErr: ['Lịch – Cài đặt nhắc lịch, lỗi lưu', function () { return h(LcNhacScr, { nhac: 'luuLoi' }); }],
    hearingDetailExpired: ['Chi tiết phiên – chưa phản hồi, hết hạn xác nhận', ld({ v: 'het' })],
    hearingDetailReset: ['Chi tiết phiên – đã từng hoãn khẩn, lịch mới', ld({ v: 'doi' })],
    hearingDetailResetN: ['Chi tiết phiên – đã từng hoãn, lịch mới', ld({ v: 'doiN' })],
    hearingDetailOnline: ['Chi tiết phiên – trực tuyến, chưa phản hồi, trùng lịch', ld({ v: 'online' })],
    hearingDetailClash: ['Chi tiết phiên – Cảnh báo trùng lịch (màn riêng)', function () { return h(LcTrungScr); }],
    hearingDetailPaused: ['Chi tiết phiên – vụ án tạm đình chỉ, không cần phản hồi', ld({ v: 'tdc' })],
    hearingDetailNotReq: ['Chi tiết phiên – không thuộc diện phản hồi, văn bản chưa có tệp', ld({ v: 'khong' })],
    hearingDecree: ['Văn bản ấn định – chưa có tệp', function () { return h(LcVbAnDinh); }],
    hearingDocView: ['Xem văn bản gốc (PDF)', vg({})],
    hearingDocViewLoad: ['Xem văn bản gốc – đang tải', vg({ tt: 'load' })],
    hearingDocViewErr: ['Xem văn bản gốc – lỗi tải', vg({ tt: 'err' })],
    hearingDocViewFileErr: ['Xem văn bản gốc – không tải được tệp', vg({ tt: 'tepLoi' })],
    hearingDocViewNoFile: ['Xem văn bản gốc – chưa có tệp', vg({ tt: 'khong' })],
    hearingLoad: ['Chi tiết phiên – đang tải', ld({ tt: 'load' })],
    hearingErr: ['Chi tiết phiên – không tìm thấy phiên', ld({ tt: 'err' })],
    hearingBadLink: ['Chi tiết phiên – đường dẫn không hợp lệ', ld({ tt: 'link' })],
    hearingDetailSoon: ['Chi tiết phiên – trực tuyến, trong 30 phút trước giờ mở', ld({ v: 'soon' })],
    hearingDetailDoneExp: ['Chi tiết phiên – đã xác nhận, hết hạn đổi phản hồi', ld({ v: 'doneHet' })],
    hearingDetailAbsent: ['Chi tiết phiên – đã báo vắng mặt', ld({ v: 'vang' })],
    hearingDetailAbsentExp: ['Chi tiết phiên – đã báo vắng mặt, hết hạn đổi phản hồi', ld({ v: 'vangHet' })], /* v1079 phan hoi tham du theo web */
    hearingDetailPostN: ['Chi tiết phiên tòa – đã hoãn, đã có lịch mới', ld({ v: 'hoanN' })],
    attendReplySwitch: ['Phản hồi tham dự – đổi sang có mặt, điền sẵn phản hồi cũ', lr({ cu: true, online: true })],
    attendAbsentSwitch: ['Báo vắng mặt – đổi từ xác nhận có mặt', lr({ doi: true })],
    attendAbsentUploadErr: ['Báo vắng mặt – tải tệp thất bại', lr({ vang: true, tepLoi: true })],
    attendSendErr: ['Phản hồi tham dự – gửi không thành công', lr({ vang: true, guiLoi: true })],
    waitingRoomNoCode: ['Phòng chờ – văn bản không có mã phòng, mật khẩu', rm({ noCode: true })]
  }, { calUrgentOpen: 'home', calUrgentMany: 'home', calLoading: 'home', calErr: 'home', calMonthEmpty: 'home', calEventPost: 'home', calEventRoomLoad: 'home', calDueUrgent: 'home', calDueChange: 'home', calDueMore: 'home',
    calDueLoad: 'home', calDueErr: 'home', calDueEmpty: 'home', calPastDoc: 'calPast', calPastDocNone: 'calPast', calPastLoad: 'home', calPastErr: 'home', calPastEmpty: 'home', calRemindLoad: 'calPersonal', calRemindErr: 'calPersonal', calRemindSaving: 'calPersonal', calRemindSaveErr: 'calPersonal',
    hearingDetailExpired: 'calDue', hearingDetailReset: 'calDue', hearingDetailResetN: 'calDue', hearingDetailOnline: 'calDue', hearingDetailClash: 'hearingDetailOnline', hearingDetailPaused: 'calDue', hearingDetailNotReq: 'calDue', hearingDecree: 'hearingDetailNotReq',
    hearingDocView: 'calDue', hearingDocViewLoad: 'calDue', hearingDocViewErr: 'calDue', hearingDocViewFileErr: 'calDue', hearingDocViewNoFile: 'calDue', hearingLoad: 'calDue', hearingErr: 'calDue', hearingBadLink: 'calDue',
    hearingDetailSoon: 'calDue', hearingDetailDoneExp: 'calDue', hearingDetailAbsent: 'calDue', hearingDetailAbsentExp: 'calDue', hearingDetailPostN: 'calDue', attendReplySwitch: 'hearingDetailAbsent', attendAbsentSwitch: 'hearingDetailDone', attendAbsentUploadErr: 'hearingDetail', attendSendErr: 'hearingDetail', waitingRoomNoCode: 'hearingDetailDone' });
  (function () { /* thứ tự luồng trong nhóm Lịch */
    var g = GROUPS2.filter(function (x) { return x[0] === 'Lịch'; })[0]; if (!g) return;
    var muon = ['calPersonal', 'calUrgentOpen', 'calUrgentMany', 'calLoading', 'calErr', 'calList', 'calMonthEmpty', 'calEmpty', 'calEvent', 'calEventPost', 'calEventRoomLoad',
      'calDue', 'calDueUrgent', 'calDueClash', 'calDueChange', 'calDueMore', 'calDueLoad', 'calDueErr', 'calDueEmpty', 'calPast', 'calPastDoc', 'calPastDocNone', 'calPastLoad', 'calPastErr', 'calPastEmpty',
      'calRemind', 'calRemindLoad', 'calRemindErr', 'calRemindSaving', 'calRemindSaveErr', 'hearingDetail', 'hearingDetailExpired', 'hearingDetailReset', 'hearingDetailResetN', 'hearingDetailOnline', 'hearingDetailClash',
      'hearingDetailPaused', 'hearingDetailNotReq', 'hearingDecree', 'hearingDocView', 'hearingDocViewLoad', 'hearingDocViewErr', 'hearingDocViewFileErr', 'hearingDocViewNoFile', 'hearingLoad', 'hearingErr', 'hearingBadLink',
      'hearingDetailDone', 'hearingDetailSoon', 'hearingDetailDoneExp', 'hearingDetailAbsent', 'hearingDetailAbsentExp', 'hearingDetailPost', 'hearingDetailPostN', 'hearingHistory', 'hearingRules',
      'attendReply', 'attendReplyOnline', 'attendReplySwitch', 'attendAbsent', 'attendAbsentSwitch', 'attendAbsentErr', 'attendAbsentShort', 'attendAbsentLong', 'attendAbsentFileErr', 'attendAbsentFileBig', 'attendAbsentFull',
      'attendAbsentUploading', 'attendAbsentUploadErr', 'attendAbsentExpired', 'attendSendErr', 'waitingRoom', 'waitingRoomEarly', 'waitingRoomLive', 'waitingRoomNoLink', 'waitingRoomNoCode', 'waitingRoomErr', 'phongHopExt'];
    var con = g[1].filter(function (k) { return muon.indexOf(k) < 0; });
    g[1] = muon.filter(function (k) { return SCR[k]; }).concat(con);
  })();
  /* mở Phản hồi / Phòng chờ từ Chi tiết phiên: không coi là mở từ thẻ vụ án */
  ['hearingDetail', 'hearingDetailDone', 'hearingDetailPost'].forEach(function (k) { var f = SCR[k][1]; SCR[k] = [SCR[k][0], function () { window.__lcTu = null; return f(); }]; });
  /* 4A.2: "Xem vụ án" của banner mở tab Lịch phiên tòa (nút tự đặt đích) */
  R = R.filter(function (r) { return !(r[0] === 'cases' && r[1] === 'Xem vụ án'); });
  LOCAL += ', .va4-cp-b, .va4-star, .va4-ban-x, .va4-pin-t, .va4-pin-x, .va4-thulai, .tp-empty-act, .va4-tep-add, .va4-tep-x, .va4-gui, .va4-vao, .va4-dl-huy, .va4-px button, .va4-tai-b, .va4-cap-h, .va4-xba, .ph-selsh button, .va4-ti, .va4-seg button';
})();
/* v579 (người dùng 23/11 "Theo web" – Soạn đơn khởi kiện mất kết nối): web không có câu mất kết nối chung, hiện câu lỗi mặc định của từng thao tác */
function SnackKhiMo(p) { React.useEffect(function () { var t = setTimeout(function () { if (window.__ptSnackLoi) window.__ptSnackLoi(p.m); }, 400); return function () { clearTimeout(t); }; }, []); return null; }
Object.assign(SCR, {
  sub2MatMang: ['Nộp đơn – bước 2, tra cứu đồng khởi kiện khi mất kết nối (v579)', Sub2Don({ tt: 'a', lv: 'ds', v: 'VA-DS-3' }, { dongMo: true, dongSan: { so: '001090012399', matMang: true } })],
  sub4MatMang: ['Nộp đơn – bước 4, tải đơn có sẵn khi mất kết nối (v579)', function () { return h(F, null, h(Sub4KtC, { mode0: 'file' }), h(SnackKhiMo, { m: 'Không chuyển đổi được "don-khoi-kien.docx" sang PDF. Vui lòng kiểm tra lại tệp hoặc chọn định dạng khác (PDF/DOCX).' })); }],
  sub5MatMang: ['Nộp đơn – bước 5, tải tài liệu khi mất kết nối (v579)', function () { return h(F, null, Submit(5, h(TaiLieuCard, { ndkk: true })), h(SnackKhiMo, { m: 'Không chuyển đổi được "bien-nhan-chuyen-khoan.pdf" sang PDF. Vui lòng kiểm tra lại tệp hoặc chọn định dạng khác (PDF/JPG/PNG/DOCX).' })); }]
});
GROUPS2.forEach(function (g) { [['sub2Them', 'sub2MatMang'], ['sub4TepLoi', 'sub4MatMang'], ['sub5TepLoi', 'sub5MatMang']].forEach(function (x) { var j = g[1].indexOf(x[0]); if (j >= 0) g[1].splice(j + 1, 0, x[1]); }); });


/* 13-12 (v967): Hướng dẫn thủ tục */
Object.assign(SCR, {
  guidesProc: ['Hướng dẫn thủ tục', function () { return h(HdDs); }],
  guidesProcTim: ['Hướng dẫn thủ tục – tìm bài viết', function () { return h(HdDs, { q: 'ly hôn' }); }],
  guidesProcRong: ['Hướng dẫn thủ tục – tìm không có kết quả', function () { return h(HdDs, { q: 'thừa kế' }); }],
  guidesProcTt: ['Hướng dẫn thủ tục – bài của một thủ tục', function () { return h(HdDs, { tt: 'Yêu cầu giải quyết việc dân sự' }); }],
  guideProc: ['Hướng dẫn thủ tục – Điều kiện và các bước', function () { return h(HdCt, { tab: 'dk' }); }],
  guideProcHs: ['Hướng dẫn thủ tục – Thành phần hồ sơ', function () { return h(HdCt, { tab: 'hs' }); }],
  guideProcPhi: ['Hướng dẫn thủ tục – Án phí dự kiến', function () { return h(HdCt, { tab: 'phi' }); }],
  guideProcTh: ['Hướng dẫn thủ tục – Thời hạn giải quyết', function () { return h(HdCt, { tab: 'th' }); }],
  guideProcTa: ['Hướng dẫn thủ tục – Tòa án có thẩm quyền', function () { return h(HdCt, { tab: 'ta' }); }],
  guideProcTaKq: ['Hướng dẫn thủ tục – kết quả tra cứu Tòa án', function () { return h(HdCt, { tab: 'ta', tra: true }); }]
});
GROUPS2.forEach(function (g) { var i = g[1].indexOf('guideProc'); if (i >= 0) g[1].splice(i, 1, 'guidesProcTim', 'guidesProcRong', 'guidesProcTt', 'guideProc', 'guideProcHs', 'guideProcPhi', 'guideProcTh', 'guideProcTa', 'guideProcTaKq'); });

/* 13-12 (v969): Quản lý thời hạn */
Object.assign(SCR, {
  qlth: ['Quản lý thời hạn', function () { return h(QlthScr); }],
  qlthDo: ['Quản lý thời hạn – lọc Đã quá hạn', function () { return h(QlthScr, { f: 'DO' }); }],
  qlthVang: ['Quản lý thời hạn – lọc Sắp hết hạn', function () { return h(QlthScr, { f: 'VANG' }); }],
  qlthLoai: ['Quản lý thời hạn – bảng Loại việc', function () { return h(QlthScr, { sheet: true, sheetChon: 'NOP_TIEN' }); }],
  qlthLoaiChon: ['Quản lý thời hạn – đã lọc Nộp tiền', function () { return h(QlthScr, { loai: 'NOP_TIEN' }); }],
  qlthRong: ['Quản lý thời hạn – lọc không có kết quả', function () { return h(QlthScr, { f: 'XANH', loai: 'NOP_TIEN' }); }],
  qlthTrong: ['Quản lý thời hạn – không có việc tồn đọng', function () { return h(QlthScr, { trong: true }); }],
  qlthLoi: ['Quản lý thời hạn – lỗi tải danh sách', function () { return h(QlthScr, { loi: true }); }]
});
GROUPS2.forEach(function (g) { if (g[0] === 'Dịch vụ') ['qlth', 'qlthDo', 'qlthVang', 'qlthLoai', 'qlthLoaiChon', 'qlthRong', 'qlthTrong', 'qlthLoi'].forEach(function (k) { if (g[1].indexOf(k) < 0) g[1].push(k); }); });

/* 13-12 (v970): Tin tức */
Object.assign(SCR, {
  news: ['Tin tức & thông báo', function () { return h(TinDs); }],
  newsTim: ['Tin tức – tìm theo tiêu đề', function () { return h(TinDs, { q: 'tống đạt' }); }],
  newsLocMo: ['Tin tức – bảng Loại tin', function () { return h(TinDs, { mo: true, f: 'VAN_BAN' }); }],
  newsLoc: ['Tin tức – đã lọc Văn bản', function () { return h(TinDs, { f: 'VAN_BAN' }); }],
  newsRong: ['Tin tức – loại chưa có bài', function () { return h(TinDs, { f: 'HUONG_DAN' }); }],
  article: ['Tin tức – chi tiết tin', function () { return h(TinCt); }]
});
GROUPS2.forEach(function (g) { if (g[0] !== 'Dịch vụ') return; var i = g[1].indexOf('news'); if (i >= 0) g[1].splice(i + 1, 0, 'newsTim', 'newsLocMo', 'newsLoc', 'newsRong'); });

/* 13-12 (v971): Trợ giúp pháp lý */
Object.assign(SCR, {
  aid: ['Trợ giúp pháp lý – tra cứu điểm', function () { return h(Tg2Scr); }],
  aidLoc: ['Trợ giúp pháp lý – lọc Tỉnh/Thành', function () { return h(Tg2Scr, { tinh: 'Thành phố Hà Nội' }); }],
  aidTinh: ['Trợ giúp pháp lý – bảng chọn Tỉnh/Thành', function () { return h(Tg2Scr, { moTinh: true }); }],
  aidNone: ['Trợ giúp pháp lý – không tìm thấy điểm', function () { return h(Tg2Scr, { q: 'luật sư', tinh: 'Thành phố Hà Nội' }); }],
  aidPoint: ['Chi tiết điểm trợ giúp', function () { return h(Tg2Scr, { ct: 'TGPL-01' }); }],
  aidPoint2: ['Chi tiết điểm trợ giúp – thiếu giờ làm việc, lĩnh vực', function () { return h(Tg2Scr, { ct: 'TGPL-04' }); }],
  aidPoint3: ['Chi tiết điểm trợ giúp – TP. Hồ Chí Minh', function () { return h(Tg2Scr, { ct: 'TGPL-03' }); }],
  aidCond: ['Trợ giúp pháp lý – điều kiện miễn phí', function () { return h(Tg2Scr, { tab: 'dk' }); }],
  aidCondTim: ['Trợ giúp pháp lý – tìm diện', function () { return h(Tg2Scr, { tab: 'dk', q: 'tài chính' }); }],
  aidCondNone: ['Trợ giúp pháp lý – không tìm thấy diện', function () { return h(Tg2Scr, { tab: 'dk', q: 'abcxyz' }); }],
  aidCondErr: ['Trợ giúp pháp lý – lỗi tải diện', function () { return h(Tg2Scr, { tab: 'dk', loi: true }); }]
});
GROUPS2.forEach(function (g) { if (g[0] !== 'Dịch vụ') return; var i = g[1].indexOf('aidPoint'); if (i >= 0) g[1].splice(i + 1, 0, 'aidPoint2', 'aidPoint3'); var j = g[1].indexOf('aid'); if (j >= 0) g[1].splice(j + 1, 0, 'aidLoc', 'aidTinh'); var c = g[1].indexOf('aidCond'); if (c >= 0) g[1].splice(c + 1, 0, 'aidCondTim'); });

/* 13-12 (v972): Hướng dẫn sử dụng */
Object.assign(SCR, {
  guidesPortal: ['Tài liệu hướng dẫn sử dụng – Video', function () { return h(HsdScr, { tab: 'vd' }); }],
  guidePortal: ['Tài liệu hướng dẫn sử dụng – xem video', function () { return h(HsdScr, { tab: 'vd', xem: true }); }],
  guidesPortalTl: ['Tài liệu hướng dẫn sử dụng – Tài liệu', function () { return h(HsdScr, { tab: 'tl' }); }],
  guidesPortalTlNhom: ['Tài liệu hướng dẫn sử dụng – lọc nhóm tài liệu', function () { return h(HsdScr, { tab: 'tl', f: 'Phá sản, phục hồi' }); }],
  guidesPortalTlRong: ['Tài liệu hướng dẫn sử dụng – tìm không có kết quả', function () { return h(HsdScr, { tab: 'tl', q: 'ký số' }); }]
});
GROUPS2.forEach(function (g) { if (g[0] !== 'Dịch vụ') return; var i = g[1].indexOf('guidePortal'); if (i >= 0) g[1].splice(i + 1, 0, 'guidesPortalTl', 'guidesPortalTlNhom', 'guidesPortalTlRong'); });

/* 13-12 (v973): Kho dữ liệu điện tử */
Object.assign(SCR, {
  kdl: ['Kho dữ liệu điện tử – Kho của tôi', function () { return h(KdlDs); }],
  kdlLoc: ['Kho dữ liệu – Bộ lọc', function () { return h(KdlDs, { loc: true }); }],
  kdlChon: ['Kho dữ liệu – đã chọn 2 tài liệu', function () { return h(KdlDs, { chon: [1, 3] }); }],
  kdlRong: ['Kho dữ liệu – tìm không có kết quả', function () { return h(KdlDs, { q: 'hợp đồng vay' }); }],
  kdlDa: ['Kho dữ liệu – Đã chia sẻ', function () { return h(KdlDs, { tab: 'da' }); }],
  kdlDuoc: ['Kho dữ liệu – Được chia sẻ', function () { return h(KdlDs, { tab: 'duoc' }); }],
  kdlTh: ['Kho dữ liệu – Lịch sử thu hồi', function () { return h(KdlDs, { tab: 'th' }); }],
  kdlCt: ['Kho dữ liệu – Chi tiết tài liệu', function () { return h(KdlCt); }],
  kdlXoa: ['Kho dữ liệu – xác nhận xóa tài liệu', function () { return h(KdlCt, { xoa: true }); }],
  kdlCs: ['Kho dữ liệu – Chia sẻ tài liệu', function () { return h(KdlCt, { cs: 'moi' }); }],
  kdlCsLoi: ['Kho dữ liệu – Chia sẻ, bỏ trống ô bắt buộc', function () { return h(KdlCt, { cs: 'loi' }); }],
  kdlCsDs: ['Kho dữ liệu – Chia sẻ, tab Đang chia sẻ', function () { return h(KdlCt, { cs: 'ds' }); }],
  kdlThuHoi: ['Kho dữ liệu – Thu hồi quyền chia sẻ', function () { return h(KdlCt, { thuHoi: true }); }],
  kdlGn: ['Kho dữ liệu – Giao nộp tài liệu, chứng cứ (từ Chi tiết)', function () { return h(KdlGn, { ids: [1] }); }],
  kdlGnNhieu: ['Kho dữ liệu – Giao nộp tài liệu, chứng cứ (nhiều tài liệu)', function () { return h(KdlGn, { ids: [1, 2] }); }],
  kdlGnTrong: ['Kho dữ liệu – Giao nộp, chưa chọn tài liệu', function () { return h(KdlGn, { hs0: 'a' }); }],
  kdlGnDaChon: ['Kho dữ liệu – Giao nộp, đã chọn hồ sơ', function () { return h(KdlGn, { ids: [1], hs0: 'a' }); }],
  kdlGnKy: ['Kho dữ liệu – Giao nộp, xem lại và ký gửi', function () { return h(KdlGnKy); }],
  kdlGnKyDa: ['Kho dữ liệu – Giao nộp, đã ký biên bản', function () { return h(KdlGnKy, { daKy: true }); }],
  kdlGnOk: ['Kho dữ liệu – Giao nộp thành công', function () { return h(KdlGnOk); }]
});
GROUPS2.forEach(function (g) { if (g[0] === 'Dịch vụ') Array.prototype.push.apply(g[1], ["kdl","kdlLoc","kdlChon","kdlRong","kdlDa","kdlDuoc","kdlTh","kdlCt","kdlXoa","kdlCs","kdlCsLoi","kdlCsDs","kdlThuHoi","kdlGn","kdlGnNhieu","kdlGnDaChon","kdlGnTrong","kdlGnKy","kdlGnKyDa","kdlGnOk"]); });
ReactDOM.createRoot(document.getElementById('root')).render(h(Proto));

/* v333: lớp dữ liệu luồng Tổ chức – thay dữ liệu mẫu của người dùng cá nhân (Hoàng Dương, CCCD 001090012345, địa chỉ thường trú) bằng tổ chức mẫu
   (Công ty ABC, MST 0101234567, địa chỉ trụ sở ACC_TC); nhãn dòng đổi theo (Họ và tên → Tên tổ chức, CCCD/Số định danh → Mã số thuế, địa chỉ → Địa chỉ trụ sở);
   ẩn Ngày sinh / Giới tính / Quốc tịch / Ngày cấp / Nơi cấp trong khối thông tin của tổ chức (như web w0: Tên tổ chức, Mã số thuế, Trụ sở) */
var TT_MST = '0101234567', TT_DCCN = 'Số 8 Phạm Hùng, Phường Từ Liêm, Thành phố Hà Nội';
var TT_SO = ['Số CCCD', 'CCCD', 'Số định danh cá nhân', 'Số định danh', 'Số định danh cá nhân / CCCD'], TT_HT = ['Họ và tên', 'Họ tên'], TT_DC = ['Địa chỉ thường trú', 'Nơi thường trú', 'Địa chỉ', 'Nơi cư trú'], TT_AN = ['Ngày sinh', 'Giới tính', 'Quốc tịch', 'Ngày cấp', 'Nơi cấp'];
function ttApply(root) {
  if (!laTC()) return;
  var rep = [[/Hoàng Dương/g, TC_TEN], [/001090012345/g, TT_MST], [new RegExp(TT_DCCN, 'g'), ACC_TC.truSo], [/(Số CCCD|CCCD|Số định danh cá nhân|Số định danh)(: ?)0101234567/g, 'Mã số thuế$2' + TT_MST], [/Người khởi kiện · Cá nhân/g, 'Người khởi kiện · Tổ chức']];
  var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, ds = [];
  while ((n = w.nextNode())) ds.push(n);
  ds.forEach(function (t) {
    var s = t.nodeValue, o = s, pa = t.parentNode;
    rep.forEach(function (r) { s = s.replace(r[0], r[1]); });
    if (s === 'HD' && pa && /(^|[\s-])av(\s|$)/.test(typeof pa.className === 'string' ? pa.className : '')) s = TC_TAT;
    if (s !== o) t.nodeValue = s;
  });
  root.querySelectorAll('input, textarea').forEach(function (el) { if (el.value === 'Hoàng Dương') el.value = TC_TEN; });
  root.querySelectorAll('dt, span, label, small, th, b, p, div').forEach(function (el) {
    if (el.childElementCount || !el.firstChild || el.firstChild.nodeType !== 3) return;
    var t = el.textContent.trim(), sib = el.nextElementSibling || (el.parentElement && el.parentElement.nextElementSibling);
    if (!sib) return;
    var v = sib.textContent || '';
    if (TT_SO.indexOf(t) >= 0 && v.indexOf(TT_MST) >= 0) el.firstChild.nodeValue = 'Mã số thuế';
    else if (TT_HT.indexOf(t) >= 0 && v.indexOf(TC_TEN) >= 0) el.firstChild.nodeValue = 'Tên tổ chức';
    else if (TT_DC.indexOf(t) >= 0 && v.indexOf(ACC_TC.truSo) >= 0) el.firstChild.nodeValue = 'Địa chỉ trụ sở';
    else if (TT_AN.indexOf(t) >= 0) {
      var row = el.nextElementSibling ? el.parentElement : el.parentElement && el.parentElement.parentElement, box = row && row.parentElement;
      if (box && row.style.display !== 'none' && (box.textContent.indexOf(TT_MST) >= 0 || box.textContent.indexOf(TC_TEN) >= 0)) row.style.display = 'none';
    }
  });
}
(function ttStart() { /* khung điện thoại được tạo lại khi đổi màn → theo dõi cả trang, áp vào khung đang có */
  function chay() { var ph = document.querySelector('.pt-phone'); if (ph) ttApply(ph); }
  var mo = new MutationObserver(function () { chay(); mo.takeRecords(); }); /* chạy ngay trong vi tác vụ – trước khi vẽ, không nháy chữ */
  mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  chay();
})();
/* v379: đích của việc Xem kết quả */
SCR.appTabVb = ['Chi tiết đơn – tab Văn bản tống đạt', function () { return h(DonChiTiet, { tab0: 'vb' }); }];
Object.assign(BASE, { appTabVb: 'applications' });
BASE.complaintTtL2 = 'complaintsTt'; /* v444 */
BASE.complaintDetailTt = 'complaints'; /* v446 */
BASE.complaintDetailLoi = 'complaints'; /* v452 */
BASE.withdrawLoi = 'complaintDetail'; BASE.withdrawOrg = 'complaintDetail'; /* v453 */
['ktc1T', 'ktc2T', 'ktc3T', 'ktc4T', 'ktc5T'].forEach(function (id, i) { BASE[id] = i ? 'ktc' + i + 'T' : 'complaintDetailTc'; }); /* v458 */
BASE.complaintsTtL2Gui = 'home'; /* v461 */
/* v465: bỏ màn complaintsTtBang (Theo dõi thời hạn) cùng chức năng */
/* v473: tab Dịch vụ thay tab Hồ sơ; Theo dõi vụ án, vụ việc ở Trang chủ (lưới ô) */
TABS.services2 = 1;
R.unshift(['*', '=Dịch vụ', 'tab:services2', '.tp-nav'],
  ['home|homeAll|records', '=Danh sách đơn và tiến trình', 'applications', '.tp-tile'], ['home|homeAll|records', '=Hòa giải, đối thoại', 'mediation', '.tp-tile'],
  ['home|homeAll|records', '=Giao nộp tài liệu, chứng cứ', 'evidence1', '.tp-tile'], ['home|homeAll|records', '=Đăng ký người bảo vệ', 'defenders', '.tp-tile'],
  ['home|homeAll|records', '=Vụ án, vụ việc của tôi', 'cases', '.tp-tile'], ['home|homeAll|records', '=Vụ việc phục hồi phá sản', 'proceedings', '.tp-tile'],
  ['home|homeAll|records', 'Nghĩa vụ tài chính', 'finance', '.tp-tile'] /* hình có chữ đ */,
  ['services2', 'Đăng ký lịch tiếp công dân', 'tcd'], ['services2', 'Lịch tố tụng', 'calPersonal'],
  ['services2', 'Cấp trích lục, bản sao', 'copyList'], ['services2', 'Khiếu nại, tố cáo', 'complaints']);
/* v474: ô Lịch tố tụng ở Trang chủ (cả màn records) */
R.unshift(['home|homeAll|records', '=Lịch tố tụng', 'calPersonal', '.tp-tile']);
/* v479: 2 mục Khiếu nại, tố cáo ở tab Dịch vụ */
R.unshift(['services2', 'Khiếu nại, tố cáo trong tố tụng', 'complaintsTt'], ['services2', 'Khiếu nại, tố cáo hành chính', 'complaints']);
/* v480: banner tab Dịch vụ – luật bấm theo tên chức năng */
R.unshift(['services2', 'Khiếu nại, tố cáo trong tố tụng', 'complaintsTt', '.dvb'], ['services2', 'Khiếu nại, tố cáo hành chính', 'complaints', '.dvb'], ['services2', 'Cấp trích lục, bản sao', 'copyList', '.dvb'], ['services2', 'Đăng ký lịch tiếp công dân', 'tcd', '.dvb']);
/* v480: tab Cá nhân; Câu hỏi thường gặp, Đánh giá ở tab Dịch vụ */
R.unshift(['*', '=Cá nhân', 'tab:personal', '.tp-nav'], ['services2', 'Câu hỏi thường gặp', 'faq', '.dvm'], ['services2', 'Đánh giá mức độ hài lòng', 'ratings', '.dvm']);
Object.keys(BASE).forEach(function (k) { if (BASE[k] === 'personal' && (/^faq/.test(k) || /^ratings/.test(k))) BASE[k] = 'services2'; });
/* v481: menu Cá nhân có mô tả – khớp theo chuỗi con */
R.unshift(['personal', 'Hồ sơ cá nhân', 'account', '.me-row'], ['personal', 'Hồ sơ tổ chức', 'account', '.me-row'], ['personal', 'Đăng xuất', 'reset:login', '.me-groups']);
/* v486: ô Xem tất cả ở Theo dõi vụ án, vụ việc → màn Tất cả chức năng (danh sách dòng theo nhóm) */
SCR.allFn = ['Tất cả chức năng', function () { return h(AllFn); }];
BASE.allFn = 'home';
GROUPS2.forEach(function (g) { if (g[0] === 'Trang chủ') g[1].splice(1, 0, 'allFn'); });
R.unshift(['home|homeAll|records', '=Xem tất cả', 'allFn', '.hm-rec-grid'],
  ['allFn', 'Danh sách đơn và tiến trình', 'applications', '.hm9-l'], ['allFn', 'Hòa giải, đối thoại', 'mediation', '.hm9-l'],
  ['allFn', 'Giao nộp tài liệu, chứng cứ', 'evidence1', '.hm9-l'], ['allFn', 'Đăng ký người bảo vệ', 'defenders', '.hm9-l'],
  ['allFn', 'Vụ án, vụ việc của tôi', 'cases', '.hm9-l'], ['allFn', 'Vụ việc phục hồi phá sản', 'proceedings', '.hm9-l'],
  ['allFn', 'Nghĩa vụ tài chính', 'finance', '.hm9-l'], ['allFn', 'Lịch tố tụng', 'calPersonal', '.hm9-l'],
  ['allFn', 'Đăng ký lịch tiếp công dân', 'tcd', '.hm9-l'], ['allFn', 'Cấp trích lục, bản sao', 'copyList', '.hm9-l'],
  ['allFn', 'Khiếu nại, tố cáo trong tố tụng', 'complaintsTt', '.hm9-l'], ['allFn', 'Khiếu nại, tố cáo hành chính', 'complaints', '.hm9-l'],
  ['allFn', 'Câu hỏi thường gặp', 'faq', '.hm9-l'], ['allFn', 'Đánh giá mức độ hài lòng', 'ratings', '.hm9-l']);
/* v487: Danh sách đơn và tiến trình → bảng chọn loại đơn (6 loại, hình minh họa, số đơn); chọn loại → danh sách đơn của loại đó */
var LD_ILLO = { khoikien: 'nopDon', viecdansu: 'yeuCau', phasan: 'phaSan', khangcao: 'banAn', gdt: 'xemXet', phanto: 'phanTo' };
function LoaiDonList() {
  return h('div', { className: 'rn-list ld-list', role: 'list' }, QD_KIND.map(function (k) {
    return h('button', { key: k[0], type: 'button', className: 'rn-row ld-row', 'data-pt-go': 'sheet:appK_' + k[0] },
      h('span', { className: 'tp-illo-circle rn-row-ic' }, h(T.Illustration, { name: LD_ILLO[k[0]] })),
      h('span', { className: 'rn-row-tx' }, h('b', null, k[1])),
      h('span', { className: 'qk-cnt tp-num' }, qdDem(k[0]))); /* v1191: bỏ mũi tên */
  }));
}
var renderScreen0 = renderScreen;
renderScreen = function (stack) {
  if (stack[stack.length - 1] !== 'sh:application-list') return renderScreen0(stack);
  var s = SHEETS['application-list'], below = null;
  for (var i = stack.length - 2; i >= 0; i--) if (stack[i].indexOf('sh:') !== 0) { below = stack[i]; break; }
  return SheetOver(veMan(below || 'home'), s[0], null, h(LoaiDonList)); /* v573: màn nền vẽ qua ManHinh */ /* v490: bỏ dòng mô tả "Chọn loại đơn cần theo dõi." */
};
R.unshift(['home|homeAll|records', '=Danh sách đơn và tiến trình', 'sh:application-list', '.tp-tile'], ['allFn', 'Danh sách đơn và tiến trình', 'sh:application-list', '.hm9-l']);
/* v488: màn xem nhanh – Trang chủ đang mở danh sách Tạo mới của nút (+) */
SCR.navNew = ['Trang chủ – nút (+) Tạo mới đang mở', function () { window.__nwMo = true; var e = Home(false); setTimeout(function () { window.__nwMo = false; }, 0); return e; }];
GROUPS2.forEach(function (g) { if (g[0] === 'Trang chủ') g[1].splice(1, 0, 'navNew'); });
/* v489: liên kết Xem tất cả ở tiêu đề khối Theo dõi vụ án, vụ việc → màn Tất cả chức năng */
R.unshift(['home|homeAll|records', '=Xem tất cả', 'allFn', '.hm-rec .ph-blk-head']);

/* v498: chuông ở header mới → Thông báo */
R.unshift(['home|homeAll|records', 'Thông báo', 'notifications', '.rh-hd']);

/* v534: rà soát UX (UX-35) – Đăng xuất hỏi xác nhận trước khi thoát */
SCR.personalOut = ['Cá nhân – hỏi xác nhận đăng xuất', function () { return h(F, null, h(Personal), h(XnTop, null, h(QdConfirm, { title: 'Đăng xuất?', text: 'Bạn cần đăng nhập lại để tiếp tục sử dụng Cổng dịch vụ tư pháp.', cancel: 'Hủy', ok: 'Đăng xuất', go: 'reset:login' }))); }];
R.unshift(['personal', 'Đăng xuất', 'personalOut']);
LOCAL += ', .xn-l'; /* nút xử lý tại chỗ (hộp thoại xác nhận) */
/* gắn hộp thoại vào khung màn khi màn gốc tự dựng khung .ph riêng */
function XnTop(p) { var hs = React.useState(null); React.useEffect(function () { hs[1](document.querySelector('.pt-phone .ph')); }, []); return hs[0] ? ReactDOM.createPortal(p.children, hs[0]) : null; }
GROUPS2.forEach(function (g) { var j = g[1].indexOf('personal'); if (j >= 0 && g[1].indexOf('personalOut') < 0) g[1].splice(j + 1, 0, 'personalOut'); });

/* v608 (25-11-2026): bấm ‹ ở màn soạn (thanh tiêu đề có "Lưu nháp") → hộp "Thoát khi chưa hoàn tất?" (app: hooks/useConfirmExitWizard.tsx – Lưu nháp / Thoát / Ở lại).
   PA A: hộp giữa màn kiểu "Đổi loại việc?": Lưu nháp và thoát (= bấm Lưu nháp), Thoát, không lưu (= quay lại), ✕ = Ở lại */
function XnThoat(p) {
  return h('div', { className: 'tp-dlg-wrap tp-dlg-inline ph-draft' }, h('div', { className: 'ph-scrim' }),
    h('div', { className: 'ph-draft-box', role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': 'xn-thoat-t' },
      h('button', { type: 'button', className: 'tp-icon-btn ph-draft-x xn-l', 'aria-label': 'Ở lại', onClick: p.onO }, h(T.Icon, { name: 'x' })),
      IlloBadge(['nopDon', 'alert']), h('p', { id: 'xn-thoat-t', className: 'ph-draft-t' }, 'Thoát khi chưa hoàn tất?'),
      h('p', { className: 'ph-draft-d' }, 'Bạn có muốn lưu nháp nội dung đang nhập trước khi thoát không?'),
      h('div', { className: 'ph-draft-btns' }, h(T.Button, { block: true, className: 'xn-l', onClick: p.onLuu }, 'Lưu nháp và thoát'), h(T.Button, { block: true, variant: 'tonal', className: 'xn-l', onClick: p.onThoat }, 'Thoát, không lưu'))));
}
/* v609: bản không có Lưu nháp – Ở lại (đỏ) / Thoát, không lưu (xám), không có ✕ */
function XnThoatKo(p) {
  return h('div', { className: 'tp-dlg-wrap tp-dlg-inline ph-draft' }, h('div', { className: 'ph-scrim' }),
    h('div', { className: 'ph-draft-box', role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': 'xn-thoat-t' },
      IlloBadge(['nopDon', 'alert']), h('p', { id: 'xn-thoat-t', className: 'ph-draft-t' }, 'Thoát khi chưa hoàn tất?'),
      h('p', { className: 'ph-draft-d' }, 'Nội dung đang nhập sẽ không được lưu. Bạn có chắc muốn thoát không?'),
      h('div', { className: 'ph-draft-btns' }, h(T.Button, { block: true, className: 'xn-l', onClick: p.onO }, 'Ở lại'), h(T.Button, { block: true, variant: 'tonal', className: 'xn-l', onClick: p.onThoat }, 'Thoát, không lưu'))));
}
(function () {
  var bo = false;
  function mo(back, luu) {
    var ph = document.querySelector('.pt-phone .ph'); if (!ph) return;
    var d = document.createElement('div'); d.className = 'xn-thoat'; ph.appendChild(d);
    var r = ReactDOM.createRoot(d), dong = function () { setTimeout(function () { r.unmount(); d.remove(); }, 0); };
    /* v710: Thoát, không lưu – lùi qua mọi màn của luồng soạn (có thanh bước, nút Lưu nháp, luồng không lưu, hộp hỏi đơn soạn dở) về màn đã mở luồng */
    var thoat = function () { dong(); var n = 0; (function lui() { window.__ptGo('back'); setTimeout(function () { var ph = document.querySelector('.pt-phone'), ab = ph && ph.querySelector('.tp-appbar'), con = ph && (ph.querySelector('.ph-stepbar') || (ab && [].some.call(ab.querySelectorAll('button'), function (x) { return x.textContent.trim() === 'Lưu nháp'; })) || KO_LUU.test(manHt()) || /^draft/.test(manHt())); if (con && ++n < 20 && decodeURIComponent(location.hash).indexOf('/') > 0) lui(); }, 80); })(); };
    r.render(luu ? h(XnThoat, { onO: dong, onThoat: thoat, onLuu: function () { dong(); luu.click(); } }) : h(XnThoatKo, { onO: dong, onThoat: thoat }));
  }
  /* v609: luồng soạn nhiều bước không có Lưu nháp – vẫn hỏi, bản không lưu */
  var KO_LUU = /^(dk(?!Ok)|evidence[123]|bv[dn][1235]|ptSus[123]|ptCan[123]|tcd(Sua)?\d|hgReply(No|Dt)?2?$|hgChange(Dt)?2?$|hgDelay(NoPhien|Dt)?2?$|hgReview(Khong)?2?$)/;
  function manHt() { var s = decodeURIComponent((location.hash || '').slice(1)).split('/'); return s[s.length - 1] || ''; }
  document.addEventListener('click', function (e) {
    if (bo || !e.target.closest) return;
    var b = e.target.closest('.pt-phone .tp-appbar .tp-appbar-btn[data-pt-go="back"]'); if (!b || document.querySelector('.pt-phone .xn-thoat')) return;
    var luu = [].filter.call(b.closest('.tp-appbar').querySelectorAll('button'), function (x) { return x.textContent.trim() === 'Lưu nháp'; })[0];
    if (!luu && !KO_LUU.test(manHt())) return;
    e.preventDefault(); e.stopPropagation(); mo(b, luu);
  }, true);
})();
SCR.sub2Thoat = ['Nộp đơn – bấm ‹ khi đang soạn: hỏi lưu nháp trước khi thoát (v608)', function () { return h(F, null, h(SCR.sub2[1]), h(XnTop, null, h(XnThoat, {}))); }]; BASE.sub2Thoat = 'sub2';
GROUPS2.forEach(function (g) { var j = g[1].indexOf('sub2'); if (j >= 0 && g[1].indexOf('sub2Thoat') < 0) g[1].splice(j + 1, 0, 'sub2Thoat'); });
SCR.evidence2Thoat = ['Giao nộp tài liệu – bấm ‹ khi đang soạn: hỏi trước khi thoát, không lưu (v609)', function () { return h(F, null, h(SCR.evidence2[1]), h(XnTop, null, h(XnThoatKo, {}))); }]; BASE.evidence2Thoat = BASE.evidence2 || 'home';
GROUPS2.forEach(function (g) { var j = g[1].indexOf('evidence2'); if (j >= 0 && g[1].indexOf('evidence2Thoat') < 0) g[1].splice(j + 1, 0, 'evidence2Thoat'); });

SCR.dkCnThoat = ['Đăng ký tài khoản – bấm ‹ khi đang nhập: hỏi trước khi thoát, không lưu', function () { return h(F, null, h(SCR.dkCn[1]), h(XnTop, null, h(XnThoatKo, {}))); }]; BASE.dkCnThoat = 'login'; /* v662 */

/* ===== v680 (30-11-2026) – Quản lý đơn sheet 1 (v681: tên màn theo thiết kế, bỏ số case): áp 41 case F theo demo người dùng đã chốt (de-xuat/demo-qld-sheet1-2026-11-30).
   Quyết định: de-xuat/qld-sheet1-quyet-dinh-2026-11-30.md. Dữ liệu là ví dụ; dữ liệu hệ thống để [ngoặc vuông]. ===== */
var DQ_QUA = 'Đã quá hạn thực hiện';
var DQ_KHONG_SAO = { khangcao: 1, gdt: 1, hoagiai: 1 }, /* 25-12: phản tố, yêu cầu độc lập có sao như web */ DQ_KHONG_DAI = { gdt: 1, phanto: 1 }, DQ_KHONG_TC = { khangcao: 1 };
function DqSnack(p) { React.useEffect(function () { var t = setTimeout(function () { if (window.__ptSnack) window.__ptSnack(p.t); }, 500); return function () { clearTimeout(t); }; }, []); return null; }
function dqVoiSnack(id, t) { return function () { return h(F, null, h(SCR[id][1]), h(DqSnack, { t: t })); }; }
function dqMoTabVb() { var b = [].slice.call(document.querySelectorAll('.pt-phone .dt-tabs [role=tab]')).filter(function (x) { return /Văn bản tống đạt/.test(x.textContent); })[0]; if (b) b.click(); }

/* ---------- dữ liệu thẻ đơn (1.11, 1.16, 1.17) ---------- */
(function () {
  var i = 0;
  QD.forEach(function (d) {
    if (d.tinh && d.tinh[0] === 'Đang chờ Tòa chấp nhận') d.go = 'appDetail'; /* 1.17 */
    if (DQ_KHONG_TC[d.k]) d.vt = null; /* 1.11: phản tố, kháng cáo không hiện Tư cách */
    else if (d.k === 'khoikien') { d.vt = i % 3 === 1 ? 'Người khởi kiện' : i % 7 === 5 ? 'Người đại diện theo ủy quyền' : 'Người tạo đơn'; i++; }
    else d.vt = 'Người tạo đơn';
  });
  /* 07-12: thêm đơn kháng cáo đã gửi, Tòa chưa nhận (chỉ Xem đơn); 24-12 bỏ dòng Hạn thực hiện */
  var kc0 = QD.filter(function (d) { return d.k === 'khangcao'; })[0];
  if (kc0) QD.splice(QD.indexOf(kc0), 0, Object.assign({}, kc0, { ma: 'TN-20261025-0015', ngay: '25-10-2026', tt: 'ST-02b', tinh: ['Đang chờ Tòa chấp nhận', 'cho'], go: 'appealDetail', hd: null, cta: null, vk: [], han: null }));
  var thieu = 'snack:Đơn kháng cáo thiếu thông tin văn bản tống đạt để tiếp tục soạn.';
  QD.push({ k: 'khangcao', lv: 'KC', ma: '—', ngay: '20-10-2026', t: 'Kháng cáo bản án sơ thẩm', tom: '', vt: null, tt: 'ST-01', tinh: ['Lưu tạm', 'cho'], go: thieu, vk: [['Tiếp tục soạn', thieu, null]] });
  /* đơn giám đốc thẩm, tái thẩm: [đơn ở GDT_CT, trạng thái, tình trạng, màn chi tiết, việc cần làm] */
  QD = QD.filter(function (d) { return d.k !== 'gdt'; }).concat([
    ['gui', 'ST-02b', ['Đang chờ Tòa chấp nhận', 'cho'], 'gdtDetail', []],
    ['goc', 'ST-03', ['Yêu cầu sửa đổi, bổ sung đơn đề nghị', 'bo-sung'], 'gdtDetailFix', [['Sửa đổi, bổ sung đơn đề nghị giám đốc thẩm / tái thẩm', 'gsgdt1', ['Còn 25 ngày', 'an']]]],
    ['tt', 'ST-02b', ['Đã tiếp nhận — chờ xử lý', 'cho'], 'gdtTt', []],
    ['traLai', 'ST-04', ['Đã trả lại đơn', 'xong'], 'gdtTraLai', [['Khiếu nại quyết định', 'kqd1Tong', ['Còn 5 ngày', 'an']]]],
    ['vks', 'ST-03', ['Hồ sơ đang ở Viện kiểm sát', 'cho'], 'gdtVks', []],
    ['ko', 'ST-04', ['Đơn đề nghị GĐT / TT không được chấp nhận', 'xong'], 'gdtKo', []]
  ].map(function (x) {
    var ct = GDT_CT[x[0]];
    return { k: 'gdt', lv: ct.tt ? 'TT' : 'GĐT', ma: ct.ma, ngay: ct.gui.split(' ')[0], t: ct.ten, tom: '', vt: 'Người tạo đơn', tt: x[1], tinh: x[2], go: x[3], vk: x[4], hs: [['Hồ sơ', ct.va + ' - ' + ct.vu], ['Tòa án', 'Tòa án nhân dân thành phố Hà Nội']] };
  }), [{ k: 'gdt', lv: 'GĐT', ma: '—', ngay: '20-10-2026', t: 'Đề nghị giám đốc thẩm 33/\u20602026/\u2060DS-\u2060PT', tom: '', vt: 'Người tạo đơn', tt: 'ST-01', tinh: ['Lưu tạm', 'cho'], go: 'gxNhap', vk: [['Tiếp tục soạn', 'gxNhap', null]], hs: [['Hồ sơ', 'DS-2025-0120 - Tranh chấp hợp đồng thi công xây dựng'], ['Tòa án', 'Tòa án nhân dân thành phố Hà Nội']] }]);
  /* đơn phản tố, yêu cầu độc lập: [loại, mã tiếp nhận, ngày, tên vụ án, mã vụ án, số thụ lý, trạng thái, tình trạng, màn chi tiết, việc cần làm]; tình trạng, tên việc theo DM_TINHTRANG, DM_HANHDONG */
  var PTX_DS = [
    ['PT', 'TN-20261028-0018', '28-10-2026', 'Tranh chấp hợp đồng vay tài sản', 'DS-2026-0012', '12/2026/TLST-DS', 'ST-02b', ['Đang chờ Tòa chấp nhận', 'cho'], 'ptDetail', []],
    ['YC', 'TN-20261027-0019', '27-10-2026', 'Tranh chấp di sản thừa kế', 'DS-2026-0033', '33/2026/TLST-DS', 'ST-03', ['Đã đưa vào vụ án (phản tố / yêu cầu độc lập)', 'xong'], 'ycDetail', []],
    ['YC', 'TN-20261025-0016', '25-10-2026', 'Tranh chấp hợp đồng vận chuyển', 'DS-2026-0111', '[Số thụ lý]', 'ST-03', ['Yêu cầu sửa đổi, bổ sung đơn', 'bo-sung'], 'ycBs', [['Sửa đổi, bổ sung đơn yêu cầu độc lập', 'ybs1', ['Còn 4 ngày', 'an']]]],
    ['PT', 'TN-20261024-0016', '24-10-2026', 'Tranh chấp hợp đồng mua bán tài sản', 'DS-2026-0018', '18/2026/TLST-DS', 'ST-03', ['Yêu cầu sửa đổi, bổ sung đơn', 'bo-sung'], 'ptBs', [['Sửa đổi, bổ sung đơn phản tố', 'pbs1', ['Còn 2 ngày', 'sap']]]],
    ['PT', 'TN-20261021-0015', '21-10-2026', 'Tranh chấp hợp đồng đặt cọc', 'DS-2026-0108', '[Số thụ lý]', 'ST-03', ['Chờ nộp tạm ứng án phí / lệ phí', 'an-phi'], 'ptAu', [['Nộp tiền tạm ứng chi phí tố tụng', 'dvcqgExt', ['Còn 5 ngày', 'an']]]],
    ['PT', 'TN-20261009-0005', '09-10-2026', 'Tranh chấp hợp đồng mua bán hàng hóa', 'DS-2026-0103', '[Số thụ lý]', 'ST-04', ['Đã trả lại đơn', 'xong'], 'ptDetailReturned', []],
    ['YC', 'TN-20261007-0004', '07-10-2026', 'Tranh chấp hợp đồng gửi giữ tài sản', 'DS-2026-0110', '[Số thụ lý]', 'ST-04', ['Người nộp đã rút đơn', 'xong'], 'ycRut', []],
    ['PT', '—', '20-10-2026', 'Tranh chấp quyền sử dụng đất', 'DS-2026-0102', '[Số thụ lý]', 'ST-01', ['Lưu tạm', 'cho'], 'px1', [['Tiếp tục soạn', 'px1', null]]]
  ];
  QD = QD.filter(function (d) { return d.k !== 'phanto'; }).concat(PTX_DS.map(function (x) {
    var yc = x[0] === 'YC';
    return { k: 'phanto', lv: x[0], ma: x[1], ngay: x[2], t: (yc ? 'Yêu cầu độc lập · ' : 'Phản tố · ') + x[3].replace(/ ([^ ]+)$/, '\u00a0$1'), tom: '', vt: yc ? 'Người có quyền lợi, nghĩa vụ liên quan' : 'Bị đơn', tt: x[6], tinh: x[7], go: x[8], vk: x[9], hs: [['Hồ sơ', x[4]], ['Số thụ lý vụ án', x[5]], ['Tòa án', COURT1]] };
  }));
  /* đơn phá sản, phục hồi: [thủ tục, mã tiếp nhận, ngày, bên bị yêu cầu, trạng thái, tình trạng, màn chi tiết, việc cần làm]; tình trạng theo DM_TINHTRANG nhóm PSHP_DON */
  var PSX_DS = [
    ['phá sản', 'TN-20261029-0021', '29-10-2026', 'Công ty Cổ phần Xây dựng Đại Thành', 'ST-02b', ['Đang chờ Tòa chấp nhận', 'cho'], 'psGui', []],
    ['phá sản', 'TN-20261020-0014', '20-10-2026', 'Công ty TNHH Dệt may Hưng Thịnh', 'ST-03', ['Chờ nộp lệ phí phá sản', 'an-phi'], 'psLePhi', [['Nộp tiền tạm ứng chi phí tố tụng', 'dvcqgExt', ['Còn 6 ngày', 'an']]]],
    ['phá sản', 'TN-20261008-0004', '08-10-2026', 'Công ty TNHH Thương mại Minh Phát', 'ST-03', ['Chờ sửa đổi, bổ sung đơn', 'bo-sung'], 'psDonDetail', [['Sửa đổi, bổ sung đơn', 'ps03_1', ['Còn 5 ngày', 'an']]]],
    ['phá sản', 'TN-20261005-0002', '05-10-2026', 'Hợp tác xã Nông nghiệp Tân Tiến', 'ST-03', ['Đang chờ giải quyết yêu cầu rút đơn', 'cho'], 'psChoRut', []],
    ['phục hồi', 'TN-20261002-0003', '02-10-2026', 'Công ty TNHH Vận tải Hoàng Long', 'ST-04', ['Đã trả lại đơn', 'xong'], 'psDonDetailTraLai', [['Đề nghị xem xét lại việc trả lại đơn', 'ps04_1', ['Còn 2 ngày', 'sap']]]],
    ['phục hồi', 'TN-20260915-0006', '15-09-2026', 'Công ty Cổ phần Chế biến Thủy sản Biển Đông', 'ST-04', ['Đã thụ lý', 'xong'], 'psThuLy', []],
    ['phá sản', '—', '20-10-2026', 'Công ty TNHH Cơ khí Thành Công', 'ST-01b', ['Chờ đủ chữ ký của các nguyên đơn', 'cho'], 'psKy', [['Ký đơn', 'psKy', null]]],
    ['phục hồi', '—', '18-10-2026', 'Công ty Cổ phần Gốm sứ Bình An', 'ST-01', ['Lưu tạm', 'cho'], 'sub2Ps', [['Tiếp tục soạn', 'sub2Ps', null]]]
  ];
  QD = QD.filter(function (d) { return d.k !== 'phasan'; }).concat(PSX_DS.map(function (x) {
    return { k: 'phasan', lv: 'PS', ma: x[1], ngay: x[2], t: 'Yêu cầu mở thủ tục ' + x[0].replace(' ', '\u00a0'), tom: '', vt: 'Người tạo đơn', tt: x[4], tinh: x[5], go: x[6], vk: x[7], hs: [['Người yêu cầu', 'Hoàng Dương'], ['Bên bị yêu cầu', x[3]]] };
  }));
  /* đơn yêu cầu việc dân sự: [loại việc, mã tiếp nhận, ngày, người yêu cầu, người bị yêu cầu, trạng thái, tình trạng, màn chi tiết, việc cần làm]; loại việc và tình trạng theo danh mục của web */
  var VDS_DS = [
    ['Tuyên bố một người mất tích', 'TN-20261031-0053', '31-10-2026', 'Hoàng Dương', 'Hoàng Văn Nam', 'ST-02b', ['Đang chờ Tòa chấp nhận', 'cho'], 'vdsGui', []],
    ['Công nhận thuận tình ly hôn', 'TN-20261028-0020', '28-10-2026', 'Hoàng Dương, Lê Minh Tú', null, 'ST-03', ['Yêu cầu sửa đổi, bổ sung đơn', 'bo-sung'], 'vdsBs', [['Sửa đổi, bổ sung đơn yêu cầu', 'sd1', ['Còn 5 ngày', 'an']]]],
    ['Công nhận kết quả hòa giải thành ngoài Tòa án', 'TN-20261026-0009', '26-10-2026', 'Hoàng Dương', 'Nguyễn Thị Hằng', 'ST-03', ['Chờ nộp tạm ứng án phí / lệ phí', 'an-phi'], 'appDetailFee', [['Nộp lệ phí giải quyết việc dân sự', 'dvcqgExt', ['Còn 2 ngày', 'sap']]]],
    ['Hạn chế quyền của cha, mẹ với con chưa thành niên', 'TN-20261024-0017', '24-10-2026', 'Hoàng Dương', 'Trần Quốc Việt', 'ST-03', ['Đang lấy ý kiến hòa giải', 'cho'], 'mediationDetail', [['Trả lời lựa chọn hòa giải - vụ việc dân sự', 'hgReply', ['Còn 3 ngày', 'sap']]]],
    ['Tuyên bố văn bản công chứng vô hiệu', 'TN-20261012-0013', '12-10-2026', 'Hoàng Dương', 'Phạm Thị Lan', 'ST-04', ['Đã trả lại đơn', 'xong'], 'appDetailReturned', [['Khiếu nại việc trả lại đơn yêu cầu', 'kqd1Tong', ['Còn 6 ngày', 'an']]]],
    ['Chấm dứt việc nuôi con nuôi', 'TN-20261005-0011', '05-10-2026', 'Hoàng Dương', 'Hoàng Minh Quân', 'ST-03', ['Đã thụ lý', 'xong'], 'appDetailAccepted', []],
    ['Công nhận thuận tình ly hôn', '—', '20-10-2026', 'Hoàng Dương, Lê Minh Tú', null, 'ST-01b', ['Chờ đủ chữ ký của các nguyên đơn', 'cho'], 'appDetailSignMinh', [['Ký đơn', 'appDetailSignMinh', null]]],
    ['Tuyên bố mất, hạn chế năng lực hành vi dân sự', '—', '18-10-2026', 'Hoàng Dương', null, 'ST-01', ['Lưu tạm', 'cho'], 'sub2Vds', [['Tiếp tục soạn', 'sub2Vds', null]]]
  ];
  QD = QD.filter(function (d) { return d.k !== 'viecdansu'; }).concat(VDS_DS.map(function (x) {
    return { k: 'viecdansu', lv: 'DS', ma: x[1], ngay: x[2], t: x[0].replace(/ ([^ ]+)$/, '\u00a0$1'), tom: '', vt: 'Người tạo đơn', tt: x[5], tinh: x[6], go: x[7], vk: x[8], hs: [['Người yêu cầu', x[3]]].concat(x[4] ? [['Người bị yêu cầu', x[4]]] : []) };
  }));
  /* [tên đơn, vụ án, tòa án, màn chi tiết] theo mã tiếp nhận */
  var KC_DS = {
    'TN-20261025-0015': ['Kháng cáo một phần Bản án dân sự sơ thẩm số 25/2026/DS-ST', 'DS-2026-0012 - Tranh chấp hợp đồng vay tài sản', 'appealDetail'],
    'TN-20261009-0010': ['Kháng cáo toàn bộ Bản án sơ thẩm số [Số bản án]', 'HN-2026-0007 - Ly hôn, tranh chấp nuôi con', 'appealTamUngHet'],
    'TN-20261026-0027': ['Kháng cáo toàn bộ Bản án dân sự sơ thẩm số 21/2026/DS-ST', 'DS-2026-0102 - Tranh chấp quyền sử dụng đất', 'appealSua'],
    'TN-20261027-0028': ['Kháng cáo toàn bộ Quyết định tạm đình chỉ giải quyết vụ án dân sự số [Số quyết định]', '[Mã hồ sơ] - Tranh chấp hợp đồng cung ứng dịch vụ', 'appealSua'],
    'TN-20261028-0029': ['Kháng cáo toàn bộ Bản án sơ thẩm số 15/2026/KDTM-ST', 'DS-2026-0103 - Tranh chấp hợp đồng mua bán hàng hóa', 'appealQuaHan'],
    'TN-20261029-0030': ['Kháng cáo toàn bộ Bản án dân sự sơ thẩm số 12/2026/DS-ST', 'DS-2026-0104 - Tranh chấp thừa kế tài sản', 'appealDxl'],
    '—': ['Kháng cáo toàn bộ Bản án dân sự sơ thẩm số [Số bản án]', 'DS-2026-0101 - Tranh chấp hợp đồng thuê nhà', null] };
  QD.forEach(function (d) {
    var x = d.k === 'khangcao' && KC_DS[d.ma]; if (!x) return;
    d.t = x[0].replace(/ số .*$/, function (y) { return ' ' + y.trim().replace(/ /g, '\u00a0').replace('-ST', '-\u2060ST'); }); d.hs = [['Hồ sơ', x[1]], ['Tòa án', COURT1]]; if (x[2]) d.go = x[2];
  });
})();

/* ---------- 1.2: bảng đổi loại đơn bỏ số đếm ---------- */
function QdLoaiList(kinds, pick) {
  return h('div', { className: 'rn-list ld-list', role: 'list' }, kinds.map(function (k) {
    return h('button', { key: k[0], type: 'button', className: 'rn-row ld-row', onClick: function () { pick(k[0]); } },
      h('span', { className: 'tp-illo-circle rn-row-ic' }, h(T.Illustration, { name: LD_ILLO[k[0]] })),
      h('span', { className: 'rn-row-tx' }, h('b', null, k[1]))); /* v1191: bỏ mũi tên */
  }));
}

/* ---------- thẻ đơn: 1.8 sao, 1.10 dòng thừa + thẻ phản tố, 1.11 tư cách, 1.14 việc quá hạn khóa ---------- */
function QdCard(p) {
  var d = p.d, tt = d.ttTen ? [d.tt, d.ttTen, 'info'] : qdTT(d.tt), gon = { phasan: 1, khangcao: 1, gdt: 1, phanto: 1, viecdansu: 1 }[d.k]; /* thẻ gọn: không có dòng Việc cần làm */
  var viec = qdViec(d); /* v790: khóa theo qdViec (quá hạn chỉ khóa việc nộp tiền) */
  var ben = qdBen(d.tom).filter(function (x) { return ['Tòa án', 'Vụ án', 'Tình trạng vụ án'].indexOf(x[0]) < 0; });
  var tieuDe = d.t;
  var rows = [['Mã tiếp nhận', h('span', { className: 'tp-num' }, vd(d.ma) + (d.ngay && d.ma && d.ma !== '—' ? ' - ' + d.ngay : ''))]].concat(d.vt ? [['Tư cách', d.vt]] : [], ben, d.hs || [], !viec.length && d.hanTh ? [['Hạn thực hiện', h('span', { className: 'vka-han vka-han-' + d.hanTh[1] }, d.hanTh[0])]] : []); /* 07-12: hạn khi không có việc cần làm */
  return h('li', { className: 'qd-c qc' },
    h('button', { type: 'button', className: 'ph-mail2-hit', 'aria-label': 'Xem chi tiết: ' + tieuDe, 'data-pt-go': d.go }),
    h('div', { className: 'qc-top' }, h(T.StatusBadge, { tone: tt[2], icon: false }, tt[1]), d.tinh ? h('span', { className: 'qd-tinh qc-tinh qd-tinh-' + QD_TINH_DOT[d.tinh[1]], title: d.tinh[0] }, h('span', { className: 'qc-tinh-tx' }, d.tinh[0])) : null, h('span', { className: 'qc-sp' }),
      DQ_KHONG_SAO[d.k] ? null : h('button', { type: 'button', className: 'ph-mail2-btn qd-star' + (d.ghim ? ' ph-mail2-on' : ''), 'aria-pressed': !!d.ghim, 'aria-label': d.ghim ? 'Bỏ đánh dấu quan trọng' : 'Đánh dấu quan trọng', onClick: function () { d.ghim = !d.ghim; p.onDoi(); }, 'data-pt-go': 'snack:' + (d.ghim ? 'Đã bỏ đánh dấu đơn' : 'Đã đánh dấu đơn') }, h(T.Icon, { name: 'star' }))),
    h('div', { className: 'qc-th' }, h('b', { className: 'qc-t' }, tieuDe)),
    d.moTa ? h('p', { className: 'dq-pt-tom dq-mo-ta' }, d.moTa) : null, /* 07-12 */
    h('dl', { className: 'qc-ben' }, rows.map(function (b) { return h('div', { key: b[0] }, h('dt', null, b[0] + ':'), h('dd', null, vd(b[1]))); })),
    viec.length ? h('div', { className: 'qd-c-f qc-vk vkx-box qd-vk' }, gon ? null : h('p', { className: 'qc-vk-h vkx-h' }, 'Việc cần làm'), h('ul', { className: 'qc-vk-l', 'aria-label': 'Việc cần làm' }, viec.map(function (v) {
      var m = v.hn ? v.hn[1] : 'an';
      return h('li', { key: v.t, className: 'vk-card vka vkx ' + (v.lock ? 'vkr-xam q1-lock' : v.hn && m === 'qua' ? 'vkr-do' : v.hn ? 'vkr-cam' : 'vkr-xanh') }, h('button', { type: 'button', className: 'vka-b', 'aria-disabled': v.lock || undefined, 'data-pt-go': v.lock ? 'snack:' + DQ_QUA : v.go, 'aria-label': v.t + (v.lock ? ', đang bị khóa: ' + DQ_QUA : v.hn ? ', hạn xử lý ' + v.hn[0] : '') },
        h('span', { className: 'vka-tx' }, h('b', null, v.t), h('small', null, v.hn ? h(F, null, 'Hạn xử lý · ', h('span', { className: 'vka-han vka-han-' + m }, v.hn[0])) : 'Không có thời hạn'), v.lock && !gon ? h('small', { className: 'dq-qua-note' }, DQ_QUA) : null),
        v.lock ? h('span', { className: 'q1-lock-ic', 'aria-hidden': 'true' }, h(T.Icon, { name: 'lock' })) : h('span', { className: 'vkd-chv', 'aria-hidden': 'true' }, h(T.Icon, { name: 'chevronRight' }))));
    }))) : null);
}

/* ---------- 1.19: cuộn tới cuối thì tải thêm 7 đơn ---------- */
function DqThem(p) {
  var r = React.useRef(null);
  React.useEffect(function () {
    var el = r.current, t = null; if (!el || !window.IntersectionObserver) return;
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting && !t) t = setTimeout(function () { t = null; p.onThem(); }, 700); });
    io.observe(el); return function () { io.disconnect(); if (t) clearTimeout(t); };
  }, [p.n]);
  return h('li', { ref: r, className: 'dq-them', role: 'status' }, h('span', { className: 'tp-spinner', 'aria-hidden': 'true' }), p.t || 'Đang tải thêm đơn…');
}
var DQ_XN = { phanto: ['Đơn sửa đổi, bổ sung đơn phản tố', 'pbs1'] };

/* ---------- danh sách đơn: 1.7 dải, 1.18 hộp nộp thêm, 1.19 cuộn tải thêm ---------- */
function QdList(p) {
  var kinds = QD_KIND;
  var kd = React.useState(p.kind || kinds[0][0]), tt = React.useState('all'), q = React.useState(''), sx = React.useState('NGAYGUI_DESC'), sh = React.useState(null), cx = React.useState(false), dong = React.useState(false), rr = React.useState(0), lo = React.useState('all'), nn = React.useState(7);
  var anchor = React.useRef(null), host = useHost(anchor);
  React.useEffect(function () { nn[1](7); }, [kd[0], tt[0], q[0], lo[0], cx[0], sx[0]]);
  if (p.loi) return h(QdShell, { hv: 'A', kinds: kinds, cur: kd[0], onPick: kd[1], body: h(T.EmptyState, { variant: 'center', icon: 'alert', title: 'Không tải được danh sách đơn.', text: 'Mã lỗi: [mã lỗi]', actionLabel: 'Thử lại', actionIcon: 'swap', onAction: noop, className: 'nv-err' }) });
  var trongTab = p.rong ? [] : QD.filter(function (d) { return d.k === kd[0]; }), tk = q[0].trim().toLowerCase();
  var canXuLy = trongTab.filter(function (d) { return d.tinh && (d.tinh[1] === 'bo-sung' || d.tinh[1] === 'an-phi'); });
  var ds = trongTab.filter(function (d) { return (tt[0] === 'all' || d.tt === tt[0]) && (lo[0] === 'all' || qdLoaiPt(d) === lo[0]) && (!tk || [d.ma, d.t, d.tom].concat((d.hs || []).map(function (x) { return x[1]; })).join(' ').replace(/\u2060/g, '').replace(/\u00a0/g, ' ').toLowerCase().indexOf(tk) >= 0) && (!cx[0] || canXuLy.indexOf(d) >= 0); });
  if (sx[0] === 'SOTIEPNHAN_ASC') ds = ds.slice().sort(function (a, b) { return a.ma.localeCompare(b.ma); });
  var coLoc = tt[0] !== 'all' || !!tk || cx[0] || lo[0] !== 'all';
  var rongNut = kd[0] === 'phanto' || kd[0] === 'khangcao' ? ['Xem danh mục vụ án', 'cases'] : kd[0] === 'gdt' ? ['Đề nghị GĐT, tái thẩm', 'gx1'] : ['Nộp đơn mới', 'draftAsk'];
  var chips = [{ key: 'all', label: 'Tất cả', count: trongTab.length }].concat(QD_TT.filter(function (x) { return !(kd[0] === 'phanto' && x[0] === 'ST-01b'); }).map(function (x) { return { key: x[0], label: x[1], count: trongTab.filter(function (d) { return d.tt === x[0]; }).length }; }));
  var xn = DQ_XN[kd[0]] || ['[Tên đơn phát sinh]', 'evidence2'];
  var hien = ds.slice(0, nn[0]);
  var body = h(F, null, h('span', { ref: anchor, hidden: true }),
    h('div', { className: 'nv-stick qd-stick' },
      h('div', { className: 'ph-ibar' }, h('div', { className: 'fx-search' }, Tf('Tìm đơn', { icon: 'search', placeholder: 'Tìm số tiếp nhận, mã vụ án,…', value: q[0], onChange: function (e) { q[1](e.target.value); }, onClear: function () { q[1](''); } })), null),
      h(StRow, Object.assign(kd[0] === 'phanto' && trongTab.length ? { nhom2: 'Loại đơn', value2: lo[0], onChange2: lo[1], items2: [['all', 'Tất cả loại'], ['PT', 'Phản tố'], ['YC', 'Yêu cầu độc lập']].map(function (x) { return { key: x[0], label: x[1], count: x[0] === 'all' ? trongTab.length : trongTab.filter(function (d) { return qdLoaiPt(d) === x[0]; }).length }; }) } : {}, { boLoc: true, tieuDeLoc: kd[0] === 'phanto' && trongTab.length ? null : 'Trạng thái đơn' /* v1156 */, nhom: 'Trạng thái đơn', label: 'Lọc theo trạng thái', value: cx[0] ? null : tt[0], onChange: function (x) { tt[1](x); cx[1](false); }, items: chips, sorts: QD_SAP.map(function (x) { return x[1]; }), sort: QD_SAP.filter(function (x) { return x[0] === sx[0]; })[0][1], onSort: function (n) { sx[1](QD_SAP.filter(function (x) { return x[1] === n; })[0][0]); } }))),
    /* v1158: bỏ hai nút Đề nghị Tái thẩm, Đề nghị Giám đốc thẩm – dùng nút + */
    canXuLy.length && !dong[0] && !DQ_KHONG_DAI[kd[0]] ? h(QdBand, { n: canXuLy.length, cx: cx[0], onXem: function () { cx[1](!cx[0]); }, onClose: function () { dong[1](true); cx[1](false); } }) : null,
    ds.length ? h('ul', { className: 'qd-list' }, hien.map(function (d) { return h(QdCard, { key: d.ma + d.t, d: d, onDoi: function () { rr[1](rr[0] + 1); } }); }),
      ds.length > nn[0] ? h(DqThem, { n: nn[0], onThem: function () { nn[1](nn[0] + 7); } }) : null)
      : coLoc ? h(IbEmpty, { title: 'Không có đơn phù hợp', text: 'Không tìm thấy đơn nào với bộ lọc hiện tại. Thử đổi bộ lọc hoặc xóa từ khóa tìm kiếm.', action: 'Xóa bộ lọc', onAction: function () { tt[1]('all'); q[1](''); cx[1](false); lo[1]('all'); } })
      : h('div', { className: 'q1-rong' }, h(IbEmpty1, { icon: 'folder', title: 'Bạn chưa có đơn nào', text: QD_RONG[kd[0]] || 'Hãy bắt đầu bằng cách nộp đơn khởi kiện đầu tiên của bạn.' }),
        h(T.Button, { size: 'sm', icon: kd[0] === 'phanto' || kd[0] === 'khangcao' ? undefined : 'plus', 'data-pt-go': rongNut[1] }, rongNut[0])),
    p.confirm && host ? ReactDOM.createPortal(h(T.Dialog, { variant: 'center', inline: true, open: true, className: 'qd-dlg', title: 'Xác nhận nộp thêm đơn', description: 'Bạn đã nộp ' + xn[0] + ' trước đó rồi. Bạn có muốn tiếp tục nộp thêm đơn mới không?',
      footer: h(F, null, h(T.Button, { variant: 'secondary', 'data-pt-go': 'back' }, 'Huỷ'), h(T.Button, { 'data-pt-go': 'replace:' + xn[1] }, 'Tiếp tục nộp thêm')) }), host) : null,
    sh[0] === 'sap' && host ? h(QdSapSheet, { host: host, cur: sx[0], onClose: function () { sh[1](null); }, onPick: function (id) { sx[1](id); sh[1](null); } }) : null);
  return h(QdShell, { hv: p.hv || 'A', kinds: kinds, cur: kd[0], onPick: function (x) { kd[1](x); tt[1]('all'); cx[1](false); lo[1]('all'); }, body: body });
}
function AppConfirmMore() { return h(QdList, { confirm: true, kind: 'phanto', kv: 'C', hv: 'A' }); } /* 1.18 */
function dqDlgNopThem() { return h(T.Dialog, { variant: 'center', inline: true, open: true, className: 'qd-dlg', title: 'Xác nhận nộp thêm đơn', description: 'Bạn đã nộp ' + DQ_XN.phanto[0] + ' trước đó rồi. Bạn có muốn tiếp tục nộp thêm đơn mới không?', footer: h(F, null, h(T.Button, { variant: 'secondary', 'data-pt-go': 'back' }, 'Huỷ'), h(T.Button, { 'data-pt-go': 'replace:pbs1' }, 'Tiếp tục nộp thêm')) }); }

/* ---------- khối đầu màn theo web (khung thông báo / Việc bạn cần làm) ---------- */
function DqKhung(o) {
  return h('section', { className: 'dq-k dq-k-' + (o.tone || 'warning'), role: 'status' },
    o.kick ? h('p', { className: 'dq-k-kick' }, o.kick) : null,
    o.t ? h('b', { className: 'dq-k-t' }, o.t) : null,
    o.badge ? h('span', { className: 'dq-k-badge' }, o.badge) : null,
    o.sub ? h('p', { className: 'dq-k-sub' }, o.sub) : null,
    o.rows && o.rows.length ? h('dl', { className: 'dq-k-dl' }, o.rows.map(function (r) { return h('div', { key: r[0] }, h('dt', null, r[0]), h('dd', { className: r[2] ? 'dq-qua' : null }, r[1])); })) : null,
    o.theo ? h('p', { className: 'dq-k-theo' }, 'Theo văn bản: ', h('b', null, o.theo), h('button', { type: 'button', className: 'dq-k-xem', onClick: dqMoTabVb }, 'Xem văn bản')) : null,
    o.btns && o.btns.length ? h('div', { className: 'dq-k-b' }, o.btns.map(function (b) {
      if (b.khoa && /quá hạn|hết hạn|hết thời hạn/i.test(b.khoa)) return h('div', { key: b.l, className: 'dq-k-bi' }, h('small', { className: 'dq-k-note dq-k-note-qua' }, b.khoa)); /* v1141: hết hạn thì ẩn nút */
      return h('div', { key: b.l, className: 'dq-k-bi' }, h(T.Button, { size: 'sm', variant: b.v || 'primary', icon: b.ic, disabled: !!b.khoa || !!b.dis, 'data-pt-go': b.khoa || b.dis ? undefined : b.go }, b.l), b.khoa ? h('small', { className: 'dq-k-note' + (/quá hạn|hết hạn/.test(b.khoa) ? ' dq-k-note-qua' : '') }, b.khoa) : null);
    })) : null);
}
/* v1190: khối việc cần làm ở đầu Chi tiết đơn (người dùng chốt demo 23-12, theo mẫu khối "Hòa giải, đối thoại" ở Hộp thư).
   o = { t: tiêu đề nhóm, rows: [[nhãn, giá trị]], vb: tên văn bản (tiêu đề khi mở tệp, không hiện trong khối), note, viec: [{ t, go, han: 'DD-MM-YYYY', con: 'Còn n ngày' | qua: 'Đã quá n ngày', phu: thay dòng hạn, khoa: lý do khóa, ly: hiện lý do dưới dòng hạn }] } */
function DqViec(o) {
  var vb = o.vb ? [['Theo văn bản', /* v1192: bỏ tên văn bản */
    h('span', { className: 'dqv-xem', 'data-pt-go': 'attachment', onClickCapture: function () { window.__ibFile = o.vb; } }, h(T.LinkArrow, null, 'Xem văn bản'))]] : [];
  var rows = (o.rows || []).concat(vb);
  var dong = function (v) {
    var mau = v.khoa ? 'vkx-none q1-lock' : v.mau ? v.mau : v.qua ? 'vkr-do' : v.han ? 'vkr-cam' : 'vkr-xanh';
    var han = v.phu !== undefined ? v.phu : v.han ? h(F, null, 'Hạn xử lý · ' + v.han + ' · ', h('span', { className: 'vka-han vka-han-' + (v.khoa ? 'none' : v.qua ? 'qua' : 'sap') }, v.qua || v.con)) : 'Không có thời hạn';
    var nd = h(F, null, h('span', { className: 'vka-tx' }, h('b', null, v.t), han ? h('small', null, han) : null, v.khoa && v.ly ? h('small', null, v.khoa) : null),
      v.khoa ? h('span', { className: 'q1-lock-ic', 'aria-hidden': 'true' }, h(T.Icon, { name: 'lock' })) : v.go || v.mo ? h('span', { className: 'vkd-chv', 'aria-hidden': 'true' }, h(T.Icon, { name: 'chevronRight' })) : null);
    return h('li', { key: v.k || v.t, className: 'vk-card vka vkx ' + mau }, v.khoa || v.go || v.mo
      ? h('button', { type: 'button', className: 'vka-b' + (v.mo ? ' vka-mo' : ''), 'aria-haspopup': v.mo ? 'dialog' : undefined, 'aria-disabled': v.khoa ? true : undefined, 'data-pt-go': v.khoa === true ? undefined : v.khoa ? 'snack:' + v.khoa : v.go, onClick: v.mo, onClickCapture: v.cap }, nd) : h('div', { className: 'vka-b' }, nd));
  };
  return h('section', { className: 'ph-blk ib-khoi dqv', role: 'group', 'aria-label': 'Việc cần làm' },
    o.t ? h('div', { className: 'ib-khoi-h' }, h('h3', null, o.t), o.dong ? h('button', { type: 'button', className: 'q3-x', 'aria-label': 'Đóng thông báo', onClick: o.dong }, h(T.Icon, { name: 'x' })) : null) : null, o.mo ? h('p', { className: 'kcx-mo' }, o.mo) : null,
    rows.length ? Rows(rows) : null, o.note ? h('p', { className: 'dqv-note' }, o.note) : null, o.nutS ? KcNutS(o.nutS) : null,
    o.viec.length ? h('div', { className: 'ib-khoi-b qc-vk vkx-box ib-vk' }, h('ul', { className: 'qc-vk-l' }, o.viec.map(dong))) : null);
}
/* v1194: khối việc của các đơn khác (kháng cáo, giám đốc thẩm, tái thẩm, phản tố, yêu cầu độc lập) – dữ liệu DtViec cũ đổi sang kiểu DqViec: tên tình trạng làm tiêu đề, mỗi nút thành một dòng việc */
var DK_NAY = '04-11-2026'; /* ngày hiện tại của dữ liệu mẫu: các bước Bổ sung ghi hạn 08-11-2026 còn 4 ngày */
function dkCon(t) { var m = /(\d\d)-(\d\d)-(\d{4})/.exec(t), g = function (s) { var p = s.split('-'); return Date.UTC(p[2], p[1] - 1, p[0]) / 864e5; }; if (!m) return null; var n = g(m[0]) - g(DK_NAY); return n < 0 ? 'Đã quá ' + -n + ' ngày' : 'Còn ' + n + ' ngày'; }
function DqvKhac(o) {
  var an = React.useState(false);
  if (an[0]) return null;
  var ds = tdxCards(o).filter(function (c) { return c.b && !(o.vb && c.b.l === 'Xem văn bản'); }), tua = ds[0].nd, ten = function (c) { return c.k !== 'a' && c.b.l !== 'Xem văn bản' ? c.nd : c.b.lb || c.b.l; };
  return h(DqViec, { t: tua === ten(ds[0]) ? null : tua, vb: o.vb, dong: o.dong ? function () { an[1](true); } : null, viec: ds.map(function (c) {
    var khoa = c.b.khoa, hm = c.k === 'a' && o.hanMot ? o.hanMot : c.han ? [c.han.replace(/^Hạn (cuối )?/, ''), dkCon(c.han)] : null; /* v1195: câu chữ như đơn khởi kiện */
    return { k: c.k, t: ten(c), go: c.b.go, khoa: khoa, ly: true, mau: hm ? 'vkr-cam' : 'vkr-xanh',
      phu: hm ? h(F, null, 'Hạn xử lý · ', hm[1] ? hm[0] + ' · ' : null, h('span', { className: 'vka-han vka-han-' + (khoa ? 'none' : 'sap') }, hm[1] || hm[0])) : khoa && c.gap ? null : 'Không có thời hạn' };
  }) });
}
/* v1194: thẻ tài liệu cùng kiểu thẻ Tài liệu chứng cứ của đơn khởi kiện (v1193) – list [[tên, dòng phụ]], o.tai: có nút tải về */
function DtTepThe(list, o) {
  return h('ul', { className: 'qd-list dt-qc' }, list.map(function (d) {
    return h('li', { key: d[0] + (d[1] || ''), className: 'qd-c dtg' }, h('div', { className: 'dtg-tx' }, h('b', { className: 'qc-t' }, d[0]), d[1] ? h('small', null, d[1]) : null, d[2] ? h('small', null, d[2] + (d[3] ? ' · ' + d[3] : '')) : null, d[4] || null),
      h('div', { className: 'nd-file-b' }, XemTep(tepTen(d)), o && o.tai ? IcoBtn('download', 'Tải về ' + d[0], 'snack:Đã tải về ' + (d[1] || d[0]).split(' · ')[0]) : null));
  }));
}
/* v1195: văn bản tống đạt kiểu DqVbThe (v1171) – [{t, so, tg, from, moi, viec}] */
function DqVbDs(list) {
  return h('ul', { className: 'vb1' }, list.map(function (v) {
    var i = vbReg(v), x = IB_X[i], moi = !x.doc;
    return h('li', { key: v.so + v.t, className: 'ib-c dq-vb' + (moi ? ' ib-un' : '') },
      h('button', { type: 'button', className: 'ph-mail2-hit', 'aria-label': (moi ? 'Chưa xem. ' : '') + v.t, 'data-pt-go': 'mailDetail', onClickCapture: function () { window.__ibSel = 1000 + i; } }),
      h('b', null, moi ? h('i', { className: 'ib-dot', 'aria-hidden': 'true' }) : null, v.t),
      h('small', null, v.so + ' · ' + (v.from || COURT1), h('span', { className: 'dq-vb-ng' }, 'Tống đạt ' + v.tg.split(' ')[0])),
      DqVbNut(v, x), /* người dùng 29-12-2026: nút Xem, Tải về như đơn kháng cáo, đơn khởi kiện */
      v.viec ? VbViec(v.viec) : null);
  }));
}
/* v1195: Lịch sử trạng thái có cột ngày, không tiêu đề (trùng tên thẻ) – [[tên, 'dd-mm-yyyy[ hh:mm:ss]', dòng phụ]] */
function DqLs(list) {
  return h('section', { className: 'tp-sec-card tp-sec-open ls-card' }, h('div', { className: 'tp-sec-body' }, h('ol', { className: 'g1 g1s' }, list.map(function (x, i) {
    var p = x[1].split(' ');
    return h('li', { key: x[0] + x[1], className: 'g1-2' + (i === 0 ? ' g1-now' : '') }, h('time', { className: 'g1-t2 tp-num' }, p[1] ? h(F, null, h('b', null, p[1]), h('small', null, p[0])) : h('b', null, p[0])),
      h('span', { className: 'g1-dot', 'aria-hidden': 'true' }), h('div', { className: 'g1-c' }, h('b', null, x[0]), x[2] ? h('small', null, x[2]) : null));
  }))));
}
/* 1.27, 1.48: Tòa án yêu cầu sửa đổi, bổ sung (người bảo vệ: ẩn Nộp tài liệu bổ sung; Sửa đổi chỉ khi có ACTION_021) */
function dqBsCon(nbv, het) {
  var v = function (t, go) { return het ? { t: t, han: '20-10-2026', qua: 'Đã quá 1 ngày', khoa: DQ_QUA } : { t: t, han: '26-10-2026', con: 'Còn 5 ngày', go: go }; };
  return h(DqViec, { t: IB_NHOM['bo-sung'][0], rows: [['Nội dung yêu cầu', '[Nội dung Tòa án yêu cầu bổ sung]']], vb: DT_VB[0].t,
    viec: [v('Sửa đổi, bổ sung đơn', 'sd1')].concat(nbv ? [] : [v('Nộp tài liệu bổ sung', 'bs1')]) });
}

/* ---------- 1.32: tiến độ ký số theo đương sự ---------- */
function DqKy(o) {
  var body = o.tai ? VaTai('Đang tải trạng thái ký…')
    : o.loi ? h('div', { className: 'dq-ky-loi' }, P('Không tải được trạng thái ký. Vui lòng thử lại.', 'ph-muted'), h(T.Button, { size: 'sm', variant: 'secondary', icon: 'swap' }, 'Thử lại'))
    : h(F, null, h('div', { className: 'dq-ky-ds' }, o.nhom.map(function (g, gi) {
      return h('div', { key: g.ten, className: 'dq-ky-g' }, 
        h('ol', { className: 'dq-ky-l' }, g.o.map(function (x, i) {
          return h('li', { key: i, className: 'dq-ky-o' }, h('div', { className: 'dq-ky-r' }, h('span', { className: 'dq-ky-n tp-num' }, x.n),
            h('div', { className: 'dq-ky-tx' }, h('b', null, x.ten), x.luc ? h('small', null, 'Đã ký lúc ' + x.luc) : x.mo ? h('small', null, x.mo) : null),
            x.nut && !x.luc ? h('span', { className: 'dq-ky-nk' }, h(T.Button, { size: 'sm', variant: x.khoa ? 'secondary' : 'primary', icon: 'pen', disabled: !!x.khoa, 'data-pt-go': x.khoa ? undefined : x.go || (g.tc ? 'signTc' : 'signDialog') }, x.nut)) : h(T.StatusBadge, { tone: x.luc ? 'success' : 'neutral', icon: x.luc ? 'badgeCheck' : false }, x.luc ? 'Đã ký' : 'Chưa ký')),
            x.khoa ? h('small', { className: 'dq-ky-note' }, x.khoa) : null);
        })));
    })), o.huong ? h('div', { className: 'dq-ky-hd' }, '[Hướng dẫn xử lý khi tổ chức khác chưa ký hoặc không còn người đại diện hợp lệ]') : null);
  if (o.nut) body = h(F, null, body, h('div', { className: 'dq-ky-nut' }, Btn(o.nut.l, 'primary', { block: true, 'data-pt-go': o.nut.go })));
  var dem = o.tai || o.loi ? null : o.nhom.reduce(function (t, g) { g.o.forEach(function (x) { t[1]++; if (x.luc) t[0]++; }); return t; }, [0, 0]); /* v1165 */
  return Blk('Tiến độ ký số', body, { cls: 'qd-ky dq-ky', action: dem ? h('span', { className: 'dq-ky-dem tp-num' }, h(T.StatusBadge, { tone: dem[0] === dem[1] ? 'success' : 'warning', icon: false }, 'Đã ký ' + dem[0] + '/' + dem[1])) : null });
}
function dqKyNhom(du, toChuc, minh, dong) {
  /* v1164: minh = bạn chưa ký; dong = người xem là đồng nguyên đơn */
  if (du && !toChuc && !dong) return [{ ten: 'Hoàng Dương', o: [{ n: 1, ten: 'Hoàng Dương', luc: '22-10-2026 · 11:28' }] }];
  if (minh) return [{ ten: 'Hoàng Dương', o: [{ n: 1, ten: 'Hoàng Dương', luc: null, nut: 'Ký số' }] }, { ten: 'Trần Văn Bình', o: [{ n: 2, ten: 'Trần Văn Bình', luc: '22-10-2026 · 11:28' }] }];
  var ds = [{ ten: 'Hoàng Dương', o: [{ n: 1, ten: 'Hoàng Dương', luc: '22-10-2026 · 09:12' }] },
    { ten: 'Trần Văn Bình', o: [{ n: 2, ten: 'Trần Văn Bình', luc: du ? '23-10-2026 · 14:30' : null }] }];
  if (toChuc) ds.push({ ten: 'Công ty TNHH Thương mại An Phú', tc: 1, o: [{ n: 3, ten: 'Chữ ký cá nhân đại diện', mo: 'Nguyễn Văn Phúc · Giám đốc', nut: 'Ký số đại diện' }, { n: 4, ten: 'Chữ ký tổ chức', mo: 'Công ty TNHH Thương mại An Phú', nut: 'Ký số tổ chức', khoa: 'Cần chữ ký của cá nhân đại diện trước.' }] });
  return ds;
}

/* ---------- 1.36, 1.37: các bên trong đơn ---------- */
function DqParty(o) {
  var dl = function (rows) { return h('dl', { className: 'sk-dl ct-dl' }, rows.map(function (r) { return h(F, { key: r[0] }, h('dt', null, r[0]), h('dd', null, vd(r[1]))); })); };
  return h('div', { className: 'sk-ct ctp dt-party' },
    h('div', { className: 'sk-ct-h' }, h('div', null, h('small', null, o.vt), h('b', null, o.ten)), h('span', { className: 'dq-tags' }, o.dong ? h(T.StatusBadge, { tone: 'neutral', icon: false }, 'Đồng nguyên đơn') : null, o.ban ? h(T.StatusBadge, { tone: 'info', icon: false }, 'Bạn') : null)),
    dl(o.rows),
    o.uq ? h('div', { className: 'dq-uq' }, h('p', { className: 'dq-uq-h' }, 'Người đại diện theo ủy quyền:'), dl(o.uq),
      h('button', { type: 'button', className: 'dq-uq-xem', 'data-pt-go': 'attachment', onClickCapture: function () { window.__ibFile = 'Giay-uy-quyen.pdf'; } }, h(T.Icon, { name: 'eye' }), 'Xem Giấy ủy quyền')) : null);
}
function DqCacBen(o) {
  if (o && o.rong) return FCard('Các bên trong đơn', P('Chưa có thông tin đương sự.', 'ph-muted') /* v695: bỏ dòng tóm tắt */, true);
  /* v696 (PA C): theo khối Các bên đương sự của Chi tiết vụ án – thẻ của bạn mở sẵn (tên + "Bạn", vai trò dòng nhỏ), giữ phần Người đại diện theo ủy quyền, Giấy ủy quyền là dòng tệp có nút xem; "Đương sự khác (n)" dòng gọn chạm mở tại chỗ */
  var so = function (t) { return h('span', { className: 'tp-num' }, t); };
  var dl = function (rows) { return h('dl', { className: 'sk-dl ct-dl' }, rows.map(function (r) { return h(F, { key: r[0] }, h('dt', null, r[0]), h('dd', null, vd(r[1]))); })); };
  var uq = h('div', { className: 'dq-uq' }, h('p', { className: 'dq-uq-h' }, 'Người đại diện theo ủy quyền:'),
    dl([['Họ tên', 'Phạm Thu Trang'], ['Số CCCD', so('001195004321')], ['Quan hệ', 'Luật sư'], ['Thời hạn', '01-10-2026 – Tới khi kết thúc vụ án']]),
    h('ul', { className: 'ph-ky dq-uq-tep' }, h('li', null, h('div', null, h('b', null, 'Giay-uy-quyen.pdf'), h('small', null, 'Giấy ủy quyền')), IcoBtn('eye', 'Xem Giay-uy-quyen.pdf'))));
  var khac = [
    { ten: 'Lê Văn Minh', vt: 'Người khởi kiện · Cá nhân · Đồng nguyên đơn', rows: [['Số hộ chiếu', so('C1234567')], ['Điện thoại', '0903456789'], ['Địa chỉ', 'Số 21 Láng Hạ, Phường Láng, Thành phố Hà Nội']] },
    { ten: 'Trần Văn Bình', vt: 'Người bị kiện · Cá nhân', rows: [['Số CMND', so('012345678')], ['Điện thoại', null], ['Địa chỉ', 'Số 12 Trần Thái Tông, Phường Cầu Giấy, Thành phố Hà Nội']] },
    { ten: 'Công ty TNHH Thương mại An Phú', vt: 'Người bị kiện · Tổ chức', rows: [['Mã số thuế', so('0105987654')], ['Điện thoại', '024 3766 8899'], ['Địa chỉ', 'Số 45 Nguyễn Chí Thanh, Phường Láng, Thành phố Hà Nội'], ['Người đại diện theo pháp luật', 'Nguyễn Văn Phúc · Giám đốc · ĐT 0904112233']] },
    { ten: 'Nguyễn Văn Sơn', vt: 'Khác · Cá nhân', rows: [['Số CCCD', so('001088012233')], ['Điện thoại', '0977112233'], ['Địa chỉ', 'Số 5 Kim Mã, Phường Giảng Võ, Thành phố Hà Nội']] },
    { ten: 'Lê Thị Hoa', vt: 'Người có quyền lợi, nghĩa vụ liên quan · Cá nhân', rows: [['Số CCCD', so('001192034567')], ['Điện thoại', '0987654321'], ['Địa chỉ', 'Số 3 ngõ 15 Duy Tân, Phường Cầu Giấy, Thành phố Hà Nội']] }];
  if (o && o.hc) khac = [Object.assign({}, khac[1], { vt: 'Người khởi kiện · Cá nhân' }), { ten: DQ_UB, vt: 'Người bị kiện · Tổ chức', rows: [['Mã số thuế', null], ['Điện thoại', null], ['Địa chỉ', '[Địa chỉ]']] }]; /* v1170 */
  return FCard('Các bên trong đơn', h('div', { className: 'dq-cb-ds dq-cb-va' },
    h(DtParty, { ten: 'Hoàng Dương', ban: true, vtNhan: true, vt: 'Người khởi kiện · Cá nhân', rows: [['Số CCCD', so('001090012345')], ['Điện thoại', '0912345678'], ['Địa chỉ', 'Số 8 Phạm Hùng, Phường Từ Liêm, Thành phố Hà Nội']], them: uq }),
    h('div', { className: 'vds-oh' }, h('b', null, 'Đương sự khác (' + khac.length + ')')),
    h('div', { className: 'vds-ds' }, khac.map(function (x) { return h(DtParty, Object.assign({ key: x.ten, vtNhan: true }, x)); }))), true);
}

/* ---------- 1.38: nội dung yêu cầu ---------- */
/* v1170: đơn khởi kiện hành chính – tiêu đề nhóm và nhãn theo biểu mẫu Eform_04 của web; nhóm 3 chỉ có khi loại quyết định là quyết định giải quyết khiếu nại (mã 02, 04, 05); mỗi quyết định, hành vi có một đoạn tóm tắt */
var DQ_UB = 'Ủy ban nhân dân Phường Láng';
var DQ_HC = {
  qd: [[['Loại quyết định', 'Quyết định'], ['Số quyết định', '01/QĐ-UBND'], ['Ngày quyết định', '01-09-2026'], ['Chủ thể ban hành', DQ_UB], ['Trích yếu nội dung quyết định', 'Quyết định thu hồi đất đối với hộ ông Hoàng Dương']],
    [['Loại quyết định', 'Quyết định giải quyết khiếu nại'], ['Số quyết định', '02/QĐ-UBND'], ['Ngày quyết định', '10-09-2026'], ['Chủ thể ban hành', DQ_UB], ['Trích yếu nội dung quyết định', 'Quyết định giải quyết khiếu nại lần đầu của ông Hoàng Dương']]],
  hv: [[['Nội dung hành vi hành chính bị kiện', 'Cưỡng chế thu hồi đất khi chưa chi trả tiền bồi thường'], ['Chủ thể hành vi hành chính bị kiện', DQ_UB]],
    [['Nội dung hành vi hành chính bị kiện', 'Không công khai phương án bồi thường, hỗ trợ, tái định cư'], ['Chủ thể hành vi hành chính bị kiện', DQ_UB]]],
  tt: [['Tóm tắt nội dung Quyết định số 01/QĐ-UBND ngày 01-09-2026 của ' + DQ_UB, 'Ngày 01-09-2026, ' + DQ_UB + ' ban hành Quyết định số 01/QĐ-UBND thu hồi đất của hộ ông Hoàng Dương mà không bồi thường đúng quy định. Trước khi ban hành quyết định, Ủy ban nhân dân phường không thông báo thu hồi đất, không tổ chức họp lấy ý kiến và không kiểm đếm tài sản trên đất. Quyết định không nêu căn cứ thu hồi và không kèm phương án bồi thường, hỗ trợ, tái định cư.'],
    ['Tóm tắt nội dung Quyết định giải quyết khiếu nại số 02/QĐ-UBND ngày 10-09-2026 của ' + DQ_UB, 'Ngày 10-09-2026, ' + DQ_UB + ' ban hành Quyết định số 02/QĐ-UBND không chấp nhận khiếu nại của ông Hoàng Dương.'],
    ['Tóm tắt diễn biến của hành vi Cưỡng chế thu hồi đất khi chưa chi trả tiền bồi thường của ' + DQ_UB, 'Ngày 05-09-2026, ' + DQ_UB + ' tổ chức cưỡng chế thu hồi đất khi chưa chi trả tiền bồi thường cho hộ ông Hoàng Dương. Việc cưỡng chế không được thông báo trước bằng văn bản và không lập biên bản kiểm kê tài sản, làm hư hỏng nhà xưởng và cây trồng trên đất của gia đình ông Hoàng Dương.'],
    ['Tóm tắt diễn biến của hành vi Không công khai phương án bồi thường, hỗ trợ, tái định cư của ' + DQ_UB, DQ_UB + ' không niêm yết, không gửi phương án bồi thường, hỗ trợ, tái định cư cho hộ ông Hoàng Dương.']],
  gq: 'Giữ nguyên Quyết định số 01/QĐ-UBND ngày 01-09-2026, không chấp nhận nội dung khiếu nại của ông Hoàng Dương.',
  yc: [['Hủy bỏ toàn bộ Quyết định số 01/QĐ-UBND ngày 01-09-2026 của ' + DQ_UB], ['Bồi thường thiệt hại', 'Bồi thường thiệt hại về tài sản trên đất do cưỡng chế thu hồi đất gây ra']],
  cd: 'Người khởi kiện cam đoan không đồng thời khiếu nại Quyết định số 01/QĐ-UBND, Quyết định giải quyết khiếu nại số 02/QĐ-UBND; Cưỡng chế thu hồi đất khi chưa chi trả tiền bồi thường, Không công khai phương án bồi thường, hỗ trợ, tái định cư đến người có thẩm quyền giải quyết khiếu nại.' };
DQ_HC = JSON.parse(JSON.stringify(DQ_HC).replace(/(\d\d)-(\d\d)-(\d{4})/g, '$1-\u2060$2-\u2060$3').replace(/QĐ-UBND/g, 'QĐ-\u2060UBND')); /* ngày, số hiệu không ngắt giữa dòng */
function DqNdHc() {
  var nhom = function (t, c) { return h('section', { className: 'ndh-g' }, h('h4', null, t), c); };
  var dl = function (r) { return h('dl', null, r.map(function (x) { return h(F, { key: x[0] }, h('dt', null, x[0]), h('dd', null, x[1])); })); };
  var ds = function (a, ve) { return h('ol', { className: 'ndh-l' }, a.map(function (r, i) { return h('li', { key: i }, h('span', { className: 'dq-ky-n tp-num' }, i + 1), h('div', { className: 'ndh-o' }, ve(r))); })); };
  var dai = function (nhan, x) { return h('div', { className: 'ndh-dai' }, h(RvDai, { nhan: nhan }, x)); }; /* quá 5 dòng: nút Xem toàn bộ (v567) */
  return h('div', { className: 'ndh' },
    nhom('1. Đối tượng hành chính bị kiện', h(F, null, h('h5', null, '1.1. Quyết định hành chính bị kiện'), ds(DQ_HC.qd, dl), h('h5', null, '1.2. Hành vi hành chính bị kiện'), ds(DQ_HC.hv, dl))),
    nhom('2. Tóm tắt nội dung', ds(DQ_HC.tt, function (r) { return h(F, null, h('small', null, r[0]), dai(r[0], r[1])); })),
    nhom('3. Nội dung quyết định giải quyết khiếu nại', dai('Nội dung quyết định giải quyết khiếu nại', DQ_HC.gq)),
    nhom('4. Yêu cầu đề nghị Tòa án giải quyết', ds(DQ_HC.yc, function (r) { return h(F, null, h('p', null, r[0]), r[1] ? dl([['Nội dung cụ thể', r[1]]]) : null); })),
    nhom('5. Cam đoan của người khởi kiện', h('p', { className: 'ndh-cd' }, h(T.Icon, { name: 'check' }), h('span', null, DQ_HC.cd))));
}
function DqNoiDung(p) {
  if (p.kieu === 'tai') return VaTai('Đang tải nội dung đơn…');
  if (p.kieu === 'rong') return P('Đơn này chưa có nội dung điện tử để xem.', 'ph-muted');
  if (p.kieu === 'file') return h(DtNoiDung, { kieu: 'file' });
  if (p.kieu === 'hc') return h(DqNdHc); /* v1170 */
  return h(NdGon, { doan: DT_ND });
}

/* ---------- 1.39: tab Danh sách đơn ---------- */
var DQ_DONS = [ /* v1181: dữ liệu theo web */
  { t: 'Dân sự – Quyền sở hữu, đòi lại tài sản', ma: '20261209102701', ngay: ['Ngày nộp', '09-12-2026 10:27'], file: 'Dân sự – Quyền sở hữu, đòi lại tài sản - 20261209102701.pdf' },
  { t: 'Đơn yêu cầu áp dụng BPKCTT', ma: null, ngay: ['Lưu', '14-12-2026 14:08'], go: 'bp1' },
  { t: 'Đơn yêu cầu áp dụng BPKCTT', ma: '20261214091918', ngay: ['Ngày nộp', '14-12-2026 09:19'], file: 'Đơn yêu cầu áp dụng BPKCTT - 20261214091918.pdf' }];

/* ---------- 1.40, 1.41, 1.43, 1.48: bảng tạo đơn liên quan ---------- */
var DQ_TAO = [['Đơn liên quan đến khởi kiện', ['bs1', 'sd1', 'tr1', 'rd1'], 'do'], ['Đơn liên quan biện pháp khẩn cấp tạm thời', ['bp1'], 'xanh'], ['Đơn liên quan án phí, lệ phí, chi phí tố tụng', ['mg1'], 'vang']]; /* tên nhóm nguyên văn web (NHOM_DON_LIEN_QUAN), bỏ mô tả nhóm */
var DQ_TEN = { bs1: 'Bổ sung tài liệu cho hồ sơ', sd1: 'Sửa đổi, bổ sung đơn theo yêu cầu của Tòa án', tr1: 'Thay đổi, rút một phần yêu cầu khởi kiện', rd1: 'Yêu cầu rút đơn khởi kiện', bp1: 'Đơn yêu cầu áp dụng biện pháp khẩn cấp tạm thời', mg1: 'Đề nghị miễn, giảm tạm ứng án phí' };
var DQ_LAI = { sd1: ['sd', 'appLaiSd'], tr1: ['tr', 'appLaiTr'], bp1: ['bp', 'appLaiBp'], rd1: ['rd', 'rdAgain'] };
/* [mô tả, khóa, lý do khi bấm dòng khóa] – câu theo web chi-tiet.tsx */
function dqTaoMoTa(id, s, lai) {
  var da = lai.indexOf((DQ_LAI[id] || [])[0]) >= 0;
  if (id === 'bs1') return s.vuAn ? ['Khóa — hồ sơ đã hình thành vụ án, bổ sung tài liệu thực hiện tại màn "Vụ án của tôi"', 1, 'Hồ sơ đã hình thành vụ án — vào "Vụ án của tôi" → mở vụ án này để bổ sung tài liệu.'] : ['Chủ động nộp thêm tài liệu — không cần Tòa án yêu cầu'];
  if (id === 'rd1') return !s.dc ? [s.vuAn ? 'Khóa — vụ án đã hình thành (đã thụ lý), việc rút đơn thực hiện tại Tòa án' : 'Khóa — chỉ thực hiện khi đơn "Đã gửi đơn" hoặc "Đang xử lý đơn"', 1] : [da ? 'Đã gửi yêu cầu — vẫn có thể tạo thêm yêu cầu rút đơn mới' : 'Đề nghị Tòa án cho rút đơn — cần Tòa án phê duyệt'];
  if (id === 'mg1') return s.mg ? [s.mgDa ? 'Đã có đề nghị đang chờ Tòa án xem xét — vẫn có thể nộp thêm đề nghị mới' : 'Chưa nộp — Tòa án đang có thông báo tạm ứng án phí'] : s.mgHet ? ['Đã hết hạn nộp đề nghị miễn, giảm (hạn 02-11-2026)', 1] : ['Khóa — hồ sơ hiện chưa có thông báo yêu cầu nộp tạm ứng án phí', 1];
  if (id === 'bp1') return !s.bp ? [s.vuAn ? 'Khóa — hồ sơ đã hình thành vụ án, thao tác ở màn "Vụ án của tôi"' : 'Khóa — chỉ áp dụng khi hồ sơ đã có đơn khởi kiện đang được Tòa án giải quyết', 1] : [da ? 'Đã gửi yêu cầu — vẫn có thể tạo thêm yêu cầu mới' : 'Đề nghị Tòa án bảo vệ tài sản, chứng cứ trong khi vụ án đang giải quyết'];
  if (id === 'sd1') return da ? ['Đã có bản sửa đổi gửi trước đó — vẫn có thể tiếp tục nộp thêm bản sửa đổi, bổ sung mới', !s.sd] : s.sd ? ['Nộp bản sửa đổi, bổ sung nội dung đơn hoặc tài liệu theo thông báo'] : ['Khóa — hồ sơ hiện chưa có thông báo yêu cầu sửa đổi, bổ sung của Tòa án', 1, 'Chỉ thực hiện được khi hồ sơ có thông báo yêu cầu sửa đổi, bổ sung của Tòa án.'];
  if (id === 'tr1') return !s.dc ? [s.vuAn ? 'Khóa — vụ án đã hình thành (đã thụ lý), việc điều chỉnh yêu cầu thực hiện tại Tòa án' : 'Khóa — chỉ thực hiện khi đơn "Đã tiếp nhận" hoặc "Đang giải quyết"', 1] : [da ? 'Đã có đề nghị trước đó — vẫn có thể tiếp tục thay đổi, bổ sung hoặc rút thêm yêu cầu' : 'Sửa đổi nội dung yêu cầu, bổ sung yêu cầu mới, hoặc bỏ bớt yêu cầu'];
  return [''];
}
function dqTaoAn(id, s) { if (s.vds && id === 'bp1') return true; if (!s.nbv) return false; if (id === 'bs1' || id === 'bp1' || id === 'tr1') return true; if (id === 'rd1') return !s.a032; if (id === 'sd1') return !s.a021; return false; }
/* câu báo khi chạm dòng khóa, nguyên văn web (TaoDonLienQuan) */
function dqTaoBao(id, s, m) {
  if (id === 'mg1') return s.mgHet ? m[0] + '.' : 'Chỉ tạo được khi hồ sơ có thông báo tạm ứng án phí.';
  if (id === 'rd1') return s.vuAn ? 'Đơn đã hình thành vụ án. Vui lòng thực hiện rút đơn tại Vụ án của tôi.' : 'Chỉ thực hiện được khi đơn ở trạng thái "Đã gửi đơn" hoặc "Đang xử lý đơn" và chưa hình thành vụ án.';
  if (id === 'tr1') return s.vuAn ? 'Đơn đã hình thành vụ án (đã thụ lý). Việc thay đổi, rút yêu cầu khởi kiện được thực hiện tại Tòa án trong quá trình giải quyết vụ án.' : 'Chỉ thực hiện được khi đơn ở trạng thái "Đã tiếp nhận" hoặc "Đang giải quyết" và chưa hình thành vụ án.';
  if (id === 'bp1') return s.vuAn ? 'Đơn đã hình thành vụ án (đã thụ lý). Vào "Vụ án của tôi" → mở vụ án này để yêu cầu áp dụng biện pháp khẩn cấp tạm thời.' : 'Chỉ tạo được khi hồ sơ đã có đơn khởi kiện đang được Tòa án giải quyết.';
  return id === 'sd1' ? 'Chỉ thực hiện được khi hồ sơ có thông báo yêu cầu sửa đổi, bổ sung của Tòa án.' : m[2] || m[0];
}
/* v1185: còn ít nhất một loại đơn tạo được thì mới hiện nút (chờ ký số, đã trả lại, đã thụ lý vụ án: ẩn) */
function dqTaoDuoc(s, lai) { return !s.khoaHet && DQ_TAO.some(function (g) { return g[1].some(function (id) { return !dqTaoAn(id, s) && !dqTaoMoTa(id, s, lai)[1]; }); }); }
/* bảng chọn: chữ nguyên văn web; câu mô tả chỉ hiện ở dòng khóa hoặc đã nộp trước đó */
function DqTaoDon(p) {
  var s = p.s || {}, lai = p.lai || [], o = React.useState(false), anchor = React.useRef(null), host = useHost(anchor), ten = 'Tạo đơn liên quan đến vụ việc';
  var nhom = DQ_TAO.map(function (g) { return [g[0], g[1].filter(function (id) { return !dqTaoAn(id, s); }), g[2]]; }).filter(function (x) { return x[1].length; });
  var dong = function (id, mau) {
    var m = dqTaoMoTa(id, s, lai), khoa = !!m[1], da = DQ_LAI[id] && lai.indexOf(DQ_LAI[id][0]) >= 0, t = h('span', { className: 'tc-t' }, DQ_TEN[id]);
    return h('li', { key: id }, h('button', { type: 'button', className: 'tc3-it' + (khoa ? ' dq-khoa' : ''), 'aria-disabled': khoa || undefined, 'data-pt-go': khoa ? 'snack:' + dqTaoBao(id, s, m) : da ? DQ_LAI[id][1] : id },
      TaoTile(TAO_IC[id], mau), khoa || da || (id === 'mg1' && s.mgDa) ? h('span', { className: 'tc-tx' }, t, h('small', { className: 'tc-ly' }, m[0].replace('tạm ứng án phí', 'tạm\u00a0ứng\u00a0án\u00a0phí').replace(/bổ sung/g, 'bổ\u00a0sung'))) : t,
      h(T.Icon, khoa ? { name: 'lock', className: 'dq-lock' } : { name: 'chevronRight', className: 'tc4-cv' })));
  };
  return h(T.ActionBar, null, h('div', { className: 'tao-wrap tao-bar' }, h('span', { ref: anchor, hidden: true }), h(T.Button, { block: true, variant: 'tint', icon: 'plus', onClick: function () { o[1](true); } }, ten)),
    o[0] && host ? h(LvSheet, { host: host, title: ten, onClose: function () { o[1](false); } }, h('div', { className: 'tc3 tc4 dq-tao' },
      nhom.map(function (x) { return h('section', { key: x[0] }, h('h4', { className: 'dq-tao-t' }, x[0]), h('ul', { className: 'tc3-l' }, x[1].map(function (id) { return dong(id, x[2]); }))); }))) : null);
}

/* nút bỏ tệp: IcoBtn không nhận onClick – bọc lại bằng nút riêng */
function IcoBtnX(label, on) { return h(T.Button, { variant: 'secondary', size: 'sm', icon: 'x', className: 'ph-lib-view', 'aria-label': label, onClick: on }); }

/* ---------- 1.45: tài liệu chứng cứ ---------- */
/* v1193 (người dùng chọn PA B): [tên tài liệu, tên tệp, loại bản, ngày nộp] – thẻ cùng kiểu DtDonThe */
var DQ_TL = [['Đơn khởi kiện', 'don-khoi-kien.pdf', 'Bản chính', '20-10-2026 14:09'], ['Hợp đồng vay tài sản', 'hop-dong-vay.pdf', 'Bản sao có chứng thực', '20-10-2026 14:09'], ['Giấy nhận tiền', 'giay-nhan-tien.jpg', 'Bản chính', '20-10-2026 14:09']];
function DqTaiLieu() {
  return h('section', { className: 'tp-sec-card tp-sec-open dq-tl-k' }, h('div', { className: 'tp-sec-body' }, h('ul', { className: 'qd-list dt-qc' }, DQ_TL.map(function (d) {
    return h('li', { key: d[0], className: 'qd-c dtg' },
      h('div', { className: 'dtg-tx' }, h('b', { className: 'qc-t' }, d[0]), h('small', null, d[1]), h('small', null, d[2] + ' · ' + d[3])),
      h('div', { className: 'nd-file-b' }, XemTep(d[1]), IcoBtn('download', 'Tải về ' + d[0], 'snack:Đã tải về ' + d[1])));
  }))));
}

/* ---------- 1.46: văn bản tống đạt bỏ nhãn loại ---------- */
function DqVbNut(v, x) { /* nút Xem, Tải về trên thẻ văn bản, cùng cụm nút của thẻ Tài liệu chứng cứ */
  var ten = (v.so ? v.so.replace(/\//g, '-') : 'van-ban') + '.pdf'; /* cùng tên tệp với màn Văn bản tống đạt */
  return h('div', { className: 'nd-file-b dq-vb-nut', onClickCapture: function (e) { if (e.target.closest('[data-pt-go]')) x.doc = true; } }, XemTep(ten),
    h(T.Button, { variant: 'secondary', size: 'sm', icon: 'download', className: 'ph-lib-view', 'aria-label': 'Tải về ' + v.t, onClick: function () { htTaiTep(ten); } }));
}
function DqVbThe(v, i) {
  var x = IB_X[i], moi = !x.doc;
  return h('li', { key: v.so + '|' + i, className: 'ib-c dq-vb' + (moi ? ' ib-un' : '') },
    h('button', { type: 'button', className: 'ph-mail2-hit', 'aria-label': (moi ? 'Chưa xem. ' : '') + v.t, 'data-pt-go': 'mailDetail', onClickCapture: function () { window.__ibSel = 1000 + i; } }),
    h('b', null, moi ? h('i', { className: 'ib-dot', 'aria-hidden': 'true' }) : null, v.t),
    h('small', null, v.so + ' · ' + COURT1, h('span', { className: 'dq-vb-ng' }, 'Tống đạt ' + v.tg.split(' ')[0])),
    DqVbNut(v, x),
    i === 0 ? VbViec({ han: 'Hạn xử lý: 26-10-2026', btns: [['Sửa đổi, bổ sung đơn', 'sd1'], ['Nộp tài liệu bổ sung', 'bs1', 'secondary']] }) : null); /* v1147 */
}

/* ---------- 1.22–1.48: Chi tiết đơn ---------- */
function DonChiTiet(p) {
  p = p || {};
  var dauLoi = function (body) { return h(Phone, { cls: 'ph-hd' }, h(T.AppBar, { variant: 'plain', title: 'Chi tiết đơn', onBack: noop }), h(Body, { cls: 'ph-plain dt-body dyc-tai-w' }, body)); };
  if (p.tai) return dauLoi(VaTai('Đang tải chi tiết đơn…')); /* 1.22 */
  if (p.loi) return dauLoi(h('div', { className: 'q1-err' }, h(T.EmptyState, { variant: 'center', icon: 'alert', title: p.loi === 'ko' ? 'Không tìm thấy đơn này.' : 'Không tải được chi tiết đơn.', className: 'nv-err' }),
    h('div', { className: 'q1-err-b dq-err-b' }, p.loi === 'ko' ? null : h(T.Button, { size: 'sm', variant: 'secondary', icon: 'swap' }, 'Thử lại'), h(T.Button, { size: 'sm', variant: 'secondary', icon: 'chevronLeft', 'data-pt-go': 'back' }, 'Quay lại')))); /* 1.22 */
  var tabLoi = function (t) { return KcKhoiThe(t, h(T.EmptyState, { variant: 'center', icon: 'alert', title: t, actionLabel: 'Thử lại', actionIcon: 'swap', onAction: noop, className: 'nv-err' })); };
  var tabTai = function (t) { return KcKhoiThe(t, VaTai(t)); };
  var tabRong = function (t, x) { return KcKhoiThe(t, h(IbEmpty1, { icon: 'folder', title: t, text: x })); };
  var chamVb = DT_VB.some(function (v, i) { return !IB_X[i].doc; });
  var macDinh = p.preEl === undefined && !p.viec && p.top === undefined;
  var tab = p.tabTt || {}; /* trạng thái riêng từng tab: 'tai' | 'rong' | 'loi' */
  return h(DtScreen, { title: 'Chi tiết đơn', tabLabel: 'Nội dung chi tiết đơn', tabs: donTabs(chamVb), tab0: p.tab0, headCls: 'dt-head-don ctd', /* v1183 */
    foot: function (t) { var s = p.tao || (macDinh ? { sd: 1, dc: 1, bp: 1 } : {}); return t === 'ds' && !tab.ds && dqTaoDuoc(s, p.lai || []) ? h(DqTaoDon, { lai: p.lai, s: s }) : null; }, /* v1185 */
    ttTren: true, /* người dùng 29-12-2026: đổi chỗ trạng thái và dòng mã · ngày tạo */
    meta: p.meta || h(F, null, h('span', { className: 'tp-num' }, 'TN-20261020-0012'), ' · Ngày tạo 20-10-2026'),
    name: p.name || 'Đơn khởi kiện – Tranh chấp hợp đồng vay tài sản',
    badges: p.badges || h(F, null, h(T.StatusBadge, { tone: 'info', icon: false }, 'Đã gửi đơn'), h(T.StatusBadge, { tone: 'warning', icon: false }, 'Yêu cầu bổ sung tài liệu'), h(T.StatusBadge, { tone: 'neutral', icon: false }, '[Trạng thái phụ]')), /* 1.23 */
    headExtra: p.headExtra, /* v1187 */
    pre: p.preEl !== undefined ? p.preEl : p.viec ? h(DtViec, p.viec) : dqBsCon(p.nbv), /* 1.27 */
    top: p.top !== undefined ? p.top : null,
    render: function (t) {
      if (t === 'tt') return h(F, null,
        p.kq ? KqGiaiQuyet(p.kq) : null, p.kn ? h(KnVanBan, { het: p.kn === 'het' }) : null,
        DqCacBen({ rong: p.benRong, hc: p.nd === 'hc' }), /* 1.36, 1.37 */
        FCard('Nội dung yêu cầu', h(DqNoiDung, { kieu: p.nd || 'nhap' }), true), /* 1.38 */
        FCard('Tòa án xử lý đơn', RvKV([['Tòa án xử lý đơn', COURT1], ['Thẩm phán phụ trách', p.va ? p.va.tp : '—'], ['Số thụ lý', p.va ? '[Số thụ lý]' : '—'], ['Mã vụ án', p.va ? p.va.ma : '—']]), true),
        FCard('Thông tin đơn và hồ sơ pháp lý', RvKV([['Số tiếp nhận', h('span', { className: 'tp-num' }, p.va ? p.va.so : 'TN-20261020-0012')], ['Người nộp đơn', 'Hoàng Dương'], ['Lĩnh vực', p.nd === 'hc' ? 'Hành chính' : 'Dân sự'], ['Hình thức nộp', 'Trực tuyến qua Cổng DVTP'], ['Ngày tạo', p.va ? p.va.ngay : '20-10-2026'], ['Ngày gửi', p.va ? p.va.ngay : '20-10-2026'], ['Tòa tiếp nhận', '—'], ['Tài liệu đính kèm', '3 tài liệu'], ['Vụ án liên quan', p.va ? p.va.ma : '—'], ['Loại đơn', 'Đơn khởi kiện']]), true),
        p.tamUng ? h(TamUngKhoi, { tre: p.tamUng === 'tre' }) : null);
      if (t === 'ds') return tab.ds === 'loi' ? tabLoi('Không tải được danh sách đơn.') : tab.ds === 'tai' ? tabTai('Đang tải danh sách đơn…') : tab.ds === 'rong' ? tabRong('Chưa có đơn', 'Đơn khởi kiện ban đầu và các đơn bổ sung, liên quan trong cùng vụ việc sẽ hiển thị tại đây.')
        : KcKhoiThe('Danh sách đơn', h('ul', { className: 'qd-list dt-qc' }, DQ_DONS.map(DtDonThe))) /* thẻ một khối */; /* 1.39 */
      if (t === 'tl') return tab.tl === 'loi' ? tabLoi('Không tải được danh sách tài liệu.') : tab.tl === 'tai' ? tabTai('Đang tải danh sách tài liệu…') : tab.tl === 'rong' ? tabRong('Chưa có tài liệu', 'Tài liệu, chứng cứ đã nộp cho đơn này sẽ hiển thị tại đây.')
        : DqTaiLieu(); /* 1.45; v1189 bỏ khối yêu cầu bổ sung */
      if (t === 'vb') return tab.vb === 'loi' ? tabLoi('Không tải được văn bản tống đạt.') : tab.vb === 'tai' ? tabTai('Đang tải văn bản tống đạt…') : tab.vb === 'rong' ? tabRong('Chưa có văn bản tống đạt', 'Thông báo, quyết định và giấy triệu tập từ Tòa án sẽ hiển thị tại đây sau khi được xử lý.')
        : KcKhoiThe('Văn bản tống đạt', h('ul', { className: 'vb1' }, DT_VB.map(DqVbThe))); /* 1.46 */
      if (tab.ls === 'loi') return tabLoi('Không tải được văn bản tống đạt.'); /* 1.47 */
      if (tab.ls === 'tai') return tabTai('Đang tải văn bản tống đạt…');
      var dsLs = []; lsNhom(DT_LS).forEach(function (g) { g.l.forEach(function (x) { dsLs.push([x, g.ngay]); }); });
      return h('section', { className: 'tp-sec-card tp-sec-open ls-card' }, h('div', { className: 'tp-sec-body' }, h('ol', { className: 'g1' }, dsLs.map(function (o, i) {
        var x = o[0], tg = x[1].split(' ')[1];
        return h('li', { key: x[0] + x[1], className: 'g1-2' + (i === 0 ? ' g1-now' : '') }, h('time', { className: 'g1-t2 tp-num' }, h('b', null, tg), h('small', null, o[1])),
          h('span', { className: 'g1-dot', 'aria-hidden': 'true' }), h('div', { className: 'g1-c' }, h('b', null, x[0]), x[2] ? h('small', null, h('span', { className: 'tp-num' }, x[2]), ' · ' + COURT1) : null, x[3] ? h('span', { className: 'ls-pill ls-pill-' + x[4] }, x[3]) : null));
      }))));
    } });
}

/* 1.32, 1.33: chờ ký số / đủ chữ ký */
function AppDetailSign(du, bien) {
  bien = bien || {};
  var chu = !bien.dong, nut = du ? (chu ? { l: 'Tiếp tục nộp đơn', go: 'sub7' } : { l: 'Nộp đơn', go: 'snack:Đã gửi đơn khởi kiện thành công.' }) : { l: 'Chờ đủ chữ ký để nộp đơn', dis: true };
  return h(F, null, h(DonChiTiet, { nd: bien.nd, meta: h(F, null, h('span', { className: 'tp-num' }, '-'), ' · Ngày tạo 22-10-2026'), name: bien.ten || 'Đơn khởi kiện – Tranh chấp hợp đồng mua bán',
    badges: qdBadges(['Chờ ký số', 'warning']), tao: { khoaHet: 1 },
    preEl: null,
    top: h(DqKy, { nut: du ? nut : null, tai: bien.tai, loi: bien.loi, nhom: dqKyNhom(du, bien.toChuc, bien.minh, bien.dong), huong: bien.toChuc }) }),
    bien.snack ? h(DqSnack, { t: bien.snack }) : null);
}
/* v1187: nhãn vụ án đã thụ lý (câu theo web chi-tiet.tsx), chạm mở chi tiết vụ án */
function dqNhanVuAn(ma, ten) {
  return h('button', { type: 'button', className: 'nh-c nh-c-tl', 'data-pt-go': 'caseDetail', onClickCapture: function () { window.__vaSel = { ma: ma, ten: ten }; } },
    h('span', null, 'Đơn đã được thụ lý thành Vụ án ', h('b', { className: 'tp-num' }, ma)), h(T.Icon, { name: 'chevronRight' }));
}
/* 1.24 */
function AppDetailAccepted() {
  return h(DonChiTiet, { nd: 'file', meta: h(F, null, h('span', { className: 'tp-num' }, 'TN-20261005-0003'), ' · Ngày tạo 05-10-2026'), name: 'Đơn khởi kiện – Tranh chấp quyền sử dụng đất',
    badges: qdBadges(['Đang xử lý', 'info'], ['Đã thụ lý vụ án', 'success']), tao: { vuAn: 1 },
    preEl: null, headExtra: dqNhanVuAn('DS-2026-0012', 'Tranh chấp quyền sử dụng đất') });
}
/* v1172: đơn khởi kiện hành chính đã thụ lý thành vụ án (theo web: Đang xử lý đơn + tình trạng vụ án) */
function AppDetailThuLyHc() {
  var ma = 'HC-2026-0004', ten = 'Khiếu kiện quyết định hành chính về đất đai', tp = 'Nguyễn Văn A';
  return h(DonChiTiet, { nd: 'hc', va: { ma: ma, tp: tp, so: 'TN-20261005-0003', ngay: '05-10-2026' }, meta: h(F, null, h('span', { className: 'tp-num' }, 'TN-20261005-0003'), ' · Ngày tạo 05-10-2026'), name: 'Đơn khởi kiện – Khởi kiện quyết định hành chính',
    badges: qdBadges(['Đang xử lý đơn', 'info'], ['Quyết định hủy quyết định công nhận kết quả hòa giải thành', 'success']), tao: { vuAn: 1 },
    preEl: null, headExtra: dqNhanVuAn(ma, ten) });
}
/* 1.25, 1.26 */
function AppDetailFee(tre, kieu) {
  return h(DonChiTiet, { nd: tre ? 'file' : 'nhap', tamUng: tre ? 'tre' : 'con', meta: h(F, null, h('span', { className: 'tp-num' }, 'TN-20261012-0007'), ' · Ngày tạo 12-10-2026'), name: 'Đơn khởi kiện – Tranh chấp hợp đồng cung ứng dịch vụ',
    badges: qdBadges(['Đang xử lý', 'info'], ['Chờ nộp tạm ứng án phí / lệ phí', 'warning']), tao: tre ? { dc: 1, bp: 1, mgHet: 1 } : { dc: 1, bp: 1, mg: 1 },
    preEl: h(DqViec, { t: IB_NHOM['nop-tien'][0], rows: kieu === 'chua' ? [] : [['Số tiền phải nộp', '2.650.000 đ']], vb: kieu === 'chua' ? null : 'Thông báo chấp nhận giảm nộp tiền tạm ứng án phí',
      viec: [tre ? { t: 'Nộp tiền tạm ứng chi phí tố tụng', han: '22-12-2026', qua: 'Đã quá 1 ngày', khoa: 'Công dân không thể nộp sau khi hết hạn — vui lòng liên hệ Tòa án.' }
          : Object.assign({ t: 'Nộp tiền tạm ứng chi phí tố tụng', go: 'dvcqgExt' }, kieu === 'vo' ? {} : kieu === 'chua' ? { phu: null } : { han: '29-12-2026', con: 'Còn 6 ngày' }),
        tre ? { t: 'Đề nghị miễn, giảm án phí', phu: 'Đã hết hạn nộp đề nghị miễn, giảm', khoa: 'Đã hết hạn nộp đề nghị miễn, giảm' }
          : Object.assign({ t: 'Đề nghị miễn, giảm án phí', go: 'mg1' }, kieu === 'chua' ? { phu: null } : {})] }) });
}
function AppDetailReturned() { /* v1182: bỏ khối Lập lại đơn; bản người bảo vệ giống bản thường */
  return h(DonChiTiet, { nd: 'file', meta: h(F, null, h('span', { className: 'tp-num' }, 'TN-20260920-0001'), ' · Ngày tạo 20-09-2026'), name: 'Đơn khởi kiện – Ly hôn, tranh chấp nuôi con',
    badges: qdBadges(['Đã xử lý', 'success'], ['Đã trả lại đơn', 'neutral']), tao: { khoaHet: 1 }, preEl: null });
}
/* 1.28, 1.29 */
function AppBsHet() { return h(DonChiTiet, { preEl: dqBsCon(false, true), tao: { dc: 1, bp: 1 } }); }
function AppBsDaNop() { return h(DonChiTiet, { preEl: h(DqKhung, { tone: 'success', t: 'Đã nộp bản sửa đổi, bổ sung đơn – Đang chờ Tòa án xem xét', badge: h(T.StatusBadge, { tone: 'info', icon: false }, 'Đang chờ xử lý') }), tao: { dc: 1, bp: 1 }, lai: ['sd'] }); }
/* 1.30: Việc bạn cần làm */
function dqVcl(kieu) {
  var qua = kieu === 'qua', chan = kieu === 'chan';
  var han = qua ? { han: '02-11-2026', qua: 'Đã quá 1 ngày' } : { han: '06-11-2026', con: 'Còn 3 ngày' };
  return h(DqViec, { t: IB_NHOM['nop-tien'][0], rows: [['Số tiền phải nộp', '[Số tiền phải nộp]']], vb: 'Thông báo nộp tiền tạm ứng chi phí tố tụng',
    viec: [Object.assign({ t: 'Nộp tiền tạm ứng chi phí tố tụng', go: 'dvcqgExt', khoa: qua ? DQ_QUA : null }, han),
      Object.assign({ t: 'Khiếu nại thông báo nộp tiền', ly: !qua, khoa: chan ? 'Đơn chưa nhận được văn bản tống đạt (bản án/quyết định) nên chưa mở được màn hình này. Nút sẽ dùng được ngay khi Tòa án tống đạt văn bản.' : 'Chức năng đang được phát triển' }, han)] });
}
function DqVclScr(kieu) { return h(DonChiTiet, { preEl: dqVcl(kieu), badges: qdBadges(['Đang xử lý', 'info'], ['Chờ nộp tạm ứng chi phí tố tụng', 'warning']), tao: { dc: 1, bp: 1 } }); }

/* ---------- 1.34: Chi tiết đơn phá sản, phục hồi ---------- */
/* chi tiết theo web quan-ly-don/chi-tiet.tsx (chung khung với đơn khởi kiện) và phat-sinh-phps/khoi-don-phps.tsx; đơn mẫu trùng mã với thẻ ở danh sách */
var PSX_CT = {
  gui: { ma: 'TN-20261029-0021', tao: '29-10-2026 08:55', gui: '29-10-2026 09:20', ben: 'Công ty Cổ phần Xây\u00a0dựng Đại\u00a0Thành', mst: '0101234567', dc: 'Số 18 Lê Văn Lương, Phường Thanh Xuân, Thành phố Hà Nội', no: '320.000.000 đồng theo hợp đồng vay tiền ngày 10-\u206002-\u20602025' },
  nd03: { ma: 'TN-20261008-0004', tao: '08-10-2026 08:40', gui: '08-10-2026 09:12', ben: 'Công ty TNHH Thương mại Minh\u00a0Phát', mst: '0100000123', dc: 'Số 45 Nguyễn Chí Thanh, Phường Láng, Thành phố Hà Nội', no: '450.000.000 đồng theo hợp đồng mua bán hàng hóa ngày 05-\u206001-\u20602025' }
};
PSX_CT.lephi = Object.assign({}, PSX_CT.gui, { ma: 'TN-20261020-0014', tao: '20-10-2026 13:45', gui: '20-10-2026 14:10', ben: 'Công ty TNHH Dệt\u00a0may Hưng\u00a0Thịnh', mst: '0102345678' });
PSX_CT.chorut = Object.assign({}, PSX_CT.gui, { ma: 'TN-20261005-0002', tao: '05-10-2026 09:05', gui: '05-10-2026 09:30', ben: 'Hợp tác xã Nông\u00a0nghiệp Tân\u00a0Tiến', mst: '0103456789', goi: 'hợp tác xã' });
PSX_CT.nd04 = Object.assign({}, PSX_CT.gui, { ph: 1, ma: 'TN-20261002-0003', tao: '02-10-2026 15:20', gui: '02-10-2026 15:50', ben: 'Công ty TNHH Vận\u00a0tải Hoàng\u00a0Long', mst: '0104567890' });
PSX_CT.thuly = Object.assign({}, PSX_CT.gui, { ph: 1, vv: 'PS-2026-0006', ma: 'TN-20260915-0006', tao: '15-09-2026 10:10', gui: '15-09-2026 10:35', ben: 'Công ty Cổ phần Chế biến Thủy\u00a0sản Biển\u00a0Đông', mst: '0105678901' });
PSX_CT.ky = Object.assign({}, PSX_CT.gui, { ma: null, tao: '20-10-2026 16:30', gui: null, ben: 'Công ty TNHH Cơ\u00a0khí Thành\u00a0Công', mst: '0106789012' });
PSX_CT.kydu = PSX_CT.ky; /* cùng đơn, đã đủ chữ ký, chưa nộp */
PSX_CT.het = PSX_CT.nd03;
PSX_CT.daxl = PSX_CT.nd04; /* cùng đơn, đã gửi đề nghị xem xét lại */
PSX_CT.nd04het = PSX_CT.nd04; /* cùng đơn, đã hết hạn đề nghị xem xét lại */
PSX_CT.lephihet = PSX_CT.lephi; /* cùng đơn, đã hết hạn nộp lệ phí */
PSX_CT.danhan = PSX_CT.gui; /* cùng đơn, Tòa án đã gửi giấy xác nhận nhận đơn */
PSX_CT.chuyen = PSX_CT.gui; /* cùng đơn, Tòa án đã chuyển đơn sang Tòa án khác */
PSX_CT.dabs = PSX_CT.nd03; /* cùng đơn, sau khi gửi bản sửa đổi, bổ sung */
/* trạng thái, tình trạng theo DM_TRANGTHAI, DM_TINHTRANG nhóm PSHP_DON */
var PSX_BADGE = { dabs: [['Đang xử lý', 'info'], ['Đã sửa đổi, bổ sung, chờ Tòa án xem xét', 'cho']], gui: [['Đã gửi đơn', 'info'], ['Đang chờ Tòa chấp nhận', 'cho']], danhan: [['Đã gửi đơn', 'info'], ['Chờ Tòa án xem xét đơn', 'cho']], chuyen: [['Đã xử lý', 'success'], ['Đã chuyển đơn sang Tòa án khác', 'xong']], lephi: [['Đang xử lý', 'info'], ['Chờ nộp lệ phí phá sản', 'an-phi']], lephihet: [['Đang xử lý', 'info'], ['Chờ nộp lệ phí phá sản', 'an-phi']], nd03: [['Đang xử lý', 'info'], ['Chờ sửa đổi, bổ sung đơn', 'bo-sung']], het: [['Đang xử lý', 'info'], ['Chờ sửa đổi, bổ sung đơn', 'bo-sung']], chorut: [['Đang xử lý', 'info'], ['Đang chờ giải quyết yêu cầu rút đơn', 'cho']], nd04: [['Đã xử lý', 'success'], ['Đã trả lại đơn', 'xong']], nd04het: [['Đã xử lý', 'success'], ['Đã trả lại đơn', 'xong']], daxl: [['Đang xử lý', 'info'], ['Đang chờ giải quyết đề nghị xem xét lại việc trả lại đơn', 'cho']], thuly: [['Đã xử lý', 'success'], ['Đã thụ lý', 'xong']], ky: [['Chờ ký số', 'warning'], ['Chờ đủ chữ ký của các nguyên đơn', 'cho']], kydu: [['Chờ ký số', 'warning'], ['Chờ đủ chữ ký của các nguyên đơn', 'cho']] };
/* nút không có hạn (DieuKienPhps.java): đơn phá sản rút được khi chưa thụ lý, chưa bị trả lại */
function psxNut(tb) {
  var rut = { t: 'Rút đơn yêu cầu mở thủ tục phá sản', go: 'ps05_1' };
  if (tb === 'lephi') return [{ t: 'Đề nghị miễn, giảm án phí', go: 'mg1' }, rut];
  if (tb === 'thuly') return [{ t: 'Rút đơn yêu cầu áp dụng thủ tục phục hồi', go: 'ps06_1' }]; /* ND-06: đơn phục hồi, sau thụ lý, trước quyết định công nhận phương án */
  return tb === 'nd03' ? [{ t: 'Nộp tài liệu bổ sung', go: 'bs1' }, rut] : tb === 'gui' || tb === 'danhan' || tb === 'chuyen' || tb === 'dabs' || tb === 'het' || tb === 'lephihet' ? [rut] : [];
}
/* gộp khung Việc cần làm (ThongBaoViecCanLam) và dải thông báo của KhoiDonPhps: web hiện hai chỗ cùng một việc */
function psxViec(tb) {
  if (tb === 'dabs') return h(DqKhung, { tone: 'success', t: 'Đã nộp bản sửa đổi, bổ sung đơn – Đang chờ Tòa án xem xét', badge: h(T.StatusBadge, { tone: 'info', icon: false }, 'Đang chờ xử lý') }); /* ThongBaoDaNopBoSung */
  if (tb === 'nd03' || tb === 'het') return h(DqViec, { t: 'Việc cần làm', mo: tb === 'het' ? 'Không gửi được văn\u00a0bản theo thông\u00a0báo\u00a0này.' : 'Tòa án yêu cầu sửa đổi, bổ\u00a0sung\u00a0đơn. Quá\u00a0hạn thì Tòa\u00a0án trả\u00a0lại\u00a0đơn.', rows: [['Nội dung yêu cầu', '[Nội dung Tòa án yêu cầu bổ sung]']], vb: 'Thông báo yêu cầu sửa đổi, bổ sung đơn yêu cầu', viec: [tb === 'het' ? { t: 'Sửa đổi, bổ sung đơn', han: '10-11-2026', qua: 'Đã quá 5 ngày', khoa: DQ_QUA } : { t: 'Sửa đổi, bổ sung đơn', han: '20-11-2026', con: 'Còn 5 ngày', go: 'ps03_1' }] });
  if (tb === 'lephi') return h(DqViec, { t: 'Việc cần làm', rows: [['Số tiền phải nộp', '[Số tiền]']], vb: 'Thông báo nộp lệ phí phục hồi, phá sản', viec: [{ t: 'Nộp tiền tạm ứng chi phí tố tụng', han: '21-11-2026', con: 'Còn 6 ngày', go: 'dvcqgExt' }] });
  if (tb === 'lephihet') return h(DqViec, { t: 'Việc cần làm', rows: [['Số tiền phải nộp', '[Số tiền]']], vb: 'Thông báo nộp lệ phí phục hồi, phá sản', viec: [{ t: 'Nộp tiền tạm ứng chi phí tố tụng', han: '02-11-2026', qua: 'Đã quá 13 ngày', khoa: DQ_QUA }] }); /* hết hạn: web khóa nút nộp, bỏ nút Đề nghị miễn, giảm */
  if (tb === 'nd04') return h(DqViec, { t: 'Việc cần làm', mo: 'Tòa án đã trả lại đơn. Bạn có thể đề\u00a0nghị xem\u00a0xét\u00a0lại\u00a0trước\u00a0hạn.', vb: 'Thông báo trả lại đơn yêu cầu mở thủ tục phục hồi, phá sản', viec: [{ t: 'Đề nghị xem xét lại việc trả lại đơn', han: '17-11-2026', con: 'Còn 2 ngày', go: 'ps04_1' }] });
  if (tb === 'nd04het') return h(DqViec, { t: 'Việc cần làm', mo: 'Không gửi được văn\u00a0bản theo thông\u00a0báo\u00a0này.', vb: 'Thông báo trả lại đơn yêu cầu mở thủ tục phục hồi, phá sản', viec: [{ t: 'Đề nghị xem xét lại việc trả lại đơn', han: '05-11-2026', qua: 'Đã quá 10 ngày', khoa: DQ_QUA }] });
  return null;
}
function psxDsVb(tb) {
  if (tb === 'danhan') return [{ t: 'Giấy xác nhận đã nhận đơn yêu cầu giải quyết việc phục hồi, phá sản', tg: '31-10-2026 09:05' }];
  if (tb === 'chuyen') return [{ t: 'Thông báo yêu cầu chuyển đơn', tg: '05-11-2026 10:40' }].concat(psxDsVb('danhan').map(function (v) { return Object.assign({}, v, { moi: false }); }));
  if (tb === 'dabs') return [{ t: 'Thông báo yêu cầu sửa đổi, bổ sung đơn yêu cầu', tg: '13-11-2026 10:15', moi: false }];
  if (tb === 'nd03' || tb === 'het') return [{ t: 'Thông báo yêu cầu sửa đổi, bổ sung đơn yêu\u00a0cầu', tg: tb === 'het' ? '30-10-2026 10:15' : '13-11-2026 10:15', viec: tb === 'het' ? { het: 1, han: 'Đã quá hạn: 10-11-2026' } : { han: 'Hạn xử lý: 20-11-2026', btns: [['Sửa đổi, bổ sung đơn', 'ps03_1'], ['Nộp tài liệu bổ sung', 'bs1', 'secondary']] } }];
  if (tb === 'lephi') return [{ t: 'Thông báo nộp lệ phí phục hồi, phá sản', tg: '14-11-2026 08:50', viec: { han: 'Hạn xử lý: 21-11-2026', btns: [['Nộp tiền tạm ứng chi phí tố tụng', 'dvcqgExt']] } }];
  if (tb === 'lephihet') return [{ t: 'Thông báo nộp lệ phí phục hồi, phá sản', tg: '26-10-2026 08:50', viec: { het: 1, han: 'Đã quá hạn: 02-11-2026' } }];
  if (tb === 'thuly') return [{ t: 'Thông báo thụ lý đơn yêu cầu áp dụng thủ\u00a0tục phục\u00a0hồi', tg: '28-09-2026 14:20', moi: false }];
  if (tb === 'daxl') return [{ t: 'Thông báo trả lại đơn yêu cầu mở thủ tục phục\u00a0hồi, phá\u00a0sản', tg: '12-11-2026 09:40', moi: false }];
  if (tb === 'nd04het') return [{ t: 'Thông báo trả lại đơn yêu cầu mở thủ tục phục\u00a0hồi, phá\u00a0sản', tg: '02-11-2026 09:40', viec: { het: 1, han: 'Đã quá hạn: 05-11-2026' } }];
  if (tb === 'nd04') return [{ t: 'Thông báo trả lại đơn yêu cầu mở thủ tục phục\u00a0hồi, phá\u00a0sản', tg: '12-11-2026 09:40', viec: { han: 'Hạn xử lý: 17-11-2026', btns: [['Đề nghị xem xét lại việc trả lại đơn', 'ps04_1']] } }];
  return [];
}
/* "Tạo đơn liên quan đến vụ việc": điều kiện theo chi-tiet.tsx (TaoDonLienQuan) và BpkcttQuyen.java; trạng thái không tạo được loại nào thì ẩn nút */
var PSX_TAO = { dabs: { sd: 1, dc: 1, bp: 1 }, gui: { khoaHet: 1 }, danhan: { dc: 1, bp: 1 }, chuyen: { khoaHet: 1 }, nd03: { sd: 1, dc: 1, bp: 1 }, het: { sd: 1, dc: 1, bp: 1 }, lephi: { dc: 1, bp: 1, mg: 1 }, lephihet: { dc: 1, bp: 1, mgHet: 1 }, chorut: { dc: 1, bp: 1 }, daxl: { dc: 1, bp: 1 }, nd04: { khoaHet: 1 }, nd04het: { khoaHet: 1 }, thuly: { khoaHet: 1 }, ky: { khoaHet: 1 }, kydu: { khoaHet: 1 } };
/* đơn chưa có số tiếp nhận: web bỏ hẳn phần mã, dòng phụ chỉ còn ngày */
function psxDonThe(d) {
  if (d.ma) return DtDonThe(d);
  return h('li', { key: d.t + d.ngay[1], className: 'qd-c dtg' },
    h('button', { type: 'button', className: 'ph-mail2-hit', 'aria-label': 'Xem đơn: ' + d.t, 'data-pt-go': 'attachment', onClickCapture: function () { window.__ibFile = d.file; } }),
    h('div', { className: 'dtg-tx' }, h('b', { className: 'qc-t' }, d.t), h('small', null, d.ngay[1])),
    h('div', { className: 'nd-file-b' }, XemTep(d.file), IcoBtn('download', 'Tải về ' + d.t, 'snack:Đã tải về ' + d.file)));
}
/* văn bản đã gửi theo đơn (DonLienQuanPhps.java): tên, số tiếp nhận, trạng thái CHO_XU_LY → "Chờ Tòa án xem xét" */
function psxDonPhu(tb) {
  if (tb === 'dabs') return [{ t: 'Đơn sửa đổi, bổ sung đơn yêu cầu', ma: '[Số tiếp nhận]', ngay: ['Ngày nộp', '15-11-2026 09:36'], file: 'don-sua-doi-bo-sung-don-yeu-cau.pdf', nhan: h('div', { className: 'psx-tt' }, h(T.StatusBadge, { tone: 'warning', icon: false }, 'Chờ Tòa án xem xét')) }];
  if (tb === 'daxl') return [{ t: 'Đơn đề nghị xem xét lại việc trả\u00a0lại\u00a0đơn', ma: '[Số tiếp nhận]', ngay: ['Ngày nộp', '15-11-2026 10:20'], file: 'don-de-nghi-xem-xet-lai-viec-tra-lai-don.pdf', nhan: h('div', { className: 'psx-tt' }, h(T.StatusBadge, { tone: 'warning', icon: false }, 'Chờ Tòa án xem xét')) }];
  if (tb === 'chorut') return [{ t: 'Đơn rút đơn yêu cầu mở thủ\u00a0tục phá\u00a0sản', ma: '[Số tiếp nhận]', ngay: ['Ngày nộp', '12-11-2026 08:45'], file: 'don-rut-don-yeu-cau-mo-thu-tuc-pha-san.pdf', nhan: h('div', { className: 'psx-tt' }, h(T.StatusBadge, { tone: 'warning', icon: false }, 'Chờ Tòa án xem xét')) }];
  return [];
}
/* nội dung điện tử của đơn, thu gọn 4 dòng, nút Xem toàn bộ / Thu gọn dùng chung (KcXem), mở tại chỗ */
function NdGon(p) {
  var mo = React.useState(false), can = React.useState(false), r = React.useRef(null);
  React.useLayoutEffect(function () {
    var el = r.current; if (!el || mo[0]) return;
    var do4 = function () { can[1](el.scrollHeight > el.clientHeight + 1); };
    do4(); var ro = new ResizeObserver(do4); ro.observe(el); return function () { ro.disconnect(); };
  }, [mo[0]]);
  return h('div', { className: 'nd-text nd-open psx-nd' }, h('div', { ref: r, className: 'psx-nd-d' + (mo[0] ? '' : ' kcx-gon') }, p.doan.map(function (x, i) { return h('p', { key: i }, x); })), can[0] ? KcXem(mo) : null);
}
function PsxNoiDung(p) {
  var ct = p.ct, goi = ct.goi || 'công ty';
  return h(NdGon, { doan: [ct.ben + ' còn nợ tôi ' + ct.no + '. Khoản nợ đã đến hạn thanh toán nhưng ' + goi + ' chưa trả.', 'Tôi đã gửi văn bản yêu cầu thanh toán ba lần. ' + goi.charAt(0).toUpperCase() + goi.slice(1) + ' trả lời không còn khả năng thanh toán và đề nghị gia hạn mà không đưa ra thời gian trả nợ cụ thể.', 'Đề nghị Tòa án mở thủ tục ' + (ct.ph ? 'phục hồi' : 'phá sản') + ' đối với ' + ct.ben + '.'] });
}
function PsDonChiTiet(p) {
  p = p || {};
  var tb = p.tb || 'nd03', ct = PSX_CT[tb], bd = PSX_BADGE[tb], so = function (x) { return h('span', { className: 'tp-num' }, x || '—'); }, ten = 'Đơn yêu cầu mở thủ tục ' + (ct.ph ? 'phục\u00a0hồi' : 'phá\u00a0sản'), ngay = function (x) { return x ? x.split(' ')[0] : null; };
  var nut = psxNut(tb), viec = psxViec(tb), slug = 'don-yeu-cau-' + (ct.ph ? 'phuc-hoi' : 'pha-san') + '.pdf';
  var tep = [[ten, slug, 'Bản chính', ct.gui || ct.tao], ['Hợp đồng, chứng từ công nợ', 'chung-tu-cong-no.pdf', 'Bản sao có chứng thực', ct.gui || ct.tao]];
  return h(DtScreen, { title: 'Chi tiết đơn', tabLabel: 'Nội dung chi tiết đơn', tabs: donTabs(psxDsVb(tb).some(function (v) { return v.moi !== false; })), tab0: p.tab0, headCls: 'dt-head-don ctd psx-dau',
    foot: function (t) { var s = PSX_TAO[tb], lai = tb === 'dabs' ? ['sd'] : []; return t === 'ds' && dqTaoDuoc(s, lai) ? h(DqTaoDon, { s: s, lai: lai }) : null; },
    ttTren: true, /* người dùng 29-12-2026: như đơn khởi kiện */
    meta: ct.ma ? h(F, null, so(ct.ma), ' · Ngày tạo ' + ngay(ct.tao)) : 'Ngày tạo ' + ngay(ct.tao), name: ten + ' – ' + ct.ben,
    badges: h(F, null, h(T.StatusBadge, { tone: bd[0][1], icon: false }, bd[0][0]), bd[1] ? h('span', { className: 'qd-tinh qc-tinh qd-tinh-' + QD_TINH_DOT[bd[1][1]], title: bd[1][0] }, h('span', { className: 'qc-tinh-tx' }, bd[1][0])) : null),
    headExtra: ct.vv ? h('button', { type: 'button', className: 'nh-c nh-c-tl', 'data-pt-go': 'proceedingDetail' }, h('span', null, 'Đơn đã được thụ lý thành Vụ việc ', h('b', { className: 'tp-num' }, ct.vv)), h(T.Icon, { name: 'chevronRight' })) : null, /* BannerVuViecDaThuLy, kiểu nhãn như đơn khởi kiện đã thụ lý */
    pre: viec || nut.length ? h(F, null, viec, nut.length ? h('div', { className: 'kcx-nut psx-nut' }, nut.map(function (v) { return h(T.Button, { key: v.t, variant: 'secondary', 'data-pt-go': v.go }, v.t); })) : null) : null,
    /* khối Tiến độ ký số (KhoiTienDoKy) hiện ở mọi thẻ khi đơn chờ ký số; đủ chữ ký mới có nút nộp */
    top: tb === 'ky' || tb === 'kydu' ? h(DqKy, { nut: tb === 'kydu' ? { l: 'Tiếp tục nộp đơn', go: 'sub7' } : null, nhom: [{ ten: 'Hoàng Dương', o: [{ n: 1, ten: 'Hoàng Dương', luc: tb === 'kydu' ? '20-10-2026 · 16:45' : null, nut: 'Ký số' }] }] }) : null,
    render: function (t) {
      if (t === 'tt') return h(F, null,
        FCard('Các bên trong đơn', h('div', { className: 'dq-cb-ds dq-cb-va dq-cb-ps' },
          h(DtParty, { vtNhan: true, ten: laTC() ? TC_TEN : 'Hoàng Dương', ban: true, vt: laTC() ? 'Người yêu cầu · Tổ chức' : 'Người yêu cầu · Cá nhân', rows: [['Số CCCD', so('001090012345')], ['Điện thoại', '0912345678'], ['Địa chỉ', 'Số 8 Phạm Hùng, Phường Từ Liêm, Thành phố Hà Nội']] }),
          h('div', { className: 'vds-oh' }, h('b', null, 'Đương sự khác (1)')),
          h('div', { className: 'vds-ds' }, h(DtParty, { vtNhan: true, ten: ct.ben, vt: 'Bên bị yêu cầu · Tổ chức', rows: [['Mã số thuế', so(ct.mst)], ['Điện thoại', null], ['Địa chỉ', ct.dc], ['Người đại diện theo pháp luật', null]] }))), true),
        FCard('Nội dung yêu cầu', h(PsxNoiDung, { ct: ct }), true),
        FCard('Tòa án xử lý đơn', RvKV([['Tòa án xử lý đơn', COURT1], ['Thẩm phán phụ trách', ct.vv ? '[Thẩm phán]' : '—'], ['Số thụ lý', ct.vv ? '[Số thụ lý]' : '—'], ct.vv ? ['Mã vụ việc', so(ct.vv)] : ['Mã vụ án', '—']]), true),
        FCard('Thông tin đơn và hồ sơ pháp lý', RvKV([['Số tiếp nhận', so(ct.ma)], ['Người nộp đơn', 'Hoàng Dương'], ['Lĩnh vực', 'Phá sản'], ['Hình thức nộp', ct.gui ? 'Trực tuyến qua Cổng DVTP' : 'Chưa gửi (bản nháp)'], ['Ngày tạo', ngay(ct.tao)], ['Ngày gửi', ngay(ct.gui) || '—'], ['Tòa tiếp nhận', '—'], ['Tài liệu đính kèm', tep.length + ' tài liệu'], ['Vụ án liên quan', '—'], ['Loại đơn', ct.ph ? 'Phục hồi' : 'Phá sản']]), true),
        tb === 'lephi' || tb === 'lephihet' ? FCard('Tạm ứng án phí', RvKV([['Số tiền', '[Số tiền]'], ['Trạng thái', '[Trạng thái nộp tạm ứng]'], ['Hạn nộp', tb === 'lephihet' ? '02-11-2026' : '21-11-2026']]), true) : null);
      if (t === 'ds') return KcKhoiThe('Danh sách đơn', h('ul', { className: 'qd-list dt-qc' }, [{ t: ten, ma: ct.ma, ngay: ['Ngày nộp', ct.gui || ct.tao], file: slug }].concat(psxDonPhu(tb)).map(psxDonThe)));
      if (t === 'tl') return KcKhoiThe('Tài liệu chứng cứ', DtTepThe(tep, { tai: true }));
      if (t === 'vb') { var vb = psxDsVb(tb); return KcKhoiThe('Văn bản tống đạt', vb.length ? DqVbDs(vb.map(function (v) { return Object.assign({ so: '[Số văn bản]', moi: true }, v); })) : h(IbEmpty1, { icon: 'folder', title: 'Chưa có văn bản tống đạt', text: 'Thông báo, quyết định và giấy triệu tập từ Tòa án sẽ hiển thị tại đây sau khi được xử lý.' })); }
      return DqLs(psxDsVb(tb).map(function (x) { return [x.t, x.tg, '[Số văn bản] · ' + COURT1]; }).concat(ct.gui ? [['Ngày nộp đơn', ct.gui, null]] : [], [['Tạo đơn', ct.tao, null]]));
    } });
}

/* ---------- Chi tiết đơn yêu cầu việc dân sự ---------- */
/* theo web quan-ly-don/chi-tiet.tsx (chung khung với đơn khởi kiện), không có nhóm biện pháp khẩn cấp tạm thời; đơn mẫu trùng mã với thẻ ở danh sách */
var VDS_CT = {
  gui: { ten: 'Tuyên bố một người mất\u00a0tích', lv: 'Dân sự', ma: 'TN-20261031-0053', tao: '31-10-2026 08:40', gui: '31-10-2026 09:05', slug: 'don-yeu-cau-tuyen-bo-mot-nguoi-mat-tich.pdf',
    bi: [{ ten: 'Hoàng Văn Nam', cccd: '001092045678', dt: null, dc: 'Số 15 Hồ Tùng Mậu, Phường Phú Diễn, Thành phố Hà Nội' }],
    nd: ['Ông Hoàng Văn Nam là em trai tôi, cư trú tại số 15 Hồ Tùng Mậu, Phường Phú Diễn, Thành phố Hà Nội. Ông Nam rời khỏi nơi cư trú từ ngày 12-03-2023, từ đó đến nay gia đình không nhận được tin tức nào. Gia đình đã trình báo cơ quan công an và đăng tin tìm kiếm trên báo, đài nhưng không có kết quả.', 'Yêu cầu Tòa án tuyên bố ông Hoàng Văn Nam mất tích.'],
    tep: [['Xác nhận của công an về việc vắng mặt tại nơi cư trú', 'xac-nhan-vang-mat.pdf', 'Bản chính'], ['Thông báo tìm kiếm người vắng mặt', 'thong-bao-tim-kiem.pdf', 'Bản sao có chứng thực']] },
  bs: { ten: 'Công nhận thuận tình ly\u00a0hôn', lv: 'Hôn nhân và gia đình', ma: 'TN-20261028-0020', tao: '28-10-2026 14:10', gui: '28-10-2026 14:35', slug: 'don-yeu-cau-cong-nhan-thuan-tinh-ly-hon.pdf',
    bi: [{ ten: 'Lê Minh Tú', vt: 'Người yêu cầu', cccd: '001193067890', dt: '0903456789', dc: 'Số 8 Phạm Hùng, Phường Từ Liêm, Thành phố Hà Nội' }],
    nd: ['Tôi và Lê Minh Tú đăng ký kết hôn ngày 15-06-2018 tại Ủy ban nhân dân Phường Từ Liêm. Do mâu thuẫn kéo dài, không thể tiếp tục chung sống, hai bên đã sống ly thân từ tháng 01-2026 và cùng tự nguyện ly hôn. Hai bên có một con chung, thỏa thuận giao cho Lê Minh Tú trực tiếp nuôi dưỡng. Tài sản chung đã tự thỏa thuận, không có nợ chung.', 'Yêu cầu Tòa án công nhận thuận tình ly hôn và các thỏa thuận nêu trên.'],
    tep: [['Giấy chứng nhận kết hôn', 'giay-chung-nhan-ket-hon.pdf', 'Bản chính'], ['Giấy khai sinh của con', 'giay-khai-sinh.pdf', 'Bản sao có chứng thực']] }
};
VDS_CT.dabs = VDS_CT.het = VDS_CT.bs;
var VDS_BADGE = { gui: [['Đã gửi đơn', 'info'], ['Đang chờ Tòa chấp nhận', 'cho']], bs: [['Đang xử lý', 'info'], ['Yêu cầu sửa đổi, bổ sung đơn', 'bo-sung']] };
/* trạng thái không tạo được loại đơn nào thì ẩn nút; đơn đang chờ Tòa án chấp nhận (RS-101): web khóa toàn bộ */
var VDS_TAO = { gui: { khoaHet: 1 }, bs: { vds: 1, sd: 1, dc: 1 }, dabs: { vds: 1, sd: 1, dc: 1 }, het: { vds: 1, sd: 1, dc: 1 } }; /* web choSuaDoi không xét hạn: quá hạn bảng tạo đơn vẫn mở */
VDS_BADGE.dabs = VDS_BADGE.het = VDS_BADGE.bs; /* RS-01: web giữ nguyên tình trạng sau khi nộp bản sửa đổi */
var VDS_TB_BS = 'Thông báo sửa đổi, bổ sung đơn yêu cầu giải quyết việc dân\u00a0sự', VDS_TB_NHAN = { t: 'Giấy xác nhận đã nhận đơn yêu cầu giải quyết việc dân\u00a0sự', tg: '30-10-2026 09:20', moi: false }; /* DM_TONGDAT_BIEUMAU: BMG-DS-0640, BMG-DS-6182 */
function vdsViec(tb) {
  if (tb === 'bs') return h(DqViec, { t: 'Việc cần làm', rows: [['Nội dung yêu cầu', '[Nội dung Tòa án yêu cầu bổ sung]']], vb: VDS_TB_BS, viec: [{ t: 'Sửa đổi, bổ sung đơn yêu cầu', han: '20-11-2026', con: 'Còn 5 ngày', go: 'sd1' }] });
  if (tb === 'het') return h(DqViec, { t: 'Việc cần làm', rows: [['Nội dung yêu cầu', '[Nội dung Tòa án yêu cầu bổ sung]']], vb: VDS_TB_BS, viec: [{ t: 'Sửa đổi, bổ sung đơn yêu cầu', han: '10-11-2026', qua: 'Đã quá 5 ngày', khoa: DQ_QUA }] });
  if (tb === 'dabs') return h(DqKhung, { tone: 'success', t: 'Đã nộp bản sửa đổi, bổ sung đơn – Đang chờ Tòa\u00a0án xem\u00a0xét', badge: h(T.StatusBadge, { tone: 'info', icon: false }, 'Đang chờ xử lý') }); /* ThongBaoDaNopBoSung */
  return null;
}
function vdsNut(tb) { return tb === 'bs' ? [{ t: 'Nộp tài liệu bổ sung', go: 'bs1' }] : []; }
function vdsDsVb(tb) {
  if (tb === 'bs') return [{ t: VDS_TB_BS, tg: '13-11-2026 10:15', viec: { han: 'Hạn xử lý: 20-11-2026', btns: [['Sửa đổi, bổ sung đơn yêu cầu', 'sd1'], ['Nộp tài liệu bổ sung', 'bs1', 'secondary']] } }, VDS_TB_NHAN];
  if (tb === 'het') return [{ t: VDS_TB_BS, tg: '03-11-2026 10:15', viec: { het: 1, han: 'Đã quá hạn: 10-11-2026' } }, VDS_TB_NHAN];
  if (tb === 'dabs') return [{ t: VDS_TB_BS, tg: '13-11-2026 10:15', moi: false }, VDS_TB_NHAN];
  return [];
}
function vdsDonPhu(tb) {
  if (tb === 'dabs') return [{ t: 'Đơn sửa đổi, bổ sung theo yêu cầu của Tòa án', ma: '[Số tiếp nhận]', ngay: ['Ngày nộp', '15-11-2026 09:36'], file: 'don-sua-doi-bo-sung.pdf', nhan: h('div', { className: 'psx-tt' }, h(T.StatusBadge, { tone: 'warning', icon: false }, 'Chờ Tòa án xem xét')) }];
  return [];
}
function VdsDonChiTiet(p) {
  p = p || {};
  var tb = p.tb || 'gui', ct = VDS_CT[tb], bd = VDS_BADGE[tb], so = function (x) { return h('span', { className: 'tp-num' }, x || '—'); }, ngay = function (x) { return x ? x.split(' ')[0] : null; };
  var nut = vdsNut(tb), viec = vdsViec(tb), luc = ct.gui || ct.tao, ten = ct.lv + ' – ' + ct.ten;
  var tep = [[ten, ct.slug, 'Bản chính', luc]].concat(ct.tep.map(function (x) { return x.concat([luc]); }));
  return h(DtScreen, { title: 'Chi tiết đơn', tabLabel: 'Nội dung chi tiết đơn', tabs: donTabs(vdsDsVb(tb).some(function (v) { return v.moi !== false; })), tab0: p.tab0, headCls: 'dt-head-don ctd psx-dau',
    foot: function (t) { var s = VDS_TAO[tb], lai = tb === 'dabs' ? ['sd'] : []; return t === 'ds' && dqTaoDuoc(s, lai) ? h(DqTaoDon, { s: s, lai: lai }) : null; },
    ttTren: true, /* người dùng 29-12-2026: như đơn khởi kiện */
    meta: ct.ma ? h(F, null, so(ct.ma), ' · Ngày tạo ' + ngay(ct.tao)) : 'Ngày tạo ' + ngay(ct.tao), name: ct.ten,
    badges: h(F, null, h(T.StatusBadge, { tone: bd[0][1], icon: false }, bd[0][0]), h('span', { className: 'qd-tinh qc-tinh qd-tinh-' + QD_TINH_DOT[bd[1][1]], title: bd[1][0] }, h('span', { className: 'qc-tinh-tx' }, bd[1][0]))),
    pre: viec || nut.length ? h(F, null, viec, nut.length ? h('div', { className: 'kcx-nut psx-nut' }, nut.map(function (v) { return h(T.Button, { key: v.t, variant: 'secondary', 'data-pt-go': v.go }, v.t); })) : null) : null,
    top: null,
    render: function (t) {
      if (t === 'tt') return h(F, null,
        FCard('Các bên trong đơn', h('div', { className: 'dq-cb-ds dq-cb-va dq-cb-ps' },
          h(DtParty, { vtNhan: true, ten: laTC() ? TC_TEN : 'Hoàng Dương', ban: true, vt: laTC() ? 'Người yêu cầu · Tổ chức' : 'Người yêu cầu · Cá nhân', rows: [['Số CCCD', so('001090012345')], ['Điện thoại', '0912345678'], ['Địa chỉ', 'Số 8 Phạm Hùng, Phường Từ Liêm, Thành phố Hà Nội']] }),
          ct.bi.length ? h('div', { className: 'vds-oh' }, h('b', null, 'Đương sự khác (' + ct.bi.length + ')')) : null,
          ct.bi.length ? h('div', { className: 'vds-ds' }, ct.bi.map(function (x) { return h(DtParty, { key: x.ten, vtNhan: true, ten: x.ten, vt: (x.vt || 'Người bị yêu cầu') + ' · Cá nhân', rows: [['Số CCCD', so(x.cccd)], ['Điện thoại', x.dt], ['Địa chỉ', x.dc]] }); })) : null), true),
        FCard('Nội dung yêu cầu', h(NdGon, { doan: ct.nd }), true),
        FCard('Tòa án xử lý đơn', RvKV([['Tòa án xử lý đơn', COURT1], ['Thẩm phán phụ trách', '—'], ['Số thụ lý', '—'], ['Mã vụ án', '—']]), true),
        FCard('Thông tin đơn và hồ sơ pháp lý', RvKV([['Số tiếp nhận', so(ct.ma)], ['Người nộp đơn', 'Hoàng Dương'], ['Lĩnh vực', ct.lv], ['Hình thức nộp', ct.gui ? 'Trực tuyến qua Cổng DVTP' : 'Chưa gửi (bản nháp)'], ['Ngày tạo', ngay(ct.tao)], ['Ngày gửi', ngay(ct.gui) || '—'], ['Tòa tiếp nhận', '—'], ['Tài liệu đính kèm', tep.length + ' tài liệu'], ['Vụ án liên quan', '—'], ['Loại đơn', ct.lv]]), true));
      if (t === 'ds') return KcKhoiThe('Danh sách đơn', h('ul', { className: 'qd-list dt-qc' }, [{ t: ten, ma: ct.ma, ngay: ['Ngày nộp', luc], file: ct.slug }].concat(vdsDonPhu(tb)).map(psxDonThe)));
      if (t === 'tl') return KcKhoiThe('Tài liệu chứng cứ', DtTepThe(tep, { tai: true }));
      if (t === 'vb') { var vb = vdsDsVb(tb); return KcKhoiThe('Văn bản tống đạt', vb.length ? DqVbDs(vb.map(function (v) { return Object.assign({ so: '[Số văn bản]', moi: true }, v); })) : h(IbEmpty1, { icon: 'folder', title: 'Chưa có văn bản tống đạt', text: 'Thông báo, quyết định và giấy triệu tập từ Tòa án sẽ hiển thị tại đây sau khi được xử lý.' })); }
      return DqLs(vdsDsVb(tb).map(function (x) { return [x.t, x.tg, '[Số văn bản] · ' + COURT1]; }).concat(ct.gui ? [['Ngày nộp đơn', ct.gui, null]] : [], [['Tạo đơn', ct.tao, null]]));
    } });
}

/* ---------- màn demo mới + nhóm ---------- */
function dqQdShellTai() { var kinds = QD_KIND; return h(QdShell, { hv: 'A', kinds: kinds, cur: 'khoikien', onPick: noop, body: VaTai('Đang tải danh sách đơn…') }); }
Object.assign(SCR, {
  appSaoLoi: ['Danh sách đơn – đánh dấu không thành công', dqVoiSnack('appK_khoikien', 'Không cập nhật được đánh dấu')],
  appLoaiKoRo: ['Danh sách đơn – không xác định được loại đơn', dqVoiSnack('appK_khoikien', 'Không xác định được loại đơn để mở chi tiết.')],
  appKcThieuVb: ['Danh sách đơn – đơn kháng cáo nháp thiếu văn bản tống đạt', dqVoiSnack('appK_khangcao', 'Đơn kháng cáo thiếu thông tin văn bản tống đạt để tiếp tục soạn.')],
  ptDetailConfirm: ['Chi tiết đơn phản tố – xác nhận nộp thêm đơn', function () { return h(F, null, h(SCR.ptDetail[1]), h(XnTop, null, dqDlgNopThem())); }],
  applicationsLoading: ['Danh sách đơn – đang tải', dqQdShellTai],
  appDetailLoading: ['Chi tiết đơn – đang tải', function () { return h(DonChiTiet, { tai: 1 }); }],
  appDetailFeeVo: ['Chi tiết đơn – tạm ứng án phí không có thời hạn', function () { return AppDetailFee(false, 'vo'); }],
  appDetailFeeChuaTb: ['Chi tiết đơn – tạm ứng án phí chưa có thông báo', function () { return AppDetailFee(false, 'chua'); }],
  appVcl: ['Chi tiết đơn – việc bạn cần làm (còn hạn)', function () { return DqVclScr('con'); }],
  appVclQua: ['Chi tiết đơn – việc bạn cần làm (quá hạn)', function () { return DqVclScr('qua'); }],
  appVclChan: ['Chi tiết đơn – việc bạn cần làm (chưa có văn bản tống đạt)', function () { return DqVclScr('chan'); }],
  appNhacViec: ['Chi tiết đơn – dải nhắc việc tab Thông tin chung', function () { return h(DonChiTiet, { preEl: h(DqViec, { viec: [{ k: 1, t: '[Nội dung nhắc việc]', han: '26-10-2026', con: 'Còn 5 ngày' }, { k: 2, t: '[Nội dung nhắc việc]', han: '20-10-2026', qua: 'Đã quá 1 ngày' }] }), badges: qdBadges(['Đang xử lý', 'info'], ['Đã tiếp nhận', 'success']), tao: { dc: 1, bp: 1 }, nhac: [{ nd: '[Nội dung nhắc việc]', han: '26-10-2026', con: 1 }, { nd: '[Nội dung nhắc việc]', han: '20-10-2026' }] }); }],
  appDetailSign: ['Chi tiết đơn – chờ ký số', function () { return AppDetailSign(false); }],
  appDetailSignMinh: ['Chi tiết đơn – chờ ký số (bạn chưa ký)', function () { return AppDetailSign(false, { minh: 1 }); }],
  appDetailSignToChuc: ['Chi tiết đơn – chờ ký số (có tổ chức)', function () { return AppDetailSign(false, { toChuc: 1 }); }],
  appDetailSignTai: ['Chi tiết đơn – tiến độ ký số đang tải', function () { return AppDetailSign(false, { tai: 1 }); }],
  appDetailSignLoi: ['Chi tiết đơn – tiến độ ký số lỗi tải', function () { return AppDetailSign(false, { loi: 1 }); }],
  appDetailSignReady: ['Chi tiết đơn – đủ chữ ký, nộp đơn', function () { return AppDetailSign(true); }],
  appDetailSignDong: ['Chi tiết đơn – đủ chữ ký (đồng nguyên đơn đã ký)', function () { return AppDetailSign(true, { dong: 1 }); }],
  appDetailSignDongLoi: ['Chi tiết đơn – gửi đơn thất bại', function () { return AppDetailSign(true, { dong: 1, snack: 'Gửi đơn thất bại. Vui lòng thử lại.' }); }],
  psDonDetail: ['Chi tiết đơn yêu cầu phá sản, phục hồi', function () { return h(PsDonChiTiet, { tb: 'nd03' }); }],
  vdsGui: ['Chi tiết đơn yêu cầu việc dân sự – đã gửi đơn', function () { return h(VdsDonChiTiet, { tb: 'gui' }); }],
  vdsBs: ['Chi tiết đơn yêu cầu việc dân sự – yêu cầu sửa đổi, bổ sung', function () { return h(VdsDonChiTiet, { tb: 'bs' }); }],
  vdsHet: ['Chi tiết đơn yêu cầu việc dân sự – hết hạn sửa đổi, bổ sung', function () { return h(VdsDonChiTiet, { tb: 'het' }); }],
  vdsDaBs: ['Chi tiết đơn yêu cầu việc dân sự – đã nộp bản sửa đổi, bổ sung', function () { return h(VdsDonChiTiet, { tb: 'dabs' }); }],
  psGui: ['Chi tiết đơn yêu cầu phá sản, phục hồi – đã gửi đơn', function () { return h(PsDonChiTiet, { tb: 'gui' }); }],
  psDaNhan: ['Chi tiết đơn yêu cầu phá sản, phục hồi – chờ Tòa án xem xét đơn', function () { return h(PsDonChiTiet, { tb: 'danhan' }); }],
  psChuyenDon: ['Chi tiết đơn yêu cầu phá sản, phục hồi – đã chuyển đơn sang Tòa án khác', function () { return h(PsDonChiTiet, { tb: 'chuyen' }); }],
  psLePhi: ['Chi tiết đơn yêu cầu phá sản, phục hồi – chờ nộp lệ phí', function () { return h(PsDonChiTiet, { tb: 'lephi' }); }],
  psLePhiHet: ['Chi tiết đơn yêu cầu phá sản, phục hồi – hết hạn nộp lệ phí', function () { return h(PsDonChiTiet, { tb: 'lephihet' }); }],
  psDaBs: ['Chi tiết đơn yêu cầu phá sản, phục hồi – đã gửi bản sửa đổi, bổ sung', function () { return h(PsDonChiTiet, { tb: 'dabs' }); }],
  psTraLaiHet: ['Chi tiết đơn yêu cầu phá sản, phục hồi – trả lại đơn, hết hạn đề nghị xem xét lại', function () { return h(PsDonChiTiet, { tb: 'nd04het' }); }],
  psDaXemXet: ['Chi tiết đơn yêu cầu phá sản, phục hồi – đã gửi đề nghị xem xét lại việc trả lại đơn', function () { return h(PsDonChiTiet, { tb: 'daxl' }); }],
  psChoRut: ['Chi tiết đơn yêu cầu phá sản, phục hồi – chờ giải quyết yêu cầu rút đơn', function () { return h(PsDonChiTiet, { tb: 'chorut' }); }],
  psThuLy: ['Chi tiết đơn yêu cầu phá sản, phục hồi – đã thụ lý', function () { return h(PsDonChiTiet, { tb: 'thuly' }); }],
  psKy: ['Chi tiết đơn yêu cầu phá sản, phục hồi – chờ ký số', function () { return h(PsDonChiTiet, { tb: 'ky' }); }],
  psKyDu: ['Chi tiết đơn yêu cầu phá sản, phục hồi – đủ chữ ký, nộp đơn', function () { return h(PsDonChiTiet, { tb: 'kydu' }); }],
  psDonDetailTraLai: ['Chi tiết đơn yêu cầu phá sản, phục hồi – thông báo trả lại đơn', function () { return h(PsDonChiTiet, { tb: 'nd04' }); }],
  psDonDetailHet: ['Chi tiết đơn yêu cầu phá sản, phục hồi – thông báo đã hết hạn', function () { return h(PsDonChiTiet, { tb: 'het' }); }],
  appDetailReturned: ['Chi tiết đơn – trả lại đơn', function () { return AppDetailReturned(); }],
  appBenRong: ['Chi tiết đơn – các bên trong đơn rỗng', function () { return h(DonChiTiet, { benRong: 1 }); }],
  appDetailNdTai: ['Chi tiết đơn – nội dung đơn đang tải', function () { return h(DonChiTiet, { nd: 'tai' }); }],
  appDetailNdRong: ['Chi tiết đơn – đơn chưa có nội dung điện tử', function () { return h(DonChiTiet, { nd: 'rong' }); }],
  appDetailThuLyHc: ['Chi tiết đơn – khởi kiện hành chính, đã thụ lý vụ án', AppDetailThuLyHc],
  appDetailNdHc: ['Chi tiết đơn – nội dung đơn khởi kiện hành chính', function () { return AppDetailSign(false, { minh: 1, nd: 'hc', ten: 'Đơn khởi kiện – Khởi kiện quyết định hành chính' }); }],
  appDetailNdLoiDl: ['Chi tiết đơn – tệp đơn không có dữ liệu', dqVoiSnack('appDetailNdFile', 'Tệp đơn không có dữ liệu đính kèm.')],
  appDetailNdLoiXem: ['Chi tiết đơn – không xem được tệp', dqVoiSnack('appDetailNdFile', 'Không xem được tệp.')],
  appDetailNdLoiTai: ['Chi tiết đơn – không tải được tệp', dqVoiSnack('appDetailNdFile', 'Không tải được tệp.')],
  appTabTaiDs: ['Chi tiết đơn – tab Danh sách đơn đang tải', function () { return h(DonChiTiet, { tab0: 'ds', tabTt: { ds: 'tai' } }); }],
  appTabRongDs: ['Chi tiết đơn – tab Danh sách đơn rỗng', function () { return h(DonChiTiet, { tab0: 'ds', tabTt: { ds: 'rong' } }); }],
  appTabErrDs: ['Chi tiết đơn – lỗi tải tab Danh sách đơn', function () { return h(DonChiTiet, { tab0: 'ds', tabTt: { ds: 'loi' } }); }],
  appTaoMo: ['Chi tiết đơn – tạo đơn liên quan (đơn đang yêu cầu bổ sung)', function () { return h(DonChiTiet, { tab0: 'ds' }); }],
  appTaoVuAn: ['Chi tiết đơn – tạo đơn liên quan (đã thành vụ án)', function () { return h(F, null, AppDetailAccepted()); }],
  appTaoKhoa: ['Chi tiết đơn – tạo đơn liên quan (khóa toàn bộ – chờ ký số)', function () { return AppDetailSign(false); }],
  appDetailDaNop: ['Chi tiết đơn – đã nộp đơn cùng loại trước đó', function () { return h(DonChiTiet, { tab0: 'ds', lai: ['sd', 'tr', 'bp', 'rd'], tao: { sd: 1, dc: 1, bp: 1 } }); }],
  appTabTaiTl: ['Chi tiết đơn – tab Tài liệu đang tải', function () { return h(DonChiTiet, { tab0: 'tl', tabTt: { tl: 'tai' } }); }],
  appTabRongTl: ['Chi tiết đơn – tab Tài liệu rỗng', function () { return h(DonChiTiet, { tab0: 'tl', tabTt: { tl: 'rong' } }); }],
  appTabErrTl: ['Chi tiết đơn – lỗi tải tab Tài liệu', function () { return h(DonChiTiet, { tab0: 'tl', tabTt: { tl: 'loi' } }); }],
  appTabTaiVb: ['Chi tiết đơn – tab Văn bản tống đạt đang tải', function () { return h(DonChiTiet, { tab0: 'vb', tabTt: { vb: 'tai' } }); }],
  appTabRongVb: ['Chi tiết đơn – tab Văn bản tống đạt rỗng', function () { return h(DonChiTiet, { tab0: 'vb', tabTt: { vb: 'rong' } }); }],
  appTabErrVb: ['Chi tiết đơn – lỗi tải tab Văn bản tống đạt', function () { return h(DonChiTiet, { tab0: 'vb', tabTt: { vb: 'loi' } }); }],
  appTabTaiLs: ['Chi tiết đơn – tab Lịch sử đang tải', function () { return h(DonChiTiet, { tab0: 'ls', tabTt: { ls: 'tai' } }); }],
  appTabErrLs: ['Chi tiết đơn – tab Lịch sử lỗi tải', function () { return h(DonChiTiet, { tab0: 'ls', tabTt: { ls: 'loi' } }); }],
  appDetailNbv: ['Chi tiết đơn – người bảo vệ (có quyền sửa đổi)', function () { return h(DonChiTiet, { nbv: 1, tab0: 'ds', tao: { sd: 1, dc: 1, bp: 1, nbv: 1, a021: 1 } }); }],
  appDetailReturnedNbv: ['Chi tiết đơn – người bảo vệ, đơn bị trả lại', function () { return AppDetailReturned(); }]
});
['appSaoLoi', 'appLoaiKoRo', 'appKcThieuVb', 'applicationsLoading'].forEach(function (k) { BASE[k] = 'records'; });
/* Chi tiết đơn kháng cáo: nút quay lại luôn về danh sách đơn kháng cáo (người dùng 29-12-2026) */
(function () { var ds = Object.keys(SCR).filter(function (k) { return /^appeal/.test(k); }); ds.forEach(function (k) { BASE[k] = 'appK_khangcao'; }); R.unshift([ds.join('|'), '=Quay lại', 'veDs:appK_khangcao', '.tp-appbar']); })();
['ptDetailConfirm'].forEach(function (k) { BASE[k] = 'appK_phanto'; });
['vdsGui', 'vdsBs', 'vdsHet', 'vdsDaBs'].forEach(function (k) { BASE[k] = 'appK_viecdansu'; });
['psGui', 'psDaNhan', 'psChuyenDon', 'psLePhi', 'psLePhiHet', 'psDaBs', 'psDaXemXet', 'psTraLaiHet', 'psChoRut', 'psThuLy', 'psKy', 'psKyDu', 'psDonDetailTraLai', 'psDonDetailHet'].forEach(function (k) { BASE[k] = 'appK_phasan'; });
Object.keys(SCR).filter(function (k) { return /^(appDetail|appTab|appYc|appSaoLoi|appLoaiKoRo|appKcThieuVb|appVcl|appNhacViec|appBenRong|appTao)/.test(k) && !BASE[k]; }).forEach(function (k) { BASE[k] = 'appK_khoikien'; });

/* v680: đưa màn mới vào nhóm Theo dõi vụ án, vụ việc theo thứ tự demo */
(function () { var g = GROUPS2.filter(function (x) { return x[0] === 'Theo dõi vụ án, vụ việc'; })[0]; if (!g) return;
  [['appK_khoikien', 'appK_viecdansu', 'appK_phasan', 'appK_khangcao', 'appK_gdt', 'appK_phanto', 'appSaoLoi', 'appLoaiKoRo', 'appKcThieuVb', 'appConfirmMore', 'ptDetailConfirm', 'applicationsLoading', 'applicationsErr'], ['appDetail', 'appDetailLoading', 'appDetailErr', 'appDetailNotFound', 'appDetailAccepted', 'appDetailThuLyHc', 'appDetailFee', 'appDetailFeeVo', 'appDetailFeeChuaTb', 'appDetailFeeLate', 'appBsHet', 'appBsDaNop', 'appVcl', 'appVclQua', 'appVclChan', 'appNhacViec', 'appDetailSignMinh', 'appDetailSign', 'appDetailSignToChuc', 'appDetailSignTai', 'appDetailSignLoi', 'appDetailSignReady', 'appDetailSignDong', 'appDetailSignDongLoi', 'vdsGui', 'vdsBs', 'vdsHet', 'vdsDaBs', 'psGui', 'psDaNhan', 'psChuyenDon', 'psLePhi', 'psLePhiHet', 'psDonDetail', 'psDaBs', 'psDonDetailHet', 'psDonDetailTraLai', 'psDaXemXet', 'psTraLaiHet', 'psChoRut', 'psThuLy', 'psKy', 'psKyDu', 'appDetailReturned', 'appBenRong', 'appDetailNdNhap', 'appDetailNdHc', 'appDetailNdFile', 'appDetailNdTai', 'appDetailNdRong', 'appDetailNdLoiDl', 'appDetailNdLoiXem', 'appDetailNdLoiTai', 'appTabTaiDs', 'appTabRongDs', 'appTabErrDs', 'appTaoMo', 'appTaoVuAn', 'appTaoKhoa', 'appDetailDaNop', 'appLaiSd', 'rdAgain', 'appTabTaiTl', 'appTabRongTl', 'appTabErrTl', 'appTabTaiVb', 'appTabRongVb', 'appTabErrVb', 'appTabTaiLs', 'appTabErrLs', 'appDetailNbv', 'appDetailReturnedNbv']].forEach(function (ds) { var truoc = null; ds.forEach(function (k) { var j = g[1].indexOf(k); if (j >= 0) { truoc = k; return; } var p = truoc ? g[1].indexOf(truoc) + 1 : g[1].length; g[1].splice(p, 0, k); truoc = k; }); });
})();

/* v705 (duyệt 01-12): đơn khiếu nại, tố cáo, kiến nghị đã ký số – nhóm màn, nền, luồng Quay lại / Tiếp theo giữa các bước chỉ xem */
(function () {
  ['khc', 'ktc', 'kpa'].forEach(function (k) {
    var ids = [1, 2, 3, 4, 5].map(function (n) { return k + n + 'Ky'; });
    GROUPS2.forEach(function (g) { var j = g[1].indexOf(k + '5'); if (j >= 0) g[1].splice.apply(g[1], [j + 1, 0].concat(ids)); });
    ids.forEach(function (id) { BASE[id] = BASE[k + '1'] || BASE[k + '5'] || 'home'; });
    R.unshift([k + '5Ky', '=Quay lại', 'replace:' + k + '4Ky'], [k + '4Ky', '=Quay lại', 'replace:' + k + '3Ky'], [k + '3Ky', '=Quay lại', 'replace:' + k + '2Ky'], [k + '2Ky', '=Quay lại', 'replace:' + k + '1Ky'],
      [k + '1Ky', '=Tiếp theo', 'replace:' + k + '2Ky'], [k + '2Ky', '=Tiếp theo', 'replace:' + k + '3Ky'], [k + '3Ky', '=Tiếp theo', 'replace:' + k + '4Ky'], [k + '4Ky', '=Tiếp theo', 'replace:' + k + '5Ky']);
  });
})();

/* ===== Giao nộp tài liệu, chứng cứ – màn trạng thái theo case F duyệt 03-12-2026 ===== */
function EviChan(p) {
  return h(Phone, { cls: 'ph-ok' }, h(Body, { cls: 'ph-ok-b' }, h('div', { className: 'ph-success' }, h('span', { className: 'ph-success-ico q2-chan-ico' }, h(T.Icon, { name: 'shield' })), h('h2', null, '[Tiêu đề màn chặn]')),
    h('div', { className: 'q2-chan', role: 'alert' }, h('p', null, p.t))),
    h('div', { className: 'ph-col ph-ok-foot' }, Btn('Chọn vụ án khác', 'primary', { 'data-pt-go': 'replace:evidence1' })));
}
(function () {
  var M = {
    evidence1Chon: ['Giao nộp – bước 1, đã chọn hồ sơ (thu gọn)', function () { return h(EviChon, { v0: 'a' }); }],
    evidence1Loi: ['Giao nộp – bước 1, bấm Tiếp theo khi chưa chọn hồ sơ', function () { return h(EviChon, { loi0: true }); }],
    evidence1Tim: ['Giao nộp – bước 1, tìm không có kết quả', function () { return h(EviChon, { q0: 'zzzz' }); }],
    evidence1Tim2: ['Giao nộp – bước 1, tìm theo mã', function () { return h(EviChon, { q0: '0018' }); }],
    evidence1Tai: ['Giao nộp – bước 1, đang tải danh sách vụ án', function () { return h(EviChon, { tt: 'tai' }); }],
    evidence1LoiTai: ['Giao nộp – bước 1, lỗi tải danh sách vụ án', function () { return h(EviChon, { tt: 'loi' }); }],
    evidence1Rong: ['Giao nộp – bước 1, chưa có vụ án được giao nộp', function () { return h(EviChon, { tt: 'rong' }); }],
    evidence2Tai: ['Giao nộp – bước 2, đang tải thông tin vụ án', function () { return h(EviTL, { tai: true }); }],
    evidence2Nhap: ['Giao nộp – bước 2, nạp lại bản nháp', function () { return h(EviTL, { nhap: true }); }],
    evidence2errDong: ['Giao nộp – bước 2, lỗi thiếu tên, loại tài liệu', function () { return h(EviTL, { err: 'dong' }); }],
    evidence2TepLoi: ['Giao nộp – bước 2, tệp sai định dạng', function () { return h(EviTL, { tepLoi: 'Định dạng không được hỗ trợ. Chỉ chấp nhận PDF, JPG, PNG, DOCX.' }); }],
    evidence3Tao: ['Giao nộp – bước 3, đang tạo biên bản', function () { return h(EviKy, { bb: 'tao' }); }],
    evidence3LoiTao: ['Giao nộp – bước 3, lỗi tạo biên bản', function () { return h(EviKy, { bb: 'loi' }); }],
    evidence3Qua: ['Giao nộp – bước 3, quá 19 tài liệu', function () { return h(EviKy, { bb: 'qua' }); }],
    evidence3DaKy: ['Giao nộp – bước 3, đã ký, chưa tích cam đoan', function () { return h(EviKy, { daKy: true }); }],
    evidence3Gui: ['Giao nộp – bước 3, đang gửi', function () { return h(EviKy, { daKy: true, cd0: true, gui: 'dang' }); }],
    evidence3GuiLoi: ['Giao nộp – bước 3, gửi lỗi', function () { return h(EviKy, { daKy: true, cd0: true, gui: 'loi' }); }],
    evidenceChan1: ['Giao nộp – chặn vụ án không thuộc người dùng', function () { return h(EviChan, { t: 'Vui lòng chọn đơn/vụ án thuộc danh sách của bạn.' }); }],
    evidenceChan2: ['Giao nộp – chặn vụ án không còn giai đoạn giải quyết', function () { return h(EviChan, { t: 'Vụ án DS-2026-0018 không ở trong giai đoạn giải quyết — không thể giao nộp tài liệu, chứng cứ.' }); }]
  };
  Object.keys(M).forEach(function (k) { SCR[k] = M[k]; BASE[k] = BASE[k] || (k.indexOf('evidence1') === 0 ? 'records' : 'evidence1'); });
  GROUPS2.forEach(function (g) { var j = g[1].indexOf('evidence2err'); if (j >= 0) g[1].splice.apply(g[1], [j + 1, 0].concat(Object.keys(M))); });
  SCR.evidence2err = ['Giao nộp – bước 2, Tiếp theo khi chưa có tài liệu', function () { return Evidence2(true); }];
  R.unshift(['evidence1|evidence1Chon|evidence1Loi|evidence2|evidence2Nhap|evidence2err|evidence2errDong|evidence2TepLoi|evidence3|evidence3DaKy', '=Lưu nháp', 'goSnack:caseDetailDon|Đã lưu nháp yêu cầu giao nộp.', '.tp-appbar']);
})();

/* v782: chạm tên tháng ở Lịch – bộ chọn tháng theo hệ điều hành (dev làm), prototype chỉ báo */
R.unshift(['*', 'chọn tháng khác', 'snack:Mở bộ chọn tháng của hệ điều hành trên máy.', '.tp-cal-head']);

/* 13-12 (v960): ô Khác ở lưới Trang chủ → Tất cả chức năng */
R.unshift(['home|homeAll|records', '=Khác', 'allFn', '.hm-rec-grid']);

/* 13-12 (v966): hộp Chọn vai trò xử lý tại chỗ */
LOCAL += ', .cvt-x, .cvt-on';

LOCAL += ', .hd-tra, .hd-sel .tp-select-btn, .hd-sel button, .hd-loc button';

/* 13-12 (v968): tab Dịch vụ tạm thêm chức năng */
R.unshift(['services2', 'Quản lý thời hạn', 'snack:Chức năng đang được phát triển', '.dvg'], ['services2', 'Tin tức', 'news', '.dvg'], ['services2', 'Trợ giúp pháp lý', 'aid', '.dvg'], ['services2', 'Tài liệu hướng dẫn sử dụng', 'guidesPortal', '.dvg'], ['services2', 'Kho dữ liệu điện tử', 'snack:Chức năng đang được phát triển', '.dvg'], ['services2', 'Hướng dẫn thủ tục', 'guidesProc', '.dvg']);

/* 13-12 (v969): Quản lý thời hạn */
LOCAL += ', .qlth-pill, .qlth-ad, .qlth-err button, .qlth-loc .ib-pl-it';
R.unshift(['services2', 'Quản lý thời hạn', 'qlth', '.dvg']);

/* 13-12 (v970): Tin tức */
LOCAL += ', .tin-pill, .tin-ap, .tin-c, .tin-mn-r, .tin-tl-r';

/* 13-12 (v971): Trợ giúp pháp lý */
LOCAL += ', .tg2-loc button, .tg2-nt button, .tg2-c button';

/* 13-12 (v972): Hướng dẫn sử dụng */
LOCAL += ', .hsd-vd, .hsd-x, .hsd-loc button';

/* 13-12 (v973): Kho dữ liệu điện tử */
LOCAL += ', .kdl-ph button';
R.unshift(['services2', 'Kho dữ liệu điện tử', 'kdl', '.dvg']);

/* 13-12 (v974): Kho dữ liệu điện tử sang Cá nhân */
R.unshift(['personal', 'Kho dữ liệu điện tử', 'kdl']);

/* v975 banner HDTT */
R.unshift(['*', '=Hướng dẫn thủ tục', 'guidesProc', '.tp-slide']);

/* 14-12: banner Trang chủ – nút "Nộp đơn ngay" đổi thành "Nộp đơn" */
R.unshift(['home|homeAll', '=Nộp đơn', function () { return laTC() ? 'draftNoRep' : 'draftAsk'; }, '.tp-slide']);

/* v1159 (22-12): khung xem prototype trên máy tính – điện thoại ở 90% (v1161), cửa sổ thấp thì thu thêm cho vừa chiều cao.
   Không áp cho bản cài trên điện thoại (prototype-app) và màn cảm ứng nhỏ. Địa chỉ có ?zoom=1 thì giữ 100% (dùng khi chụp ảnh). */
(function () {
  var app = !!document.querySelector('link[rel=manifest]'), nho = window.matchMedia('(pointer:coarse) and (max-width:480px)').matches;
  if (app || nho || /[?&]zoom=1(&|$)/.test(location.search)) return;
  var goc = document.documentElement, CAO = 956; /* 932 + viền 12 × 2 */
  function tinh() { window.__ptZoom = Math.max(.4, Math.min(.9, Math.floor((window.innerHeight - 44) / CAO * 1000) / 1000)); goc.style.setProperty('--pt-zoom', window.__ptZoom); }
  goc.classList.add('pt-xem'); tinh(); window.addEventListener('resize', tinh);
  /* các màn tính vị trí cuộn bằng getBoundingClientRect: trong khung thu nhỏ trả số đo theo tỷ lệ 100% để cuộn đúng chỗ */
  var g = Element.prototype.getBoundingClientRect;
  Element.prototype.getBoundingClientRect = function () { var r = g.call(this), z = window.__ptZoom; return this.closest('.pt-phone .ph') ? new DOMRect(r.x / z, r.y / z, r.width / z, r.height / z) : r; };
})();

/* ===== v1229 (24-12-2026) – Tiếp công dân (web /tiep-cong-dan, develop faabfe37): danh sách lịch hẹn, đăng ký 5 bước, kết quả, chi tiết, hủy, gửi lại – áp bản demo người dùng duyệt 23-12.
   Kiểm tra từng bước theo web quy-tac.ts: lỗi dưới ô, hiện sau khi bấm Tiếp theo, tự ẩn khi đã nhập đúng. Dữ liệu là ví dụ; dữ liệu hệ thống để [ngoặc vuông]. ===== */
(function () {
  function so(x) { return h('span', { className: 'tp-num' }, x); }
  function chuSo(e) { return e.target.value.replace(/\D/g, ''); }
  var NAY = new Date(2026, 10, 4), NAM = [2026, 2027]; /* "hôm nay" của dữ liệu mẫu; bảng chọn ngày có năm sau vì được đề nghị tới 90 ngày */
  var HT = ['Tiếp thường xuyên', 'Tiếp định kỳ của lãnh đạo', 'Tiếp đột xuất của lãnh đạo']; /* hệ thống tiếp nhận mới mở hình thức thứ ba */
  var TT = { cg: ['Chưa gửi', 'neutral'], cho: ['Chờ phê duyệt', 'warning'], duyet: ['Đã phê duyệt', 'success'], tc: ['Từ chối', 'danger'], tiep: ['Đã tiếp', 'neutral'], huy: ['Đã hủy', 'neutral'], qh: ['Quá hạn', 'danger'] };
  var TT_TU = ['cg', 'cho', 'duyet', 'tc', 'tiep', 'huy', 'qh'];
  var GO_CT = { cg: 'tcdCtChuaGui', cho: 'tcdCt', duyet: 'tcdCtDuyet', tc: 'tcdCtTuChoi', tiep: 'tcdCtDaTiep', huy: 'tcdCtDaHuy', qh: 'tcdCtQuaHan' };
  var TOA = [COURT1, 'Tòa án nhân dân khu vực 10 - Vĩnh Long'], TRU_SO = 'Trụ sở tiếp công dân TAND khu vực 1';
  var HO_SO = ['KN-2026-0012 - Khiếu nại về việc chậm trả kết quả cấp bản sao', 'KN-2026-0007 - [Tóm tắt nội dung khiếu nại]'];
  var ND = 'Tôi đã gửi khiếu nại KN-2026-0012 ngày 23-10-2026 về việc chậm trả kết quả cấp bản sao. Tôi đề nghị được gặp Lãnh đạo Tòa án để trình bày trực tiếp và nghe trả lời về thời gian trả kết quả.';
  var LY_DO_HUY = 'Tôi có việc đột xuất, không thể đến trong khoảng ngày đã đề nghị.';
  var TOI = { ten: ME_MAU.ten, so: ME_MAU.so, sdt: '0912345678', ngay: '12-08-1990', gtinh: 'Nam', dc: ['Thành phố Hà Nội', 'Phường Từ Liêm', 'Số 8 Phạm Hùng'] };
  var NG2 = { ten: 'Trần Thị C', so: '001190000003', sdt: '0987654321', ngay: '05-03-1992', gtinh: 'Nữ', dc: ['Thành phố Hà Nội', 'Phường Cầu Giấy', 'Số 12 Trần Thái Tông'] };
  var NGUQ = { ten: 'Phạm Thu Trang', so: '001195004321', sdt: '0903111222', ngay: '21-11-1985', gtinh: 'Nữ', loai: 'Luật sư', dc: ['Thành phố Hà Nội', 'Phường Hoàn Kiếm', 'Số 3 Hàng Bài'] };
  /* đổi Người đến tiếp thì nhập lại phần người (như web); ở đây nạp dữ liệu mẫu của từng trường hợp */
  var MAU_NG = { toi: { ai: 'toi', n: '', uqTen: '', uqSo: '', giay: [], ng: [TOI] }, uq: { ai: 'uq', n: '', uqTen: TOI.ten, uqSo: TOI.so, giay: ['giay-uy-quyen.pdf'], ng: [NGUQ] }, nhieu: { ai: 'nhieu', n: '12', uqTen: '', uqSo: '', giay: [], ng: [TOI, NG2] } };
  function mau(o) { return Object.assign({ toa: COURT1, tru: TRU_SO, vv: 'co', hs: HO_SO[0], tg: false, tu: '09-11-2026', den: '13-11-2026', nd: ND, don: ['don-de-nghi-tiep-cong-dan.pdf'], khac: [], bm: false }, MAU_NG.toi, o); }
  function cu(tu, den) { return mau({ vv: 'chua', hs: '', tu: tu, den: den, nd: 'Tôi đề nghị được gặp Lãnh đạo Tòa án để trình bày trực tiếp về việc chậm trả kết quả cấp bản sao.' }); }
  function dsMau() {
    return [
      { tt: 'cg', ma: null, ngay: '04-11-2026 08:20', lan: 1, don: mau() },
      { tt: 'cho', ma: 'DK-7', ngay: '03-11-2026 08:15', don: mau() },
      { tt: 'duyet', ma: 'DK-6', ngay: '28-10-2026 09:40', hen: '12-11-2026 09:00', don: mau(MAU_NG.uq) },
      { tt: 'tiep', ma: 'DK-5', ngay: '05-10-2026 10:20', hen: '15-10-2026 14:00', nguoiTiep: '[Họ tên người tiếp]', tgTiep: '15-10-2026 14:05 – 15-10-2026 14:40', don: cu('12-10-2026', '16-10-2026') },
      { tt: 'tc', ma: 'DK-4', ngay: '01-10-2026 15:10', lyDo: '[Lý do từ chối]', don: cu('05-10-2026', '09-10-2026') },
      { tt: 'huy', ma: 'DK-3', ngay: '14-09-2026 09:05', lyDo: LY_DO_HUY, don: cu('21-09-2026', '25-09-2026') }
    ];
  }
  var QH = { qh: 'Chưa được duyệt đến hết ngày đề nghị', qhKhongDen: 'Không đến', qhGui: 'Đã qua ngày đề nghị mà lịch chưa gửi được, bạn có thể đăng ký lịch mới', qhHen: 'Đã qua ngày hẹn, chưa có kết quả từ Tòa án' }; /* lý do quá hạn */
  function mauCt(k) { /* lịch mẫu của màn chi tiết khi mở thẳng: k = trạng thái, 'ro' = chưa rõ kết quả lần gửi trước */
    if (QH[k]) return Object.assign({ tt: 'qh', ma: 'DK-2', ngay: '01-09-2026 14:30', don: cu('07-09-2026', '11-09-2026'), lyDo: QH[k] }, k === 'qhGui' ? { ma: null } : k === 'qh' ? {} : { hen: '09-09-2026 09:00' });
    var x = dsMau().filter(function (y) { return y.tt === (k === 'ro' ? 'cg' : k); })[0]; x.ro = k === 'ro'; return x;
  }
  /* DON: đơn đang soạn, giữ giữa các bước khi bấm trong điện thoại; mở thẳng một bước (ô Đi tới màn, tải lại trang) thì nạp lại dữ liệu mẫu */
  var DS = dsMau(), DON = mau(), GIU = false, BUOC_LOI = 0, XEM = null, KQ = null, SUA = null; /* SUA: lịch chưa gửi đang sửa */
  document.addEventListener('click', function (e) { GIU = !!(e.target.closest && e.target.closest('.pt-stage .pt-phone')); }, true);
  function useDon(o) {
    var t = React.useState(function () { if (!GIU) DON = mau(o); return 0; });
    return function (x) { DON = Object.assign({}, DON, x); t[1](function (n) { return n + 1; }); };
  }
  function tenLich(ma) { return ma ? h(F, null, 'Lịch hẹn ', so(ma)) : 'Lịch hẹn chưa gửi'; }
  function maMoi() { return 'DK-' + (1 + Math.max.apply(null, DS.map(function (x) { return x.ma ? +x.ma.slice(3) : 0; }))); }
  function daNhan(x) { x.ma = maMoi(); x.tt = 'cho'; x.ro = false; }

  /* ---------- kiểm tra (web quy-tac.ts) ---------- */
  function coLoi(e) { return Object.keys(e).some(function (k) { return !!e[k]; }); }
  var SO_GT = /^(\d{9}|\d{12})$/, SAI_SO = 'Số CCCD phải gồm 9 hoặc 12 chữ số';
  function loiNguoi(v, uq) {
    return { ten: v.ten.trim() ? '' : 'Nhập họ và tên', so: SO_GT.test(v.so) ? '' : SAI_SO, sdt: v.sdt ? '' : 'Nhập số điện thoại', ngay: v.ngay ? '' : 'Nhập ngày sinh', gtinh: v.gtinh ? '' : 'Chọn giới tính',
      loai: uq && !v.loai ? 'Chọn loại người được ủy quyền' : '', xa: v.dc[1] ? '' : 'Chọn xã/phường nơi ở hiện tại', ct: v.dc[2].trim() ? '' : 'Nhập địa chỉ chi tiết' };
  }
  var KIEM = {
    1: function (d) { return { toa: d.toa ? '' : 'Chọn Tòa án tiếp công dân', tru: d.tru ? '' : 'Chọn trụ sở tiếp', vv: d.vv ? '' : 'Cho biết vụ việc đã có hồ sơ khiếu nại hay chưa', hs: d.vv === 'co' && !d.hs ? 'Chọn hồ sơ khiếu nại của bạn' : '' }; },
    2: function (d) { /* tu, den: ô cần tô đỏ; chung, han: câu lỗi */
      var t = tlNgay(d.tu), n = tlNgay(d.den), nghi = function (x) { return x.getDay() === 0 || x.getDay() === 6; }, e = { chung: '', han: '', tu: false, den: false };
      if (!t || !n) { e.chung = 'Nhập khoảng ngày đề nghị'; e.tu = !t; e.den = !n; }
      else if (t > n) { e.chung = 'Ngày bắt đầu không được sau ngày kết thúc'; e.tu = true; }
      else if (t < NAY) { e.chung = 'Ngày đề nghị phải từ hôm nay trở đi'; e.tu = true; }
      else {
        if (nghi(t) || nghi(n)) { e.chung = 'Ngày bắt đầu và ngày kết thúc phải là ngày làm việc (thứ Hai đến thứ Sáu), không rơi vào ngày nghỉ lễ'; e.tu = nghi(t); e.den = nghi(n); }
        if (n > new Date(NAY.getFullYear(), NAY.getMonth(), NAY.getDate() + 90)) { e.han = 'Không quá 90 ngày kể từ hôm nay'; e.den = true; }
      }
      return e;
    },
    3: function (d) {
      var uq = d.ai === 'uq';
      return { n: d.ai === 'nhieu' && !(+d.n >= 5 && +d.n <= 50) ? 'Tổng số người cùng nội dung phải từ 5 đến 50' : '', uqTen: uq && !d.uqTen.trim() ? 'Nhập họ và tên người ủy quyền' : '', uqSo: uq && !SO_GT.test(d.uqSo) ? SAI_SO : '', giay: uq && !d.giay.length ? 'Đính kèm giấy ủy quyền' : '' };
    },
    4: function (d) { return { nd: d.nd.trim() ? '' : 'Nhập nội dung trình bày', don: d.don.length ? '' : 'Đính kèm ít nhất một tệp đơn' }; }
  };
  function Loi(m) { return m ? h('p', { className: 'tcd-loi', role: 'alert' }, m) : null; }

  /* ---------- hộp giữa màn; hủy lịch, gửi lại ở chi tiết lịch hẹn ---------- */
  function TcdHop(o, body) {
    return h('div', { className: 'tp-dlg-wrap tp-dlg-inline qd-dlg tcd-dlg' }, h('div', { className: 'ph-scrim', onClick: o.dong }),
      h('div', { className: 'tp-dlg tp-dlg-center', role: 'dialog', 'aria-modal': 'true', 'aria-label': o.t },
        h('div', { className: 'tp-dlg-head' }, h('h3', null, o.t), h('button', { type: 'button', className: 'tp-icon-btn', 'aria-label': 'Đóng', onClick: o.dong }, h(T.Icon, { name: 'x' }))),
        h('p', { className: 'tp-dlg-desc' }, o.d), body ? h('div', { className: 'tp-dlg-body' }, body) : null, h('div', { className: 'tp-dlg-foot' }, o.nut)));
  }
  function nutHop(t, dang, khoa, bam, phu) { return h(T.Button, { variant: phu ? 'tonal' : 'primary', className: 'pt-chk', loading: dang, disabled: khoa, onClick: dang || khoa ? undefined : bam }, t); }
  function TcdHuy(p) {
    var l = React.useState(p.v || ''), e = React.useState(false), trong = !l[0].trim(), dong = p.dang ? undefined : p.dong;
    return TcdHop({ t: 'Hủy lịch hẹn ' + p.ma, d: 'Yêu cầu hủy sẽ được gửi tới Tòa án.', dong: dong,
      nut: h(F, null, nutHop('Đóng', false, !!p.dang, dong, true), nutHop('Xác nhận hủy', !!p.dang, false, function () { if (trong) e[1](true); else p.xong(l[0].trim()); })) },
      Tf('Lý do hủy', { required: true, multiline: true, rows: 5, maxLength: 2000, showCount: true, value: l[0], error: e[0] && trong ? 'Vui lòng nhập lý do hủy.' : undefined, onChange: function (x) { l[1](x.target.value); } }));
  }
  function useViec(san) {
    var hop = React.useState(san || null), dang = React.useState(null), hen = React.useRef(0);
    React.useEffect(function () { return function () { clearTimeout(hen.current); }; }, []);
    function chay(k, viec, bao) { dang[1](k); hen.current = setTimeout(function () { viec(); dang[1](null); hop[1](null); window.__ptSnack(bao); }, 900); }
    var dong = function () { hop[1](null); }, o = hop[0], d = dang[0], DA_GUI = 'Đã gửi đăng ký tiếp công dân';
    return {
      dang: d, huy: function (x) { hop[1]({ k: 'huy', x: x }); },
      gui: function (x) { if (d) return; if (x.ro) hop[1]({ k: 'ro', x: x }); else chay(x, function () { daNhan(x); }, DA_GUI); },
      ve: function (host) {
        if (!o || !host) return null;
        return ReactDOM.createPortal(o.k === 'huy' ? h(TcdHuy, { ma: o.x.ma, v: o.v, dang: d, dong: dong, xong: function (ly) { chay('huy', function () { o.x.tt = 'huy'; o.x.lyDo = ly; }, 'Đã hủy lịch hẹn.'); } })
          : TcdHop({ t: 'Chưa rõ kết quả lần gửi trước', d: 'Lần gửi trước chưa rõ kết quả. Hãy kiểm tra lại trước khi gửi lại', dong: d ? undefined : dong,
            nut: h(F, null, nutHop('Vẫn gửi lại', d === 'gui', !!d && d !== 'gui', function () { chay('gui', function () { daNhan(o.x); }, DA_GUI); }, true),
              nutHop('Kiểm tra lại', d === 'kt', !!d && d !== 'kt', function () { chay('kt', function () { o.x.ro = false; }, 'Hệ thống tiếp nhận chưa có yêu cầu này, bạn có thể gửi lại'); })) }), host);
      }
    };
  }

  /* ---------- danh sách ---------- */
  function TcdCard(p) {
    var x = p.x;
    return h('li', { className: 'qd-c qc' },
      h('button', { type: 'button', className: 'ph-mail2-hit', 'aria-label': 'Xem lịch hẹn ' + (x.ma || 'chưa gửi'), 'data-pt-go': GO_CT[x.tt], onClickCapture: function () { XEM = x; } }),
      dsTop(TT[x.tt]),
      h('div', { className: 'qc-th' }, h('b', { className: 'qc-t' }, tenLich(x.ma))),
      dsRows([['Hình thức tiếp', HT[2]], x.hen ? ['Ngày hẹn', h(F, null, so(x.hen), ' · Chính thức')] : ['Ngày đăng ký', so(x.ngay.slice(0, 10))]]));
  }
  var LOC0 = { tt: '', ht: '', tu: '', den: '' };
  function TcdLoc(p) {
    var l = React.useState(p.v), v = l[0], dat = function (k) { return function (x) { var n = Object.assign({}, v); n[k] = x; l[1](n); }; }, tu = tlNgay(v.tu), den = tlNgay(v.den), sai = tu && den && tu > den;
    var dem = function (t) { return p.ds.filter(function (x) { return !t || x.tt === t; }).length; };
    return h(LvSheet, { host: p.host, title: 'Bộ lọc', onClose: p.onClose,
      foot: h(F, null, h(T.Button, { variant: 'secondary', onClick: function () { l[1](LOC0); } }, 'Nhập lại'), h(T.Button, { disabled: !!sai, onClick: function () { p.onOk(v); } }, 'Áp dụng')) },
      h('div', { className: 'ib-loc' },
        h(IbPick, { host: p.host, label: 'Trạng thái', v: v.tt, onPick: dat('tt'), items: [''].concat(TT_TU).map(function (t) { return { id: t, name: t ? TT[t][0] : 'Tất cả', n: dem(t) }; }) }),
        h(IbPick, { host: p.host, label: 'Hình thức tiếp', v: v.ht, onPick: dat('ht'), items: [{ id: '', name: 'Tất cả' }].concat(HT.map(function (t) { return { id: t, name: t }; })) }),
        h('div', { className: 'ib-loc-2' }, h(NgayChonO, { label: 'Từ ngày', v: v.tu, nam: NAM, onDoi: dat('tu') }), h(NgayChonO, { label: 'Đến ngày', v: v.den, nam: NAM, onDoi: dat('den') })),
        sai ? h('p', { className: 'q2-err', role: 'alert' }, h(T.Icon, { name: 'alert' }), '“Từ ngày” không được sau “Đến ngày”.') : null));
  }
  function Tcd(p) {
    React.useState(function () { DON = mau(); SUA = null; }); /* vào danh sách: lần đăng ký sau bắt đầu từ dữ liệu mẫu */
    var q = React.useState(''), lo = React.useState(LOC0), mo = React.useState(!!p.moLoc), anchor = React.useRef(null), host = useHost(anchor);
    var ve = function (x) { return DsShell('Lịch tiếp công dân của tôi', x, 'Đăng ký tiếp công dân', 'tcd1'); };
    if (p.tai) return ve(h(TlTrang, { spin: true, text: 'Đang tải danh sách lịch hẹn…' }));
    if (p.loi) return ve(h(TlTrang, { loi: 1, title: 'Không tải được danh sách lịch hẹn.', text: 'Mã lỗi: [mã lỗi]', btns: h(T.Button, { variant: 'secondary', size: 'sm', icon: 'swap', 'data-pt-go': 'replace:tcd' }, 'Thử lại') }));
    if (p.dong) return ve(h(TlTrang, { icon: 'info', title: 'Chức năng tiếp công dân chưa được mở', text: 'Hệ thống đang chờ kết nối với hệ thống tiếp công dân. Vui lòng quay lại sau.', btns: h(T.Button, { size: 'sm', icon: 'plus', 'data-pt-go': 'tcd1' }, 'Đăng ký tiếp công dân') }));
    if (p.rong) return ve(KhoiRong());
    var v = lo[0], n = Object.keys(v).filter(function (k) { return v[k]; }).length, kq = khongDau(q[0].trim()), tu = tlNgay(v.tu), den = tlNgay(v.den);
    var ds = DS.filter(function (x) { var g = tlNgay((x.hen || x.ngay).slice(0, 10)); /* lọc theo ngày hẹn, chưa có thì ngày đăng ký */
      return (!v.tt || x.tt === v.tt) && (!v.ht || v.ht === HT[2]) && (!tu || g >= tu) && (!den || g <= den) && (!kq || khongDau(x.ma || '').indexOf(kq) >= 0); });
    return ve(h(F, null, h('span', { ref: anchor, hidden: true }),
      h('div', { className: 'nv-stick qd-stick' }, h('div', { className: 'ph-ibar tl-ibar' },
        h('div', { className: 'fx-search' }, Tf('Tìm theo mã đăng ký', { icon: 'search', placeholder: 'Tìm theo mã đăng ký', value: q[0], onChange: function (e) { q[1](e.target.value); }, onClear: function () { q[1](''); } })),
        h('button', { type: 'button', className: 'sf-pill', 'aria-haspopup': 'dialog', onClick: function () { mo[1](true); } }, h(T.Icon, { name: 'filter' }), 'Bộ lọc', n ? h('span', { className: 'sf-badge tp-num' }, n) : null))),
      ds.length ? h('ul', { className: 'qd-list' }, ds.map(function (x, i) { return h(TcdCard, { key: x.ngay + i, x: x }); })) : KhoiRong(),
      mo[0] && host ? h(TcdLoc, { host: host, ds: DS, v: v, onClose: function () { mo[1](false); }, onOk: function (x) { lo[1](x); mo[1](false); } }) : null));
  }

  /* ---------- đăng ký: 5 bước ---------- */
  var BUOC = ['Nơi tiếp và vụ việc', 'Hình thức tiếp', 'Người đến tiếp', 'Nội dung và tài liệu', 'Xem lại và gửi'];
  function goc(p) { return p.sua ? 'tcdSua' : 'tcd'; } /* mã màn các bước: đăng ký mới hoặc sửa lịch chưa gửi */
  function TcdWz(n, body, nut, sua) { return Wz({ title: sua ? 'Sửa lịch chưa gửi' : 'Đăng ký tiếp công dân', steps: BUOC, n: n, save: false, body: body, last: nut }); }
  function useBuoc(n, p) { /* e: câu lỗi đang hiện; ve: khung bước có nút Tiếp theo tự kiểm tra */
    var dat = useDon(p.o), kt = React.useState(function () { var co = BUOC_LOI === n; if (co) BUOC_LOI = 0; return co; }), loi = KIEM[n](DON);
    function khung(than) { /* than: một hoặc nhiều khối trắng */
      return TcdWz(n, than, Btn(h(F, null, 'Tiếp theo', h(T.Icon, { name: 'chevronRight' })), 'primary',
        coLoi(loi) ? { className: 'pt-chk', onClick: function (x) { var ph = x.currentTarget.closest('.ph'); [].forEach.call(ph.querySelectorAll('.tp-sec-card button[aria-expanded="false"]'), function (y) { y.click(); }); kt[1](true); ktCuon(ph); } } : { 'data-pt-go': goc(p) + (n + 1) }), p.sua);
    }
    return { dat: dat, e: kt[0] ? loi : {}, khung: khung, ve: function () { return khung(kcKhoi(BUOC[n - 1], h.apply(null, [F, null].concat([].slice.call(arguments))))); } };
  }
  function Nhom(t, x, loi) { return h('div', { className: 'tcd-nhom' + (loi ? ' ph-loi' : '') }, h('span', { 'aria-hidden': 'true' }, Lbl(t, true)), x, Loi(loi)); }

  function TcdVv(p) { /* các lựa chọn trong một khung, nút chọn tròn; items: [khóa, tên, mô tả] */
    return h('ul', { className: 'tcd-vv', role: 'radiogroup', 'aria-label': p.label }, p.items.map(function (x) {
      var on = p.v === x[0];
      return h('li', { key: x[0], className: on ? 'tcd-vv-on' : '' }, h('label', null, h('span', { className: 'ph-radio' }, h('input', { type: 'radio', name: p.name, checked: on, onChange: function () { p.onPick(x[0]); } }), h('span', { className: 'ph-radio-dot', 'aria-hidden': 'true' })),
        h('span', { className: 'tcd-vv-t' }, h('b', null, x[1]), h('small', null, x[2]))));
    }));
  }
  function Tcd1(p) {
    var b = useBuoc(1, p), d = DON, e = b.e, dat = b.dat;
    var phu = d.vv === 'co' ? h(TlSel, { label: 'Hồ sơ khiếu nại của tôi', req: true, ph: 'Chọn hồ sơ', v: d.hs, err: e.hs, opts: HO_SO, onChange: function (x) { dat({ hs: x }); } })
      : d.vv === 'chua' ? h(T.Checkbox, { label: 'Tôi đã từng gửi đơn về việc này (kể cả đơn giấy chưa có mã hồ sơ).', checked: d.tg, onChange: function (x) { dat({ tg: x.target.checked }); } }) : null;
    return b.ve(
      h(TlSel, { label: 'Tòa án tiếp công dân', req: true, search: true, ph: 'Chọn Tòa án', title: 'Chọn Tòa án tiếp công dân', v: d.toa, err: e.toa, opts: TOA, onChange: function (x) { if (x !== d.toa) dat({ toa: x, tru: '' }); } }),
      h('div', { className: 'tcd-nhom' }, h(TlSel, { label: 'Trụ sở tiếp dân', req: true, ph: d.toa ? 'Chọn trụ sở' : 'Chọn Tòa án trước', disabled: !d.toa, v: d.tru, err: e.tru, opts: [d.toa === COURT1 ? TRU_SO : '[Tên trụ sở tiếp dân]'], onChange: function (x) { dat({ tru: x }); } })),
      Nhom('Vụ việc của bạn', h(TcdVv, { label: 'Vụ việc của bạn', name: 'tcd-vv', items: [['co', 'Đã có hồ sơ khiếu nại trên Cổng', 'Chọn hồ sơ khiếu nại của bạn'], ['chua', 'Chưa có hồ sơ khiếu nại', 'Trình bày trực tiếp khi được tiếp']], v: d.vv, onPick: function (x) { if (x !== d.vv) dat({ vv: x, hs: '', tg: false }); } }), e.vv),
      phu);
  }

  function Tcd2(p) {
    var b = useBuoc(2, p), d = DON, e = b.e;
    return b.ve(
      Nhom('Hình thức tiếp', h('ul', { className: 'tcd-vv tcd-ht', role: 'radiogroup', 'aria-label': 'Hình thức tiếp' }, HT.map(function (t, i) {
        var khoa = i < 2;
        return h('li', { key: t, className: khoa ? 'tcd-ht-khoa' : 'tcd-vv-on' }, h('label', null,
          h('span', { className: 'ph-radio' + (khoa ? ' ph-radio-off' : '') }, h('input', { type: 'radio', name: 'tcd-ht', checked: !khoa, disabled: khoa, readOnly: true }), h('span', { className: 'ph-radio-dot', 'aria-hidden': 'true' })),
          h('span', { className: 'tcd-vv-t' }, h('b', null, t)), khoa ? h('em', null, 'Chưa mở') : null));
      }))),
      h('div', { className: 'tcd-ngay' }, h('div', { className: 'fx-2' },
        h(NgayChonO, { label: 'Từ ngày', required: true, v: d.tu, nam: NAM, vien: e.tu, onDoi: function (x) { b.dat({ tu: x }); } }), h(NgayChonO, { label: 'Đến ngày', required: true, v: d.den, nam: NAM, vien: e.den, onDoi: function (x) { b.dat({ den: x }); } })),
        Loi(e.chung), Loi(e.han),
        NoteBox(h('p', null, 'Ngày giờ tiếp chính thức do Lãnh đạo Tòa án ấn định khi phê duyệt. Ngày bắt đầu và kết thúc phải là ngày làm việc (thứ Hai đến thứ Sáu), không rơi vào ngày nghỉ lễ, và không quá 90 ngày kể từ hôm nay.'))));
  }

  /* bảng từ đáy nhập một người: Xác nhận mới ghi vào danh sách */
  function TcdNguoi(p) {
    var s = React.useState(function () { return Object.assign({ ten: '', so: '', sdt: '', ngay: '', gtinh: '', loai: '', dc: ['', '', ''] }, p.v); }), v = s[0], kt = React.useState(false), nm = React.useRef('tcd-gt' + Math.random()), than = React.useRef(null);
    var loi = loiNguoi(v, p.uq), e = kt[0] ? loi : {}, dat = function (k, x) { s[1](function (c) { var n = Object.assign({}, c); n[k] = x; return n; }); };
    function xong() {
      if (!coLoi(loi)) { p.xong(v); return; }
      kt[1](true);
      setTimeout(function () { var b = than.current, x = b && b.querySelector('.tp-field-error, .tp-select-error, .ph-loi'); if (x) b.scrollTop += x.getBoundingClientRect().top - b.getBoundingClientRect().top - 24; }, 30);
    }
    return h('div', { className: 'tp-dlg-wrap tp-dlg-inline ph-co-sheet bs-nhap' }, h('div', { className: 'ph-scrim', onClick: p.dong }),
      h('div', { className: 'tp-dlg tp-dlg-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': p.t },
        h('div', { className: 'tp-dlg-head' }, h('h3', null, p.t), h('button', { type: 'button', className: 'tp-icon-btn', 'aria-label': 'Đóng', onClick: p.dong }, h(T.Icon, { name: 'x' }))),
        h('div', { className: 'tp-dlg-body', ref: than },
          Tf('Họ và tên', { required: true, value: v.ten, error: e.ten, onChange: function (x) { dat('ten', x.target.value); } }),
          h('div', { className: 'tcd-nhom tcd-hai' }, Two(Tf('Số CCCD', { required: true, inputMode: 'numeric', maxLength: 12, value: v.so, error: e.so, onChange: function (x) { dat('so', chuSo(x)); } }),
            Tf('Số điện thoại', { required: true, type: 'tel', maxLength: 15, value: v.sdt, error: e.sdt, onChange: function (x) { dat('sdt', chuSo(x)); } })), Loi(e.so), Loi(e.sdt)),
          h('div', { className: 'tcd-nhom tcd-ns' }, Two(h(NgayChonO, { label: 'Ngày sinh', required: true, v: v.ngay, maxNay: true, vien: !!e.ngay, onDoi: function (x) { dat('ngay', x); } }),
          h('div', { className: 'ph-gender-f' + (e.gtinh ? ' ph-loi' : '') }, Lbl('Giới tính', true), h('div', { className: 'ph-gender', role: 'radiogroup', 'aria-label': 'Giới tính' }, ['Nam', 'Nữ', 'Khác'].map(function (g) { return h(Radio, { key: g, name: nm.current, label: g, checked: v.gtinh === g, onChange: function () { dat('gtinh', g); } }); })))), Loi(e.ngay), Loi(e.gtinh)),
          p.uq ? h(TlSel, { label: 'Loại người được ủy quyền', req: true, v: v.loai, err: e.loai, opts: ['Luật sư', 'Trợ giúp viên pháp lý', 'Khác'], onChange: function (x) { dat('loai', x); } }) : null,
          AddrG('Nơi ở hiện tại', true, 'short', v.dc, false, { chon: true, loi: kt[0] ? ['', e.xa, e.ct] : null, onDoi: function (x) { dat('dc', x); } })),
        h('div', { className: 'tp-dlg-foot' }, h(T.Button, { block: true, className: 'pt-chk', onClick: xong }, 'Xác nhận'))));
  }
  function TcdDs(p) {
    var bs = React.useState(p.mo && !GIU ? 0 : null), cf = React.useState(null), anchor = React.useRef(null), host = useHost(anchor), ds = DON.ng, n = ds.length, i = bs[0];
    var nhan = function (k) { return p.goi + (n > 1 || k >= n ? ' ' + (k + 1) : ''); }, dong = function () { bs[1](null); cf[1](null); };
    function luu(a) { p.dat({ ng: a }); dong(); }
    return h(F, null, h('span', { ref: anchor, hidden: true }),
      p.max && n < p.max ? DsThem(0, ThemNut(p.them, function () { bs[1](n); })) : null,
      ds.map(function (x, k) {
        return h(Sum, { key: k, open: false, cuon: false, tgIcon: 'chevronDown', onTap: function () { bs[1](k); }, lbl: nhan(k), ten: nhan(k), tag: p.uq ? x.loai : null, onDel: n > 1 ? function () { cf[1](k); } : null,
          the: function () { return { lbl: p.uq ? x.ten || nhan(k) : nhan(k), ten: p.uq ? '' : x.ten, so: x.so, dc: [x.dc[2], x.dc[1], x.dc[0]].filter(Boolean).join(', ') }; } });
      }),
      i != null && host ? ReactDOM.createPortal(h(TcdNguoi, { key: i, t: nhan(i), v: ds[i], uq: p.uq, dong: dong, xong: function (v) { var a = ds.slice(); a[i] = v; luu(a); } }), host) : null,
      cf[0] != null && host ? ReactDOM.createPortal(h(ConfirmDel, { title: 'Xóa ' + thuongDau(p.goi) + '?', desc: nhan(cf[0]) + ' sẽ bị xóa khỏi danh sách.', onNo: dong, onYes: function () { luu(ds.filter(function (y, k) { return k !== cf[0]; })); } }), host) : null);
  }
  /* khung tệp không có Kho: nhãn + số tệp cùng hàng, thẻ tệp có nút bỏ, hàng chọn tệp; tệp sai định dạng, quá dung lượng báo dưới khung (web chon-tep.tsx) */
  var DUOI = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png'];
  function TcdTep(p) {
    var dang = React.useState(false), sai = React.useState([]), ref = React.useRef(p), hen = React.useRef(0), o = React.useRef(null), tep = p.tep, mot = p.max === 1; ref.current = p;
    React.useEffect(function () { return function () { clearTimeout(hen.current); }; }, []);
    function chon(e) {
      var fs = [].slice.call(e.target.files || []).slice(0, mot ? 1 : p.max - tep.length), moi = [], l = []; e.target.value = '';
      fs.forEach(function (f) { if (DUOI.indexOf(f.name.split('.').pop().toLowerCase()) < 0) l.push(f.name + ': chỉ nhận tệp PDF, DOC, DOCX, JPG, JPEG, PNG'); else if (f.size > 10 * 1024 * 1024) l.push(f.name + ': tối đa 10 MB mỗi tệp'); else moi.push(f.name); });
      sai[1](l); if (!moi.length) return;
      dang[1](true); hen.current = setTimeout(function () { dang[1](false); ref.current.onDoi(mot ? moi : ref.current.tep.concat(moi)); }, 700);
    }
    return h('div', { className: 'tp-upload-list tcd-nhom tcd-tep' + (p.loi || sai[0].length ? ' ph-loi' : '') },
      h('div', { className: 'tcd-tep-h' }, Lbl(p.nhan), mot ? h('span') : h('span', { className: 'tp-num' }, tep.length + ' / ' + p.max + ' tệp')),
      tep.length ? h('ul', { className: 'tp-files' }, tep.map(function (f, i) {
        return h('li', { key: f + i, className: 'tp-file pt-chk' }, h('span', { className: 'tp-file-type', 'aria-hidden': 'true' }, f.split('.').pop().toUpperCase()), h('span', { className: 'tp-file-text' }, h('span', { className: 'tp-file-name' }, f), mot && dang[0] ? h('span', { className: 'tp-file-meta' }, 'Đang tải tệp lên…') : null),
          mot && dang[0] ? h('span', { className: 'tp-spinner', 'aria-hidden': 'true' }) : null,
          mot && !dang[0] ? h(F, null, h('input', { ref: o, type: 'file', hidden: true, accept: '.' + DUOI.join(',.'), onChange: chon }), h(NguonMenu, { label: 'Thay tệp', onDev: function () { o.current.click(); } })) : null,
          mot && dang[0] ? null : h('button', { type: 'button', className: 'dm-del', 'aria-label': 'Bỏ tệp ' + f, onClick: function () { p.onDoi(tep.filter(function (y, j) { return j !== i; })); } }, h(T.Icon, { name: 'trash' })));
      })) : null,
      tep.length < p.max ? h('div', { className: 'tp-upload-row' }, h('span', { className: 'tp-upload-ico' }, h(T.Icon, { name: 'upload' })), h('span', { className: 'tp-upload-row-text' }, h('span', null, dang[0] ? 'Đang tải tệp lên…' : 'Chọn tệp từ máy')),
        h('label', { className: 'tp-upload-add' }, h('input', { type: 'file', className: 'tp-file-input', accept: '.' + DUOI.join(',.'), multiple: !mot, disabled: dang[0], onChange: chon }), h('span', { className: 'tp-sr' }, p.nhan), dang[0] ? h('span', { className: 'tp-spinner', 'aria-hidden': 'true' }) : h(T.Icon, { name: 'plus' }))) : null,
      sai[0].map(function (x) { return h(F, { key: x }, Loi(x)); }), Loi(p.loi));
  }
  function Tcd3(p) {
    var b = useBuoc(3, p), d = DON, e = b.e, dat = b.dat, uq = d.ai === 'uq', nhieu = d.ai === 'nhieu';
    return b.khung(h(F, null, kcKhoi(BUOC[2], h(F, null,
      Nhom('Người đến tiếp', h(TcdVv, { label: 'Người đến tiếp', name: 'tcd-ai', items: [['toi', 'Tôi tự đến', 'Bạn trực tiếp trình bày'], ['uq', 'Người được ủy quyền', 'Cần giấy ủy quyền'], ['nhieu', 'Nhiều người cùng nội dung', 'Cử tối đa 5 người đại diện']], v: d.ai, onPick: function (x) { if (x !== d.ai) dat(MAU_NG[x]); } })),
      nhieu ? Tf('Tổng số người cùng nội dung', { required: true, inputMode: 'numeric', maxLength: 2, value: d.n, help: 'Từ 5 đến 50 người', error: e.n, onChange: function (x) { dat({ n: chuSo(x) }); } }) : null)),
      uq ? FCard('Người ủy quyền', h(F, null, Tf('Họ và tên người ủy quyền', { required: true, value: d.uqTen, error: e.uqTen, onChange: function (x) { dat({ uqTen: x.target.value }); } }),
        Tf('Số CCCD người ủy quyền', { required: true, inputMode: 'numeric', maxLength: 12, value: d.uqSo, error: e.uqSo, onChange: function (x) { dat({ uqSo: chuSo(x) }); } }),
        h(TcdTep, { nhan: 'Giấy ủy quyền (bắt buộc)', max: 1, tep: d.giay, loi: e.giay, onDoi: function (x) { dat({ giay: x }); } })), true) : null,
      FCard(uq ? 'Người được ủy quyền đến buổi tiếp' : nhieu ? 'Danh sách người đại diện' : 'Danh sách người đến tiếp',
        h(TcdDs, Object.assign({ key: d.ai, dat: dat, mo: p.mo }, uq ? { goi: 'Người được ủy quyền đến buổi tiếp', uq: true } : nhieu ? { goi: 'Người đại diện', them: 'Thêm người đại diện', max: 5 } : { goi: 'Người đến tiếp', them: 'Thêm người đến tiếp', max: 4 })), true)));
  }

  function KV(r) { return h('div', { className: 'ph-rv2-b tcd-kv' }, RvKV(r)); }
  function Tcd4(p) {
    var b = useBuoc(4, p), d = DON, e = b.e, dat = b.dat;
    return b.khung(h(F, null,
      FCard('Người đăng ký', KV([['Họ và tên', TOI.ten], ['Số CCCD', so(TOI.so)]]), true),
      kcKhoi('Nội dung và tài liệu', h(F, null, n7Tf('Nội dung trình bày', [d.nd, function (x) { dat({ nd: x }); }], { required: true, rows: 6, max: 2000, maxLength: 2000, error: e.nd }),
      h(TcdTep, { nhan: 'Đơn đề nghị (bắt buộc ít nhất một tệp)', max: 5, tep: d.don, loi: e.don, onDoi: function (x) { dat({ don: x }); } }),
      h(TcdTep, { nhan: 'Tài liệu kèm theo (nếu có)', max: 5, tep: d.khac, onDoi: function (x) { dat({ khac: x }); } }))),
      kcKhoi('Giữ bí mật danh tính', h(T.Checkbox, { label: 'Tôi yêu cầu giữ bí mật danh tính.', checked: d.bm, onChange: function (x) { dat({ bm: x.target.checked }); } }))));
  }

  function vuViec(d) { return d.vv === 'co' ? h(F, null, 'Hồ sơ ', so(d.hs.split(' - ')[0])) : 'Chưa có hồ sơ khiếu nại' + (d.tg ? ' · đã từng gửi đơn' : ''); }
  function Tcd5(p) {
    useDon(); var d = DON, dang = React.useState(false), hen = React.useRef(0);
    React.useEffect(function () { return function () { clearTimeout(hen.current); }; }, []);
    function gui() {
      var b = [1, 2, 3, 4].filter(function (n) { return coLoi(KIEM[n](DON)); })[0];
      if (b) { BUOC_LOI = b; window.__ptGo('backTo:' + goc(p) + b); return; } /* như web: quay về bước đầu tiên còn lỗi */
      dang[1](true); hen.current = setTimeout(function () { if (p.sua && SUA) { KQ = SUA; KQ.don = DON; SUA = null; } else { KQ = { ngay: '04-11-2026 08:30', don: DON }; if (!p.sua) DS.unshift(KQ); } daNhan(KQ); window.__ptGo('replace:tcdOk'); }, 900);
    }
    return TcdWz(5, kcKhoi(BUOC[4], KV([['Tòa án / trụ sở', h(F, null, d.toa, ' · ', h('span', { className: 'tcd-lien' }, d.tru))], ['Vụ việc', vuViec(d)], ['Hình thức tiếp', HT[2]], ['Khoảng ngày đề nghị', so(d.tu + ' – ' + d.den)],
        ['Người đến tiếp', d.ai === 'toi' ? 'Tôi tự đến' : d.ai === 'uq' ? 'Người được ủy quyền' : d.n + ' người · ' + d.ng.length + ' người đại diện'], ['Người đăng ký', TOI.ten], ['Nội dung', d.nd], ['Tài liệu', d.don.length + d.khac.length + d.giay.length + ' tệp'], ['Giữ bí mật danh tính', d.bm ? 'Có' : 'Không']])),
      Btn(dang[0] ? 'Đang gửi…' : p.sua ? 'Lưu và gửi' : 'Gửi đăng ký', 'primary', { className: 'pt-chk', loading: dang[0], onClick: dang[0] ? undefined : gui }), p.sua);
  }

  function TcdSuaCho(p) { /* mở lịch để sửa: đang tải hoặc không mở được */
    return SubS('Sửa lịch chưa gửi', p.loi ? h(TlTrang, { loi: 1, text: 'Không mở được lịch để sửa. Chỉ lịch chưa gửi của bạn mới sửa được.', btns: h(T.Button, { variant: 'secondary', size: 'sm', 'data-pt-go': 'reset:home,tcd' }, 'Về danh sách') }) : h(TlTrang, { spin: true, text: 'Đang tải lịch…' }));
  }

  /* ---------- kết quả ---------- */
  function TcdOk() {
    var x = GIU && KQ;
    return OkSd({ title: 'Đã gửi đăng ký tiếp công dân', text: 'Tòa án sẽ xem xét và ấn định ngày giờ tiếp. Bạn sẽ nhận thông báo trên Cổng khi có kết quả.', info: [['Mã đăng ký', x ? x.ma : 'DK-8'], ['Trạng thái', h(T.StatusBadge, { tone: TT.cho[1], icon: false }, TT.cho[0])]],
      btns: h(F, null, Btn('Xem chi tiết', 'primary', { 'data-pt-go': 'reset:home,tcd,tcdCt', onClickCapture: function () { XEM = x || null; } }), Btn('Về danh sách', 'secondary', { 'data-pt-go': 'reset:home,tcd' })) });
  }
  function TcdKhongGui() {
    return OkScr({ icon: 'alert', warn: true, title: 'Chưa gửi được đăng ký', text: h('span', { className: 'tcd-cb' }, 'Thông tin bạn nhập đã được lưu.', h('br'), 'Bạn có thể sửa hoặc gửi lại từ chi tiết lịch hẹn.', h('br'), 'Hệ thống tiếp nhận đang bận, vui lòng gửi lại sau'),
      btns: h(F, null, Btn('Xem chi tiết', 'primary', { 'data-pt-go': 'reset:home,tcd,tcdCtChuaGui' }), Btn('Về danh sách', 'secondary', { 'data-pt-go': 'reset:home,tcd' })) });
  }

  /* ---------- chi tiết ---------- */
  function daiTin(x) { /* dải thông báo theo trạng thái (web DaiTrangThai) */
    var dam = function (t, s) { return h(F, null, h('b', null, t + ':'), ' ' + s); };
    return { cg: ['warning', x.ro ? 'Lần gửi trước chưa rõ kết quả. Hãy kiểm tra lại trước khi gửi lại để tránh đăng ký trùng.' : 'Đăng ký chưa được gửi tới Tòa án. Kiểm tra thông tin rồi bấm "Gửi lại".'],
      cho: ['info', 'Đăng ký đang chờ Lãnh đạo Tòa án phê duyệt và ấn định ngày giờ tiếp. Bạn sẽ nhận thông báo trên Cổng khi có kết quả.'],
      duyet: ['success', 'Lịch tiếp đã được phê duyệt: ' + x.hen + '.'], tiep: ['info', 'Bạn đã được tiếp.'], tc: ['danger', dam('Lý do từ chối', x.lyDo)],
      huy: ['info', dam('Lịch hẹn đã hủy', 'Nguồn hủy: Công dân. Lý do: ' + x.lyDo)], qh: ['danger', dam('Lịch hẹn quá hạn', x.lyDo)] }[x.tt];
  }
  function TcdNg(p) { /* ng: [người, vai trò, có số điện thoại] */
    var ng = p.ng, che = function (x) { return so('********' + x.slice(-4)); }, phu = h('p', { className: 'tcd-p tcd-xam tcd-phu' }, p.phu);
    var kv = ng.map(function (y) { return [[y[1], h('span', { className: 'tcd-ten' }, y[0].ten)], ['Số CCCD', che(y[0].so)]].concat(y[2] ? [['Số điện thoại', so(y[0].sdt)]] : []); });
    return h(F, null, phu, h('div', { className: 'tcd-nga' + (ng.length > 1 ? ' tcd-nga-n' : '') }, (ng.length > 1 ? kv.concat([[['Tệp đính kèm', p.tep]]]) : [kv[0].concat([['Tệp đính kèm', p.tep]])]).map(function (r, i) { return h(F, { key: i }, KV(r)); })));
  }
  function TcdCt(p) {
    var x = React.useState(function () { var r = XEM || mauCt(p.k); XEM = null; return r; })[0], viec = useViec(p.mo ? { k: p.mo, x: x, v: p.lyDo } : null), anchor = React.useRef(null), host = useHost(anchor);
    var d = x.don, tt = TT[x.tt], dai = daiTin(x), uq = d.ai === 'uq', nhieu = d.ai === 'nhieu';
    var ng = d.ng.map(function (y) { return [y, nhieu ? 'Người đại diện' : 'Người đến tiếp' + (uq ? ' (' + y.loai + ')' : ''), 1]; }).concat(uq ? [[{ ten: d.uqTen, so: d.uqSo }, 'Người ủy quyền']] : []);
    return SubS('Chi tiết lịch hẹn', h(F, null, h('span', { ref: anchor, hidden: true }),
      h('section', { className: 'dt-head dt-head-don knh-head ctd' },
        h('p', { className: 'dt-meta' }, HT[2]), h('h1', null, tenLich(x.ma)),
        h('div', { className: 'dt-badges' }, h(T.StatusBadge, { tone: tt[1], icon: false }, tt[0])),
        h('div', { className: 'tcd-dai' }, h(NvCall, { tone: dai[0] }, dai[1])),
        x.tt === 'cho' ? h('div', { className: 'knh-nut' }, h(T.Button, { size: 'sm', block: true, variant: 'secondary', className: 'pt-chk', onClick: function () { viec.huy(x); } }, 'Hủy lịch hẹn')) : null,
        x.tt === 'cg' ? h('div', { className: 'knh-nut lc16-2' }, h(T.Button, { size: 'sm', block: true, variant: 'secondary', 'data-pt-go': 'tcdSua1', onClickCapture: function () { SUA = x; DON = x.don; } }, 'Sửa'),
          h(T.Button, { size: 'sm', block: true, className: 'pt-chk', loading: viec.dang === x, onClick: function () { viec.gui(x); } }, 'Gửi lại')) : null),
      KhoiCd('Thông tin lịch hẹn', KV([['Mã đăng ký', x.ma ? so(x.ma) : h('span', { className: 'tcd-chua' }, 'Chưa có mã')], ['Hình thức tiếp', HT[2]], ['Ngày giờ chính thức', x.hen ? so(x.hen) : h('span', { className: 'tcd-chua' }, 'Chờ Tòa án ấn định')], ['Ngày đăng ký', so(x.ngay)]].concat(x.tt === 'cg' ? [['Số lần đã gửi', so(String(x.lan))]] : [], [['Nội dung trình bày', d.nd]]))),
      KhoiCd('Nơi tiếp và vụ việc', KV([['Tòa án tiếp công dân', d.toa], ['Trụ sở tiếp', d.tru], ['Địa chỉ tiếp', '[Địa chỉ trụ sở]'], ['Nguồn vụ việc', d.vv === 'co' ? 'Đã có hồ sơ khiếu nại trên Cổng' : 'Chưa có hồ sơ khiếu nại']].concat(d.hs ? [['Mã hồ sơ khiếu nại', so(d.hs.split(' - ')[0])]] : [],
        [['Khoảng ngày đề nghị', so(d.tu + ' – ' + d.den)]], x.nguoiTiep ? [['Người tiếp', x.nguoiTiep]] : [], x.tgTiep ? [['Thời gian tiếp thực tế', so(x.tgTiep)]] : [], [['Giữ bí mật danh tính', d.bm ? 'Có' : 'Không']]))),
      KhoiCd('Người đến tiếp', h(TcdNg, { ng: ng, phu: uq ? 'Người được ủy quyền' : nhieu ? 'Nhiều người cùng nội dung · tổng ' + d.n + ' người cùng nội dung' : 'Tự đến',
        tep: d.don.length + ' đơn' + (d.khac.length ? ', ' + d.khac.length + ' tài liệu khác' : '') + (d.giay.length ? ', 1 giấy ủy quyền' : '') })),
      viec.ve(host)));
  }

  function TcdChan() { return DsShell('Tiếp công dân', h(TlTrang, { icon: 'info', title: 'Chức năng chưa mở cho loại tài khoản này', text: 'Hiện chỉ tài khoản cá nhân đăng ký được lịch tiếp công dân.', btns: h(T.Button, { variant: 'secondary', size: 'sm', 'data-pt-go': 'tab:home' }, 'Về trang chủ') })); }
  function TcdCtCho(p) { /* chi tiết: đang tải, không tìm thấy, không tải được, chưa mở chức năng */
    return SubS('Chi tiết lịch hẹn', p.t ? h(TlTrang, { loi: 1, text: p.t, btns: h(T.Button, { variant: 'secondary', size: 'sm', 'data-pt-go': 'reset:home,tcd' }, 'Về danh sách') }) : h(TlTrang, { spin: true, text: 'Đang tải lịch hẹn…' }));
  }
  function m(C, o) { return function () { return laTC() ? h(TcdChan) : h(C, Object.assign({ key: JSON.stringify(o || {}) }, o || {})); }; }
  cmpThem('Tiếp công dân', null, {
    tcd: ['Tiếp công dân – Danh sách', m(Tcd)], tcdLoc: ['Tiếp công dân – Bộ lọc', m(Tcd, { moLoc: true })], tcdRong: ['Tiếp công dân – Chưa có lịch hẹn', m(Tcd, { rong: true })], tcdTai: ['Tiếp công dân – Đang tải', m(Tcd, { tai: true })], tcdLoiTai: ['Tiếp công dân – Lỗi tải', m(Tcd, { loi: true })], tcdDong: ['Tiếp công dân – Chưa mở chức năng', m(Tcd, { dong: true })],
    tcd1: ['Đăng ký tiếp công dân – Bước 1', m(Tcd1)], tcd1Trong: ['Đăng ký tiếp công dân – Bước 1 (chưa nhập)', m(Tcd1, { o: { toa: '', tru: '', vv: '', hs: '' } })], tcd1Chua: ['Đăng ký tiếp công dân – Bước 1 (chưa có hồ sơ)', m(Tcd1, { o: { vv: 'chua', hs: '', tg: true } })],
    tcd2: ['Đăng ký tiếp công dân – Bước 2', m(Tcd2)],
    tcd3: ['Đăng ký tiếp công dân – Bước 3', m(Tcd3)], tcd3Uq: ['Đăng ký tiếp công dân – Bước 3 (ủy quyền)', m(Tcd3, { o: MAU_NG.uq })], tcd3Nh: ['Đăng ký tiếp công dân – Bước 3 (nhiều người)', m(Tcd3, { o: MAU_NG.nhieu })],
    tcd3Nhap: ['Đăng ký tiếp công dân – Nhập người đến tiếp', m(Tcd3, { mo: true })], tcd3NhapUq: ['Đăng ký tiếp công dân – Nhập người được ủy quyền', m(Tcd3, { o: MAU_NG.uq, mo: true })],
    tcd4: ['Đăng ký tiếp công dân – Bước 4', m(Tcd4)], tcd5: ['Đăng ký tiếp công dân – Bước 5', m(Tcd5)], tcdOk: ['Đăng ký tiếp công dân – Đã gửi', m(TcdOk)], tcdKhongGui: ['Đăng ký tiếp công dân – Chưa gửi được', m(TcdKhongGui)],
    tcdSua1: ['Sửa lịch chưa gửi – Bước 1', m(Tcd1, { sua: true })], tcdSua2: ['Sửa lịch chưa gửi – Bước 2', m(Tcd2, { sua: true })], tcdSua3: ['Sửa lịch chưa gửi – Bước 3', m(Tcd3, { sua: true })], tcdSua4: ['Sửa lịch chưa gửi – Bước 4', m(Tcd4, { sua: true })], tcdSua5: ['Sửa lịch chưa gửi – Bước 5', m(Tcd5, { sua: true })],
    tcdSuaTai: ['Sửa lịch chưa gửi – Đang tải', m(TcdSuaCho)], tcdSuaLoi: ['Sửa lịch chưa gửi – Không mở được', m(TcdSuaCho, { loi: true })],
    tcdCt: ['Chi tiết lịch hẹn – Chờ phê duyệt', m(TcdCt, { k: 'cho' })], tcdCtDuyet: ['Chi tiết lịch hẹn – Đã phê duyệt', m(TcdCt, { k: 'duyet' })], tcdCtChuaGui: ['Chi tiết lịch hẹn – Chưa gửi', m(TcdCt, { k: 'cg' })],
    tcdCtDaTiep: ['Chi tiết lịch hẹn – Đã tiếp', m(TcdCt, { k: 'tiep' })], tcdCtTuChoi: ['Chi tiết lịch hẹn – Từ chối', m(TcdCt, { k: 'tc' })], tcdCtDaHuy: ['Chi tiết lịch hẹn – Đã hủy', m(TcdCt, { k: 'huy' })], tcdCtQuaHan: ['Chi tiết lịch hẹn – Quá hạn', m(TcdCt, { k: 'qh' })], tcdCtQhKhongDen: ['Chi tiết lịch hẹn – Quá hạn (không đến)', m(TcdCt, { k: 'qhKhongDen' })], tcdCtQhGui: ['Chi tiết lịch hẹn – Quá hạn (chưa gửi được)', m(TcdCt, { k: 'qhGui' })], tcdCtQhHen: ['Chi tiết lịch hẹn – Quá hạn (đã qua ngày hẹn)', m(TcdCt, { k: 'qhHen' })],
    tcdCtTai: ['Chi tiết lịch hẹn – Đang tải', m(TcdCtCho)], tcdCtKhongThay: ['Chi tiết lịch hẹn – Không tìm thấy', m(TcdCtCho, { t: 'Không tìm thấy lịch hẹn.' })], tcdCtLoiTai: ['Chi tiết lịch hẹn – Lỗi tải', m(TcdCtCho, { t: 'Không tải được lịch hẹn.' })], tcdCtDong: ['Chi tiết lịch hẹn – Chưa mở chức năng', m(TcdCtCho, { t: 'Chức năng tiếp công dân chưa được mở.' })], tcdChan: ['Tiếp công dân – Tài khoản tổ chức', m(TcdChan)],
    tcdHuy: ['Chi tiết lịch hẹn – Hủy lịch hẹn', m(TcdCt, { k: 'cho', mo: 'huy', lyDo: LY_DO_HUY })], tcdChuaRo: ['Chi tiết lịch hẹn – Chưa rõ kết quả', m(TcdCt, { k: 'ro', mo: 'ro' })]
  }, { tcd1: 'tcd', tcd1Trong: 'tcd', tcd1Chua: 'tcd', tcd2: 'tcd1', tcd3: 'tcd2', tcd3Uq: 'tcd2', tcd3Nh: 'tcd2', tcd3Nhap: 'tcd2', tcd3NhapUq: 'tcd2', tcd4: 'tcd3', tcd5: 'tcd4', tcdOk: 'tcd', tcdKhongGui: 'tcd', tcdSua1: 'tcdCtChuaGui', tcdSua2: 'tcdSua1', tcdSua3: 'tcdSua2', tcdSua4: 'tcdSua3', tcdSua5: 'tcdSua4', tcdSuaTai: 'tcdCtChuaGui', tcdSuaLoi: 'tcdCtChuaGui',
    tcdCt: 'tcd', tcdCtDuyet: 'tcd', tcdCtChuaGui: 'tcd', tcdCtDaTiep: 'tcd', tcdCtTuChoi: 'tcd', tcdCtDaHuy: 'tcd', tcdCtQuaHan: 'tcd', tcdCtQhKhongDen: 'tcd', tcdCtQhGui: 'tcd', tcdCtQhHen: 'tcd', tcdCtTai: 'tcd', tcdCtKhongThay: 'tcd', tcdCtLoiTai: 'tcd', tcdCtDong: 'tcd', tcdChan: 'home', tcdHuy: 'tcd', tcdChuaRo: 'tcd' });
})();
/* 28-12-2026: Nộp ý kiến về yêu cầu của đương sự khác – màn trạng thái theo web, dùng chung 5 loại */
(function () {
  var G = { pt: ['Phản tố, yêu cầu độc lập', 'pyk', 'Ý kiến về phản tố'], yc: ['Phản tố, yêu cầu độc lập', 'yyk', 'Ý kiến về YCĐL'], nyc: ['Vụ án – Đơn yêu cầu khác, ý kiến về đơn khởi kiện (v397)', 'nyyk', 'Ý kiến về yêu cầu của người yêu cầu'], kk: ['Vụ án – Đơn yêu cầu khác, ý kiến về đơn khởi kiện (v397)', 'kkyk', 'Ý kiến về yêu cầu khởi kiện'], nd: ['Vụ án – Đơn yêu cầu khác, ý kiến về đơn khởi kiện (v397)', 'ndyk', 'Ý kiến về yêu cầu của nguyên đơn'] }, soan = [];
  Object.keys(G).forEach(function (k) {
    var g = G[k], id = g[1], M = {}, B = {}, m = function (hau, ten, C, o) { if (SCR[id + hau]) return; M[id + hau] = [g[2] + ' – ' + ten, function () { return h(C, Object.assign({ k: k }, o)); }]; B[id + hau] = 'caseDetail'; };
    m('2Moi', '2 chưa nhập', Yk2, { moi: true }); m('2Err', '2 chưa chọn ý kiến', Yk2, { err: true }); m('2Loi', '2 chưa nhập phần đồng ý và phần trình bày', Yk2, { err: 'o' }); m('Again', 'đã nộp trước đó', YkLai, {});
    m('Thieu', 'thiếu đơn', YkChan, { thieu: true }); m('Chan', 'không thể nộp', YkChan, {}); m('Tai', 'đang tải', YkTai, {}); m('Loi', 'lỗi tải', YkTai, { loi: true });
    cmpThem(g[0], null, M, B); B = null; BASE[id + '2Moi'] = BASE[id + '2Err'] = BASE[id + '2Loi'] = id + '1';
    ['1', '2', '2Moi', '2Err', '2Loi', '3', '4'].forEach(function (x) { soan.push(id + x); });
  });
  R.unshift([soan.join('|'), '=Lưu nháp', 'goSnack:caseDetail|Đã lưu nháp ý kiến.', '.tp-appbar']);
})();
/* 28-12-2026: Nộp ý kiến đối với kháng cáo của đương sự khác – màn trạng thái theo web */
(function () {
  var M = {}, B = {}, m = function (hau, ten, C, o, goc) { M['ykc' + hau] = ['Ý kiến về kháng cáo – ' + ten, function () { return h(C, Object.assign({ key: hau }, o)); }]; B['ykc' + hau] = goc || 'caseDetail'; };
  m('1Thieu', '1 vụ án chưa có kháng cáo', Ykc1, { thieu: true }); m('1ThieuErr', '1 vụ án chưa có kháng cáo, đã bấm Tiếp theo', Ykc1, { thieu: true, err: true }); m('1Trung', '1 đã gửi đề nghị cùng loại', Ykc1, { trung: true });
  m('2Moi', '2 chưa nhập', Ykc2, { moi: true }, 'ykc1'); m('2Err', '2 bấm Tiếp theo khi còn trống', Ykc2, { err: true }, 'ykc1'); m('2Loi', '2 nhập chưa đủ số ký tự', Ykc2, { err: 'ngan' }, 'ykc1');
  m('3Rong', '3 chưa đính kèm tài liệu', Ykc3, { rong: true }, 'ykc2'); m('3Err', '3 tài liệu thiếu tên, loại', Ykc3, { err: true }, 'ykc2'); m('4Da', '4 xem lại, đã ký số', Ykc4, { da: true }, 'ykc3');
  m('Tai', 'đang tải', YkcTai, {}); m('Loi', 'không tải được', YkcChan, { loi: true }); m('Chan', 'không mở được', YkcChan, {});
  cmpThem('Hành động theo trạng thái (v207)', null, M, B); BASE.ykc1 = 'caseDetail';
  R.unshift([['1', '1Thieu', '1ThieuErr', '1Trung', '2', '2Moi', '2Err', '2Loi', '3', '3Rong', '3Err', '4', '4Da'].map(function (x) { return 'ykc' + x; }).join('|'), '=Lưu nháp', 'goSnack:caseDetail|Đã lưu nháp yêu cầu khác.', '.tp-appbar']);
})();

/* DEMO-VVZ (29-12-2026): màn trạng thái Vụ việc phục hồi phá sản */
(function () {
  var L = function (o) { return function () { return h(VvList, o); }; }, D = function (o) { return function () { return h(VvChiTiet, o); }; };
  cmpThem('Theo dõi vụ án, vụ việc', null, {
    proceedingsLoc: ['Vụ việc phục hồi phá sản – bộ lọc', L({ locMo: true })],
    proceedingsRong: ['Vụ việc phục hồi phá sản – chưa có vụ việc', L({ rong: true })],
    proceedingsKhop: ['Vụ việc phục hồi phá sản – không có vụ việc phù hợp', L({ q0: 'Hải Long' })],
    proceedingsTai: ['Vụ việc phục hồi phá sản – đang tải', L({ tai: 'loading' })],
    proceedingsLoi: ['Vụ việc phục hồi phá sản – không tải được', L({ tai: 'err' })],
    proceedingDetailTao: ['Chi tiết vụ việc – gửi yêu cầu/đề nghị', D({ taoMo: true, ma: 'PS-2026-0001' })],
    proceedingDetailChuyen: ['Chi tiết vụ việc – đã chuyển tòa', D({ ma: 'PS-2026-0003' })],
    proceedingDetailKhoa: ['Chi tiết vụ việc – không tham gia lần thụ lý hiện tại', D({ ma: 'PS-2026-0004' })],
    proceedingDetailTai: ['Chi tiết vụ việc – đang tải', D({ tai: 'loading' })],
    proceedingDetailLoi: ['Chi tiết vụ việc – không tải được', D({ tai: 'err' })],
    proceedingDetailKo: ['Chi tiết vụ việc – không tìm thấy', D({ tai: 'ko' })],
    proceedingDetailQuyen: ['Chi tiết vụ việc – không có quyền xem', D({ tai: 'quyen' })]
  }, { proceedingsLoc: 'records', proceedingsRong: 'records', proceedingsKhop: 'records', proceedingsTai: 'records', proceedingsLoi: 'records', proceedingDetailTao: 'proceedings', proceedingDetailChuyen: 'proceedings', proceedingDetailKhoa: 'proceedings', proceedingDetailTai: 'proceedings', proceedingDetailLoi: 'proceedings', proceedingDetailKo: 'proceedings', proceedingDetailQuyen: 'proceedings' });
})();
