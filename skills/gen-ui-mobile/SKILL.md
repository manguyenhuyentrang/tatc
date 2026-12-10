---
name: "gen-ui-mobile"
description: "Dùng khi cần thiết kế lại hoặc cập nhật màn hình app mobile TATC theo một URL web: đọc mã nhánh develop (chỉ đọc, không pull), áp design system Cổng Dịch vụ Tư pháp, cập nhật prototype TATC (một tệp duy nhất Prototype-TATC.html). Dùng cả khi người dùng nhờ rà soát UX prototype TATC (vùng chạm, tương phản, cỡ chữ, nhãn đọc màn hình, xác nhận thao tác xóa/hủy/đăng xuất, hộp thoại có lối thoát) – skill có bộ luật lọc từ ui-ux-pro-max và hai script rà soát tự động."
---

# Gen_UI_Mobile – thiết kế màn mobile TATC từ URL web

## Quy tắc chung

- **Không chắc chắn thì hỏi lại người dùng** (dùng AskUserQuestion) trước khi quyết định: màn nào cần làm, trường nào hiển thị, nhãn chữ, vị trí trong luồng, có thêm component mới hay không, xung đột git, ghi đè file.
- Chỉ vẽ nội dung có thật trong mã nguồn hoặc trang web. Câu chữ còn thiếu thì để trong ngoặc vuông, ví dụ `[Câu lỗi khi chưa chọn Tòa án]`.
- Không bao giờ nhập tài khoản, mật khẩu. Nếu URL cần đăng nhập, đọc giao diện từ mã nguồn; nếu vẫn thiếu, nhờ người dùng tự đăng nhập hoặc gửi ảnh chụp màn hình.
- Không xóa file của người dùng. Trước khi sửa prototype phải tạo bản sao lưu src. Chỉ có một bản prototype duy nhất (Prototype-TATC.html), không tạo tệp prototype mới.
- Sửa giao diện không đổi câu chữ (tiêu đề, nhãn, câu thông báo) trừ khi người dùng yêu cầu; chỉ đổi bố cục, kiểu hiển thị.
- **UX trước, hình thức sau.** Người dùng đánh giá thiết kế theo trải nghiệm: dễ quét, rõ nhóm, rõ chỗ bấm, màu có nghĩa, không mất thông tin. Một thay đổi chỉ lạ mắt mà không giải quyết vấn đề nào thường bị loại. Bộ luật UX của dự án nằm trong `references/ux-checklist.md`; đọc mục 1–2 của tệp đó trước khi thiết kế.
- **Thứ tự ưu tiên khi luật xung đột:** yêu cầu của người dùng → quyết định đã chốt (`design-system-chot-2026-10-30.md`) → token và component TuPhap → luật UX lấy từ ui-ux-pro-max. Ví dụ: thang chữ 14/12px của design system thắng khuyến nghị 16px; nút nhỏ 36px giữ hình nhưng nới vùng chạm vô hình lên 44px.

## Đầu vào

- **URL web** của chức năng cần làm (ví dụ `https://dichvutuphap.uat.toaan.gov.vn/vu-an`). Nếu người dùng chưa đưa URL, hỏi trước khi làm.

## Bước 1. Lấy mã nguồn mới nhất

`E:\TATC\sourcecode` **chỉ đọc**: không pull, checkout, stash, reset, sửa, tạo hay xóa gì trong đó (quy tắc ở `E:\TATC\AGENTS.md`).

1. Thư mục mã nguồn: `E:\TATC\sourcecode\tatc.workspace`, gồm nhiều repo git con (`tatc.congdichvu.web`, `tatc.congdichvu.coreapi`…). Bản checkout trên máy có thể là nhánh cũ, **không đọc trực tiếp bản checkout**. Nếu thư mục chưa được kết nối với phiên, xin quyền truy cập (một lần, nêu rõ lý do).
2. Với từng repo con cần đọc: `git fetch` rồi xuất nhánh develop ra thư mục tạm (scratchpad):
   ```bash
   git -C <repo con> fetch origin
   git -C <repo con> archive origin/develop | tar -x -C <thư mục tạm>/<tên repo>
   ```
   Repo không có `develop` thì dùng `origin/main`.
3. Nếu fetch lỗi (cần đăng nhập git, mạng chặn): dừng lại, báo đúng lỗi và hỏi người dùng.
4. Báo ngắn: commit mới nhất của `origin/develop` mỗi repo (mã, ngày, tiêu đề).

