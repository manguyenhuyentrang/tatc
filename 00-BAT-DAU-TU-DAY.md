# BẮT ĐẦU TỪ ĐÂY – Prototype app mobile TATC (Cổng Dịch vụ Tư pháp)

Bộ thư mục này chứa đủ thiết kế mới nhất để làm tiếp dự án từ **một tài khoản Claude khác**.

- **Lưu toàn bộ 16-12-2026 (v1133):** prototype `prototype/Prototype-TATC.html` (một tệp duy nhất) đã push git đến v1133 (v1097–v1126 commit `15d56d2`, v1127–v1133 commit `f2010f1`); nhật ký từng bản trong `tai-lieu/design-system-chot-2026-10-30.md` và `tai-lieu/design-system-day-du.md`. Nội dung chính 16-12: Cấp trích lục, bản sao (bước 1–2, chi tiết yêu cầu, nộp tài liệu bổ sung, bỏ màn G33-078) v1097–v1126; Lịch – Cảnh báo trùng lịch làm lại thành thẻ cặp gọn có ô tìm, chạm dòng mở bảng từ đáy Chi tiết vụ án / Làm đơn xin hoãn phiên này (v1127, v1129–v1133); tab Phiên đã diễn ra nút Xem quyết định… mở hộp giữa màn theo web (v1128). File tổng hợp màn `de-xuat/tong-hop-man/TATC_Mobile_TongHop_ManHinh.html` + `ma-man.json` khớp đến v1124 (1909 màn, 46 nhóm); các màn đổi ở v1125–v1133 (G33-043, Nộp tài liệu bổ sung, Cảnh báo trùng lịch, Phiên đã diễn ra) chưa thay ảnh – chỉ cập nhật khi người dùng yêu cầu. Chưa đăng claude.ai. Design system `design-system/` và skill `skills/gen-ui-mobile/` không đổi từ 15-12. Bộ nhớ (130 tệp) chép vào `tai-lieu/ghi-nho-claude/` (không push) – tài khoản mới: chép các tệp này vào thư mục memory của dự án rồi đọc MEMORY.md. Script vá từng bản ở `de-xuat/ban-va/*-20261216.js` (không push). Còn treo: câu hỏi v1107 (câu lỗi dưới ô Số xuống 2 dòng) chưa được trả lời.
- **Lưu toàn bộ 15-12-2026 (v1096, trước khi đổi tài khoản Claude):** prototype `prototype/Prototype-TATC.html` (một tệp duy nhất) đã push git đến v1096 (commit `c681c65`); file tổng hợp màn `de-xuat/tong-hop-man/TATC_Mobile_TongHop_ManHinh.html` + `ma-man.json` khớp v1096 (1910 màn, 46 nhóm; mới G29-079), bản tách `prototype-src/dist/tong-hop/` đã xóa 16-12 theo yêu cầu (chỉ giữ file gốc trên máy, không đăng claude.ai), chưa đăng trang nào (các trang claude.ai cũ HLAX…, TMLL…, CKnV… thuộc tài khoản cũ hoặc đã xóa – tài khoản mới tạo trang mới khi người dùng yêu cầu); design system `design-system/` đồng bộ `prototype-src/ds` (bundle.js: biểu tượng `list`, CalendarCard `dayMarks`/`collapsed`/`onCollapse`; sao lưu `design-system/backups/20261215-1810`); skill `skills/gen-ui-mobile/` giống bản đang dùng; bộ nhớ chép vào `tai-lieu/ghi-nho-claude/` (không push) – tài khoản mới: chép các tệp này vào thư mục memory của dự án rồi đọc MEMORY.md. Script vá từng bản ở `de-xuat/ban-va/` (không push).
- **Lưu toàn bộ 09-12-2026 (v787):** prototype `prototype/Prototype-TATC.html` (một tệp duy nhất) + trang https://claude.ai/artifact/CKnVgGSByzDJD7vDSWCnDd; file tổng hợp màn `de-xuat/tong-hop-man/TATC_Mobile_TongHop_ManHinh.html` khớp v787 (1842 màn; G29 Lịch tố tụng 77 màn G29-001…G29-078, bỏ G29-002 Tuần), bản tách đăng https://claude.ai/artifact/HLAXRYwXCypfgyPQWp941m; design system `design-system/` đồng bộ với `prototype-src/ds` (biểu tượng `settings`, CalendarCard onTitle/foot/modeList); skill `skills/gen-ui-mobile/` gộp quy tắc một tệp prototype + đóng gói lại `skills/gen-ui-mobile.zip`; bộ nhớ chép vào `tai-lieu/ghi-nho-claude/` (không push).
- **Bàn giao 01-12-2026 (tối, đổi tài khoản Claude):**
  - Prototype mới nhất **v1286** (16-12-2026; v1104 Cấp trích lục bỏ viền thẻ chọn tròn; v1103 Cấp trích lục Loại văn bản kiểu nút chọn tròn; v1102 Cấp trích lục chọn nguồn 2 thẻ chọn tròn xếp dọc; v1101 Cấp trích lục thu khoảng cách 2 ô chọn; v1100 Cấp trích lục Loại sản phẩm thẻ có nút chọn tròn; v1099 Cấp trích lục bỏ dòng phụ tiêu đề luồng từ vụ án; v1098 Cấp trích lục bước 1 chọn Vụ án trước rồi Bản án / quyết định; v1097 Cấp trích lục tự khai bỏ dòng phụ tiêu đề; v1096 Kho của tôi thẻ liền nhau, bỏ Nguồn nạp; v1080 tab Phiên đã diễn ra đồng nhất Buổi phải dự; v1079 khối Phản hồi tham dự theo web; v1078 Phòng chờ trực tuyến thành bảng từ đáy; v1077 nút Vào phòng chờ căn trái theo cột chữ; v1076 sự kiện lịch: nội quy + giấy triệu tập một hàng, Vào phòng chờ ra thẻ; v1075 Cảnh báo trùng lịch thành màn riêng; v1074 biểu tượng dòng phiên 14px; v1073 tab Buổi phải dự đồng nhất (nút chọn tròn, Phòng chờ, Nội quy); v1072 Báo vắng mặt khối đầu giống Xác nhận; v1071 Chi tiết phiên đã hoãn ẩn khối Phản hồi; v1070 hoàn tác v1069, khối trùng lịch Chi tiết phiên kiểu dải; v992 Trang chủ khối Tin tức, Trợ giúp pháp lý; v991 banner nút Nộp đơn; v990 banner nút Hướng dẫn thủ tục viền trắng; v989 bỏ Hướng dẫn thủ tục ở tab Dịch vụ; v988 TGPL Tỉnh/Thành phố ra ngoài; v987 ô tìm dải trắng sát header 15 màn tra cứu; v986 chi tiết tin tiêu đề = loại tin; v985 Tin tức kiểu mobile, đủ tab; v984 TGPL chi tiết điểm thành bottom sheet; v983 TGPL tab sát header; v982 HDTT bảng chọn Tỉnh/Thành phố dùng chung với Nộp đơn; v981 HDTT tra cứu Tòa án theo địa bàn như web; v980 HDTT hiện khối Kết quả nhận được; v979 tab Điều kiện và các bước; v978 nhãn Tỉnh/Thành phố; v977 Chi tiết hướng dẫn thủ tục khối tràn, liền header; v976 Hướng dẫn thủ tục theo kiểu Câu hỏi thường gặp; v975 banner Trang chủ thêm nút Hướng dẫn thủ tục; v974 Kho dữ liệu điện tử sang Cá nhân; v969–v973 Quản lý thời hạn, Tin tức, Trợ giúp pháp lý, Hướng dẫn sử dụng, Kho dữ liệu điện tử theo web; v968 tab Dịch vụ tạm thêm 6 chức năng; v967 Hướng dẫn thủ tục làm lại theo web; v966 Trang chủ hộp Chọn vai trò, chạm là đổi ngay; v965 Trang chủ dải mờ đáy báo còn nội dung; v964 Trang chủ khoảng cách đồng nhất 10px; v963 Trang chủ giảm khoảng cách quanh chấm trang Lịch tố tụng; v962 Trang chủ chấm trang Lịch tố tụng thấp, dài hơn; v961 Trang chủ lưới chức năng bỏ khung biểu tượng, biểu tượng 36px (PA 1); v960 Trang chủ ô Xem tất cả thành Khác; v959 Trang chủ Việc cần làm chữ Quá hạn thành Hết hạn; v958 Trang chủ Việc cần làm còn hạn xanh lá; v957 Trang chủ khối viền + đổ bóng như tab Dịch vụ; v956 Trang chủ Việc cần làm chấm màu đầu dòng hạn (PA G), bỏ vạch trái; v955 Trang chủ thân bo góc trên theo banner; v954 Trang chủ Việc cần làm vạch màu trái theo hạn (PA D); v953 Trang chủ Việc cần làm nhãn hạn lên đầu (PA C); v952 Trang chủ khối Lịch sắp tới đổi tên Lịch tố tụng; v951 thẻ Buổi phải dự khối trả lời + chân thẻ theo design system; v950 thẻ Buổi phải dự hàng nhãn đều là tag; v949 thẻ Buổi phải dự bỏ khối Bản án/QĐ; v948 dữ liệu mẫu Buổi phải dự theo ảnh web; v947 thẻ Lịch sắp tới Trang chủ dùng chung thẻ Lịch tố tụng; v946 tab Buổi phải dự: Danh sách (B), Trùng lịch, Báo vắng mặt, Chi tiết phiên (A theo mẫu Đơn khởi kiện); v945 Chi tiết phiên tòa: khối đã hoãn thành hộp ghi chú vàng; v944 thẻ Buổi phải dự bỏ Tư cách, Giấy triệu tập; v943 Bộ lọc lịch: bảng Tòa án có ô tìm; v942 tag loại kiểu B: chọn viền màu, bỏ chọn nền xám; v941 Danh sách cũng chỉ cố định hàng tháng; v940 chế độ Lịch chỉ cố định hàng tháng khi cuộn; v939 khối lịch cố định khi cuộn cả khi mở rộng tháng; v938 Cài đặt nhắc lịch thẳng mép tên nhóm, tag 32px; v937 cột thời gian thẻ lịch: thứ + ngày 14px, giờ 18px; v936 Danh sách gộp một khối, bỏ khoảng xám; v935 thêm lại tag loại ở chế độ Lịch (hoàn tác v933); v934 khối lịch thẳng lề 16px; v933 bỏ tag loại ở chế độ xem Lịch, giữ ở Danh sách; v932 khối lịch giảm khoảng trắng (tháng→tag, lưới→tay nắm, tay nắm→hết khối); v931 dải cảnh báo trùng lịch gọn: bỏ câu mô tả, cao 44px, biểu tượng 20px; v930 tag loại nhỏ hơn: chip 32px, chữ 12px, chấm 8px; v929 thẻ trống lọc loại: biểu tượng lịch trong ô tròn + Không có sự kiện (kiểu C); v928 trống do bỏ chọn tag loại: thẻ trống viền đứt (PA B); v927 bỏ khối giới thiệu Phiên đã diễn ra; v926 Bộ lọc lịch thẳng lề; v925 bỏ dòng đếm Buổi phải dự; v924 dữ liệu ngày nhiều phiên như demo; v923 vạch màu ô ngày căn giữa; v922 tay nắm lịch xám nhạt; v921 modal hoãn sát giờ hiện mỗi lần vào màn Lịch tố tụng, ✕ tắt trong lượt; v920 Chạy lại từ đầu xóa cờ popup hoãn sát giờ; v919 hộp đổi lịch sát giờ dạng modal, không mở lại khi đã hiện popup hoãn; v918 đã đăng https://claude.ai/artifact/CKnVgGSByzDJD7vDSWCnDd, phiên bản trang 1797007288-7b91; v918 popup hoãn sát giờ chỉ hiện 1 lần (lưu localStorage); v917 nhãn Đã hoãn dòng lịch; v916 popup hoãn sát giờ dạng modal giữa màn; v915 hoãn sát giờ thành popup khi vào màn; v914 mỗi loại 1 tag dưới hàng tháng; v913 ô chọn loại dạng tag; v912 mặc định thu gọn tuần; v911 lọc theo loại ô chọn dưới hàng tháng; v910 viền ngày chọn 1px; v909 bỏ hẳn tag loại tab Lịch; v908 nhãn loại dạng tag dưới lưới ngày; v907 căn giữa số ngày lịch tháng; v906 dải cảnh báo vào khối trắng sát tab; v905 bỏ 2 nút ‹ › hàng tháng; v904 vuốt phải = tháng trước, vuốt trái = tháng sau; v903 vuốt ngang lưới ngày đổi tháng; v902 công tắc biểu tượng Lịch | Danh sách cuối hàng tháng; v901 ô ngày lịch tháng vuông cao = rộng; v900 ô ngày lịch tháng thấp 52px; v899 Lịch tố tụng gộp Tuần + Tháng thành "Lịch", tay nắm thu gọn/mở rộng; v898 vạch màu ô ngày cách mép ô 8px; v897 hàng tháng Lịch tố tụng nút + tên tháng dồn trái; v896 vạch màu ô ngày rộng cố định 1/5, căn trái; v895 vạch màu ô ngày lịch tháng chung 1 hàng; v894 ngày chọn viền xám; v893 màu nhãn loại lịch 9/21/10/1/5 người dùng chọn; v892 bảng màu nhãn thêm màu 21 Cam sáng; v891 bộ màu nhãn loại lịch PA C + vạch 3px tối đa 5; v890 lịch tháng hôm nay nền hồng, ngày chọn chỉ viền; v889 Lịch tố tụng Danh sách bỏ dòng số sự kiện; v888 lịch tháng Lịch tố tụng ô ngày + vạch màu (PA D); v887 Cài đặt nhắc lịch bỏ câu bật/tắt thông báo; v886 vạch màu thẻ lịch 3px; v885 tab Lịch tố tụng giãn 100%; v884 thanh chế độ thẻ lịch bo tròn gọn (PA C); v883 cố định khối lịch cả ở chế độ Tuần; v882 Lịch tố tụng Danh sách cố định khối tháng khi cuộn; v881 thứ tự Tuần | Tháng | Danh sách; v880 Lịch tố tụng thêm lại chế độ Tuần; v879 nhãn Phiên họp màu vàng --tag-3; v878 thẻ màn Lịch tố tụng cột như thẻ Lịch sắp tới; v877 thẻ Lịch sắp tới giờ 18px; v876 thẻ Lịch sắp tới giờ 20px; v875 thẻ Lịch sắp tới ngày có năm DD/MM/YYYY; v874 thẻ Lịch sắp tới thêm thứ trên giờ (hôm nay vẫn ghi Hôm nay); v873 thẻ Lịch sắp tới giờ nổi bật trên ngày (PA D); v872 bỏ biểu tượng tiêu đề Lịch sắp tới, Việc cần làm; v871 Lịch sắp tới lên trên Việc cần làm; v870 biểu tượng tiêu đề 28px, Việc cần làm có biểu tượng; v869 Lịch sắp tới bỏ dòng phụ số sự kiện; v868 Lịch sắp tới thẻ đủ rộng, tự chuyển 5 giây; v867 hoàn tác v866 tag hình thức; v866 hình thức thành tag ở thẻ Lịch sắp tới; v865 thẻ Lịch sắp tới rộng 92%; v864 Lịch sắp tới mỗi loại phiên một thẻ (tòa, họp, đối thoại); v863 thẻ Lịch sắp tới giờ ở cột ngày, kéo chuột được; v862 Lịch sắp tới thẻ kéo ngang + biểu tượng/nút → mở Lịch tố tụng, lưới trả ô Xem tất cả; v861 đổi tên Lịch sắp tới; v860 tiêu đề Lịch Trang chủ có dòng phụ số sự kiện; v859 giảm khoảng cách thẻ – dòng kế tiếp; v858 dòng lịch kế tiếp bỏ thứ; v857 dòng lịch kế tiếp bỏ giờ; v856 bỏ chữ Sắp tới; v855 ô ngày Lịch Trang chủ giãn dòng 4px; v854 chữ Hôm nay 14px dòng 16px; v853 ngày Lịch Trang chủ cùng màu nhãn loại; v852 Chi tiết sự kiện lịch bỏ nút Đóng; v851 dòng Sắp tới mở Chi tiết sự kiện lịch như màn Lịch; v850 chữ Hôm nay đậm; v849 chạm lịch gần nhất mở Chi tiết sự kiện lịch; v848 Lịch Trang chủ chữ TH11 12px đen; v847 Lịch Trang chủ chữ Hôm nay màu theo loại lịch; v846 Lịch Trang chủ mục gần nhất y như dòng màn Lịch; v845 Lịch Trang chủ mục gần nhất kiểu ảnh mẫu; v844 ô ngày Hôm nay xanh lam; v843 Lịch Trang chủ buổi gần nhất đủ thông tin (nhãn loại, tòa án); v842 Lịch Trang chủ tên buổi gần nhất hiện đủ; v841 khối Lịch Trang chủ bỏ nút →; v840 Lịch tố tụng Trang chủ 3 lịch gần nhất (PA C3); v836–v839 push 95b224e; v839 Cá nhân gộp một khối; v838 Trang chủ đổi chỗ Lịch tố tụng ↔ Nghĩa vụ tài chính, Cá nhân bỏ Lịch tố tụng; v837 Trang chủ ô Lịch tố tụng thay Xem tất cả; v836 Trang chủ bỏ tiêu đề Theo dõi vụ án, vụ việc; v826–v835 push 5714f04; v835 dòng tệp văn bản tống đạt thu nhỏ 52px; v834 khoảng cách khối đầu Chi tiết văn bản tống đạt; v833 dòng tệp văn bản tống đạt: biểu tượng Tệp, bỏ dòng ký số, thêm nút Tải; v832 tiêu đề Chi tiết văn bản tống đạt chỉ còn số; v831 dòng tệp văn bản tống đạt kiểu đơn, biểu tượng bìa thư; v830 dòng tệp văn bản tống đạt màu xám; v829 dòng Người ký 14px; v828 tiêu đề Chi tiết văn bản tống đạt: Văn bản + số; v827 Hộp thư thẻ thư bỏ mã hồ sơ; v826 Chi tiết văn bản tống đạt: thẻ việc, tệp, đính kèm; v825 khối Cá nhân viền đổ bóng; v824 thẻ Dịch vụ viền đổ bóng; v823 tên Đăng ký lịch tiếp công dân; v822 thẻ Dịch vụ bỏ đường kẻ trên đỉnh; v821 tab Dịch vụ lưới 2×3; v820 header Dịch vụ, Cá nhân liền thân như Hộp thư; v819 Hộp thư danh sách liền header, bỏ bo tròn; v818 Hộp thư bỏ Sắp xếp; v817 bỏ số đếm nút Chưa đọc ở header Hộp thư; v816 hàng lọc header Hộp thư thấp 32px; v815 tiêu đề Hộp thư căn giữa; v814 Bộ lọc hộp thư bỏ Trạng thái đọc; v813 Hộp thư: header kiểu Outlook, hàng Tất cả/Chưa đọc/Đã đọc + Bộ lọc trên nền đỏ, 🔍 mở ô tìm trong header; v812 Hộp thư: nút Phân loại thư góc trái header, nút Tìm góc phải bật/tắt ô tìm; v811 hoàn tác v810, Phân loại thư về bảng từ đáy; v810 Hộp thư: Phân loại thư thành ngăn kéo trái kiểu Gmail; v809 Hộp thư: tên thư 1 dòng, bỏ khối hạn và kẹp giấy, 3 dòng thông tin chung kiểu chữ; v808 Hộp thư: thẻ liền nhau tràn ngang, khối vụ án tư cách · tên, nhãn Chưa đọc nhạt; v807 Hộp thư: thẻ thư chỉ giữ nhãn Chưa đọc; v806 Lịch: khối tháng không có sự kiện xuống dưới lịch; v802–v805 push 1dc3382; v805 sửa nút Xem thêm Góp ý không bấm được; v804 Cảnh báo trùng lịch dùng form thẻ phiên tòa; v803 Góp ý của tôi tối đa 3 dòng + … Xem thêm; v802 bỏ số đếm tab Góp ý của tôi; v800–v801 đã push 2cf5ec6; v801 FAQ tìm câu hỏi trong chủ đề; v800 bảng Lọc lịch sử ký thêm Nguồn ký, bỏ chặn ngày sau hôm nay; v799 bỏ mũi tên thẻ Đánh giá đã gửi, đã push 10-12-2026 (9e4954c); v798 thẻ Buổi phải dự bỏ khối Khẩn cấp + Lịch sử; v788–v789 Buổi phải dự theo thẻ Đơn khởi kiện, v790 Việc cần làm thẻ đơn: mũi tên, cắt …, màu theo hạn, v791 áp kiểu đó cho Buổi phải dự, v792 số giấy là liên kết + bỏ số đếm tab, v793 bỏ nút bảng hoãn sát giờ, v794 hộp đổi lịch sát giờ thành bottom sheet, v795 bỏ chữ Việc cần làm ở Buổi phải dự, v796 thẻ Phiên đã diễn ra theo Buổi phải dự, v797 khối Khẩn cấp + Lịch sử đổi lịch; chưa push) – `prototype/Prototype-TATC.html` (từ 09-12 chỉ một tệp prototype duy nhất, ghi đè mỗi lần chốt; số phiên bản chỉ ghi ở nhật ký); mã ở `prototype-src/src`. v723–v728 đã push 03-12-2026 (7feaa0f), v729–v731 đã push 04-12-2026 (2606f2e), v732–v734 đã push 04-12-2026 (cf78f03), v735–v736 đã push 04-12-2026 (fb5a0e1), v737–v787 đã push 09-12-2026 (41f4d76).
  - **Trang claude.ai hiện tại (từ 24-12-2026): https://claude.ai/artifact/QFaFJNrTFpgneAhjnYPiXM – bản v1229.** Các địa chỉ ghi sau đây là của những lần trước, không dùng nữa. Trước đó: v706 đăng ở https://claude.ai/artifact/CKnVgGSByzDJD7vDSWCnDd (Version 597) vì tài khoản lúc đó không ghi được trang PiFm…; 02-12-2026 đã đăng lại v706 lên https://claude.ai/artifact/PiFmwVA8Pbg2X9WMkswd7S (Version 95). Tài khoản mới: tự `read` trang mình sở hữu rồi publish kèm `url`; nếu không trang nào ghi được thì tạo trang mới và ghi địa chỉ vào đây.
  - **02-12-2026: bỏ hẳn bản riêng Soạn đơn khởi kiện – chỉ làm việc với prototype gốc trên máy (`prototype-src`, `prototype/Prototype-TATC-vNNN.html`) và trang https://claude.ai/artifact/PiFmwVA8Pbg2X9WMkswd7S.** (25-12-2026: thư mục bản riêng và các tệp `de-xuat/demo-*` cũ đã xóa khỏi máy khi dọn tệp rác.) Bản riêng Soạn đơn khởi kiện: `prototype-soan-don-kk/` (HUONG-DAN.md, nhật ký s01–s21; s02–s21 đã áp về chính = v706). Trang https://claude.ai/artifact/QATCiyfiyv82vnPJMdf5zL. Thư mục này chưa đưa lên git.
  - Bản sao bộ nhớ Claude mới nhất (101 tệp, 01-12): `tai-lieu/ghi-nho-claude/` (không đưa lên git). Tài khoản mới: chép các tệp này vào thư mục memory của dự án rồi đọc MEMORY.md. Quan trọng: [Demo trước, đồng ý mới áp] – mọi sửa prototype phải demo ảnh + 1 câu hỏi, chỉ sửa src khi người dùng đồng ý.
  - Việc để sau: Chọn thủ tục khiếu nại, tố cáo kiểu Bước 1 Soạn đơn KK – đã demo 01-12, người dùng "để sau", không tự đề xuất lại.
- Bản prototype mới nhất: **v1286** (11-12-2026) – xem mục bàn giao ngay trên. (Số liệu v337 ở các mục sau là của lần xuất 12/11/2026.)
- Ngày xuất: 11/11/2026 (bản đầu v307, v310); cập nhật lại ngày 12/11/2026 lên v337.
- Từ v333 prototype có **2 luồng theo loại tài khoản**: chọn Cá nhân | Tổ chức ở màn Đăng nhập (mặc định Cá nhân; tải lại trang về Cá nhân). Tổ chức mẫu: "Công ty ABC", MST 0101234567, trụ sở Số 25 Láng Hạ, Phường Láng, Thành phố Hà Nội.
- Vị trí trên máy: `E:\TATC\Mobile\Design_System`

> Gửi Claude ở phiên mới: đọc hết tệp này trước khi làm việc. Mọi quy tắc ở mục 4 vẫn có hiệu lực.

## Cập nhật 26-11-2026 – đọc mục này trước (thay cho số liệu cũ ở các mục dưới)

**Trạng thái hiện tại**
- Prototype mới nhất: **v700** (01-12-2026) – `prototype/Prototype-TATC-v700.html`; trên claude.ai: https://claude.ai/artifact/PiFmwVA8Pbg2X9WMkswd7S (trang mới của tài khoản hiện tại, tạo 26-11-2026; v609 = Version 1, v610 = Version 2, v611 = Version 3, v612 = Version 4, v613 = Version 5, v614 = Version 6, v615 = Version 7, v616 = Version 8, v617 = Version 9, v618 = Version 10, v619 = Version 11, v620 = Version 12, v621 = Version 13, v622 = Version 14, v623 = Version 15, v624 = Version 16, v625 = Version 17, v626 = Version 18, v627 = Version 19, v628 = Version 20, v629 = Version 21, v630 = Version 22, v631 = Version 23, v632 = Version 24, v633 = Version 25, v634 = Version 26, v635 = Version 27, v636 = Version 28, v637 = Version 29, v638 = Version 30). Trang của tài khoản khác: https://claude.ai/artifact/CKnVgGSByzDJD7vDSWCnDd (Version 596).
- Git: https://github.com/manguyenhuyentrang/tatc nhánh `main`, đã push đến v700 ngày 01-12-2026 (commit `0fb0c26` "Prototype v697–v700"; trước đó v682–v696 `db087ea`; trước đó v666–v681 `776abf1`; trước đó v661–v665 `fa1ff54`; trước đó v643–v660 `8cfbdc0`; trước đó v638–v642 `cd05b22`, bỏ IP `c2deaca`). Chỉ push phần đã chốt: `prototype-src/src`, `prototype-src/dist`, `prototype-app/index.html`, `prototype/Prototype-TATC-vNNN.html`, 2 tài liệu design system, `skills/`. Không push `de-xuat/`, `ra-soat-ux/`, `prototype-src/backups/`, `prototype-src/shots/`; tệp ghi chú khác trong `tai-lieu/` hỏi trước.
- Nhật ký từng phiên bản (đến v700): cuối `tai-lieu/design-system-chot-2026-10-30.md` và `tai-lieu/design-system-day-du.md`, dòng dạng `- vNNN (DD-MM-YYYY): …`, chèn ngay sau dòng phiên bản trước.
- Skill: `skills/gen-ui-mobile/` (có `references/bo-mau-trang-thai.md` – bộ màu **Status-color**, 22 màu) và `skills/gen-ui-mobile.zip`.
- Bộ nhớ Claude (quy tắc, quyết định của người dùng): bản sao ở `tai-lieu/ghi-nho-claude/` (đọc `MEMORY.md` trước). Ở tài khoản/phiên mới có thể nói "hãy ghi nhớ các tệp trong tai-lieu/ghi-nho-claude".
- Demo đề xuất (không phải bản chốt): `de-xuat/` (mới nhất: `demo-dau-man-vu-an-pa3-2026-11-26.html`, `demo-dau-man-vu-an-2026-11-26.html` (+ ảnh .png cùng tên), `demo-thoat-soan-don-2026-11-25.html`, `demo-thoat-soan-don-khac-2026-11-25.html`, `demo-mau-don-va-da-nhap-2026-11-25.html`, `demo-status-color*.html`).

**Quy trình hiện dùng mỗi lần sửa (thay mục 3B)**
1. Sao lưu: chép cả `prototype-src/src` thành `prototype-src/backups/src-bak-YYYYMMDD-HHMMSS`, giữ 5 bản mới nhất.
2. Sửa `src/` → `python tools/build.py` (trong `prototype-src`).
3. Kiểm tra lỗi: `cd prototype-src/tools/kiem-tra && timeout 110 node cdpeval.js "file:///E:/TATC/Mobile/Design_System/prototype-src/dist/prototype-test.html?t=$(date +%s)" "$(cat chk_all.js)"` → `"nerr":14` là chuẩn (14 lỗi có sẵn dạng `cn:sh:`/`tc:sh:`). Luôn thêm `?t=…` để tránh bản cũ trong bộ nhớ đệm. cdpeval treo/không in gì = mã chèn lỗi cú pháp (kiểm bằng `node --check`).
4. Chụp màn: `timeout 150 node cdpshot2.js jobs.json thuMucAnh`, `jobs.json` = `[[tênẢnh, url, mãMàn, cuộn(0 | "end" | "css")], …]`.
5. Chuyển màn trong cdpeval: `window.__ptGo('reset:home,<mã màn>')`; hoặc mở url `…#a%2Fb%2Fc` (ngăn màn).
6. Lưu `prototype/Prototype-TATC-vNNN.html` (chép `dist/prototype-test.html`), chép `dist/app-index.html` → `prototype-app/index.html`, ghi nhật ký 2 tài liệu, đăng `dist/artifact.html` lên artifact trên (tài khoản hiện tại: PiFmwVA8Pbg2X9WMkswd7S; ở phiên mới phải `read` trang trước rồi publish kèm `url`) (bị từ chối "Repeat the identical Artifact call" thì gọi lại 1 lần).
7. Demo: chép `dist/prototype-test.html` sang `de-xuat/demo-…html`, chèn JS trước chuỗi `/* luật bấm: [màn`, thêm màn qua `SCR`/`BASE`/`GROUPS2.unshift`. Mẫu: `tools/kiem-tra/demo-mau/` (mới: `demo_dau_man_va*.js` – ghi đè hàm `VaHead` để demo). Lưu ý đặt tên lớp CSS mới: grep trước để không trùng lớp đã có (v610 suýt trùng `.va4-tl`).

**Việc đã chốt gần đây (v603–v609)**
- v603 Chọn loại đơn PA A/A2/M1; NVTC 1.2, 1.17, 1.18, 1.24. v604–v605 Status-color cho trạng thái/tình trạng Vụ án và Đơn (bỏ hồng, tím; Đình chỉ, Tạm đình chỉ cùng st-1 nhãn đậm).
- v606–v607 dòng "Đã nhập vào {mã}" vàng nhạt, cuối thẻ, chạm mở thẳng vụ án đích.
- v608–v609 bấm ‹ ở màn soạn: hộp "Thoát khi chưa hoàn tất?" (có Lưu nháp: Lưu nháp và thoát / Thoát, không lưu / ✕; không Lưu nháp: Ở lại / Thoát, không lưu).

**Việc đã chốt 26-11-2026 (v610–v617)** – chỉ màn Chi tiết vụ án, người dùng yêu cầu rõ
- v610 đầu màn (PA 3B, chọn sau 2 vòng demo): bỏ ô chữ viết tắt lĩnh vực; dòng mã hồ sơ · loại vụ án chữ thường 12px xám như Chi tiết đơn; khối xám 2 dòng có biểu tượng: "Tư cách của bạn" (người) + mới thêm "Lần thụ lý hiện tại" (cán cân; theo web `src/screens/vu-an/chi-tiet.tsx`: `cacLanThuLy[0].maVuAn ?? maVuAn`, chỉ hiện khi có mã hồ sơ; prototype dùng `v.ma`). Nhãn tình trạng giữ chấm + chữ (người dùng "tạm bỏ qua"). Mã: `VaHead` (s5.js), lớp `.va4-tcl`.
- v611 giãn khoảng cách khối xám – thanh Cấp xét xử 12px → 24px.
- v612 khối Các bên đương sự: bỏ dòng đếm "1 người khởi kiện · …"; thẻ đương sự: tên + nhãn "Bạn" cùng hàng bên trái, vai trò thành nhãn cùng kiểu "Bạn" ở góc phải (dài thì cắt "…"). Chỉ áp Chi tiết vụ án (`DtParty` có `vtNhan`); Chi tiết đơn, phá sản giữ kiểu cũ – đang chờ người dùng trả lời có áp cho 2 màn này không.
- v613 (case 1.30, sheet 1 `Mobile/TestCase_Mobile/TATC_Mobile_TC_VuAn.xlsx`): thẻ phiên trong tab Lịch phiên tòa – nhãn "Mở lại sau tạm ngừng" + "Lịch sử thay đổi lịch (n lần)" (màn mới `caseDetailHearChange`), nút "Chi tiết phiên", chữ theo web ("Chưa trả lời", "Đã xác nhận tham dự", "Hết hạn xác nhận.", "Vào phòng chờ trực tuyến", "Xem văn bản gốc"). Chỉ thẻ của tab (cờ `va5`); thẻ màn Lịch tố tụng giữ nguyên.
- v614: thanh Cấp xét xử ở đầu màn giãn rộng cân đối (cột 1fr 3fr 1fr, chỉ `.va4-head`).
- v615: thẻ đương sự theo kiểu khối Định danh (cột 30/5/65, chữ 14px, giá trị chữ thường); duyệt sau demo `de-xuat/demo-the-duong-su-2026-11-26.html`; áp mọi thẻ DtParty (vụ án, đơn, phá sản).
- v616: kết quả test sheet 1 Vụ án chạy lại 26-11 (40 P, 2 F trên v615) – đã bổ sung cả 2 F sau demo `de-xuat/demo-vu-an-1-30-1-38-2026-11-26.html`: 1.30 dòng "Điểm cầu tham dự" trên thẻ phiên trực tuyến; 1.38 nhóm tài liệu kèm đơn BPKCTT (đơn phái sinh của chính người dùng).
- v617: dòng mã định danh · loại án ở đầu màn in đậm (600).
- v618 (27-11): tab Đơn trong vụ án bỏ dòng mô tả "Gồm đơn bạn nộp qua Cổng và đơn Tòa án tiếp nhận trực tiếp".
- v619 (27-11): nhãn vai trò thẻ đương sự theo Status-color, nền đậm, PA D (Nguyên đơn Đỏ rượu st-26, Bị đơn Xanh thép st-16, Liên quan Ô liu st-5). Người dùng loại: nền đặc; màu nâu; demo `de-xuat/demo-vai-tro-*-2026-11-27.*`. **Đã hoàn tác ở v620.**
- v620 (27-11): hoàn tác v619 – nhãn vai trò về như v618; bản dựng trùng v618.
- v621 (27-11): thẻ đương sự Chi tiết vụ án gọn – họ tên + "Bạn", tư cách chữ xám dưới tên, chạm mở rộng tại chỗ (PA 2 kiểu 1; demo `de-xuat/demo-duong-su-gon-2026-11-27.*`).
- v622 (27-11): khối Các bên đương sự PA C3 – thẻ Bạn viền trái đỏ ở đầu, nhóm "Đương sự khác (n)" + dòng khóa, tiêu đề "Thao tác" (demo `de-xuat/demo-khoi-duong-su-*-2026-11-27.*`).
- v623 (27-11): bỏ vạch đỏ thẻ Bạn; thẻ Bạn luôn hiện đủ thông tin, không thu gọn.
- v624 (27-11): dòng khóa bảo vệ dữ liệu cá nhân đổi sang khung vàng nhạt (PA B, demo `de-xuat/demo-dong-khoa-mau-2026-11-27.*`).
- v625 (27-11): thẻ Bạn viền mảnh 1px như khối đương sự khác (bỏ bóng viền trong).
- v626 (27-11): bỏ dòng "Xem đơn TN-…" dưới Việc cần làm ở Chi tiết vụ án.
- v627 (27-11): Việc cần làm thu gọn theo PA B – ô "+n việc khác" nét đứt vàng, bung tại chỗ, "Thu gọn" cuối khối (demo `de-xuat/demo-viec-can-lam-2026-11-27.*`).
- v628 (27-11): khối Thao tác PA D – tiêu đề "Gửi đề nghị đến Tòa án", thẻ có mô tả và chữ "Lập đơn →" (demo `de-xuat/demo-thao-tac-2026-11-27.*`).
- v629 (27-11): bỏ thanh Cấp xét xử ở đầu Chi tiết vụ án (phá sản giữ nguyên).
- v630 (27-11): Chi tiết vụ án – "&" thành "và" ở 2 tiêu đề khối; màn chọn loại đơn từ vụ án còn "&", chờ quyết định.
- v631 (27-11): màn chọn loại đơn từ vụ án – "&" thành "và" ("Giao nộp và sao gửi…", "Trước và sau thụ lý").
- v632 (27-11): Vụ án, vụ việc của tôi – Thụ lý "ngày · Số thụ lý", lọc cấp theo ảnh, lọc "Đã nhập vào vụ án khác", thẻ khóa, nhãn cấp GĐT/ST lần 2, tab "Bản án, quyết định", lọc lần thụ lý ở 4 tab.
- v633 (27-11): khối Gửi đề nghị đến Tòa án – "Lập đơn →" thành biểu tượng (+) nền tròn nhạt.
- v634 (27-11): khối Gửi đề nghị đến Tòa án – bỏ dòng mô tả dưới tiêu đề.
- v635 (27-11): tab Các cấp xét xử – Giai đoạn tố tụng quay dọc timeline (đã qua chữ đen, chưa đến chữ xám).
- v636 (27-11): tab Các cấp xét xử – bỏ dòng phiên dưới Giai đoạn tố tụng.
- v637 (27-11): Chi tiết vụ án theo trang "Vụ án của tôi" bản 1.2 – 6 câu đã chốt (tab, Định danh, thẻ lần thụ lý, banner, nhóm đương sự vụ bị nhập, khóa nút).
- v638 (28-11): Đơn yêu cầu khác theo 16 câu đã chốt ở phiên fork (TONG_HOP.md trong de-xuat/demo-don-yeu-cau-khac-2026-11-27).
- v639 (30-11): áp dụng 12 mục chọn 29-11 cho Hòa giải G17 (G17-002/003/005/006/013/014/017/019/029), xem de-xuat/CHO_AP_DUNG.md mục Đã áp dụng.
- v640 (30-11): áp kiểu đã chốt cho các màn tương tự trong G17 (hoãn phiên G17-007/008/030/034, bước 4 xem xét lại G17-016). File tổng hợp màn duy nhất: de-xuat/tong-hop-man/TATC_Mobile_TongHop_ManHinh.html.
- v641 (30-11): G17-010 bỏ dòng mô tả bảng chọn Hòa giải; dòng lỗi tải tài liệu (TlSd) gộp vào khối tài liệu ở mọi luồng.
- v642 (30-11): G17-026 hộp lỗi tải văn bản tống đạt hiện lại câu lỗi.
- v643 (30-11): G06-004 bỏ dòng mô tả ghi chú; G06-023, G06-024 bỏ nút Quay lại.
- v644 (30-11): ô tải lên đổi nét đứt thành nét liền mảnh ở mọi màn.
- v645 (30-11): bỏ mọi viền nét đứt còn lại (khối trống, ô QR, nút +n việc khác) – nét liền mảnh.
- v646 (30-11): G05-007 Loại đơn chuyển vào Bộ lọc, bỏ hàng chip và chip đang lọc.
- v647 (30-11): bỏ 5 bảng chọn Trang chủ cũ G02-005→009, G05-010 theo bố cục mới (bỏ G05-012/013). Mức nền nerr nay là 4. Lệnh sửa của người dùng áp dụng luôn.
- v648 (30-11): Thông báo G03 theo web /thong-bao (chip 4 loại, ô tìm, nhãn loại, Đánh dấu tất cả đã đọc, Xem thông báo cũ hơn, bảng Cài đặt thông báo); thêm G03-002→006.
- v649 (30-11): Thông báo bỏ nút Xem thông báo cũ hơn, cuộn tới cuối tự tải.
- v650 (30-11): Thông báo bỏ dòng tổng số, thu khoảng cách giữa các nhóm.
- v651 (30-11): Thông báo – Cài đặt thành biểu tượng bánh răng (caiDat), thêm G03-007 tab Chưa đọc.
- v652 (30-11): Thông báo PA A – Tabs 4 mục chia đều, nút ✓ đánh dấu tất cả ở header, bỏ "Loại thông báo" trong Cài đặt.
- v653 (30-11): Thông báo – nút header Đánh dấu tất cả đã đọc đổi sang 2 dấu tích, ẩn khi hết chưa đọc.
- v654 (30-11): Thông báo – 4 tab vào nút Bộ lọc, Đánh dấu đã đọc cùng hàng bên trái; thêm G03-008.
- v655 (30-11): Miễn, giảm bước 1 – hộp đã ký số + hộp hạn nộp chung một khối trắng, cách 8px.
- v656 (30-11): G07 – bước 4 ghi chú vào khối trắng; màn quá hạn / không có quyền theo style màn chặn. File tổng hợp chưa cập nhật (khớp đến v655).
- v657 (30-11): Miễn, giảm bước 2 – bỏ tiêu đề khối và dòng Danh mục theo Điều. File tổng hợp chưa cập nhật (khớp đến v655).
- v658 (30-11): Rút đơn G08-004 – hộp chặn vào khối trắng. File tổng hợp chưa cập nhật (khớp đến v657).
- v659 (30-11): 24 màn G09–G15 – hộp ghi chú/cảnh báo/hạn vào khối trắng (hàm KhT). File tổng hợp chưa cập nhật (khớp đến v657).
- v660 (30-11): Câu hỏi thường gặp PA A – khối lọc trắng, nút Chủ đề thay hàng chip, khối chủ đề tràn mép. File tổng hợp chưa cập nhật (khớp đến v659).
- v661 (30-11): Câu hỏi thường gặp – lỗi tải, khối trống, thẻ góp ý vào khối trắng. File tổng hợp chưa cập nhật (khớp đến v660).
- v662 (30-11): Đăng ký tài khoản theo web /dang-ky – Cá nhân 4 bước, Tổ chức 5 bước, từ nút Đăng ký ngay ở Đăng nhập; 20 màn dkCn…dkOk, đã thêm vào file tổng hợp là G01-003 → G01-022 (1669 màn).
- v663 (30-11): Nút màn kết quả gửi đơn theo web – bỏ mgOk/grgdtOk/grttOk (về chi tiết kèm thông báo), đổi nút 7 màn rdOk, sdOk, trOk, bpOk, gsgdtOk/gsttOk, kcsOk, ykcOk; đã cập nhật file tổng hợp: bỏ G07-006, G15-044, G15-055 (ghi ở ma-man.json mục bo), thay ảnh 8 màn, còn 1666 màn.
- v664 (30-11): Bỏ dòng chữ bị gạch ở G10-001, G10-002, G10-004, G10-005 (nhánh rút) và G11-005; đã cập nhật file tổng hợp (thay ảnh G10-001…010 trừ 003, G11-003, G11-005).
- v665 (30-11): Bỏ chữ tương tự ở nhánh Thay đổi, bổ sung của tr2, tr4, tr5; đã cập nhật file tổng hợp (thay ảnh G10-001…010 trừ 003, G11-003, G11-005).
- v666 (30-11): G09-007 câu dẫn thành hộp cảnh báo vàng "Lưu ý:" (PA A); file tổng hợp chưa cập nhật.
- v667 (30-11): Hộp cảnh báo "Lưu ý:" PA A áp thêm cho Sửa đơn nhánh biểu mẫu điện tử và Sửa đổi, bổ sung đơn GĐT/TT bước 2; file tổng hợp chưa cập nhật.
- v668 (30-11): G09-002 bỏ câu dẫn biểu mẫu điện tử; file tổng hợp chưa cập nhật.
- v669 (30-11): Bỏ câu dẫn gạch ở G07-004, G08-001, G08-002, G08-003; file tổng hợp chưa cập nhật.
- v670 (30-11): Bỏ câu mô tả Ký số mặc định của KyGuiSd (mọi màn ký gửi) và 2 câu dẫn rút đơn ở GĐT/TT, phản tố, yêu cầu độc lập; file tổng hợp chưa cập nhật.
- Cập nhật file tổng hợp theo v666–v670 (30-11): so chữ từng màn v665/v670, thay ảnh 48 màn đổi (G07–G24), vẫn 1666 màn.
- v671 (30-11): G09-001 phần hạn thành hộp cảnh báo đồng hồ (PA C), màu theo trạng thái hạn; file tổng hợp chưa cập nhật.
- v672 (30-11): G10-003 khối Hệ quả PA A rộng 100%; bỏ câu gạch G10-007, G10-010; file tổng hợp chưa cập nhật.
- v673 (30-11): G10-013 câu điều kiện giữ nguyên, đặt trong hộp cảnh báo vàng (PA A); file tổng hợp chưa cập nhật.
- v674 (30-11): BPKCTT bỏ phần gạch ở G11-001, G11-007, G11-009 (nút Quay lại chi tiết đơn); file tổng hợp chưa cập nhật.
- v675 (30-11): G12-004 bỏ 2 câu gạch; khối "Phải báo kết quả cho Tòa án" đang chờ chọn phương án; file tổng hợp chưa cập nhật.
- v676 (30-11): G12-004 khối "Phải báo kết quả cho Tòa án" thành hộp cảnh báo dưới lựa chọn phương thức (PA C); file tổng hợp chưa cập nhật.
- Cập nhật file tổng hợp theo v671–v676 (30-11): so mã HTML từng màn v670/v676, thay ảnh 15 màn (G09-001/010/011, G10-003/007/008/009/010/013, G11-001/002/006/007/009, G12-004), vẫn 1666 màn.
- v677 (30-11): Sao gửi bỏ câu gạch ở G12-001, G12-002, G12-003 và dòng "Xem trước văn bản" ở G12-006; file tổng hợp chưa cập nhật.
- v678 (30-11): G12-005 khối nghĩa vụ thành dải cảnh báo vàng rộng 100% có số 1/2 (PA B); file tổng hợp chưa cập nhật.
- v679 (30-11): G12-005 hộp vàng nằm trong khối trắng rộng 100% (bo góc), thay dải vàng sát mép v678; file tổng hợp chưa cập nhật.
- v680 (30-11): Quản lý đơn sheet 1 – áp 41 case F theo demo đã chốt; mã ở cuối proto.js/proto.css, 43 màn mới trong nhóm Theo dõi vụ án, vụ việc (khóa dq* → app*); file tổng hợp chưa cập nhật.
- Cập nhật file tổng hợp theo v677–v680 (30-11): so mã HTML từng màn v676/v680, thay ảnh 50 mã màn (G04-102/103, G05, G06, G08-006, G12-001/002/003/005/006, G26-003/004/028/029/030); thêm 41 màn mới của Quản lý đơn sheet 1: G05-012–015, G06-036–069, G16-070, G26-038–039; 1666 → 1707 màn.
- v681 (01-12): tên màn Quản lý đơn bỏ số testcase "1.x –", đặt theo thiết kế; không đổi giao diện, file tổng hợp không cần cập nhật.
- v682 (01-12): G22-034 Hủy bỏ BPKCTT bước Xem lại kiểu Miễn, giảm án phí, nút sửa về bước 1; file tổng hợp chưa cập nhật.
- v683 (01-12): Thay đổi BPKCTT bước Xem lại cùng kiểu v682, nút sửa về bước 1; file tổng hợp chưa cập nhật.
- v684 (01-12): G10-010 hộp đã ký số vào đầu khối Biểu mẫu điện tử, hộp vàng khóa (PA C); file tổng hợp chưa cập nhật.
- v685 (01-12): hộp đã ký số kiểu PA C cho Miễn giảm b1, BPKCTT b2, Đơn yêu cầu khác b2 (KhoaNv); file tổng hợp chưa cập nhật.
- Cập nhật file tổng hợp theo v681–v685 (01-12): so mã HTML từng màn v680/v685, thay ảnh 6 màn (G07-010, G10-010, G11-006, G20-087, G22-029, G22-034), vẫn 1707 màn.
- v686 (01-12): G15-049 (và Tái thẩm cùng hàm) 2 ghi chú thành hộp thông tin trong khối trắng 100% (PA C).
- v687 (01-12): G20-130 bộ lọc lần thụ lý trong khối trắng, nhãn trên, ô chọn rộng hết (PA C), áp chung 5 tab.
- v688 (01-12): G42-001 Chữ ký số – khối rộng 100%, hộp ký từ xa vào khối mặc định, khung chọn nền trắng viền (PA C).
- v689 (01-12): nhóm G42 còn lại (khai báo chứng thư, thử ký tệp, lỗi tải, lịch sử ký) khối rộng 100%, chữ trong khối trắng. File tổng hợp đã cập nhật đến v689.
- v690 (01-12): G42 Lịch sử ký – ngày gộp vào bảng lọc, dải khoảng ngày + Bộ lọc dưới thanh tab (PA C3).
- v691 (01-12): bảng Lọc lịch sử ký theo kiểu Bộ lọc hộp thư (viên chọn Trạng thái có số, ô chọn Đơn, Thời gian ký).
- v692 (01-12): Lọc lịch sử ký – Trạng thái thành ô chọn như Đơn, bỏ nhãn Thời gian ký.
- v693 (01-12): Lọc lịch sử ký – bỏ số đếm ở Trạng thái.
- v694 (01-12): G42-010 Danh sách tệp đã ký kiểu danh sách kẻ ngăn, Đã ký xanh / Lỗi đỏ, nút mắt (PA A).
- v695 (01-12): Chi tiết đơn – Các bên trong đơn bỏ dòng tóm tắt số bên và tiêu đề nhóm.
- v696 (01-12): Chi tiết đơn – Các bên trong đơn theo kiểu Chi tiết vụ án (PA C). File tổng hợp đã cập nhật đến v696.
- v697 (01-12): Chi tiết đơn – nhiều việc cần làm hiện như Chi tiết vụ án (PA A); file tổng hợp chưa cập nhật; chưa push.
- v698 (01-12): Chi tiết đơn – án phí và chi phí tố tụng cũng theo kiểu Việc cần làm; file tổng hợp chưa cập nhật; chưa push.
- v699 (01-12): Đăng ký người bảo vệ – dòng nhắc "Chỉ hiển thị 1.000 đăng ký mới nhất." cuối danh sách khi bị cắt (PA B), màn mới defendersCatBot; file tổng hợp chưa cập nhật; chưa push.
- v700 (01-12): Chi tiết đơn – Việc cần làm căn thẳng lề; nhãn "Ngày sinh" thay "Ngày, tháng, năm sinh".

**Rà soát kết quả test sheet 1 Vụ án (26-11-2026)**: file ghi 21 F (chạy 24-11 trên v582). Đối chiếu lại trên v612: 17 case không còn lỗi (đã sửa ở v583 hoặc web đã đổi, vd 1.26 web thay khối "Đơn gốc" bằng bảng ngày 23/11). Còn 4 case, người dùng quyết định: 1.1 không bổ sung (Trang chủ không có thẻ "Vụ án của tôi"), 1.9 giữ đã bỏ nút sao chép mã, 1.18 không thêm "Về danh sách" ở màn lỗi (giữ quy tắc 21/11; đã demo), 1.30 áp ở v613. File Excel chưa được ghi lại kết quả (chờ người dùng cho phép).

**Còn mở / ghi chú**
- Chờ trả lời: áp đầu thẻ đương sự kiểu v612 (tên + "Bạn" trái, vai trò nhãn phải) cho Chi tiết đơn và phá sản? (phần dòng nhãn–giá trị đã đồng nhất ở v615)
- Khác web, chưa sửa: web ghi "Vai trò của bạn", prototype ghi "Tư cách của bạn"; web có nút sao chép mã (prototype bỏ từ v583 theo duyệt cũ).
- Lỗi có từ trước (đã có ở v611): luồng Tổ chức, thẻ "Hoàng Dương" ở Các bên đương sự Chi tiết vụ án không đổi thành "Công ty ABC".
- `skills/gen-ui-mobile/SKILL.md` chưa ghi đường dẫn trang mới (người dùng chọn để nguyên).
- Bản đăng có liên kết tải tệp không chạy trong trình xem claude.ai (có từ bản cũ, chưa sửa).

**Không còn việc đang làm dở.** v610–v617 đã push git (commit 8bcc33b, 27-11-2026) (tệp đã sửa: `prototype-src/src`, `prototype-src/dist`, `prototype-app/index.html`, `prototype/Prototype-TATC-v610…v617.html`, 2 tài liệu design system, tệp này; mã demo mới ở `tools/kiem-tra/demo-mau/` chưa rõ có push – hỏi trước). Chưa push: các tệp ghi chú trong `tai-lieu/` (cau-tra-loi-*, ra-soat-*, de-xuat-*, demo-*) và thư mục `de-xuat/`, `ra-soat-ux/` – vẫn có trên máy.

---

## 1. Thư mục gồm những gì

| Thư mục | Nội dung | Dùng khi |
|---|---|---|
| `tai-lieu/` | `design-system-day-du.md` (bản đầy đủ), `design-system-chot-2026-10-30.md` (quyết định đã chốt + nhật ký v1–v337), `ghi-nho-du-an.md` (ghi nhớ của tài khoản cũ) | Tải lên Project ở tài khoản mới; đọc trước khi thiết kế |
| `skills/` | `gen-ui-mobile.zip` (gói skill để tải lên), `gen-ui-mobile/SKILL.md` (nội dung đọc được) | Cài skill ở tài khoản mới |
| `design-system/` | Design system TuPhap: `README.md`, `tokens.json`, `tokens.css`, `components/` (bundle.js, bundle.css, index.d.ts, README + preview từng component), `fonts/`, `vendor/` (React 18.3.1) | Tra cứu component, token; mở các tệp preview `.html` trực tiếp trên máy |
| `prototype-src/` | **Mã nguồn prototype** (`src/`), design system dùng khi dựng (`ds/` – chỉ có tệp cần để dựng: tokens, bundle, React; README và preview từng component xem ở `design-system/components/`), ảnh và phông (`assets/`), phần đầu/cuối của bản app (`app-shell/`), công cụ (`tools/`), bản dựng sẵn (`dist/`) | Sửa prototype |
| `prototype/` | `Prototype-TATC-v337.html` – bản mới nhất (chép từ `prototype-src/dist/prototype-test.html`), chạy độc lập, mở bằng trình duyệt, không cần mạng (`Prototype-TATC-v307.html`, `Prototype-TATC-v310.html` là bản xuất trước, giữ lại) | Xem nhanh, gửi người khác |
| `prototype-app/` | Server xem trên điện thoại (HTTP 8080, HTTPS 8443), cài thành app (PWA). Hướng dẫn: `HUONG-DAN.txt` | Xem trên điện thoại |

Các tệp trong `prototype-src/dist/` (tạo bằng `tools/build.py`):

- `artifact.html` – nội dung đăng lên claude.ai bằng công cụ Artifact (React tải từ cdnjs). Đã kiểm tra: giống từng byte với bản v310 đang đăng ở tài khoản cũ.
- `prototype-test.html` – bản đầy đủ, React nhúng sẵn; dùng để chạy kiểm tra.
- `app-index.html` – `index.html` cho `prototype-app/`.

---

## 2. Các bước bắt đầu ở tài khoản mới

1. **Tạo Project** trên claude.ai, đặt tên `Mobile TATC`. Tải lên 2 tệp trong `tai-lieu/`: `design-system-day-du.md` và `design-system-chot-2026-10-30.md` (giữ nguyên tên).
2. **Cài skill** `gen-ui-mobile`: vào phần Skills trong Settings của claude.ai, chọn tải skill lên, chọn `skills/gen-ui-mobile.zip`.
   - [Unverified] Tên menu có thể khác theo phiên bản ứng dụng (thường ở Settings → Capabilities → Skills).
3. **Mở Claude desktop → Cowork**, gắn phiên vào Project `Mobile TATC`, kết nối thư mục `E:\TATC\Mobile\Design_System`.
   - Khi cần đọc mã nguồn web để vẽ màn mới: kết nối thêm `E:\TATC\sourcecode\tatc.workspace`.
4. **Câu lệnh đầu tiên** gửi Claude:
   > Đọc E:\TATC\Mobile\Design_System\00-BAT-DAU-TU-DAY.md và làm theo.
5. **Việc Claude làm ở phiên đầu tiên** (mục 3A): dựng lại prototype, kiểm tra, đăng thành trang mới "Prototype TATC Gen UI" ở tài khoản mới, ghi đường dẫn mới vào 2 tài liệu Project và vào `skills/gen-ui-mobile/SKILL.md` (hỏi người dùng trước khi sửa skill).
6. **Tùy chọn – ghi nhớ**: nói với Claude "hãy ghi nhớ các điều trong tai-lieu/ghi-nho-du-an.md" để tài khoản mới có cùng ghi nhớ.

**Đường dẫn của tài khoản cũ** (tài khoản mới không mở được, trừ khi chủ tài khoản cũ chia sẻ):

- Prototype TATC Gen UI: https://claude.ai/artifact/CKnVgGSByzDJD7vDSWCnDd (trang hiện tại: https://claude.ai/artifact/QFaFJNrTFpgneAhjnYPiXM)
- Trang design system: https://claude.ai/artifact/1GbaHfiE2GAprpV1qBCwQ7 → thay bằng thư mục `design-system/`
- Bản duyệt 74 màn (không cập nhật): https://claude.ai/artifact/QyVS6ngwmdVEyPyvtfpEwU
- Prototype app TATC (dừng ở v250, không cập nhật): https://claude.ai/artifact/RsNHijiJbodLQbodMuAVsH

---

## 3. Quy trình làm việc (cho Claude)

Vùng làm việc cloud của mỗi phiên là tạm thời. **Bản gốc luôn là thư mục `E:\TATC\Mobile\Design_System\prototype-src` trên máy người dùng.** Sửa xong phải ghi lại vào đó.

### 3A. Đầu phiên – dựng lại môi trường

1. Chép (stage) các tệp cần để dựng vào vùng làm việc cloud, giữ nguyên cấu trúc thư mục `prototype-src/`:
   - `src/`: `s1.js`, `s2.js`, `s3.js`, `s5.js`, `proto.js`, `page.css`, `proto.css`
   - `ds/tokens.json`, `ds/components/bundle.js`, `ds/components/bundle.css`, `ds/vendor/react.production.min.js`, `ds/vendor/react-dom.production.min.js`
   - `assets/`: `logo.png`, `vneid.png`, `splash.jpg`, `login-bg.jpg`, `hero.jpg`, `fonts/Roboto-Regular.woff2`, `fonts/Roboto-Medium.woff2`, `fonts/Roboto-Bold.woff2`
   - `app-shell/head.html`, `app-shell/tail.html`
   - `tools/build.py`, `tools/test_jump.js`, `tools/shot.js`
2. Dựng: `cd prototype-src && python3 tools/build.py`
3. Kiểm tra: `node tools/test_jump.js $PWD/dist/prototype-test.html` → kết quả đúng: `visited 499 empty [] errors []` ở v337 (con số màn tăng khi thêm màn; màn chào `splash` ít chữ là bình thường). Kiểm tra cả 2 luồng: chạy lại sau khi gọi `datLoaiTK('tc')` (luồng Tổ chức) trong trang.
4. Phiên đầu tiên ở tài khoản mới: đăng `dist/artifact.html` bằng công cụ Artifact thành trang mới, tiêu đề **Prototype TATC Gen UI**. Ghi đường dẫn mới vào đầu 2 tài liệu Project. Các phiên sau: cập nhật đúng trang đó (không tạo trang mới).

### 3B. Mỗi lần sửa (vNNN = số phiên bản tiếp theo, bắt đầu từ v311)

1. **Sao lưu trước khi sửa**: chép `dist/artifact.html` hiện tại thành `backups/prototype-tatc-gen-ui-mobile.bak-YYYYMMDD-HHMM.html` (giờ Việt Nam; nếu trùng tên thêm `-b`). Thư mục `backups/` nằm trong `prototype-src/`. Người dùng yêu cầu (11/11/2026): mỗi lần sửa đều sao lưu, **chỉ giữ 5 bản gần nhất** (xóa bản cũ hơn).
2. Sửa tệp trong `src/` (không sửa trực tiếp tệp trong `dist/`).
3. Dựng: `python3 tools/build.py`
4. Kiểm tra: `node tools/test_jump.js $PWD/dist/prototype-test.html` → không có màn rỗng, không có lỗi.
5. Chụp màn để tự xem hoặc gửi người dùng: `node tools/shot.js $PWD/dist/prototype-test.html <id màn>[@cuộn] …` → ảnh trong `prototype-src/shots/`.
6. Đăng lại `dist/artifact.html` lên trang Prototype TATC Gen UI của tài khoản mới, kèm nhãn ngắn (ví dụ `v311 …`). Người dùng yêu cầu tự đăng sau mỗi lần sửa đã kiểm tra xong, không cần hỏi lại.
7. Ghi lại vào máy người dùng (không ghi đè nếu người dùng vừa sửa tệp – dùng kiểm tra thời gian sửa tệp):
   - tệp `src/` đã đổi, 3 tệp `dist/`, bản sao lưu trong `backups/`;
   - `dist/app-index.html` chép thành `prototype-app/index.html` (điện thoại tự tải lại nếu server đang chạy).
8. Ghi nhật ký: thêm 1 dòng `- DD/MM/2026 (vNNN): <thay đổi>` vào cuối cả 2 tài liệu Project (`design-system-chot-2026-10-30.md`, `design-system-day-du.md`), rồi ghi lại 2 tài liệu vào `tai-lieu/`.
9. Báo người dùng bằng tiếng Việt, ngắn gọn, kèm đường dẫn bản sao lưu.

### 3C. Ghi chú kỹ thuật

- Bố cục mã: `s1.js` (khung điện thoại, thanh trạng thái, thanh điều hướng, thành phần dùng chung), `s2.js`, `s3.js`, `s5.js` (các màn), `proto.js` (khung prototype: danh sách màn `GROUPS2`, luật điều hướng `R`, ô "Đi tới màn bất kỳ"). Thứ tự nạp: s1, s2, s3, s5, proto.
- Nút bấm chuyển màn: luật `R` khớp nhãn nút → gán `data-pt-go`. Nút xử lý tại chỗ phải nằm trong danh sách `LOCAL` của `proto.js` (ví dụ `.acc-l`, `.acc-form .tp-select-btn`).
- Nền mờ `tp-scrim` kích hoạt quay lại màn trước; hộp riêng dùng `ph-scrim`.
- Thanh thông báo nổi: `window.__ptSnack('…')`.
- Khung điện thoại 430×932 (iPhone 14 Pro Max), co theo cửa sổ.
- Token màu không có `--brand`; đỏ chủ đạo dùng `--brand-800`, đỏ tươi `--court-red`.
- Dựng trên Windows: `build.py` mặc định ghi xuống dòng CRLF; bọc `builtins.open` để ép `newline='\n'` rồi chạy `runpy.run_path('tools/build.py', run_name='__main__')`.
- Bộ xử lý bấm của prototype chạy ở pha capture (`onClickCapture` trên `.pt-phone`): muốn chặn chuyển màn thì chỉ gắn `data-pt-go` khi hợp lệ, còn lại dùng lớp `pt-chk` (đã có trong `LOCAL`) + `onClick`. Luật `R` có thể trả về hàm (vd "Nộp đơn ngay" → `draftNoRep` với tổ chức, `draftAsk` với cá nhân).
- Loại tài khoản (v333): biến `LOAI_TK`, hàm `laTC()`, `datLoaiTK(v)` ở `s1.js`. Luồng Tổ chức có lớp thay dữ liệu hiển thị trong `proto.js` (`ttApply`, theo dõi bằng `MutationObserver` trên `document.body`): Hoàng Dương → Công ty ABC, CCCD → Mã số thuế, thường trú → Địa chỉ trụ sở, ẩn Ngày sinh/Giới tính/Quốc tịch/Ngày cấp/Nơi cấp của tổ chức.
- Mẫu danh sách chuẩn (v335–v336): thẻ theo `QdCard` của Danh sách đơn và tiến trình (hàng nhãn trạng thái + tình trạng · tên đậm · dòng nhãn – giá trị `qc-ben` · khối "Việc cần làm"); header kiểu `DsShell` (quay lại, tên màn, nút đỏ góc phải).

---

## 4. Quy tắc làm việc (giữ nguyên, áp dụng mọi phiên)

Lời người dùng, giữ nguyên câu chữ:

- "Không xóa file của người dùng. Trước khi sửa prototype phải tạo bản sao lưu."
- "tuyệt đối không được tự ý chốt rồi mới hỏi có đồng ý k"
- "phần nào k chắc chắn. hãy hỏi lại"
- Từ nay, khi có điều gì chưa chắc chắn, hỏi người dùng trước, không tự quyết định.

Cách hiểu các từ người dùng hay dùng:

- **"đề xuất"**: làm 3 phương án, có ảnh chụp từng phương án, hỏi bằng câu hỏi lựa chọn (AskUserQuestion). Không áp dụng vào prototype trước khi người dùng chọn.
- **"demo"**: làm bản cho xem rồi chờ người dùng quyết định.
- **"stop" / "dừng"**: dừng ngay và hoàn tác phần đang làm dở.
- **"app"**: hiểu là app Mobile.

Nội dung và thiết kế:

- Chỉ dùng nội dung có trong mã nguồn web, trang web hoặc ảnh người dùng gửi. Câu chữ còn thiếu để trong ngoặc vuông, ví dụ `[Câu lỗi khi chưa chọn Tòa án]`.
- Không đổi thứ tự trường của web khi chưa được yêu cầu.
- Cỡ chữ chỉ dùng 10 / 12 / 14 / 16 / 20 / 24. Ngoại lệ đã duyệt: 18px (tên cổng ở màn chào và màn Đăng nhập; tiêu đề bảng từ đáy 18/26); thẻ đơn và thẻ thư dùng 13px / 15px.
- Prototype không kiểm tra bắt buộc nhập; chỉ giữ dấu * để đánh dấu.
- Component mới cho design system: đề xuất 3 phương án; chỉ thêm sau khi người dùng chọn.

An toàn và nơi lưu:

- Không bao giờ nhập tài khoản, mật khẩu. Trang cần đăng nhập: đọc giao diện từ mã nguồn, hoặc nhờ người dùng tự đăng nhập / gửi ảnh chụp.
- Không lưu prototype vào Desktop. Chỉ làm và lưu trên trang "Prototype TATC Gen UI" (của tài khoản mới) và thư mục này.
- Lưu ý: `skills/gen-ui-mobile/SKILL.md` còn ghi "cập nhật prototype trên Desktop" và đường dẫn design system của tài khoản cũ. Quy tắc ở mục này thay thế các chỗ đó.

Trả lời:

- Tiếng Việt, ngắn gọn.
- Theo quy định của tổ chức (Reality Filter): điều chưa kiểm chứng phải ghi nhãn [Inference] / [Speculation] / [Unverified]; nói sai thì đính chính bằng "Correction: …".

---

## 5. Xem prototype trên điện thoại

1. Cần Node.js trên máy tính. HTTPS cần thêm OpenSSL (có sẵn trong Git for Windows).
2. Bấm đúp `prototype-app\start-all.bat` → mở 2 cửa sổ server (HTTP 8080, HTTPS 8443). Giữ 2 cửa sổ chạy.
3. Trên điện thoại (cùng mạng Wi-Fi nội bộ), mở `http://<IP máy tính>:8080/mobile-setup.html` và làm theo hướng dẫn.
4. Cài thành app (Android và iPhone) cần mở qua HTTPS 8443 và cài chứng chỉ `preview-ca.crt` một lần.
5. Chi tiết, xử lý khi đổi IP, gỡ bỏ: `prototype-app\HUONG-DAN.txt`.

- [Unverified] Địa chỉ IP trong `HUONG-DAN.txt` ([máy dựng prototype]) là IP lúc cấu hình; IP máy có thể đã đổi.
- Thư mục `E:\TATC\sourcecode\tatc\prototype-app` (bản cũ) vẫn giữ nguyên; có thể dùng một trong hai.

---

## 6. Tình trạng khi xuất

- Cập nhật 12/11/2026 (v337): không còn việc đang làm dở. Thay đổi v311–v337 ghi ở cuối 2 tài liệu trong `tai-lieu/`; ảnh đề xuất và ảnh chụp trong `prototype-src/shots/`.
- Chưa làm: chỉnh khung theo Samsung S26 Ultra (người dùng chọn giữ 430×932).
- Mục "Còn chờ quyết định" và "Còn chờ cung cấp" xem trong `tai-lieu/design-system-chot-2026-10-30.md`.