## Bước 2. Đọc chức năng từ URL

1. Từ đường dẫn URL (ví dụ `/vu-an`), tìm route tương ứng trong mã nguồn (router, menu, tên component, trang). Nếu có nhiều chỗ khớp hoặc không tìm thấy: hỏi người dùng.
2. Ghi lại đầy đủ: tiêu đề màn, menu, tab, bộ lọc, trường thông tin (nhãn, bắt buộc hay không, kiểu dữ liệu, danh sách chọn), nút hành động, trạng thái, thông báo lỗi, màn chi tiết và luồng chuyển tiếp.
3. Đối chiếu với các màn đã có trong prototype (danh sách `GROUPS2` trong file). Hỏi người dùng nếu chưa rõ là **thêm màn mới** hay **sửa màn đã có**.
4. Trình bày cho người dùng danh sách màn sẽ thêm/sửa và luồng bấm trước khi vẽ (ngắn gọn). Chờ xác nhận nếu có điểm chưa chắc.

## Bước 2.5. Xác định vấn đề UX

Làm trước khi vẽ, để thiết kế bám vào vấn đề thật chứ không bám vào hình thức.

1. Xếp từng màn vào loại: danh sách, biểu mẫu nhiều bước, chi tiết, bảng từ đáy, trạng thái trống/lỗi/đang tải, điều hướng.
2. Với mỗi loại, mở mục tương ứng trong `references/ux-checklist.md` và chọn các luật áp được (ghi mã, ví dụ `UX-55` lỗi dưới ô, `APP-11` bảng từ đáy có lối thoát).
3. Nếu gặp vấn đề không có trong danh sách (ví dụ một kiểu tương tác lạ của web), tra sâu bằng ui-ux-pro-max (mục "Tra sâu" bên dưới).
4. Ghi lại 3–6 vấn đề UX chính của màn, kèm mã luật. Danh sách này dùng tiếp ở Bước 3 và Bước 4.5.

## Bước 3. Thiết kế theo design system

Nguồn design system (đọc trước khi vẽ):
- Thư mục design system: `E:\TATC\Mobile\Design_System\design-system\` (`README.md`, `tokens.json`, `components/<Tên>/README.md`, `components/index.d.ts`, `components/bundle.js`). Bản prototype dùng khi dựng là `prototype-src/ds/` – thêm/sửa component thì sửa ở đó rồi đồng bộ sang `design-system/`.
- Tài liệu: `tai-lieu/design-system-day-du.md` (bản đầy đủ) và `tai-lieu/design-system-chot-2026-10-30.md` (quyết định đã chốt, nhật ký vNNN).

Quy tắc đã chốt (bắt buộc):
- Chỉ dùng component của namespace `TuPhap` (React 18.3.1). Màu, chữ, khoảng cách lấy từ token, không viết mã màu trực tiếp.
- Cỡ chữ chỉ 10 · 12 · 14 · 16 · 18 · 20 · 22 · 24 (line-height 14/16/20/24/26/28/28/32; thêm 18 và 22 ngày 20/11/2026); khối nhãn – giá trị: nhãn 12/20, giá trị 14/20; 3 độ đậm 400/500/700.
- Nút cỡ thường, ô nhập một dòng, ô chọn, ô tìm cao 46px; nút nhỏ 36px chỉ dùng trong dòng/thẻ.
- Không đặt thông tin trực tiếp trên nền trang: gom mỗi nhóm vào khối trắng (`Blk(title, children, {action, flush})`); bộ lọc gom vào `Filt(...)`; `Stepper` nằm trong `Steps(steps, cur)`.
- Chữ dài quá chỗ hiển thị thì cắt bằng "…" ở mọi màn (tiêu đề header, tên đơn, tên tệp, ô chọn, nhãn). Người dùng đã xem các cách khác (xuống 2 dòng, co chữ, tiêu đề lớn) và chọn giữ "…", nên không đề xuất lại.
- Chữ 10px chỉ cho số đếm trên chip/huy hiệu, chữ "PDF" trên biểu tượng tệp, nhãn tháng và chữ trong trang văn bản mô phỏng; mọi chữ nội dung khác tối thiểu 12px.
- Nhãn có nền màu (loại đơn, loại việc) dùng cặp token `--tag-N-bg` / `--tag-N-text` của design system để đủ tương phản; không tự pha màu chữ trên nền nhạt.
- Nút, biểu tượng bấm được nhỏ hơn 44px: giữ hình, nới vùng chạm vô hình lên 44×44px bằng `::after`/`::before` định vị tuyệt đối (prototype đã có đoạn mã gắn lớp `hit44` tự động cho mọi nút nhỏ trong khung điện thoại). Không phóng to hình nút.
- Thao tác không hoàn tác được (xóa nháp, hủy yêu cầu đã gửi, rút đơn, thu hồi, xóa chứng thư, đăng xuất) phải hỏi xác nhận bằng hộp thoại giữa màn: tiêu đề là câu hỏi ("Hủy yêu cầu chuyển phương thức?", "Đăng xuất?"), một câu nói rõ hệ quả, nút "Không"/"Hủy" bên trái và nút hành động bên phải. Rút đơn đi qua luồng nhiều bước có bước xem lại thì không cần hộp thoại thêm. Riêng "Xóa dòng yêu cầu" trong biểu mẫu soạn đơn vẫn xóa ngay (người dùng đã xem demo hỏi lại / Hoàn tác và chọn giữ nguyên, 20/11/2026).
- Màn chức năng con: `AppBar variant="plain"` nền trắng (quay lại, tiêu đề 20 đậm một dòng căn trái, thao tác chữ đỏ bên phải; luồng nhiều bước đặt "Lưu nháp" ở header). Màn trên thanh điều hướng (Hồ sơ, Hộp thư, Cá nhân) giữ header đỏ `variant="page"`. Trang chủ không có banner.
- Nhãn trạng thái viết chữ thường ("Đã nhập", "Chờ xử lý").
- **Bộ màu Status-color** – 22 màu trạng thái, tình trạng (chốt 25-11-2026; người dùng gọi tên "Status-color"): `st-1`…`st-17`, `st-25`…`st-28`, `st-30`; đã bỏ hồng/tím (`st-18`…`st-24`, `st-29`), không dùng lại các số này. Mỗi trạng thái gán cố định 1 màu (chữ, nền, viền, chấm), xem `references/bo-mau-trang-thai.md`. Đã áp cho Vụ án và Đơn (v605); chức năng khác chỉ áp khi người dùng yêu cầu; đến lúc đó vẫn dùng 5 tông của `StatusBadge`.
- Danh sách: `SearchToolbar` (phương án C) trong khối bộ lọc; thẻ `RecordCard`/`CaseCard` chạm cả thẻ để mở chi tiết. Trạng thái trống: `EmptyState` (khung viền liền 1px – không dùng nét đứt, chốt 02/11/2026).
- Bảng chọn từ đáy: `Dialog variant="sheet"` + `MenuList` có `illustration`.
- **Cần component mới** (chưa có trong design system): đề xuất 3 phương án (trang so sánh) để người dùng chọn, chỉ thêm vào design system sau khi đã chọn. Không tự thêm.

Khi cần đưa nhiều phương án cho người dùng chọn:
- Mỗi phương án ghi một câu "giải quyết vấn đề UX nào", kèm mã luật ở Bước 2.5. Phương án nào không nói được điều này thì bỏ, vì người dùng đã nhiều lần loại các phương án chỉ đổi lưới, đổi màu thẻ hay xếp chồng thẻ.
- Làm gọn không được lược bớt thông tin: chỉ sắp xếp lại, căn lề, phân tầng chữ.
- Màu chỉ dùng token design system và phải mang nghĩa (trạng thái, mức hạn).
- Demo trước trên bản sao tạm: chỉ gửi ảnh bản demo và một câu hỏi (không gửi ảnh hiện tại, không liệt kê điểm khác); người dùng chốt rồi mới sửa prototype.

## Bước 4. Cập nhật prototype (MỘT bản duy nhất)

Chỉ làm việc và cập nhật trên **một bản prototype duy nhất** (chốt 09-12-2026). Không tạo thêm tệp `Prototype-TATC-vNNN.html` hay bản prototype riêng nào khác.

- Mã nguồn: `E:\TATC\Mobile\Design_System\prototype-src\src` (s1–s5.js, proto.js, page.css…), dựng bằng `python tools/build.py` → `dist/prototype-test.html`, `dist/app-index.html`, `dist/artifact.html`.
- Tệp prototype duy nhất: `E:\TATC\Mobile\Design_System\prototype\Prototype-TATC.html` – ghi đè bằng `dist/prototype-test.html` mỗi lần chốt; `prototype-app/index.html` ghi đè bằng `dist/app-index.html`.
- Trang claude.ai duy nhất: "Prototype TATC Gen UI" (https://claude.ai/artifact/TMLLSsyvG6UWZhKBRaYh21, từ 10-12-2026; trang đang công khai nên hỏi người dùng trước khi đăng bản mới) – đăng `dist/artifact.html` làm index.html sau mỗi lần chốt.
- Số phiên bản (vNNN) chỉ ghi trong nhật ký (tai-lieu/design-system-*.md, 00-BAT-DAU-TU-DAY.md), không dùng làm tên tệp.

1. Demo trước trên bản sao tạm (thư mục tạm, không sửa src gốc); gửi ảnh demo + một câu hỏi. Chỉ sửa src gốc khi người dùng chốt.
2. Khi chốt: sao lưu `src` vào `prototype-src/backups/src-bak-YYYYMMDD-HHMMSS` (giữ 5 bản gần nhất), chạy script vá (lưu ở `de-xuat/ban-va/`), dựng, kiểm tra lỗi toàn bộ màn (tools/kiem-tra: cdpeval.js + chk_all.js, nerr không tăng so với mức nền).
3. Ghi đè tệp prototype duy nhất và prototype-app, ghi nhật ký, đăng trang claude.ai.
4. Thêm/sửa màn: viết hàm màn cạnh nhóm tương ứng, đăng ký vào `SCR` và `GROUPS2` (proto.js), thêm `BASE` nếu cần, thêm luật `R` để nối luồng. Sửa bằng script đọc-sửa-ghi, không gõ lại cả tệp.
5. File tổng hợp màn (`de-xuat/tong-hop-man/TATC_Mobile_TongHop_ManHinh.html`, mã màn Gxx-nnn ở `ma-man.json`) chỉ cập nhật khi người dùng yêu cầu: chụp lại màn đổi/thêm, thay ảnh, dựng lại bản tách `prototype-src/dist/tong-hop/` rồi đăng trang "Tổng hợp màn hình TATC Mobile".
6. Push git chỉ phần đã chốt (src, dist, ds, prototype, prototype-app, tài liệu design system, skills, design-system); không đưa `de-xuat/`, `ra-soat-ux/`, `backups/`, `shots/`, `tai-lieu/ghi-nho-claude/`.

## Bước 4.5. Rà soát UX trước khi giao

Chạy sau bước kiểm tra 4.4 và trước khi báo kết quả.

1. **Rà soát tự động** các màn vừa thêm/sửa (cần Node 22+ và Google Chrome; script chỉ đọc trang, không sửa gì):
   ```bash
   node "<thư mục skill>/scripts/ux-audit.js" "<đường dẫn hoặc URL prototype>" <idMàn1>,<idMàn2> [--json]
   ```
   Script kiểm: vùng chạm < 44px (APP-6), phần tử bấm được thiếu tên đọc màn hình (APP-1), ô nhập thiếu nhãn (UX-43), ảnh thiếu alt (UX-38), tương phản chữ (UX-36), chữ < 12px và cỡ chữ ngoài thang (APP-26, UX-74). Không kiểm chữ bị cắt: TATC chốt dài quá thì hiển thị "…" (20/11/2026). Rà soát toàn bộ thì thêm `--scroll` để cuộn hết từng màn. Mặc định quét vùng `.pt-phone .ph`; prototype có cấu trúc khác thì truyền `--root "<bộ chọn>"`.
   Rà soát toàn bộ prototype (mọi màn trong `SCR`) thì luôn thêm `--scroll` và chia danh sách màn thành 5–6 phần chạy song song; mỗi phần chạy kèm `timeout` (ví dụ 15 phút) vì thỉnh thoảng một phần bị treo, khi đó dừng và chạy lại riêng phần đó.
   Sau đó **bấm thử** bằng script thứ hai:
   ```bash
   node "<thư mục skill>/scripts/ux-probe.js" "<đường dẫn hoặc URL prototype>" <idMàn1>,<idMàn2> [--json]
   ```
   Script tự bấm các nút xóa / rút / hủy / thu hồi / đăng xuất (cả phần phải cuộn) và báo nút nào làm ngay không hỏi xác nhận (UX-35), hộp thoại hay bảng từ đáy nào thiếu nút thoát (APP-11), chấm màu không kèm chữ (UX-37). Mục "Xem lại" cần chụp ảnh màn đó để tự xem trước khi báo.
2. **Xử lý kết quả – rà soát chỉ báo cáo, không tự sửa** (người dùng yêu cầu: không cập nhật prototype cũ, chỉ sửa khi được cho phép):
   - Liệt kê các mục "Bắt buộc" trước, kèm mã luật, phần tử, màn và đề xuất cách sửa theo `references/ux-checklist.md`. Mục trái quyết định đã chốt (ví dụ nút 36px) thì đề xuất theo cách xử lý ở mục 1 của tệp đó, không đổi hình.
   - Tách rõ mục phát sinh ở phần vừa làm với mục có từ trước ở phần không đụng tới.
   - Hỏi người dùng có cho sửa không. Chỉ khi được cho phép mới sửa: demo, người dùng chốt, rồi sửa src và ghi đè tệp prototype duy nhất theo Bước 4 (sao lưu src trước), chạy lại script.
   - Mục nào có nhiều cách sửa (ví dụ đổi cỡ chữ 13px về 12 hay 14, xóa dòng thì hỏi lại hay cho Hoàn tác): dựng demo trên bản thử, chụp ảnh cạnh bản hiện tại, để người dùng chọn rồi mới áp vào prototype. Áp đúng những mục người dùng chọn, mục không chọn thì giữ nguyên.
   - Số liệu "trước / sau" chỉ so được khi hai lần chạy dùng cùng một phiên bản script. Sửa script giữa chừng thì chạy lại bản cũ bằng script mới trước khi báo số.
3. **Kiểm bằng mắt** những luật script không tự kiểm được, áp cho màn vừa làm: nút gửi chống bấm hai lần (UX-32); có trạng thái đang tải, trống, lỗi có nút thử lại (UX-78, UX-79, UX-80); quay lại không mất dữ liệu (APP-9); xem ảnh các mục "Xem lại" của `ux-probe.js`.
4. **Chưa kiểm được** (nêu rõ trong báo cáo nếu người dùng chưa chốt): phóng to chữ hệ thống, màn hình hẹp (360px, 320px), chế độ tối.

## Tra sâu bằng ui-ux-pro-max (khi cần)

Skill ui-ux-pro-max cài ở `E:\TATC\.claude\skills\ui-ux-pro-max`. Dùng khi danh sách kiểm tra chưa có luật cho vấn đề đang gặp.

- Lệnh tra (tiếng Anh, 2–5 từ khóa, một ý mỗi lần; bật UTF-8 để không lỗi chữ trên Windows):
  ```bash
  python -X utf8 "E:/TATC/.claude/skills/ui-ux-pro-max/scripts/search.py" "<từ khóa>" --domain ux -n 3
  python -X utf8 "E:/TATC/.claude/skills/ui-ux-pro-max/scripts/search.py" "<từ khóa>" --domain web -n 3
  ```
  `--domain ux` là luật UX chung, `--domain web` là luật giao diện app native/mobile. Cần cách viết mã React cho prototype thì thêm một lệnh `--stack react` riêng.
- Không ra kết quả hoặc lệch chủ đề: tra lại một lần với từ khóa hẹp hơn. Vẫn không có thì nói rõ là không tìm thấy luật, không tự bịa.
- Kết quả bằng tiếng Anh: dịch ý, ghép với component/token TuPhap, ghi mã luật (`UX-n` theo cột No của `ux-guidelines.csv`, `APP-n` theo `app-interface.csv`).
- **Không dùng** `--design-system`, `--persist`, `--tokens` và các nhóm `style`, `color`, `typography`, `google-fonts`, `landing`, `gsap`: chúng sinh màu, font, tệp `MASTER.md` mới, trái với design system TuPhap. Nhóm `icons` chỉ để tham khảo ý nghĩa, biểu tượng vẫn chọn trong bộ TuPhap.
- Không thấy thư mục skill (phiên chạy ở máy hoặc thư mục khác): bỏ qua bước tra sâu, chỉ dùng `references/ux-checklist.md`, và nói rõ điều này trong báo cáo.

## Kết quả báo lại

- Commit origin/develop đã đọc, URL và route tương ứng.
- Danh sách màn đã thêm/sửa, luồng bấm mới.
- Đường dẫn tệp prototype duy nhất đã cập nhật (Prototype-TATC.html), bản sao lưu src và số phiên bản ghi trong nhật ký.
- Vấn đề UX đã xử lý (kèm mã luật) và kết quả rà soát: số mục bắt buộc đã sửa, các mục còn lại cần người dùng quyết định.
- Câu chữ còn thiếu (trong ngoặc vuông) và các điểm cần người dùng quyết định.
