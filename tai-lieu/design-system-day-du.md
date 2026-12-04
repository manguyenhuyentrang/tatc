# Design System – Cổng Dịch vụ Tư pháp (app mobile TATC)

| | |
|---|---|
| Phiên bản | Cập nhật 02/11/2026 (thêm mục 13: quy tắc rút ra từ màn Soạn đơn, bước 1–7); bản 30/10/2026 đồng bộ với trang design system bản 41 |
| Phạm vi | Ứng dụng di động Cổng Dịch vụ Tư pháp (TATC), khổ màn 390px, chỉ giao diện sáng |
| Mã nguồn | Namespace `TuPhap`, React 18.3.1 (UMD); tệp `components/bundle.js`, `components/bundle.css`, `tokens.css`, `components/index.d.ts` |
| Design system (trang) | https://claude.ai/artifact/1GbaHfiE2GAprpV1qBCwQ7 |
| Bản duyệt 74 màn | https://claude.ai/artifact/QyVS6ngwmdVEyPyvtfpEwU |
| Prototype | "Prototype TATC Gen UI": https://claude.ai/artifact/PiFmwVA8Pbg2X9WMkswd7S (tài khoản hiện tại, từ 26-11-2026; trang của tài khoản khác: https://claude.ai/artifact/CKnVgGSByzDJD7vDSWCnDd) (bản cũ, không cập nhật: https://claude.ai/artifact/RsNHijiJbodLQbodMuAVsH) |

> Các đường dẫn trên là trang riêng tư; người khác chỉ mở được sau khi chủ sở hữu chia sẻ.
>
> **Mục 13 (02/11/2026) thay các mục trước khi nội dung khác nhau.** Chi tiết từng quyết định: `claude/design-system-chot-2026-10-30.md`.

## Mục lục

- 1. Tổng quan
- 2. Nội dung và giọng văn
- 3. Màu sắc
- 4. Chữ
- 5. Khoảng cách, bo góc, kích thước, bóng
- 6. Bố cục màn hình
- 7. Biểu tượng và hình ảnh
- 8. Trạng thái tương tác
- 9. Thành phần
- 10. Quyết định đã chốt
- 11. Nội dung chờ cung cấp
- 12. Cách dùng trong mã
- 13. Cập nhật 02/11/2026 – quy tắc từ màn Soạn đơn

## 1. Tổng quan

Hệ thống thiết kế cho ứng dụng di động Cổng Dịch vụ Tư pháp. Màu chỉ lấy từ bộ màu chính thức của dự án (cộng màu trắng): đỏ chủ đạo, nền xám lạnh, trạng thái 4 lớp (chữ, nền, viền, chấm), vàng dùng hạn chế. Chữ dùng một họ phông Roboto. Bố cục màn hình và kiểu icon minh họa theo app My VN Post. Công dân dùng ứng dụng để nộp đơn khởi kiện dân sự, hành chính; theo dõi tiến trình tố tụng, xét xử, tống đạt điện tử; xin trích lục bản sao, gửi khiếu nại tố cáo và xem lịch tiếp dân.

**Trạng thái: đã chốt ngày 30/10/2026.** Màu đỏ chủ đạo `#A3131C`; phương án component đã chọn: Stepper C, FileUpload B, Tabs `underline`/`chip`, ProcessSteps `brand`/`light`, BottomNav có nút "Nộp đơn" ở giữa, HomeHeader có nhãn vai trò, Accordion thẻ riêng chọn bằng radio, RecordCard/CaseCard phương án D; AppBar: màn chức năng con dùng `variant="plain"` nền trắng (phương án A, 30/10/2026), màn trên thanh điều hướng giữ header đỏ; bỏ Breadcrumb; SearchToolbar C, EmptyState C, StatSummary tạm chọn B. Các câu chữ ở mục "Nội dung chờ cung cấp" chưa chốt.

**Cách cập nhật:** design system được bổ sung dần trong quá trình thiết kế. Mỗi component mới được đề xuất 3 phương án để chủ dự án chọn; chỉ thêm vào design system sau khi đã chọn.

## 2. Nội dung và giọng văn

- Nhãn nút và menu dùng câu mệnh lệnh ngắn: "Đăng nhập bằng VNeID", "Nộp đơn", "Gửi đơn", "Tra cứu", "Xem hướng dẫn".
- Thông báo chính thức xưng "Ông/Bà". Dùng đúng thuật ngữ tố tụng: thụ lý, tống đạt, hòa giải, phiên tòa sơ thẩm, trích lục, bản án.
- Mô tả dịch vụ một câu, có dấu chấm: "Soạn và gửi đơn khởi kiện kèm tài liệu trực tuyến."
- Tiêu đề banner chào và tên cổng viết hoa toàn bộ ("TÒA ÁN ĐIỆN TỬ", "CỔNG DỊCH VỤ TƯ PHÁP"); mọi tiêu đề khác viết hoa chữ đầu câu ("Dịch vụ khác").
- Nhãn nhỏ trên tiêu đề và nhãn nhóm viết hoa, kiểu `overline`: "QUY TRÌNH", "BƯỚC 01 / 04", "HÔM NAY". Nhãn trạng thái luôn viết chữ thường: "Chờ xử lý", "Đã nhập", "Đang diễn ra" (chốt 30/10/2026).
- Ngày `dd/mm/yyyy`, giờ `HH:mm`; số tiền dùng dấu chấm phân cách nghìn và đơn vị "đ" ("300.000 đ"). Số thụ lý giữ đúng định dạng: "125/2026/TLST-DS". Tổng đài ghi liền: "19006126".
- Không dùng biểu tượng cảm xúc (emoji).

## 3. Màu sắc

Giao diện chỉ dùng bộ màu chính thức của dự án và màu trắng. Không thêm màu khác. Chỉ có giao diện sáng.

- **Đỏ.** `brand-800` = `#A3131C` là đỏ chủ đạo (chốt ngày 30/10/2026): header, nút, tab đang chọn, thanh bước, liên kết. Thang đỏ tính lại từ màu này: `brand-950` `#63070D`, `brand-900` `#830D14`, `brand-700` `#BA3030`, `brand-200` `#FFC6C0`, `brand-50` `#FFF2F0`. Header và khối đỏ dùng gradient `brand-950` → `brand-800`. Nút chính và thẻ "Nộp đơn khởi kiện" dùng gradient `brand-700` → `brand-900`; nhấn đổi sang `primary-pressed`. Banner trang chủ dùng gradient `brand-800` → `brand-banner`. `court-red` chỉ cho số đếm, huy hiệu (nhãn "Mới") và dấu * bắt buộc.
- **Vàng: hạn chế.** Chỉ dùng đúng 5 vai trò (vai trò thứ 5 là sao đã chọn của `RatingStars`, duyệt ngày 30/10/2026): `court-gold` cho đường viền dưới header, chấm thông báo và nhãn nhấn nhỏ trên nền đỏ ("QUY TRÌNH", "BƯỚC 01 / 04", nhãn banner); `gold-banner` cho nút trên banner trang chủ; `gold-soft` (qua `on-brand-muted`) cho chữ phụ trên nền đỏ. Không dùng vàng cho nền thẻ, biểu tượng, tiêu đề hay viền trang trí.
- **Trắng.** `white` cho nền thẻ (`surface`), bottom sheet, vòng icon minh họa, và cho chữ, biểu tượng trên nền đỏ.
- **Nền, chữ, viền.** Nền trang `surface-page`; thẻ `surface` viền `border` bóng `shadow-card`; ô nhập nền `surface-sunken`; `Tabs` gạch dưới và `BottomNav` nền `surface`. Chữ chính `ink`, chữ cấp hai `ink-muted`, chữ phụ `ink-subtle`.
- **Nền đỏ nhạt.** `brand-tint` (`brand-50`, `#FFF2F0`) tách khỏi nền Lỗi `danger-tint` (`#FDF4F3`): nhãn loại đơn `Tag`, mục đang chọn (chip `Tabs`, mục radio `Accordion`), ô biểu tượng, bước hiện tại của `Stepper`; viền đi kèm `brand-200`. Chữ trên nền này dùng `on-brand-tint` (`brand-950`) hoặc `brand-text`.
- **Trạng thái.** Mỗi trạng thái có 4 lớp: chữ, nền `*-tint`, viền `*-border`, chấm `*-dot`. `success` = Đã thụ lý, Đã tống đạt, Hoàn thành, Đã nhập. `warning` = Chờ xử lý, Chờ bổ sung, Sắp đến hạn. `danger` = Trả lại đơn, Quá hạn, lỗi nhập liệu. `info` = Đang xử lý, Đã tiếp nhận, dùng bộ xám trung tính (`ink-muted`, `surface-sunken`, `border`, `ink-subtle`). Luôn kèm chữ, không phân biệt trạng thái chỉ bằng màu.
- **Độ trong suốt.** Chỉ dùng trong bóng đổ (`shadow-*`), lớp phủ sau bottom sheet (`scrim`) và lớp phủ đỏ trên ảnh banner. Nút, chip, thẻ trên nền đỏ dùng màu đặc (`brand-700`, `brand-900`) và `white`.
- **Độ tương phản.** Mọi cặp chữ/nền đạt 4.5:1. Ngoại lệ giữ theo bộ màu: viền ô nhập `border` chỉ 1.2:1 với nền thẻ (ô nhập nhận diện nhờ nền `surface-sunken` và nhãn), dấu * `court-red` trên `surface-sunken` đạt 4.3:1.
- Gradient chỉ dùng ở header, nút chính, thẻ "Nộp đơn khởi kiện", banner và khối Quy trình.

### 3.1. Bảng màu (token)

**Thang đỏ thương hiệu**

| Token | Giá trị | Dùng cho |
|---|---|---|
| `brand-950` | `#63070d` | Đỏ sẫm nhất: đầu gradient header, cuối gradient banner; chữ trên nền đỏ nhạt `brand-tint` (12.3:1). |
| `brand-900` | `#830d14` | Đỏ đậm: cuối gradient nút; nền nút, thanh, thẻ đặc trên nền đỏ; trạng thái nhấn. Chữ trắng 10.3:1. |
| `brand-banner` | = `brand-950` (`#63070d`) | Đỏ sẫm banner: cuối gradient banner trang chủ (cùng mã `brand-950`). |
| `brand-800` | `#a3131c` | Đỏ chủ đạo (chốt 30/10/2026): header, nút, tab đang chọn, thanh bước, liên kết. Chữ trắng trên nền này 7.9:1; chữ màu này trên `surface` 7.9:1, trên `surface-page` 7.1:1, trên `brand-tint` 7.2:1. |
| `brand-700` | `#ba3030` | Đỏ sáng: đầu gradient nút; nền nút chuông, viền các khối đặc trên nền đỏ. Chữ trắng 5.9:1. |
| `brand-200` | `#ffc6c0` | Viền đỏ nhạt: viền nhãn loại đơn và mục đang chọn trên nền `brand-tint`. |
| `brand-50` | `#fff2f0` | Đỏ nhạt nhất của thang #A3131C; dùng qua `brand-tint`. |
| `court-red` | `#da251d` | Đỏ tươi: số đếm, huy hiệu (nhãn "Mới"), dấu * bắt buộc. Chữ trắng trên nền này 4.9:1. Dấu * trên `surface-sunken` đạt 4.3:1 (giữ theo bộ màu). |

**Vàng và trắng**

| Token | Giá trị | Dùng cho |
|---|---|---|
| `court-gold` | `#ffcd00` | Vàng, chỉ dùng cho: đường viền dưới header, chấm thông báo, nhãn nhấn nhỏ trên nền đỏ (5.2:1 trên `brand-800`). |
| `gold-banner` | `#ffc800` | Vàng, chỉ dùng cho nút trên banner trang chủ. Chữ trên nền này dùng `on-gold` (10.2:1). |
| `gold-soft` | `#ffe9a8` | Vàng nhạt, chỉ dùng cho chữ phụ trên nền đỏ (7.8:1 trên `brand-800`, 13.2:1 trên `brand-950`). |
| `white` | `#ffffff` | Trắng: nền thẻ, bottom sheet, vòng icon minh họa; chữ và biểu tượng trên nền đỏ. |
| `on-gold` | = `brand-950` (`#63070d`) | Chữ trên nút banner `gold-banner`. |

**Nền, chữ, viền**

| Token | Giá trị | Dùng cho |
|---|---|---|
| `surface-page` | `#f1f3f6` | Nền trang. |
| `surface` | = `white` (`#ffffff`) | Nền thẻ, header phụ, bottom sheet, thanh tóm tắt. |
| `surface-sunken` | `#eef1f5` | Nền ô nhập, thanh tab, BottomNav, nút `tonal`, ô icon trong `OptionItem`. |
| `border` | `#e3e8ef` | Viền thẻ, viền ô nhập, đường kẻ, viền vòng icon. Viền ô nhập 1.2:1 với nền thẻ (giữ theo bộ màu); ô nhập nhận diện nhờ nền `surface-sunken` và nhãn. |
| `ink` | `#0e1626` | Chữ chính trên `surface`, `surface-page`, `surface-sunken`, `brand-tint` (16:1 trở lên). |
| `ink-muted` | `#3b4660` | Chữ cấp hai: mô tả thẻ, nhãn trường, giá trị phụ (8.3:1 trở lên). |
| `ink-subtle` | `#5d6b86` | Chữ phụ: placeholder, ngày giờ, nhãn BottomNav chưa chọn (4.7:1 trên `surface-sunken`, 4.8:1 trên `surface-page`). |
| `border-strong` | = `ink-subtle` (`#5d6b86`) | Viền checkbox, radio, vòng bước sắp tới: đạt 4.7:1 trở lên trên mọi nền. |

**Trạng thái**

| Token | Giá trị | Dùng cho |
|---|---|---|
| `success` | `#1f6f5c` | Chữ trạng thái thành công: Đã thụ lý, Đã tống đạt, Hoàn thành, Đã nhập (5.6:1 trên `success-tint`). |
| `success-tint` | `#f2f7f5` | Nền nhãn thành công. |
| `success-border` | `#d3e6de` | Viền nhãn thành công. |
| `success-dot` | `#2f8f74` | Chấm trạng thái thành công; chấm bước đã xong trên dòng thời gian. |
| `warning` | `#8c5a00` | Chữ trạng thái cảnh báo: Chờ xử lý, Chờ bổ sung, Sắp đến hạn (5.5:1 trên `warning-tint`). |
| `warning-tint` | `#fbf6ec` | Nền nhãn cảnh báo. |
| `warning-border` | `#eedfbf` | Viền nhãn cảnh báo. |
| `warning-dot` | `#b07d00` | Chấm trạng thái cảnh báo. |
| `danger` | `#b42318` | Chữ trạng thái lỗi: Trả lại đơn, Quá hạn, lỗi nhập liệu (6.1:1 trên `danger-tint`). |
| `danger-tint` | `#fdf4f3` | Nền nhãn lỗi, nền ô nhập bị lỗi. |
| `danger-border` | `#f3d4d0` | Viền nhãn lỗi. |
| `danger-dot` | `#d9443a` | Chấm trạng thái lỗi. |
| `info` | = `ink-muted` (`#3b4660`) | Chữ trạng thái đang xử lý (Đang xử lý, Đã tiếp nhận) theo bộ xám trung tính. |
| `info-tint` | = `surface-sunken` (`#eef1f5`) | Nền nhãn đang xử lý. |
| `info-border` | = `border` (`#e3e8ef`) | Viền nhãn đang xử lý. |
| `info-dot` | = `ink-subtle` (`#5d6b86`) | Chấm trạng thái đang xử lý. |

**Vai trò (bí danh)**

| Token | Giá trị | Dùng cho |
|---|---|---|
| `primary` | = `brand-800` (`#a3131c`) | Màu nút chính khi không dùng gradient. |
| `primary-pressed` | = `brand-900` (`#830d14`) | Nền nút chính khi nhấn. |
| `on-primary` | = `white` (`#ffffff`) | Chữ và biểu tượng trên nút chính và mọi nền đỏ `brand-*`. |
| `on-brand` | = `white` (`#ffffff`) | Chữ chính trên header, banner và khối đỏ. |
| `on-brand-muted` | = `gold-soft` (`#ffe9a8`) | Chữ phụ trên header, banner và khối đỏ. |
| `brand-text` | = `brand-800` (`#a3131c`) | Chữ liên kết, mục đang chọn ở BottomNav, nút phụ; trên `surface`, `surface-page`, `surface-sunken`, `brand-tint` (6.9:1 trở lên). |
| `brand-tint` | = `brand-50` (`#fff2f0`) | Nền đỏ nhạt thương hiệu: nhãn loại đơn `Tag`, mục đang chọn (chip `Tabs`, radio `Accordion`), ô biểu tượng, nút Đánh dấu đã chọn, bước hiện tại. Tách khỏi nền lỗi `danger-tint`. |
| `on-brand-tint` | = `brand-950` (`#63070d`) | Chữ trên `brand-tint`. |
| `icon-accent` | = `court-red` (`#da251d`) | Biểu tượng nét trên `brand-tint` và trong thẻ (4.5:1 trên `brand-tint`). |
| `focus-ring` | = `brand-800` (`#a3131c`) | Vòng focus đặc 2px trên nền sáng; trên nền đỏ dùng `white`. |
| `scrim` | `rgba(14, 22, 38, 0.5)` | Lớp phủ sau bottom sheet và hộp thoại (`ink` 50%). |

**Chỉ dùng trong icon minh họa**

| Token | Giá trị | Dùng cho |
|---|---|---|
| `illo-paper` | `#f7f9fc` | Chỉ dùng trong icon minh họa: mặt giấy (luôn có viền `illo-paper-stroke`). |
| `illo-paper-stroke` | `#9aa8bb` | Chỉ dùng trong icon minh họa: viền tờ giấy. |
| `illo-paper-back` | `#dce3ec` | Chỉ dùng trong icon minh họa: tờ giấy phía sau, trang sách bóng. |
| `illo-line` | `#c3ccd8` | Chỉ dùng trong icon minh họa: dòng chữ trên giấy. |
| `illo-steel` | `#5b7ba6` | Chỉ dùng trong icon minh họa: màn hình, phong bì, thẻ căn cước. |
| `illo-steel-light` | `#d3dfee` | Chỉ dùng trong icon minh họa: mặt kính, nền ảnh, dòng trên thẻ. |
| `illo-steel-dark` | `#45628a` | Chỉ dùng trong icon minh họa: mặt tối của vật xanh thép, nét chữ ký. |
| `illo-teal` | `#3e8e86` | Chỉ dùng trong icon minh họa: bóng hướng dẫn, đồng hồ, tai nghe, ô lịch đánh dấu, bóng thoại phụ. |
| `illo-terracotta` | `#c8743f` | Chỉ dùng trong icon minh họa: bút, tiêu đề đơn, bóng thoại phụ. |
| `illo-ochre` | `#d2a24c` | Chỉ dùng trong icon minh họa: bìa hồ sơ, đồng xu, dấu trang, chip thẻ (dùng ít). |
| `illo-ochre-dark` | `#b0832f` | Chỉ dùng trong icon minh họa: mặt tối của bìa hồ sơ, đồng xu. |
| `illo-plum` | `#7a5c8e` | Chỉ dùng trong icon minh họa: tiêu đề bản trích lục, giấy ủy quyền. |
| `illo-plum-light` | `#e2d8ea` | Chỉ dùng trong icon minh họa: tờ giấy phía sau màu tím nhạt. |
| `illo-sage` | `#5e8f6a` | Chỉ dùng trong icon minh họa: đồi trong ảnh chứng cứ, tiêu đề biên lai. |
| `illo-wood` | `#a8693a` | Chỉ dùng trong icon minh họa: búa gỗ. |
| `illo-wood-dark` | `#7e4e2b` | Chỉ dùng trong icon minh họa: cán và đai búa gỗ. |
| `illo-skin` | `#e6c6aa` | Chỉ dùng trong icon minh họa: da người, ngòi bút. |
| `illo-hair` | `#3a2d26` | Chỉ dùng trong icon minh họa: tóc. |

## 4. Chữ

- Một họ phông: **Roboto** 400 / 500 / 700, có đủ dấu tiếng Việt. File phông nằm ở `fonts/` (Roboto 2.137, giấy phép Apache 2.0 ở `fonts/Roboto-LICENSE.txt`); Android có sẵn Roboto, iOS và web nhúng 3 file này.
- **Thang 8 cỡ: 10 · 12 · 14 · 16 · 18 · 20 · 22 · 24** (duyệt 30/10/2026 với 6 cỡ; thêm 18 và 22 ngày 20/11/2026). Line-height cố định theo cỡ: 10/14, 12/16, 14/20, 16/24, 18/26 (tên app ở màn chào, đăng nhập 18/24), 20/28, 22/28, 24/32; nhãn trong khối nhãn – giá trị 12/20; ngoại lệ duy nhất là số trong viên tròn (chấm đếm) giữ line-height bằng chiều cao viên. Không dùng cỡ nào khác.
- Tiêu đề: `display` 24/32 700 (Đăng nhập, Nộp đơn thành công, màn chào), `title-lg` 20/28 700 (lời chào, bottom sheet, hộp thoại, tiêu đề hồ sơ ở màn chi tiết), `title` 16/24 700 (tiêu đề AppBar màn con, vừa tiêu đề dài), `brand-name` 14/20 700 chữ hoa (tên cổng).
- Nội dung: `title-sm` 16/24 500 (tiêu đề thẻ, dòng danh sách, khối form, tiêu đề khối trắng dùng 16/24 700), `body-lg` 16/24 (chữ trong ô nhập, ô chọn, ô tìm; ô nhập 16px để iOS không tự phóng to), `button` 16/24 500, `body` 14/20, `label` 14/20 500, `caption` 12/16 (ngày giờ, chú thích, tên ô dịch vụ, nhãn BottomNav), `badge` 12/16 500.
- Nhãn và số: `overline` 12/16 500 chữ hoa giãn 0.6px (chỉ nhãn nhóm như "HÔM NAY"); `stat` 24/32 700; `code` 14/20 500 cho số thụ lý, mã đơn; `micro` 10/14 500 chỉ cho số và ký hiệu ngắn (số đếm, "PDF", nhãn tháng "T10"). Số liệu, ngày giờ, số tiền dùng số cùng độ rộng (`font-variant-numeric: tabular-nums`, lớp `tp-num`).
- **Nhãn trạng thái viết chữ thường** ("Đã nhập", "Đang diễn ra", "Chờ ký số"), không viết hoa toàn bộ. Chữ hoa chỉ dùng cho tên cổng và nhãn nhóm `overline`.
- Chỉ dùng 3 độ đậm 400, 500, 700. Hỗ trợ cỡ chữ hệ thống phóng to tới 200%.

### 4.1. Kiểu chữ (token)

Họ phông: `Roboto, system-ui, -apple-system, "Segoe UI", Arial, sans-serif`.

| Nhóm | Kiểu | Cỡ/dòng | Độ đậm | Giãn chữ | Mẫu | Dùng cho |
|---|---|---|---|---|---|---|
| Tiêu đề | `display` | 24/32 | 700 | 0 | Đăng nhập | Tiêu đề màn lớn: Đăng nhập, Nộp đơn thành công, màn chào. |
| Tiêu đề | `title-lg` | 20/28 | 700 | 0 | Việc cần làm | Lời chào trang chủ, tiêu đề phần ("Việc cần làm"), tiêu đề bottom sheet, hộp thoại, tiêu đề hồ sơ ở màn chi tiết. |
| Tiêu đề | `title` | 16/24 | 700 | 0 | Phương thức giao dịch điện tử | Tiêu đề AppBar màn con (16 đậm để vừa tiêu đề dài). |
| Tiêu đề | `brand-name` | 14/20 | 700 | 0.3px | CỔNG DỊCH VỤ TƯ PHÁP | Tên cổng trên header; chữ hoa. |
| Nội dung | `title-sm` | 16/24 | 500 | 0 | Tranh chấp hợp đồng vay tài sản | Tiêu đề thẻ, dòng danh sách, khối form, Accordion. |
| Nội dung | `body-lg` | 16/24 | 400 | 0 | Nhập số căn cước hoặc mã số thuế | Chữ trong ô nhập, ô chọn, ô tìm kiếm; nội dung dài. |
| Nội dung | `button` | 16/24 | 500 | 0 | Nộp đơn trực tuyến | Chữ nút cỡ thường. |
| Nội dung | `body` | 14/20 | 400 | 0 | Tòa án nhân dân khu vực 1 - Hà Nội | Dòng thông tin trong thẻ, mô tả, Notice, giá trị InfoList. |
| Nội dung | `label` | 14/20 | 500 | 0 | Số điện thoại | Nhãn ô nhập, tab, chip lọc, liên kết, nút nhỏ. |
| Nội dung | `caption` | 12/16 | 400 | 0 | Tiếp nhận: 20/10/2026 | Ngày giờ, chú thích, trợ giúp ô nhập, mô tả dòng menu, tên ô dịch vụ, nhãn BottomNav, nhãn InfoList. |
| Nội dung | `badge` | 12/16 | 500 | 0 | Đã nhập | StatusBadge, Tag, nhãn loại hồ sơ, chip vai trò; chữ thường, không viết hoa toàn bộ. |
| Nhãn và số | `overline` | 12/16 | 500 | 0.6px | HÔM NAY | Nhãn nhóm chữ hoa: "HÔM NAY", "QUY TRÌNH". Không dùng cho nhãn trạng thái. |
| Nhãn và số | `stat` | 24/32 | 700 | 0 | 1.250.000 đ | Số tiền, số liệu tổng quan, ngày trong ô sự kiện; số cùng độ rộng. |
| Nhãn và số | `code` | 14/20 | 500 | 0 | DS-2026-0021 | Số thụ lý, mã hồ sơ; số cùng độ rộng. |
| Nhãn và số | `micro` | 10/14 | 500 | 0 | T10 | Chỉ số và ký hiệu ngắn (tối đa 4 ký tự): số trên chấm đếm, "PDF", nhãn tháng "T10". Không dùng cho câu chữ. |

## 5. Khoảng cách, bo góc, kích thước, bóng

- Lưới 4px: `space-1` … `space-8`. Lề màn hình `space-4`; khoảng giữa thẻ `space-3`; giữa các khối trang chủ `space-4`.
- Bo góc: `radius-sm` 10px (nút nhỏ, tab), `radius-md` 13px (nút, ô nhập, dòng lựa chọn), `radius-lg` 16px (thẻ, banner), `radius-xl` 24px (mép nội dung đè header, bottom sheet), `radius-pill` (nhãn, số đếm).
- Nút cỡ thường, ô nhập một dòng, ô chọn và ô tìm kiếm cao `button-height` **46px** (thống nhất 30/10/2026); nút nhỏ `size="sm"` 36px chỉ dùng cho thao tác trong dòng, trong thẻ; ô nhập nhiều dòng cao theo nội dung. Vùng chạm tối thiểu `touch-min` 48px.
- **Không đặt thông tin trực tiếp trên nền trang** (`surface-page`). Mọi nhóm thông tin nằm trong khối trắng (kiểu thẻ: `surface`, viền `border`, `shadow-card`, `radius-lg`, đệm 16px): tiêu đề nhóm 16/24 700 + nội dung của nhóm trong cùng một khối. Bộ lọc (chip, ô tìm, số kết quả) gom vào một khối trắng đệm 12px. `Stepper` đặt trong khối trắng riêng ở đầu màn. Danh sách (`TaskList`, `NotificationList`, `MenuList`, `RecordCard`, `EventCard`) đặt trong khối thì bỏ khung riêng, nối dòng bằng đường kẻ `border`.
- Bóng: `shadow-card` cho thẻ, `shadow-float` cho thẻ nổi đè header và thanh cố định, `shadow-primary` dưới nút chính và thẻ "Nộp đơn khởi kiện", `shadow-panel` cho khối đỏ, `shadow-glow-red` dưới vòng icon đỏ.
- Focus: viền đặc 2px `focus-ring` (`brand-800`) trên nền sáng, `white` trên nền đỏ.
- Chuyển cảnh tối đa 200ms; tắt khi hệ thống bật giảm chuyển động.

### Khoảng cách

| Token | Giá trị | Dùng cho |
|---|---|---|
| `space-1` | `4px` | Khoảng cách biểu tượng – chữ trong nhãn. |
| `space-2` | `8px` | Khoảng cách nhãn – ô nhập; biểu tượng – chữ trong liên kết. |
| `space-3` | `12px` | Khoảng cách giữa các nút; giữa các thẻ trong danh sách. |
| `space-4` | `16px` | Lề màn hình; khoảng cách giữa các khối trang chủ. |
| `space-5` | `20px` | Padding thẻ bước quy trình; khoảng hàng lưới dịch vụ. |
| `space-6` | `24px` | Padding ngang banner; khoảng cách giữa các phần lớn. |
| `space-8` | `32px` | Khoảng cách đầu màn hình chào. |

### Bo góc

| Token | Giá trị | Dùng cho |
|---|---|---|
| `radius-sm` | `10px` | Nút nhỏ, tab, chip trong header. |
| `radius-md` | `13px` | Nút, ô nhập, ô biểu tượng, dòng lựa chọn. |
| `radius-lg` | `16px` | Thẻ, banner, thẻ bước. |
| `radius-xl` | `24px` | Mép trên phần nội dung đè header, bottom sheet, banner chào. |
| `radius-pill` | `999px` | Nhãn trạng thái, số đếm, chip lọc `Tabs`, nhãn vai trò. |

### Kích thước

| Token | Giá trị | Dùng cho |
|---|---|---|
| `touch-min` | `48px` | Chiều cao tối thiểu của vùng chạm. |
| `button-height` | `46px` | Chiều cao nút cỡ thường, ô nhập một dòng, ô chọn, ô tìm kiếm (thống nhất 46px, duyệt 30/10/2026). Nút nhỏ giữ 36px; ô nhập nhiều dòng cao theo nội dung. |
| `appbar-height` | `56px` | Chiều cao AppBar, chưa tính đường vàng 2px. |
| `bottomnav-height` | `64px` | Chiều cao BottomNav, chưa tính vùng an toàn. |
| `icon-box` | `48px` | Ô vuông chứa biểu tượng dịch vụ. |
| `illo-circle` | `64px` | Vòng nền icon minh họa trong lưới dịch vụ. |
| `fab-size` | `56px` | Nút nổi Hỗ trợ trực tuyến. |

### Bóng

| Token | Giá trị | Dùng cho |
|---|---|---|
| `shadow-card` | `0 1px 2px rgba(14, 22, 38, 0.04), 0 2px 8px rgba(14, 22, 38, 0.05)` | Thẻ trắng trên `surface-page` (`ink` trong suốt). |
| `shadow-float` | `0 8px 24px rgba(14, 22, 38, 0.1)` | Thẻ tìm kiếm, thẻ bộ lọc đè header; nút nổi Hỗ trợ; thanh tóm tắt cuối màn hình. |
| `shadow-primary` | `0 6px 16px rgba(163, 19, 28, 0.28)` | Bóng dưới nút chính (`brand-800` trong suốt). |
| `shadow-panel` | `0 18px 44px rgba(99, 7, 13, 0.28)` | Banner chào và khối Quy trình màu đỏ. |
| `shadow-nav` | `0 -1px 0 #e3e8ef` | Đường kẻ `border` trên BottomNav. |
| `shadow-glow-red` | `0 6px 14px rgba(163, 19, 28, 0.3)` | Bóng dưới vòng icon đỏ trên thẻ hành động nhanh. |

## 6. Bố cục màn hình

Theo app My VN Post: header đỏ, phần nội dung bo góc đè lên mép dưới header, thẻ trắng nổi, nút hành động cố định ở đáy.

- **Trang chủ app TATC** (chốt 30/10/2026): `HomeHeader` đỏ (Quốc huy, tên cổng, nút Lịch, nút chuông, lời chào, nhãn vai trò) → thẻ 4 `ServiceTile` minh họa đè mép header → khối trắng "Việc cần làm" (liên kết "Xem tất cả" ở đầu khối, chip lọc, `TaskList`) → `BottomNav`. **Không dùng banner.**
- **Trang chủ cổng (bản web cũ)** (`HomeScreen`): `HomeHeader` (tên cổng, nút chuông có chấm vàng, lời chào, nhãn vai trò, thẻ tìm kiếm đè mép) → `BannerCarousel` (nút `gold`) → 2 `QuickAction` lớn ("Nộp đơn khởi kiện" `tone="red"`, "Hồ sơ của tôi" `tone="plain"`) → hàng `QuickAction` nhỏ → `SectionHeader variant="plain"` "Dịch vụ khác" + lưới 4 cột `ServiceTile` có icon minh họa (tối đa 8) → "Tin tức, thông báo" với 2 cột `NewsCard` → `ChatFab` → `BottomNav` 5 mục, mục giữa "Nộp đơn" là nút tròn đỏ nổi.
- **Đăng nhập**: màn flash nền đỏ (Quốc huy, nhãn "TÒA ÁN NHÂN DÂN TỐI CAO", tên cổng chữ hoa, thanh tải vàng) → đầu trang nền đỏ có `BackLink` "Về trang chủ", Quốc huy, tên cổng → khung trắng bo `radius-xl` đè mép: tiêu đề "Đăng nhập", `TextField` có `icon` (`idCard`, `lock`; mật khẩu có nút hiện/ẩn), `Button` khối, khi gửi dùng `loading` "Đang đăng nhập…".
- **Nộp đơn theo bước** (luồng Khiếu nại – kiến nghị): `AppBar` có Quốc huy và nút tài khoản → thẻ đầu gồm `Tag` loại đơn, tiêu đề `title-lg`, `Stepper` → thẻ form (`TextField`, `SelectField labelVisible`, `SegmentedControl`, `Checkbox`, `Notice`, `InfoList`, `FileUpload`) → `ActionBar` ở đáy. Chọn thủ tục dùng `Accordion`; chọn tệp từ kho và ký số dùng `Dialog`; màn kết quả dùng `InfoList variant="kv"` và `StatusBadge`.
- **Màn hình nhập nhiều bước** (`FilingScreen`): `AppBar variant="page"` → `tp-sheet` chứa các `FormSection` gập/mở có nhãn "Đã nhập" / "Chưa nhập" → trong khối dùng `SelectField`, `TextField`, `OptionItem` → `SummaryBar` cố định ở đáy (án phí + Lưu nháp + Gửi đơn).
- **Màn hình tra cứu, danh sách** (`ComplaintScreen`): `AppBar variant="page"` → `FilterCard` đè mép header → `Tabs variant="chip"` lọc nhanh → danh sách `RecordCard` cách nhau `space-3` (chạm cả thẻ để mở chi tiết) → `ChatFab`. `RecordCard` và `CaseCard` dùng chung một giao diện thẻ.
- **Chọn loại**: bấm hành động có nhiều loại (Nộp đơn) mở `SheetMenu` từ đáy, mỗi dòng có icon minh họa.

### 6.1. Khung màn hình app TATC (chốt 30/10/2026)

- **Trang chủ**: `HomeHeader` đỏ (Quốc huy, tên cổng, nút Lịch, nút chuông, lời chào, nhãn vai trò) → thẻ 4 `ServiceTile` minh họa đè mép header → khối trắng "Việc cần làm" (liên kết "Xem tất cả" ở đầu khối, chip lọc, `TaskList`) → `BottomNav`. Không dùng banner.
- **Màn trên thanh điều hướng** (Hồ sơ, Hộp thư tống đạt, Cá nhân): `AppBar variant="page"` đỏ, tiêu đề giữa; nội dung bo góc `radius-xl` đè mép header; `BottomNav` ở đáy.
- **Màn chức năng con** (mọi màn còn lại): `AppBar variant="plain"` nền trắng, mũi tên quay lại, tiêu đề 16/24 700 căn trái, thao tác chữ đỏ bên phải; nội dung bắt đầu ngay trên nền trang; thanh nút `ActionBar` cố định ở đáy nếu có.
- **Luồng nhập nhiều bước** (Nộp đơn khởi kiện 7 bước, Giao nộp tài liệu, Khai đơn khiếu nại): khối trắng chứa `Stepper` ở đầu → các khối trắng/`FormSection` của bước → `ActionBar` "Quay lại" + "Tiếp theo"; "Lưu nháp" đặt ở header.
- **Danh sách**: khối bộ lọc trắng (`Tabs` chip hoặc `SearchToolbar`, số kết quả) → các thẻ `RecordCard`/`CaseCard`/`FinanceCard` cách nhau `space-3`; chạm cả thẻ để mở chi tiết.
- **Chi tiết hồ sơ**: thẻ đầu (trạng thái, mã, tiêu đề 20/28 700) → `FormSection` "1. Thông tin chung", "2. Tiến trình…", "3. Chức năng liên quan".
- **Bảng chọn từ đáy**: `Dialog variant="sheet"` + `MenuList` có icon minh họa; chạm nền tối để đóng.
- **Quy tắc khối trắng**: không đặt thông tin trực tiếp trên nền trang; mỗi nhóm (tiêu đề 16/24 700 + nội dung) nằm trong một khối `surface` viền `border` bóng `shadow-card` bo `radius-lg` đệm 16px.

## 7. Biểu tượng và hình ảnh

- Hai loại icon:
  - **Icon minh họa** (`TuPhap.Illustration`): nhiều màu, hình khối phẳng, mỗi icon vẽ đúng nội dung dịch vụ (đơn có bút và dấu đỏ cho Nộp đơn, lịch có búa cho Lịch xét xử, phong bì có dấu đã nhận cho Tống đạt…). Dùng cho dịch vụ, loại đơn, loại tài liệu: `ServiceTile`, `OptionItem`, `SheetMenu`, `ChatFab`. Đặt trong vòng tròn trắng 64px viền `border` ở lưới dịch vụ, trên nền `surface-sunken` trong `OptionItem`.
  - **Icon nét** (`TuPhap.Icon`): nét 1.8px, khung 24px, màu theo chữ. Dùng cho thao tác giao diện: quay lại, tìm, chuông, mũi tên, BottomNav, trong nút.
- Icon minh họa là nơi duy nhất được dùng màu ngoài bộ màu: nhiều màu nhưng trầm, trang nghiêm, luôn kèm chi tiết đỏ chủ đạo (`brand-800`, `brand-700`). Màu dùng: xám xanh `ink-muted`, `ink-subtle`; xanh lục `success-dot`; trắng; và nhóm riêng cho icon `illo-*`: giấy `illo-paper` (viền `illo-paper-stroke`), `illo-paper-back`, `illo-line`, xanh thép `illo-steel*`, xanh ngọc `illo-teal`, đất nung `illo-terracotta`, vàng đất `illo-ochre*` (dùng ít), tím mận `illo-plum*`, xanh lá xám `illo-sage`, gỗ `illo-wood*`, da `illo-skin`, tóc `illo-hair`. Nhóm `illo-*` không dùng cho giao diện. Không dùng vàng sáng, không màu rực.
- Thêm icon mới: khung 48×48, tối đa 4 màu, một vật chính (giấy, lịch, phong bì…) và một chi tiết nhận diện màu đỏ ở góc phải dưới (con dấu, búa, đồng hồ); giấy luôn có viền để tách khỏi vòng nền trắng.
- Quốc huy Tòa án (`assets/Logos/quoc-huy-toa-an.png`) đặt ở `HomeHeader`, AppBar trang chủ và màn hình chào. Không cắt, đổi màu hay thêm hiệu ứng.
- Ảnh trụ sở Tòa án (`assets/Images/hero-toa-an-dien-tu.png`) dùng trong `HeroBanner`, `BannerCarousel`, màn hình chào; luôn có lớp phủ đỏ dưới chữ.

### 7.1. Icon nét (47)

`home`, `file`, `filePlus`, `scale`, `route`, `send`, `copy`, `message`, `calendar`, `bell`, `user`, `search`, `chevronRight`, `arrowLeft`, `check`, `clock`, `alert`, `x`, `info`, `grid`, `building`, `upload`, `arrowRight`, `lock`, `checkCircle`, `mail`, `phone`, `shield`, `mapPin`, `swap`, `plus`, `folder`, `chevronLeft`, `menu`, `chevronDown`, `eye`, `eyeOff`, `trash`, `idCard`, `star`, `archive`, `filter`, `sort`, `briefcase`, `wallet`, `pen`, `logout`

### 7.2. Icon minh họa (38)

`nopDon`, `traCuuHoSo`, `lichXetXu`, `xetXuTrucTuyen`, `tongDat`, `trichLuc`, `khieuNai`, `lichTiepDan`, `huongDan`, `anPhi`, `banAn`, `hoTro`, `chungCu`, `uyQuyen`, `cccd`, `chat`, `hanhChinh`, `yeuCau`, `phaSan`, `hoaGiai`, `banSao`, `saoChup`, `toCao`, `lichHen`, `doiLich`, `lichHuy`, `doiNguoi`, `vangMat`, `hoan`, `xemXet`, `huongDanSD`, `hoiDap`, `tinTuc`, `danhGia`, `nhacViec`, `caiDat`, `quaHan`, `phanTo`

Bộ icon minh họa nhiều màu cho dịch vụ, mỗi icon vẽ đúng nội dung của dịch vụ. Cách vẽ theo app My VN Post; màu trang nghiêm, trung tính, hợp với đỏ chủ đạo.

- Bên dùng cung cấp: `name` (một trong `TuPhap.illustrationNames`), tùy chọn `label` khi icon đứng một mình và mang nghĩa.
- Ánh xạ nội dung: `nopDon` (giấy + bút + dấu đỏ) = Nộp đơn khởi kiện; `traCuuHoSo` (bìa hồ sơ + kính lúp) = Tra cứu hồ sơ; `lichXetXu` (lịch + búa) = Lịch xét xử; `xetXuTrucTuyen` (màn hình + cán cân) = Xét xử trực tuyến; `tongDat` (phong bì + dấu đã nhận) = Văn bản tống đạt; `trichLuc` (hai bản giấy + con dấu) = Trích lục bản sao; `khieuNai` (bóng thoại có dấu chấm than) = Khiếu nại, tố cáo; `lichTiepDan` (người + đồng hồ) = Lịch tiếp dân; `huongDan` (bóng hỏi) = Hướng dẫn; `anPhi` (biên lai + đồng xu đ) = Án phí, lệ phí; `banAn` (sách luật + cán cân) = Bản án, quyết định; `hoTro` (tai nghe) = Tổng đài hỗ trợ; `chungCu` (ảnh + kẹp giấy) = Tài liệu, chứng cứ; `uyQuyen` (giấy có chữ ký + dấu) = Giấy ủy quyền; `cccd` (thẻ căn cước) = Giấy tờ tùy thân; `chat` = Hỗ trợ trực tuyến.
- Khung 48×48, hình khối phẳng, tối đa 4 màu mỗi icon, nhiều màu nhưng trầm: mỗi icon có một màu chủ đạo riêng (đất nung `illo-terracotta` cho Nộp đơn, vàng đất `illo-ochre` cho hồ sơ và án phí, xanh thép `illo-steel` cho tống đạt và giấy tờ, xanh ngọc `illo-teal` cho hướng dẫn, tiếp dân, hỗ trợ, tím mận `illo-plum` cho trích lục và ủy quyền) và luôn có chi tiết đỏ `brand-800`/`brand-700` (con dấu, lịch, bóng thoại). Vật kim loại dùng `ink-muted`; dấu đã nhận dùng `success-dot`; giấy `illo-paper` luôn có viền `illo-paper-stroke`.
- Nhóm màu `illo-*` chỉ dùng trong icon, không dùng cho giao diện. Không dùng vàng sáng hay màu rực.
- Kích thước: 44px trong vòng tròn trắng `illo-circle` viền `border` (lưới chức năng), 40px trong `OptionItem`, 34px trong `SheetMenu` và `ChatFab`.
- Icon minh họa chỉ dùng cho dịch vụ và loại tài liệu. Thao tác giao diện (quay lại, tìm, đóng, mũi tên) vẫn dùng `Icon` nét.
- Bổ sung ngày 30/10/2026 cho các bảng chọn từ đáy: `hanhChinh` (trụ sở) = Khởi kiện hành chính; `yeuCau` (bảng kẹp + dấu xong) = Yêu cầu giải quyết việc dân sự; `phaSan` (cặp + mũi tên đi lên) = Phục hồi, phá sản; `hoaGiai` (hai bên + bóng thoại) = Hòa giải, đối thoại; `banSao` = Cấp bản sao; `saoChup` (máy sao chụp) = Sao chụp tài liệu; `toCao` (loa) = Tố cáo; `lichHen` (lịch + dấu xanh) = Lịch, xác nhận lịch; `doiLich` (lịch + mũi tên đổi) = Thay đổi lịch hẹn; `lichHuy` (lịch + dấu x) = Từ chối tham dự; `doiNguoi` = Thay đổi hòa giải viên; `vangMat` = Báo vắng mặt; `hoan` (đồng hồ cát + tạm dừng) = Đề nghị hoãn; `xemXet` (văn bản + kính lúp) = Xem xét lại; `huongDanSD` (điện thoại + video) = Hướng dẫn sử dụng; `hoiDap` = Câu hỏi thường gặp; `tinTuc` (tờ báo) = Tin tức; `danhGia` (mặt cười + sao) = Đánh giá hài lòng; `nhacViec` (chuông) = Thông báo nhắc việc; `caiDat` (bánh răng + đồng hồ) = Cài đặt báo trước; `quaHan` (đồng hồ + chấm than) = Việc quá hạn; `phanTo` (hai văn bản ngược chiều) = Đơn phản tố, yêu cầu độc lập.
- Kích thước bổ sung: 32px trong vòng tròn 44px của `MenuList` (bảng chọn từ đáy).

## 8. Trạng thái tương tác

Mọi thành phần bấm được có đủ trạng thái dưới đây; xem bảng ở nhóm preview "Trạng thái" (`StatesControls`, `StatesFields`, `StatesCards`, `StatesOnBrand`). Ứng dụng chạy trên điện thoại nên không có trạng thái di chuột.

- **Nhấn** (`:active`): thẻ, dòng danh sách, tab, nút biểu tượng trên nền sáng đổi nền `surface-sunken`; ô chọn và nút phân đoạn chưa chọn nền `border`; mục đang chọn (chip, radio) nền `brand-200`; khối đỏ (nút chính, QuickAction đỏ, nút "Nộp đơn" ở BottomNav, nút thêm tệp) nền đặc `brand-900`, bỏ bóng; nút trên nền đỏ nền `brand-900` (nhãn vai trò `brand-950`); liên kết chữ `brand-900` có gạch chân; ServiceTile vòng minh họa nền `brand-tint` viền `brand-200`, chữ `brand-text`.
- **Focus bàn phím** (`:focus-visible`): viền 2px `focus-ring` cách 2px; trên nền đỏ viền 2px `white`. Ô nhập khi focus nền `surface`, viền `focus-ring`.
- **Vô hiệu** (`disabled`): màu đặc, không dùng độ trong suốt. Nền `surface-sunken` (ô nhập, ô chọn: `border`), chữ và biểu tượng `ink-subtle`, bỏ bóng, con trỏ `not-allowed`; minh họa chuyển xám. Ô đánh dấu đã chọn mà vô hiệu: nền `ink-subtle`.
- **Lỗi** (`error`): viền `danger`, nền `danger-tint`, dòng báo lỗi 12px `danger` có biểu tượng cảnh báo dưới thành phần. Có ở `TextField`, `SelectField`, `Checkbox`, `FileUpload`, `FileItem`.
- **Đang tải** (`loading`): `Button` và `FilterCard` hiện vòng quay thay biểu tượng, giữ màu nút; `RecordCard`/`CaseCard` hiện khung xương nền `surface-sunken` nhấp nháy sang `border` (tắt khi người dùng bật giảm chuyển động); `FileItem` có thanh tiến độ.
- **Chỉ đọc** (`readOnly` của `TextField`): nền `surface`, viền nét đứt `border-strong`.
- Thuộc tính mới: `disabled` cho `LinkArrow`, `ServiceCard`, `QuickAction`, `NewsCard`, `ServiceTile`, `SelectField`, `OptionItem`, `SegmentedControl` (cả nhóm hoặc từng lựa chọn), `FileUpload`, mục của `Tabs`; `error` cho `Checkbox`, `FileUpload`; `loading` cho `FilterCard`, `RecordCard`, `CaseCard`.

## 9. Thành phần

`Button`, `LinkArrow`, `TextField`, `SelectField`, `StatusBadge`, `Tabs`, `SectionHeader`, `HomeHeader`, `HeroBanner`, `BannerCarousel`, `QuickAction`, `ServiceTile`, `ServiceCard`, `NewsCard`, `CaseCard`, `RecordCard`, `FormSection`, `OptionItem`, `FilterCard`, `SummaryBar`, `SheetMenu`, `ProcessSteps`, `Timeline`, `AppBar`, `BottomNav`, `ChatFab`, `Icon`, `Illustration`; thêm ngày 30/10/2026 từ màn Đăng nhập và luồng nộp đơn: `Stepper`, `FileUpload`, `FileItem`, `Checkbox`, `SegmentedControl`, `BackLink`, `Tag`, `Notice`, `InfoList`, `ActionBar`, `Dialog`, `Accordion` (namespace `TuPhap`). `TextField` (biểu tượng đầu, nút xóa, hiện mật khẩu, bộ đếm), `Button` (`loading`), `SelectField` (nhãn hiện, bỏ chọn, danh sách xổ xuống), `AppBar` (nút tài khoản) được mở rộng. Ngày 30/10/2026 (lần 2): `Tabs` có 2 kiểu `underline`/`chip` (chọn loại trong form dùng `SegmentedControl`), `ProcessSteps` có 2 kiểu `brand`/`light`, `BottomNav` có mục `primary`, `HomeHeader` có nhãn vai trò, `Accordion` đổi sang thẻ riêng từng nhóm với nút radio; bỏ `Breadcrumb`. Ba màn hình mẫu: `HomeScreen`, `FilingScreen`, `ComplaintScreen`. Đọc README của từng thành phần trước khi dùng. Ngày 30/10/2026 (lần 3), cho bản thiết kế lại app TATC: `TaskList` (Việc cần làm, phương án C), `StatSummary`, `MenuList` (phương án F), `ProfileCard` (phương án A), `MailList` (phương án C), `NotificationList` (phương án F), `CalendarCard` (B + C), `EventCard` (B, nút theo C), `FinanceCard` (phương án E), `CaseProgress` (phương án C), `SearchToolbar` (phương án C), `RatingStars` (phương án B), `EmptyState` (phương án C); `HomeHeader` có nút Lịch (`onCalendar`). `StatSummary` tạm chọn kiểu `brand` (B), vẫn giữ kiểu `plain` (C) đến khi chốt; `SearchToolbar` và `EmptyState` chốt phương án C ngày 30/10/2026, đã bỏ kiểu còn lại. Biểu tượng mới: `filter`, `sort`, `briefcase`, `wallet`, `pen`, `logout`.

### Nền tảng

#### Icon

Bộ biểu tượng nét 24px cho thao tác giao diện.

- Bên dùng cung cấp: `name` (một trong `TuPhap.iconNames`), tùy chọn `label` khi biểu tượng đứng một mình và mang nghĩa.
- Nét 1.8px, đầu tròn, màu `currentColor`. 18px trong nút, 20–22px trong ô nhập, AppBar và BottomNav.
- Dịch vụ, loại đơn, loại tài liệu dùng `Illustration` thay vì icon nét.
- `star` (Đánh dấu; khi đã đánh dấu tô đặc bằng `fill: currentColor`) và `archive` (Lưu trữ) dùng trong `RecordCard`, `CaseCard`.

```ts
export interface IconProps { name: IconName; label?: string; className?: string }
export declare function Icon(props: IconProps): React.ReactElement;
```

#### Illustration

Bộ icon minh họa nhiều màu cho dịch vụ, mỗi icon vẽ đúng nội dung của dịch vụ. Cách vẽ theo app My VN Post; màu trang nghiêm, trung tính, hợp với đỏ chủ đạo.

- Bên dùng cung cấp: `name` (một trong `TuPhap.illustrationNames`), tùy chọn `label` khi icon đứng một mình và mang nghĩa.
- Ánh xạ nội dung: `nopDon` (giấy + bút + dấu đỏ) = Nộp đơn khởi kiện; `traCuuHoSo` (bìa hồ sơ + kính lúp) = Tra cứu hồ sơ; `lichXetXu` (lịch + búa) = Lịch xét xử; `xetXuTrucTuyen` (màn hình + cán cân) = Xét xử trực tuyến; `tongDat` (phong bì + dấu đã nhận) = Văn bản tống đạt; `trichLuc` (hai bản giấy + con dấu) = Trích lục bản sao; `khieuNai` (bóng thoại có dấu chấm than) = Khiếu nại, tố cáo; `lichTiepDan` (người + đồng hồ) = Lịch tiếp dân; `huongDan` (bóng hỏi) = Hướng dẫn; `anPhi` (biên lai + đồng xu đ) = Án phí, lệ phí; `banAn` (sách luật + cán cân) = Bản án, quyết định; `hoTro` (tai nghe) = Tổng đài hỗ trợ; `chungCu` (ảnh + kẹp giấy) = Tài liệu, chứng cứ; `uyQuyen` (giấy có chữ ký + dấu) = Giấy ủy quyền; `cccd` (thẻ căn cước) = Giấy tờ tùy thân; `chat` = Hỗ trợ trực tuyến.
- Khung 48×48, hình khối phẳng, tối đa 4 màu mỗi icon, nhiều màu nhưng trầm: mỗi icon có một màu chủ đạo riêng (đất nung `illo-terracotta` cho Nộp đơn, vàng đất `illo-ochre` cho hồ sơ và án phí, xanh thép `illo-steel` cho tống đạt và giấy tờ, xanh ngọc `illo-teal` cho hướng dẫn, tiếp dân, hỗ trợ, tím mận `illo-plum` cho trích lục và ủy quyền) và luôn có chi tiết đỏ `brand-800`/`brand-700` (con dấu, lịch, bóng thoại). Vật kim loại dùng `ink-muted`; dấu đã nhận dùng `success-dot`; giấy `illo-paper` luôn có viền `illo-paper-stroke`.
- Nhóm màu `illo-*` chỉ dùng trong icon, không dùng cho giao diện. Không dùng vàng sáng hay màu rực.
- Kích thước: 44px trong vòng tròn trắng `illo-circle` viền `border` (lưới chức năng), 40px trong `OptionItem`, 34px trong `SheetMenu` và `ChatFab`.
- Icon minh họa chỉ dùng cho dịch vụ và loại tài liệu. Thao tác giao diện (quay lại, tìm, đóng, mũi tên) vẫn dùng `Icon` nét.
- Bổ sung ngày 30/10/2026 cho các bảng chọn từ đáy: `hanhChinh` (trụ sở) = Khởi kiện hành chính; `yeuCau` (bảng kẹp + dấu xong) = Yêu cầu giải quyết việc dân sự; `phaSan` (cặp + mũi tên đi lên) = Phục hồi, phá sản; `hoaGiai` (hai bên + bóng thoại) = Hòa giải, đối thoại; `banSao` = Cấp bản sao; `saoChup` (máy sao chụp) = Sao chụp tài liệu; `toCao` (loa) = Tố cáo; `lichHen` (lịch + dấu xanh) = Lịch, xác nhận lịch; `doiLich` (lịch + mũi tên đổi) = Thay đổi lịch hẹn; `lichHuy` (lịch + dấu x) = Từ chối tham dự; `doiNguoi` = Thay đổi hòa giải viên; `vangMat` = Báo vắng mặt; `hoan` (đồng hồ cát + tạm dừng) = Đề nghị hoãn; `xemXet` (văn bản + kính lúp) = Xem xét lại; `huongDanSD` (điện thoại + video) = Hướng dẫn sử dụng; `hoiDap` = Câu hỏi thường gặp; `tinTuc` (tờ báo) = Tin tức; `danhGia` (mặt cười + sao) = Đánh giá hài lòng; `nhacViec` (chuông) = Thông báo nhắc việc; `caiDat` (bánh răng + đồng hồ) = Cài đặt báo trước; `quaHan` (đồng hồ + chấm than) = Việc quá hạn; `phanTo` (hai văn bản ngược chiều) = Đơn phản tố, yêu cầu độc lập.
- Kích thước bổ sung: 32px trong vòng tròn 44px của `MenuList` (bảng chọn từ đáy).

```ts
export interface IllustrationProps { name: IllustrationName; label?: string; className?: string }
export declare function Illustration(props: IllustrationProps): React.ReactElement;
```

### Điều hướng

#### Accordion

Danh mục gập/mở có mục chọn được, dùng cho màn "Chọn thủ tục".

- Mỗi nhóm là một thẻ riêng: nền `surface`, viền `border`, bóng `shadow-card`, bo `radius-lg`, các thẻ cách nhau `space-2`. Đầu nhóm cao 52px: tên 16/24 500 `ink`, số đếm ("3 thủ tục") 13px `ink-muted`, mũi tên xoay khi mở.
- Mục trong nhóm là nút radio cao `touch-min`: vòng 20px viền 1.5px `border-strong`; mục đang chọn vòng đặc `brand-800` (lõi trắng), nền `brand-tint`, chữ `brand-text` 500. Một lần chỉ chọn 1 mục trên toàn danh mục.
- Bên dùng cung cấp: `groups` = `[{key, title, meta?, items: [{key, label}]}]`, `value` (mục đang chọn), `onSelect`, tùy chọn `defaultOpen`/`open`, `onToggle`.

```ts
export interface AccordionGroup { key: string; title: string; meta?: string; items: { key: string; label: string }[] }
export interface AccordionProps { groups: AccordionGroup[]; value?: string; onSelect?: (key: string) => void; defaultOpen?: string[]; open?: string[]; onToggle?: (open: string[]) => void }
export declare function Accordion(props: AccordionProps): React.ReactElement;
```

#### AppBar

Thanh tiêu đề: gradient `brand-950` → `brand-800`, đường vàng `court-gold` 2px ở đáy, tên cổng Roboto 700 chữ hoa.

- Bên dùng cung cấp: `title`, tùy chọn `subtitle` (chữ `on-brand-muted`), `logoSrc` (Quốc huy, chỉ trang chủ), `onBack`, `actions` = `[{icon, label, onClick, dot?}]`, `{text, onClick}` (thao tác chữ, chỉ dùng với `plain`) hoặc `{avatar, label, onClick}` (nút tài khoản: chữ viết tắt trên nền `gold-soft`, chữ `brand-950`), tối đa 3.
- `variant="page"`: header đỏ của các màn trên thanh điều hướng (Hồ sơ, Hộp thư, Cá nhân): cùng gradient, tiêu đề `title` căn giữa, phần nội dung `tp-sheet` bo góc `radius-xl` đè lên mép dưới.
- `variant="plain"` (header màn chức năng con, chốt phương án A ngày 30/10/2026): nền `surface`, đường kẻ `border` và `shadow-card` ở đáy, cao 56px. Nút quay lại mũi tên `chevronLeft` 24px màu `ink`; tiêu đề `title` 16/24 700 `ink` căn trái, một dòng, cắt "…" khi dài; thao tác bên phải là chữ `brand-text` 16/24 500 (ví dụ "Lưu nháp") hoặc nút biểu tượng 44px. Nội dung bên dưới bắt đầu ngay trên nền trang, không đè mép. Dùng cho mọi màn con, trừ Trang chủ và các màn trên thanh điều hướng. Luồng nhập nhiều bước đặt "Lưu nháp" ở header; thanh đáy chỉ còn "Quay lại" và "Tiếp theo".
- `label` của mỗi action là bắt buộc. Chấm thông báo: `court-gold` trên nền đỏ, `court-red` trên nền trắng.

```ts
export interface AppBarAction { icon?: IconName; /** Text action shown in brand red on `variant="plain"`, e.g. "Lưu nháp". */ text?: string; label?: string; onClick?: () => void; dot?: boolean; /** Initials for the account button, e.g. "TR". */ avatar?: string }
export interface AppBarProps { title: string; subtitle?: string; variant?: 'brand' | 'plain' | 'page'; logoSrc?: string; onBack?: () => void; actions?: AppBarAction[] }
export declare function AppBar(props: AppBarProps): React.ReactElement;
```

#### BackLink

Liên kết quay lại đặt trên nền đỏ ở đầu màn hình đăng nhập.

- Bên dùng cung cấp: `children` (ví dụ "Về trang chủ"), `href` hoặc `onClick`.
- Chữ `on-brand-muted` Roboto 500 14px, biểu tượng mũi tên trái 18px, vùng chạm cao `touch-min`. Focus: viền 2px `white`. Chỉ đặt trên nền đỏ `brand-*`.

```ts
export declare function BackLink(props: { href?: string; onClick?: () => void; children: React.ReactNode }): React.ReactElement;
```

#### BottomNav

Thanh điều hướng chính cố định ở đáy, 5 mục, mục giữa là nút "Nộp đơn".

- Bên dùng cung cấp: `items` = `[{key, icon, label, primary?, onClick?}]`, `active`, `onChange`.
- Nền `surface`, đường kẻ trên `shadow-nav`. Mục chưa chọn biểu tượng 24px và chữ `ink-subtle`; mục đang chọn chữ và biểu tượng `brand-text`, không có gạch ở mép trên (bỏ ngày 30/10/2026). Nhãn 12px 500.
- Mục có `primary: true` là nút tròn 52px nổi lên trên thanh: gradient `brand-700` → `brand-900`, biểu tượng `on-primary`, bóng `shadow-primary` và vòng 4px màu `surface`; nhãn `brand-text`. Mục này là hành động, không phải trang, nên không có trạng thái đang chọn; bấm gọi `onClick` (nếu không có thì gọi `onChange`).
- Năm mục chuẩn (chốt 30/10/2026): Trang chủ, Hồ sơ, Nộp đơn (`primary`), Hộp thư, Cá nhân. Thông báo mở từ nút chuông, Lịch mở từ nút Lịch trên `HomeHeader`. Bên dùng cộng vùng an toàn của thiết bị.

```ts
export interface BottomNavItem { key: string; icon: IconName; label: string; primary?: boolean; onClick?: () => void }
export interface BottomNavProps { items: BottomNavItem[]; active: string; onChange?: (key: string) => void }
export declare function BottomNav(props: BottomNavProps): React.ReactElement;
```

#### MenuList

Danh sách chức năng kiểu cài đặt, chia nhóm (phương án F): màn Hồ sơ, Cá nhân và các bảng chọn từ đáy.

- Bên dùng cung cấp: `groups` = mảng các nhóm, mỗi nhóm `[{icon?, illustration?, label, description?, count?, danger?, onClick?}]` (hoặc `items` cho một nhóm).
- Mỗi nhóm là một thẻ trắng, các nhóm cách nhau 10px. Dòng cao tối thiểu 52px: biểu tượng nét 22px `ink-muted`, tên 16/24, mô tả (nếu có) 12px `ink-subtle`, số đếm viên `brand-tint`, mũi tên phải. Đường kẻ giữa các dòng thụt vào 52px.
- `danger`: chữ và biểu tượng `danger`, không có mũi tên (dùng cho "Đăng xuất", đặt nhóm riêng cuối cùng).
- Bảng chọn từ đáy (`Dialog variant="sheet"`) dùng `illustration` thay cho `icon`: icon minh họa 32px trong vòng tròn trắng 44px viền `border` (cùng kiểu ô dịch vụ Trang chủ), dòng cao tối thiểu 64px, đường kẻ thụt vào 74px. Màn Hồ sơ, Cá nhân vẫn dùng biểu tượng nét. Duyệt ngày 30/10/2026.

```ts
export declare function MenuList(props: { groups?: MenuItem[][]; items?: MenuItem[] }): React.ReactElement;
```

#### ServiceTile

Ô dịch vụ trong lưới "Dịch vụ khác" trên trang chủ: icon minh họa trong vòng tròn trắng 64px viền `border`, tên dịch vụ tối đa 2 dòng. Đặt trong lưới `tp-tile-grid tp-tile-grid-illo` 4 cột.

- Bên dùng cung cấp: `illustration` (xem `Illustration`), `label`, `onClick`, tùy chọn `count` (số việc mới, nền `court-red`).
- Vẫn nhận `icon` (Icon nét trong ô vuông `brand-tint`) cho danh sách dày đặc, nhưng trang chủ dùng `illustration`.
- Tối đa 8 ô; dịch vụ khác vào "Tất cả".
- `disabled`: chữ `ink-subtle`, vòng nền `surface-sunken`, minh họa chuyển xám. Nhấn: vòng nền `brand-tint` viền `brand-200`, chữ `brand-text`.

```ts
export interface ServiceTileProps { illustration?: IllustrationName; icon?: IconName; label: string; count?: number; onClick?: () => void; disabled?: boolean }
export declare function ServiceTile(props: ServiceTileProps): React.ReactElement;
```

#### SheetMenu

Bottom sheet danh sách lựa chọn có icon minh họa, ví dụ "Chọn loại đơn" khi bấm Nộp đơn.

- Bên dùng cung cấp: `title`, `items` = `[{illustration, label, description?, onClick}]`, tối đa 6 mục.
- Hiển thị trên lớp phủ `scrim`; vuốt xuống hoặc chạm ngoài để đóng.

```ts
export declare function SheetMenu(props: { title?: string; items: SheetMenuItem[] }): React.ReactElement;
```

#### Stepper

Thanh bước của màn hình nhập nhiều bước: chấm số nối đường kẻ, bước đã xong có dấu tích, bước đang làm có vòng đỏ, kèm dòng "Bước n · Tên bước".

- Bên dùng cung cấp: `steps` (tên các bước, theo đúng thứ tự), `current` (bước đang làm, đếm từ 1).
- Bước đã xong: nền `brand-800`, dấu tích `on-primary`. Bước đang làm: nền `brand-tint`, vòng 2px `brand-800`, số `brand-text`. Bước sau: nền `surface`, vòng `border-strong`, số `ink-subtle`. Đường nối 2px: `brand-800` sau bước đã xong, còn lại `border`.
- Dòng dưới: "Bước n" `ink-subtle`, tên bước kiểu `label` màu `ink`. Tên từng bước có trong chữ ẩn cho trình đọc màn hình.
- Đặt trong thẻ đầu màn hình, dưới `Tag` loại đơn và tiêu đề `title-lg`. Đã chọn phương án C ngày 30/10/2026.

```ts
export interface StepperProps { steps: string[]; current: number }
export declare function Stepper(props: StepperProps): React.ReactElement;
```

#### Tabs

Thanh tab có 2 kiểu, đặt bằng `variant`.

- `underline` (mặc định): thanh nền `surface` có đường kẻ dưới `border`, cuộn ngang khi nhãn dài. Tab cao `touch-min`, chữ `ink-muted`; tab đang chọn chữ `brand-text` và gạch dưới 3px `brand-800`. Số đếm là chữ thường `ink-subtle` cạnh nhãn. Dùng để chuyển giữa các phần của một màn.
- `chip`: các viên bo `radius-pill` cao 40px, viền `border`. Viên đang chọn nền `brand-tint`, viền 1.5px `brand-800`, chữ `brand-text`, có dấu tích. Số đếm là viên nhỏ nền `surface-sunken`; trên viên đang chọn đổi sang nền `brand-800` chữ `on-primary`. Dùng để lọc nhanh danh sách (Tất cả / Khiếu nại / Tố cáo).
- Bên dùng cung cấp: `items` = `[{key, label, count?}]`, tùy chọn `variant`, `value` + `onChange` hoặc `defaultValue`, `label` (tên nhóm cho trình đọc màn hình).
- Chọn loại trong form (Dân sự / Hành chính) dùng `SegmentedControl`, không dùng Tabs. Không dùng thay BottomNav.
- Mục có `disabled`: chữ `ink-subtle`, không bấm được (chip nền `surface-sunken`). Nhấn: nền `surface-sunken`; chip đang chọn nền `brand-200`.

```ts
export interface TabItem { key: string; label: string; count?: number; disabled?: boolean }
export interface TabsProps { items: TabItem[]; value?: string; defaultValue?: string; onChange?: (key: string) => void; label?: string; variant?: 'underline' | 'chip' }
export declare function Tabs(props: TabsProps): React.ReactElement;
```

### Nhập liệu

#### Checkbox

Ô đánh dấu có nhãn, dùng cho lựa chọn có/không và lời cam đoan trước khi gửi đơn.

- Bên dùng cung cấp: `label` (hoặc `children`), `checked`/`onChange` hoặc `defaultChecked`, tùy chọn `disabled`, `error`.
- Ô 22px bo 6px, viền 1.5px `border-strong`; đã chọn nền `brand-800`, dấu tích `on-primary`. Nhãn kiểu `body` màu `ink`; cả nhãn bấm được. Focus: viền 2px `focus-ring`.
- `error`: viền ô `danger`, nền `danger-tint`, dòng lỗi `danger` dưới nhãn (gắn `aria-describedby`). `disabled`: ô nền `border`, nhãn `ink-subtle`; đã chọn mà khóa thì ô nền `ink-subtle`. Nhấn: viền ô `brand-800`.

```ts
export declare function Checkbox(props: CheckboxProps): React.ReactElement;
```

#### FileItem

Một tệp trong danh sách tài liệu kèm theo, có ba trạng thái: đã tải, đang tải, lỗi.

- Bên dùng cung cấp: `name`, tùy chọn `meta` (dung lượng, loại, ngày), `status` (`done` mặc định, `uploading`, `error`), `progress` (0–100), `error` (câu lỗi), `onRemove`.
- Ô loại tệp lấy đuôi tên tệp (PDF, JPG…) trên nền `brand-tint`. Đang tải: thanh tiến độ `brand-800` trên `surface-sunken`. Lỗi: nền `danger-tint`, viền `danger`, dòng lỗi có biểu tượng cảnh báo.
- Nút xóa luôn có `aria-label` "Xóa <tên tệp>". Thường dùng qua `FileUpload`.

```ts
export interface FileItemProps { name: string; meta?: string; status?: 'done' | 'uploading' | 'error'; progress?: number; error?: string; onRemove?: () => void }
export declare function FileItem(props: FileItemProps): React.ReactElement;
```

#### FileUpload

Vùng thêm tài liệu kèm theo: khi chưa có tệp là khối nét đứt gộp ghi chú định dạng, nút tải lên và nút lấy từ kho dữ liệu; khi đã có tệp là danh sách `FileItem` cùng hàng tải thêm.

- Bên dùng cung cấp: `hint` (ghi chú định dạng), `onPick(files)`, tùy chọn `onLibrary` (mở hộp "Chọn tệp từ kho dữ liệu cá nhân"), `files`, `max` (mặc định 10), `accept`, `title`, `shortHint`, `uploadLabel`, `libraryLabel`.
- Chưa có tệp (phương án B, chọn ngày 30/10/2026): viền nét đứt 1.5px `border-strong`, vòng biểu tượng `brand-tint` + `icon-accent`, ghi chú `caption` màu `ink-subtle`, nút `primary` "Tải lên tài liệu bổ sung", nút `ghost` "Lấy từ kho dữ liệu cá nhân".
- Đã có tệp: dòng đếm "n / 10 tệp", danh sách `FileItem`, hàng tải thêm có nút + nền `brand-800`. Đủ `max` tệp: hàng tải thêm khóa, ghi "tối đa 10 tệp".
- Chữ dung lượng tệp, chữ đang tải và câu lỗi tệp quá lớn hệ thống chưa có: preview để trong ngoặc vuông, chờ cung cấp.
- `error`: khối nét đứt viền `danger`, nền `danger-tint`, dòng lỗi `danger` có biểu tượng cảnh báo ở cuối. `disabled`: nền `surface-sunken`, viền `border`, nút tải lên và nút kho dữ liệu khóa; khi đã có tệp thì hàng tải thêm khóa như lúc đủ `max`.

```ts
export interface FileUploadProps { hint?: string; shortHint?: string; title?: string; files?: FileItemProps[]; max?: number; accept?: string; multiple?: boolean; uploadLabel?: string; libraryLabel?: string; onPick?: (files: File[]) => void; onLibrary?: () => void; disabled?: boolean; error?: string }
export declare function FileUpload(props: FileUploadProps): React.ReactElement;
```

#### FilterCard

Thẻ bộ lọc tra cứu đè lên header trang: ô tìm kiếm, các ô chọn (khoảng ngày, trạng thái) và nút Tra cứu.

- Bên dùng cung cấp: `placeholder`, `children` (các `SelectField`), `onSubmit`, tùy chọn `submitLabel`.
- Đặt ngay dưới `AppBar variant="page"`, kéo lên `-26px` để đè mép header.
- `loading`: nút Tra cứu hiện vòng xoay, không bấm lại được.

```ts
export interface FilterCardProps { placeholder?: string; submitLabel?: string; onSubmit?: () => void; children?: React.ReactNode; loading?: boolean }
export declare function FilterCard(props: FilterCardProps): React.ReactElement;
```

#### FormSection

Khối form gập/mở theo app VN Post: mỗi bước nhập là một thẻ, có nhãn trạng thái "Đã nhập" / "Chưa nhập" (chữ thường) và mũi tên.

- Bên dùng cung cấp: `title`, `status` (`done` | `todo`), `children` (các trường), tùy chọn `defaultOpen` hoặc `open` + `onToggle`.
- Mỗi lúc chỉ mở một khối. Khi khối đủ thông tin thì tự gập lại và chuyển `status` sang `done`.
- Thứ tự cho đơn khởi kiện: Người khởi kiện → Người bị kiện → Nội dung khởi kiện → Tài liệu kèm theo.

```ts
export interface FormSectionProps { title: string; status?: 'done' | 'todo'; defaultOpen?: boolean; open?: boolean; onToggle?: (open: boolean) => void; children?: React.ReactNode }
export declare function FormSection(props: FormSectionProps): React.ReactElement;
```

#### OptionItem

Dòng lựa chọn có icon minh họa, tiêu đề, mô tả và ô tích, như "Dịch vụ cộng thêm" của app VN Post. Dùng cho tài liệu kèm theo, dịch vụ cộng thêm.

- Bên dùng cung cấp: `illustration`, `title`, `meta` (yêu cầu, định dạng hoặc phí), `checked`, `onChange`, tùy chọn `onInfo` (mở giải thích).
- Ô icon bên trái nền `surface-sunken`. Khi được chọn: viền `brand-text` 2px; ô tích màu `brand-800`.
- `disabled`: nền `surface-sunken`, chữ `ink-subtle`, minh họa chuyển xám, ô tích khóa. Nhấn: nền `surface-sunken`.

```ts
export interface OptionItemProps { illustration: IllustrationName; title: string; meta?: string; checked?: boolean; onChange?: (checked: boolean) => void; onInfo?: () => void; disabled?: boolean }
export declare function OptionItem(props: OptionItemProps): React.ReactElement;
```

#### RatingStars

Chọn mức độ hài lòng 1–5 (phương án B, ngôi sao).

- 5 nút 48px, sao 34px. Đã chọn: tô `court-gold`, viền `warning-dot`; chưa chọn: viền `border-strong`. Đây là vai trò thứ 5 của màu vàng, được duyệt ngày 30/10/2026.
- Bên dùng cung cấp: `value`, `onChange`, tùy chọn `label`, `required`, `max`.

```ts
export declare function RatingStars(props: { value?: number; max?: number; label?: string; required?: boolean; onChange?: (v: number) => void }): React.ReactElement;
```

#### SearchToolbar

Ô tìm kiếm kèm lọc và sắp xếp ở đầu danh sách (phương án C, chốt 30/10/2026).

- Ô tìm cả chiều ngang, cùng kiểu ô điền `TextField` (cao 46px). Dưới là hàng chip: "Lọc · n" (nền `brand-tint`, viền `brand-800` khi có bộ lọc đang bật) và chip thứ tự đang dùng (`sortLabel`, ví dụ "Mới nhất"). Chip cao 36px.
- Dòng đếm kết quả `count` 12/16 `ink-muted` ở dưới cùng.
- Đặt cả thanh trong khối trắng bộ lọc ở đầu danh sách.
- Bên dùng cung cấp: `placeholder`, tùy chọn `defaultValue`, `count`, `filterCount`, `sortLabel`, `onFilter`, `onSort`.

```ts
export interface SearchToolbarProps { placeholder: string; defaultValue?: string; count?: string; filterCount?: number; sortLabel?: string; onFilter?: () => void; onSort?: (() => void) | false }
export declare function SearchToolbar(props: SearchToolbarProps): React.ReactElement;
```

#### SegmentedControl

Nút chuyển giữa hai hoặc ba lựa chọn loại trừ nhau, đổi bộ trường nhập bên dưới.

- Bên dùng cung cấp: `options` = `[{value, label}]`, `value`/`onChange` hoặc `defaultValue`, `label` (tên nhóm cho trình đọc màn hình).
- Nền `surface-sunken` bo `radius-md`; mục đang chọn nền `surface`, chữ `brand-text`, viền `border` và bóng `shadow-card`; mục khác chữ `ink-muted`. Cao 40px trong khung 48px.
- `disabled` (cả nhóm) hoặc `disabled` trong từng lựa chọn: chữ `ink-subtle`; cả nhóm khóa thì mục đang chọn nền `border`, bỏ bóng. Nhấn mục chưa chọn: nền `border`.

```ts
export interface SegmentedOption { value: string; label: string; disabled?: boolean }
export interface SegmentedControlProps { options: SegmentedOption[]; value?: string; defaultValue?: string; onChange?: (value: string) => void; label?: string; disabled?: boolean }
export declare function SegmentedControl(props: SegmentedControlProps): React.ReactElement;
```

#### SelectField

Ô chọn dạng nút mở danh sách (bottom sheet hoặc danh sách xổ xuống), có mũi tên xuống.

- Bên dùng cung cấp: `placeholder` hoặc `value`, tùy chọn `required`, `icon` (ví dụ `calendar` cho khoảng ngày), `onClick` (mở `SheetMenu`, bộ chọn ngày hoặc danh sách), `label`.
- `labelVisible`: hiện `label` phía trên như `TextField` (dùng trong form nhiều trường). `onClear`: hiện nút bỏ chọn khi đã có giá trị. `open` + `options` + `onSelect`: danh sách xổ xuống ngay dưới ô, mục đang chọn chữ `brand-text` có dấu tích.
- Cùng kiểu ô điền với `TextField`: nền `surface-sunken`, viền `border`, cao 46px, bo `radius-md`; mũi tên và placeholder `ink-subtle`, biểu tượng đầu `icon-accent`. Khi mở: nền `surface`, viền 2px `focus-ring`.
- `error`: viền `danger`, nền `danger-tint`, dòng lỗi dưới ô (khi `labelVisible`). `disabled`: nền `border`, chữ và biểu tượng `ink-subtle`, ẩn nút bỏ chọn, không mở danh sách. Nhấn: nền `border`.

```ts
export interface SelectFieldProps { placeholder?: string; value?: string; required?: boolean; icon?: IconName; label?: string; onClick?: () => void; labelVisible?: boolean; onClear?: () => void; open?: boolean; options?: (string | { label: string; value?: string })[]; onSelect?: (option: string | { label: string; value?: string }) => void; error?: string; disabled?: boolean }
export declare function SelectField(props: SelectFieldProps): React.ReactElement;
```

#### TextField

Ô nhập có nhãn, chú thích và lỗi cho các form nộp đơn, khiếu nại, đăng nhập.

- Bên dùng cung cấp: `label` (bắt buộc, luôn hiển thị), `value`/`onChange` hoặc `defaultValue`, tùy chọn `help`, `error`, `required`, `multiline`, `icon` (biểu tượng đầu ô, ví dụ `idCard`, `lock`), `onClear` (hiện nút xóa khi có nội dung), `type="password"` (tự có nút hiện/ẩn mật khẩu; tắt bằng `revealable={false}`), `showCount` cùng `maxLength`/`minLength` (bộ đếm "204 / tối thiểu 50 ký tự" và "204 / 2000").
- Kiểu ô điền: nền `surface-sunken`, viền `border`, cao 46px (một dòng); nhiều dòng cao theo nội dung, bo `radius-md`, placeholder `ink-subtle`. Khi focus: nền `surface`, viền 2px `focus-ring`. Biểu tượng đầu, nút xóa, nút mắt màu `ink-subtle`; nút xóa và nút mắt có vùng chạm 48px và `aria-label`.
- Lỗi: viền `danger`, nền `danger-tint`, dòng lỗi màu `danger` có biểu tượng cảnh báo; viết lỗi nói rõ cách sửa ("Vui lòng nhập mật khẩu.").
- Dấu * bắt buộc màu `court-red`.
- `disabled`: nền `border`, chữ, nhãn và biểu tượng `ink-subtle`, ẩn nút xóa. `readOnly`: nền `surface`, viền nét đứt `border-strong`, ẩn nút xóa. Xem bảng `StatesFields`.

```ts
export declare function TextField(props: TextFieldProps): React.ReactElement;
```

### Danh sách

#### MailList

Danh sách văn bản trong Hộp thư tống đạt (phương án C, dòng kiểu hộp thư).

- Một thẻ chung, mỗi văn bản một dòng: chấm đỏ `court-red` bên trái khi chưa đọc; dòng đầu là Tòa án gửi (đậm khi chưa đọc) và thời gian; tiêu đề 16/24 tối đa 2 dòng (500 khi chưa đọc); dòng "Hạn xử lý … · Còn n ngày" màu theo `tone` (`warning` sắp hết hạn, `danger` quá hạn).
- Nút sao bên phải (40px) để đánh dấu Quan trọng; đã đánh dấu thì sao tô đặc `brand-text`. Chạm phần còn lại của dòng để mở văn bản.
- Bên dùng cung cấp: `items` = `[{from, time, title, deadline?, remain?, tone?, unread?, starred?, onClick?, onStar?}]`.

```ts
export declare function MailList(props: { items: MailItemData[] }): React.ReactElement;
```

#### NotificationList

Danh sách thông báo trong Trung tâm thông báo (phương án F: cùng kiểu dòng với `MailList`). Sửa ngày 30/10/2026: hệ thống không phân loại thông báo, nên bỏ nhãn nhóm và biểu tượng màu.

- Vòng biểu tượng 32px trung tính, nền `surface-sunken`, biểu tượng `ink-muted`; mặc định biểu tượng chuông, mọi thông báo dùng chung.
- Chưa đọc: chấm `court-red` 10px ở góc trên phải vòng biểu tượng (viền trắng 2px) và tiêu đề đậm 500. Đã đọc: không chấm, tiêu đề 400.
- Dòng đầu: tiêu đề 16/24 và giờ bên phải; dưới là mô tả 1 dòng và mã hồ sơ. Nhóm theo ngày bằng nhãn `overline` "HÔM NAY", "HÔM QUA" đặt ngoài thẻ.
- Không có số đếm, không có nút "Xem thông báo cũ hơn": cuộn đến cuối danh sách thì tự tải thêm, hiện vòng xoay ở cuối trong lúc tải.
- `group` (tùy chọn) chỉ dùng khi hệ thống có phân loại; mặc định không truyền.
- Bên dùng cung cấp: `items` = `[{icon?, group?, time, title, description?, code?, unread?, onClick?}]`.

```ts
export declare function NotificationList(props: { items: NotificationData[] }): React.ReactElement;
```

#### TaskList

Khối "Việc cần làm" trên Trang chủ (phương án C, chọn 30/10/2026).

- Bên dùng cung cấp: `items` = `[{day, month, title, code?, remain?, status?, tone?, onClick?}]`. Bộ lọc phía trên dùng `Tabs variant="chip"`.
- Một thẻ chung, các việc ngăn bằng đường kẻ. Bên trái là khối ngày hạn 48px (ngày 20/24 700, tháng 10px, tháng "T10"): nền `surface-sunken`; `tone="warning"` nền `warning-tint` số `warning`; `tone="danger"` nền `danger-tint`.
- Giữa: tiêu đề 16/24 500, mã hồ sơ 12px `ink-subtle`, dòng "Còn n ngày · trạng thái" 12px 500 có biểu tượng đồng hồ, màu theo `tone`. Mũi tên phải `ink-subtle`. Cả dòng bấm được.

```ts
export declare function TaskList(props: { items: TaskItemData[] }): React.ReactElement;
```

### Thẻ

#### CaseCard

Thẻ một vụ án trong danh sách Hồ sơ.

- Bên dùng cung cấp: `caseNo` (số thụ lý, giữ đúng định dạng của Tòa án, ví dụ "125/2026/TLST-DS"), `title`, tùy chọn `codeLabel` (mặc định "Số thụ lý"), `kind`, `court`, `meta`, `date`, `status` + `statusTone`, `starred` + `onStar`, `onArchive`, `onClick`, `loading`.
- Giao diện chung với `RecordCard` (phương án D gọn; nhãn loại kiểu chữ đỏ nhỏ của bản trước): thẻ nền `surface`, viền `border`, bóng `shadow-card`, bo `radius-lg`, đệm 14px 16px.
- Thứ tự trong thẻ:
  - hàng đầu: loại `kind` (12px 500 `brand-text`, không nền) và, nếu có `onStar`/`onArchive`, nút Đánh dấu, Lưu trữ (36px, viền `border`; đã đánh dấu: nền `brand-tint`, viền `brand-200`, sao tô đặc `brand-text`);
  - tiêu đề 16/22 500 `ink`, tối đa 2 dòng;
  - nhãn mã + mã số (14/20 500, số cùng độ rộng) + nút sao chép (nếu có `code`);
  - một dòng thông tin 14px `ink-muted`: Tòa án · `meta` · ngày, cách nhau bằng " · ";
  - `StatusBadge` trạng thái (nếu có);
  - chân thẻ vụ án `caseRef` (nếu có): đường kẻ trên `border`, một dòng 12/16 "Vụ án" + mã `brand-text` 500 + tên vụ án. Đây chỉ là thông tin đi kèm, không phải liên kết, không có mũi tên.
- Chạm bất kỳ chỗ nào trên thẻ để mở chi tiết của chính thẻ đó (`onClick`). Nút sao chép, Đánh dấu, Lưu trữ nằm trên lớp bấm, chạm vào chỉ làm việc của nút.
- Trạng thái: Chờ xử lý = `warning`, Đang xử lý / Đã gửi - chờ tiếp nhận = `info`, Hoàn thành = `success`, Từ chối / Gửi không thành công = `danger`. `loading` hiện khung xương.
- Vùng mở rộng `children` (tùy chọn): nằm dưới trạng thái, trước chân thẻ vụ án; có đường kẻ trên `border`, cách 10px. Dùng cho dòng nhắc việc ngắn: `<p class="tp-hs-note">` hoặc `tp-hs-note tp-hs-note-warning` (biểu tượng 16px + chữ 14/20 500; `warning` khi cần xử lý, `ink-muted` khi chỉ báo lịch) hoặc `CaseProgress`. Không đặt nút trong vùng này.

```ts
export interface CaseCardProps {
  caseNo: string; title: string; codeLabel?: string; kind?: string;
  status?: string; statusTone?: StatusBadgeProps['tone'];
  court?: string; meta?: string[]; date?: string; starred?: boolean; onStar?: () => void; onArchive?: () => void; onClick?: () => void; loading?: boolean; children?: React.ReactNode;
}
export declare function CaseCard(props: CaseCardProps): React.ReactElement;
```

#### EventCard

Thẻ sự kiện lịch: phiên tòa, phiên họp, phiên hòa giải, phiên đối thoại, tiếp công dân (bố cục B, nút theo C).

- Khối ngày 52px nền `brand-tint` chữ `brand-text` bên trái; loại sự kiện 12px 500 `brand-text`; tên 16/24 500; các dòng có biểu tượng (giờ, địa điểm, mã hồ sơ, Tòa án) 13px `ink-muted`; nhãn trạng thái xác nhận.
- Nút dưới nội dung, cỡ `sm`: hành động chính `primary` (Xác nhận / báo vắng, Vào phòng chờ), hành động phụ `secondary` (Xem giấy triệu tập).
- Bên dùng cung cấp: `day`, `month`, `kind`, `title`, `lines` = `[{icon, text}]`, `status`, `statusTone`, `actions` = `[{label, primary?, icon?, onClick?}]`.

```ts
export interface EventCardProps { day: string; month: string; kind?: string; title: string; lines?: { icon: IconName; text: string }[]; status?: string; statusTone?: Tone; actions?: { label: string; primary?: boolean; icon?: IconName; onClick?: () => void }[] }
export declare function EventCard(props: EventCardProps): React.ReactElement;
```

#### FinanceCard

Thẻ khoản phải nộp trong Nghĩa vụ tài chính (phương án E, kiểu biên lai; phần hạn nộp đã sửa theo góp ý ngày 30/10/2026).

- Phần trên: loại khoản 12px 500 `brand-text` và nhãn trạng thái; số tiền 24/32 700 `brand-text`; tên khoản 16/24 500.
- Đường xé nét đứt `border` 2px có 2 khuyết tròn màu nền trang.
- Phần dưới: bên trái mã thông báo, mã hồ sơ, Tòa án (12px `ink-subtle`); bên phải ô hạn nộp gộp "Hạn nộp / ngày / Còn n ngày": nền `surface-sunken`, `tone="warning"` (còn ≤ 3 ngày) nền `warning-tint` chữ `warning`, `tone="danger"` (quá hạn) nền `danger-tint`.
- Chạm cả thẻ để mở chi tiết. Bên dùng cung cấp: `kind`, `amount`, `title`, `code`, `caseCode`, `court`, `status`, `statusTone`, `deadline`, `remain`, `tone`, `deadlineLabel?` (ví dụ "Ngày xác nhận" cho khoản đã nộp), `onClick`.

```ts
export interface FinanceCardProps { kind: string; amount: string; title: string; code?: string; caseCode?: string; court?: string; status?: string; statusTone?: Tone; deadlineLabel?: string; deadline?: string; remain?: string; tone?: Tone; onClick?: () => void }
export declare function FinanceCard(props: FinanceCardProps): React.ReactElement;
```

#### InfoList

Danh sách nhãn – giá trị chỉ đọc: thông tin người gửi lấy từ tài khoản, bảng xem lại trước khi gửi, kết quả gửi đơn.

- Bên dùng cung cấp: `items` = `[{label, value, mono?}]`, `variant`.
- `box`: nền `surface-sunken`, nhãn `caption` `ink-subtle`, giá trị đậm 500 (thông tin chỉ đọc). `rows`: các dòng ngăn bằng `border` (màn Xem lại). `kv`: nhãn trái, giá trị phải (màn kết quả).
- `mono` cho mã hồ sơ, số định danh: số cùng độ rộng (`tp-num`).

```ts
export interface InfoItem { label: string; value: React.ReactNode; mono?: boolean }
export interface InfoListProps { items: InfoItem[]; variant?: 'box' | 'rows' | 'kv' }
export declare function InfoList(props: InfoListProps): React.ReactElement;
```

#### NewsCard

Thẻ tin tức, thông báo dạng ảnh vuông, đặt 2 cột.

- Bên dùng cung cấp: `imageSrc`, `title` (tối đa 2 dòng), tùy chọn `date`, `tag` ("Mới": huy hiệu nền `court-red`, chữ `white`), `onClick`.
- Ảnh do Tòa án cung cấp; không chèn chữ quan trọng lên ảnh.
- `disabled`: chữ `ink-subtle`, ảnh chuyển xám. Nhấn: tiêu đề `brand-text`, ảnh có viền trong 3px `brand-200`.

```ts
export interface NewsCardProps { imageSrc?: string; title: string; date?: string; tag?: string; onClick?: () => void; disabled?: boolean }
export declare function NewsCard(props: NewsCardProps): React.ReactElement;
```

#### RecordCard

Thẻ một hồ sơ hoặc văn bản trong danh sách (đơn khiếu nại, kiến nghị; văn bản tống đạt).

- Bên dùng cung cấp: tùy chọn `kind`, `title`, `code` + `codeLabel` (mặc định "Mã hồ sơ"), `court`, `meta` (mảng chuỗi, ví dụ "Người ký: …"), `date` (gồm cả nhãn, ví dụ "Ngày ký: 28-10-2026"), `status` + `statusTone`, `caseRef` = `{code, title, label?}`, `starred` + `onStar`, `onArchive`, `onClick`, `loading`.
- Giao diện chung với `CaseCard` (phương án D gọn; nhãn loại kiểu chữ đỏ nhỏ của bản trước): thẻ nền `surface`, viền `border`, bóng `shadow-card`, bo `radius-lg`, đệm 14px 16px.
- Thứ tự trong thẻ:
  - hàng đầu: loại `kind` (12px 500 `brand-text`, không nền) và, nếu có `onStar`/`onArchive`, nút Đánh dấu, Lưu trữ (36px, viền `border`; đã đánh dấu: nền `brand-tint`, viền `brand-200`, sao tô đặc `brand-text`);
  - tiêu đề 16/22 500 `ink`, tối đa 2 dòng;
  - nhãn mã + mã số (14/20 500, số cùng độ rộng) + nút sao chép (nếu có `code`);
  - một dòng thông tin 14px `ink-muted`: Tòa án · `meta` · ngày, cách nhau bằng " · ";
  - `StatusBadge` trạng thái (nếu có);
  - chân thẻ vụ án `caseRef` (nếu có): đường kẻ trên `border`, một dòng 12/16 "Vụ án" + mã `brand-text` 500 + tên vụ án. Đây chỉ là thông tin đi kèm, không phải liên kết, không có mũi tên.
- Chạm bất kỳ chỗ nào trên thẻ để mở chi tiết của chính thẻ đó (`onClick`). Nút sao chép, Đánh dấu, Lưu trữ nằm trên lớp bấm, chạm vào chỉ làm việc của nút.
- Trạng thái: Chờ xử lý = `warning`, Đang xử lý / Đã gửi - chờ tiếp nhận = `info`, Hoàn thành = `success`, Từ chối / Gửi không thành công = `danger`. `loading` hiện khung xương.
- Vùng mở rộng `children` (tùy chọn): nằm dưới trạng thái, trước chân thẻ vụ án; có đường kẻ trên `border`, cách 10px. Dùng cho dòng nhắc việc ngắn: `<p class="tp-hs-note">` hoặc `tp-hs-note tp-hs-note-warning` (biểu tượng 16px + chữ 14/20 500; `warning` khi cần xử lý, `ink-muted` khi chỉ báo lịch) hoặc `CaseProgress`. Không đặt nút trong vùng này.

```ts
export interface CaseRef { code: string; title?: string; /** Default "Vụ án". */ label?: string }
export interface RecordCardProps { code?: string; codeLabel?: string; kind?: string; title?: string; court?: string; /** Extra info between court and date, e.g. "Người ký: …". */ meta?: string[]; date?: string; status?: string; statusTone?: StatusBadgeProps['tone']; caseRef?: CaseRef; starred?: boolean; onStar?: () => void; onArchive?: () => void; onClick?: () => void; loading?: boolean; /** Extra content under the status, e.g. CaseProgress. */ children?: React.ReactNode }
export declare function RecordCard(props: RecordCardProps): React.ReactElement;
```

#### ServiceCard

Thẻ dịch vụ: nền trắng, dải trên 3px `brand-800`, ô biểu tượng, tiêu đề, mô tả, liên kết "Xem hướng dẫn".

- Bên dùng cung cấp: `icon`, `title`, `description` (một câu), `onClick`, tùy chọn `linkLabel`.
- Dùng trong màn hình "Tất cả dịch vụ" và kết quả tìm kiếm dịch vụ; xếp dọc, cách nhau `space-3`.
- `disabled`: nền `surface-sunken`, dải trên `border-strong`, chữ `ink-subtle`, bỏ bóng. Nhấn: nền `surface-sunken`.

```ts
export interface ServiceCardProps { icon: IconName; title: string; description?: string; linkLabel?: string; onClick?: () => void; disabled?: boolean }
export declare function ServiceCard(props: ServiceCardProps): React.ReactElement;
```

### Phản hồi

#### EmptyState

Trạng thái chưa có dữ liệu (phương án C, chốt 30/10/2026): khung nét đứt một hàng.

- Khung viền nét đứt 1.5px `border-strong`, bo `radius-md`, nền `surface`, đệm 14px. Ô biểu tượng 40px nền `brand-tint`, biểu tượng `icon-accent`; câu thông báo 14/20 500 `ink`.
- Nếu có `actionLabel`: nút `secondary` cỡ nhỏ (36px) ở hàng dưới, căn phải.
- Dùng cho mọi chỗ trống: trong khối trắng, trong form, trong trang xem tệp.
- Bên dùng cung cấp: `text` (hoặc `children`), tùy chọn `icon`, `actionLabel`, `actionIcon`, `onAction`.

```ts
export interface EmptyStateProps { icon?: IconName; text?: string; children?: React.ReactNode; actionLabel?: string; actionIcon?: IconName; onAction?: () => void }
export declare function EmptyState(props: EmptyStateProps): React.ReactElement;
```

### Trạng thái

#### Notice

Khối lưu ý ngắn trong form, nhắc quy định trước khi người dùng nhập.

- Bên dùng cung cấp: `children` (một hoặc hai câu), tùy chọn `icon` (mặc định `info`).
- Nền `surface-sunken` bo `radius-md`, chữ `body-sm` màu `ink-muted`, biểu tượng `ink-subtle`. Không dùng cho lỗi (lỗi đi theo trường nhập).

```ts
export declare function Notice(props: { icon?: IconName; role?: string; children: React.ReactNode }): React.ReactElement;
```

#### StatesCards

Bảng trạng thái của thẻ và dòng danh sách: mặc định, nhấn, focus, đang tải (khung xương), vô hiệu, đã chọn.

#### StatesControls

Bảng trạng thái của nút, liên kết, tab, nút phân đoạn và ô đánh dấu: mặc định, nhấn, focus, đã chọn, lỗi, đang tải, vô hiệu.

#### StatesFields

Bảng trạng thái của ô nhập, ô chọn và vùng tải tệp: mặc định, focus, đã nhập, lỗi, chỉ đọc, vô hiệu.

#### StatesOnBrand

Bảng trạng thái của nút đặt trên nền đỏ (AppBar, HomeHeader, BackLink): nhấn nền `brand-900` (nhãn vai trò `brand-950`), focus viền trắng.

#### StatusBadge

Nhãn trạng thái theo bộ màu 4 lớp: chữ, nền `*-tint`, viền `*-border`, chấm `*-dot`.

- Bên dùng cung cấp: `children` (tên trạng thái), `tone`, tùy chọn `icon` (thay chấm bằng biểu tượng) hoặc `icon={false}` (bỏ chấm), `variant`.
- Ánh xạ: `success` = Đã thụ lý, Đã tống đạt, Hoàn thành; `info` = Đang xử lý, Đã tiếp nhận (bộ xám trung tính); `warning` = Chờ xử lý, Chờ bổ sung, Sắp đến hạn; `danger` = Trả lại đơn, Quá hạn; `neutral` = Nháp, Chưa nhập, Đã hủy; `brand` = Mới (huy hiệu nền `court-red`, chữ `white`).
- `variant="outline"`: chữ thường 12/16 500, bo 6px; dùng trong `FormSection` ("Đã nhập" / "Chưa nhập"). Nhãn trạng thái luôn viết chữ thường.
- Không phân biệt trạng thái chỉ bằng màu: chữ trạng thái là bắt buộc.

```ts
export interface StatusBadgeProps { variant?: 'fill' | 'outline'; tone?: 'success' | 'info' | 'warning' | 'danger' | 'neutral' | 'brand'; icon?: IconName | false; children: React.ReactNode }
export declare function StatusBadge(props: StatusBadgeProps): React.ReactElement;
```

#### Tag

Nhãn loại đơn hoặc loại thủ tục, đặt trên tiêu đề màn hình.

- Bên dùng cung cấp: `children` (tên loại, ví dụ "Kiến nghị, phản ánh").
- Viên bo `radius-pill`, nền `brand-tint`, viền `brand-200`, chữ `brand-text` 12px đậm 500. Không dùng để báo trạng thái xử lý (dùng `StatusBadge`).

```ts
export declare function Tag(props: { children: React.ReactNode }): React.ReactElement;
```

### Hành động

#### ActionBar

Thanh nút cố định ở đáy màn hình nhập nhiều bước.

- Bên dùng cung cấp: `children` là 1–3 `Button`, chia đều chiều ngang; nút chính đặt cuối (phải).
- Nền `surface`, đường kẻ trên `shadow-nav`, lề `space-3` `space-4` `space-4`. Bước đầu: "Hủy" + "Tiếp tục"; bước giữa: "Quay lại" + "Tiếp tục"; bước cuối: "Quay lại" + "Lưu nháp" + "Gửi đơn".

```ts
export declare function ActionBar(props: { children: React.ReactNode }): React.ReactElement;
```

#### Button

Nút bấm. Nút chính màu đỏ chủ đạo: gradient `brand-700` → `brand-900`, chữ trắng `on-primary`, Roboto 500.

- Bên dùng cung cấp: `children` (động từ + đối tượng: "Gửi đơn", "Tra cứu", "Nộp đơn ngay"), `onClick`, tùy chọn `icon`, `block`, `size`, `disabled`.
- `variant`:
  - `primary`: gradient đỏ, bóng `shadow-primary`; nhấn đổi sang `primary-pressed`. Một nút `primary` mỗi màn hình.
  - `secondary`: nền `surface`, viền và chữ `brand-text`. Cho hành động phụ cạnh nút chính ("Xem tất cả").
  - `tonal`: nền `surface-sunken`, viền `border`, chữ `ink`. Cho "Lưu nháp", "Hủy bỏ".
  - `ghost`: chỉ chữ `brand-text`. Cho hành động nhẹ trong thẻ ("Tải tài liệu").
  - `light`: nền `white`, chữ `brand-800`. Nút chính khi đặt trên nền đỏ (banner chào: "Đăng nhập bằng VNeID").
  - `outline-light`: chỉ đặt trên nền đỏ: nền trong, viền và chữ `white`.
  - `gold`: nền `gold-banner`, chữ `on-gold`. Chỉ dùng cho nút trên banner trang chủ (`BannerCarousel`); không dùng ở nơi khác để hạn chế màu vàng.
- Cao `button-height` (46px), bo `radius-md`. `size="sm"` cao 36px, bo `radius-sm`, chỉ dùng cho thao tác trong dòng, trong thẻ.
- Không đặt nút `primary` đỏ trên nền đỏ; trên nền đỏ dùng `light` hoặc `outline-light`.
- `loading`: thay biểu tượng bằng vòng xoay, đổi chữ theo thao tác ("Đang đăng nhập…"), giữ màu nút, `aria-busy="true"`, không bấm lại được.
- `disabled`: nền `surface-sunken`, viền `border`, chữ `ink-subtle`, bỏ bóng. Nhấn: `primary` nền `primary-pressed`; `secondary`, `ghost`, `light` nền `brand-tint`; `tonal` nền `border`. Xem bảng `StatesControls`.

```ts
export declare function Button(props: ButtonProps): React.ReactElement;
```

#### ChatFab

Nút nổi Hỗ trợ trực tuyến ở góc phải dưới, icon minh họa hai bóng thoại.

- Bên dùng cung cấp: `onClick`, tùy chọn `label`, `style` (vị trí).
- Cách mép phải `space-4`, cách BottomNav hoặc SummaryBar `space-5`. Không che nút hành động.

```ts
export declare function ChatFab(props: { label?: string; onClick?: () => void; style?: React.CSSProperties }): React.ReactElement;
```

#### LinkArrow

Liên kết hành động có mũi tên, ví dụ "Xem hướng dẫn →", "Tất cả →".

- Bên dùng cung cấp: `children`, `href` hoặc `onClick`.
- Chữ `label` (14px 500), màu `brand-text`. Đặt ở chân thẻ hoặc cạnh tiêu đề phần.
- `disabled`: chữ `ink-subtle`, không bấm được. Nhấn: chữ `brand-900` có gạch chân.

```ts
export interface LinkArrowProps { href?: string; onClick?: () => void; disabled?: boolean; children: React.ReactNode }
export declare function LinkArrow(props: LinkArrowProps): React.ReactElement;
```

#### QuickAction

Thẻ hành động nhanh trên trang chủ: hai thẻ lớn 2 cột, bên dưới là hàng thẻ nhỏ.

- Bên dùng cung cấp: `icon` (Icon nét), `title`, tùy chọn `subtitle` (chỉ khi `size="lg"`), `tone` (`red` | `plain`), `size` (`lg` | `md`), `onClick`.
- `red`: nền gradient `brand-700` → `brand-900`, chữ `on-brand`, phụ đề `on-brand-muted`, vòng icon `white` với biểu tượng `brand-800`, bóng `shadow-primary`. Chỉ dùng cho hành động quan trọng nhất: "Nộp đơn khởi kiện".
- `plain` (mặc định): nền `surface` viền `border`, vòng icon gradient đỏ với biểu tượng trắng, bóng `shadow-glow-red`. Dùng cho "Hồ sơ của tôi" và các thẻ nhỏ `size="md"` (Liên kết VNeID, Lịch của tôi).
- Bố trí trong `tp-qa-grid` (2 cột, cách `space-3`).
- `disabled`: nền `surface-sunken`, chữ `ink-subtle`, vòng icon nền `border`, bỏ bóng. Nhấn: `plain` nền `surface-sunken`; `red` nền đặc `brand-900`, bỏ bóng.

```ts
export interface QuickActionProps { icon: IconName; title: string; subtitle?: string; tone?: 'red' | 'plain'; size?: 'lg' | 'md'; onClick?: () => void; disabled?: boolean }
export declare function QuickAction(props: QuickActionProps): React.ReactElement;
```

#### SummaryBar

Thanh cố định ở đáy màn hình form: dòng "XEM THÔNG TIN ÁN PHÍ" gập/mở, tổng tiền, hai nút Lưu nháp / Gửi đơn.

- Bên dùng cung cấp: `total`, `rows` = `[{label, value}]`, `primaryLabel`, `primaryDisabled`, `onPrimary`, tùy chọn `secondaryLabel`, `onSecondary`, `title`, `defaultOpen`.
- Nút chính bị vô hiệu cho đến khi mọi `FormSection` bắt buộc đã `done`.
- Nút phụ dùng biến thể `tonal` (nền `surface-sunken`).

```ts
export interface SummaryBarProps { title?: string; total?: string; rows?: { label: string; value: string }[]; primaryLabel?: string; primaryDisabled?: boolean; onPrimary?: () => void; secondaryLabel?: string; onSecondary?: () => void; defaultOpen?: boolean }
export declare function SummaryBar(props: SummaryBarProps): React.ReactElement;
```

### Bố cục

#### BannerCarousel

Băng chuyền banner trang chủ, vuốt ngang: nền gradient `brand-800` → `brand-banner`, ảnh mờ dần ở nửa phải, nút vàng, chấm trang.

- Bên dùng cung cấp: `slides` = `[{title, eyebrow?, description?, imageSrc?, cta?, onClick?}]`, 2–5 slide.
- `cta` hiện thành `Button variant="gold" size="sm"` (`gold-banner`), ví dụ "Nộp đơn ngay". Đây là chỗ duy nhất dùng nút vàng. Nhãn `eyebrow` màu `court-gold`, mô tả `on-brand-muted`.
- Tỉ lệ 343:168, bo `radius-lg`. Chấm trang màu `white`: chấm đang xem kéo dài 18px, các chấm khác 6px.
- Chỉ dùng cho thông báo, tính năng mới; không đặt thông tin bắt buộc người dân phải đọc vào banner.

```ts
export declare function BannerCarousel(props: { slides: BannerSlide[] }): React.ReactElement;
```

#### Dialog

Hộp thoại phủ màn hình: bottom sheet cho danh sách chọn, hộp giữa màn hình cho một thao tác ngắn như ký số.

- Bên dùng cung cấp: `title`, `children`, `onClose`, tùy chọn `variant` (`sheet` mặc định, `center`), `description`, `footer` (các `Button`), `open`.
- Lớp phủ `scrim`; hộp nền `surface`, bóng `shadow-float`; `sheet` bo `radius-xl` mép trên, `center` bo `radius-lg`. Nút đóng có `aria-label` "Đóng". `inline` đặt hộp trong khung cha (dùng cho preview, màn hình mẫu).

#### HeroBanner

Banner màn hình chào: ảnh trụ sở Tòa án, lớp phủ đỏ (`brand-banner` → `brand-950`), góc khung `white`, tiêu đề `display` màu `on-brand` chữ hoa.

- Bên dùng cung cấp: `title` (ngắn, tự viết hoa: "Tòa án điện tử"), `description` (chữ `on-brand-muted`), `actions` (một `Button variant="light"` + một `Button variant="outline-light"`), tùy chọn `imageSrc` (`assets/Images/hero-toa-an-dien-tu.png`), `note`, `stats` = `[{value, label}]` tối đa 3.
- Khung số liệu nền đặc `brand-900`, viền và vạch chia `brand-700`; số `on-brand`, nhãn `on-brand-muted`.
- Chỉ một banner, ở màn hình chào khi chưa đăng nhập. Sau đăng nhập dùng `HomeHeader` + `BannerCarousel`.
- Chữ luôn nằm trên lớp phủ đỏ; không đặt chữ lên vùng sáng của ảnh.

```ts
export interface HeroStat { value: string; label: string }
export interface HeroBannerProps { title: string; description?: string; imageSrc?: string; actions?: React.ReactNode; note?: string; stats?: HeroStat[] }
export declare function HeroBanner(props: HeroBannerProps): React.ReactElement;
```

#### HomeHeader

Phần đầu trang chủ: nền đỏ (gradient `brand-950` → `brand-800`, viền dưới `court-gold`), thẻ tìm kiếm trắng đè lên mép dưới.

- Hàng trên: Quốc huy, tên cổng chữ hoa 14px 700 (`brand`, mặc định "Cổng dịch vụ tư pháp"), nút chuông nền `brand-700` có chấm `court-gold` khi `unread`.
- Lời chào `greeting` 20/26 700 màu `on-brand`. Dưới lời chào là nhãn vai trò `role` (viên cao 32px, nền `brand-900` viền `brand-700`) và `subtitle` (mức định danh, `on-brand-muted`).
- Tài khoản có nhiều vai trò: đặt `canSwitchRole` và `onRoleClick`. Nhãn vai trò thành nút có mũi tên xuống, bấm mở danh sách vai trò (bên dùng tự mở `SheetMenu`). Tài khoản chỉ 1 vai trò: bỏ `canSwitchRole`, nhãn là chữ tĩnh, không mũi tên.
- Bên dùng cung cấp: `greeting`, tùy chọn `brand`, `role`, `canSwitchRole`, `onRoleClick`, `subtitle`, `logoSrc`, `unread`, `onBell`, `searchPlaceholder`/`onSearch`.
- Thẻ tìm kiếm là nút mở màn tìm kiếm, không phải ô nhập trực tiếp. Nội dung ngay dưới cách thẻ tìm kiếm `space-4`.
- `onCalendar`: hiện nút Lịch (cùng kiểu nút chuông) bên trái nút chuông, mở màn Lịch. Dùng vì nút giữa `BottomNav` là "Nộp đơn" (chọn 30/10/2026).

```ts
export interface HomeHeaderProps { greeting: string; /** Shows the calendar button next to the bell. */ onCalendar?: () => void; brand?: string; role?: string; canSwitchRole?: boolean; onRoleClick?: () => void; subtitle?: string; logoSrc?: string; unread?: boolean; onBell?: () => void; searchPlaceholder?: string; onSearch?: () => void }
export declare function HomeHeader(props: HomeHeaderProps): React.ReactElement;
```

#### ProcessSteps

Khối "Quy trình" hướng dẫn chung, danh sách 1 cột. Có 2 kiểu, đặt bằng `variant`.

- `brand` (mặc định): nền gradient `brand-950` → `brand-800`, bóng `shadow-panel`. Mỗi bước là một dòng nền `brand-900` viền `brand-700` bo `radius-md`: số lớn "01" 22/28 700 màu `court-gold`, ô biểu tượng 36px nền `brand-800` biểu tượng `white`, tiêu đề `on-brand`, mô tả `on-brand-muted`. Nhãn "QUY TRÌNH" màu `court-gold`.
- `light`: thẻ `surface` viền `border` bóng `shadow-card`. Số bước trong vòng tròn 32px nền `brand-800` chữ `on-primary`, nối nhau bằng đường dọc 2px `brand-200`. Nhãn "QUY TRÌNH" màu `brand-text`, tiêu đề `ink`, mô tả `ink-muted`. Kiểu này không dùng biểu tượng.
- Bên dùng cung cấp: `title`, `steps` = `[{icon?, title, description?}]` (2–6 bước), tùy chọn `variant`, `eyebrow`.
- Chỉ dùng cho hướng dẫn chung; tiến trình của một hồ sơ cụ thể dùng `Timeline`, bước của form dùng `Stepper`.

```ts
export interface ProcessStep { icon?: IconName; title: string; description?: string }
export interface ProcessStepsProps { title: string; eyebrow?: string; steps: ProcessStep[]; variant?: 'brand' | 'light' }
export declare function ProcessSteps(props: ProcessStepsProps): React.ReactElement;
```

#### ProfileCard

Thẻ tài khoản đầu màn Cá nhân (phương án A, cùng cách hiển thị với `HomeHeader`).

- Nền gradient `brand-950` → `brand-800`, viền dưới `court-gold` 2px, bo `radius-lg`. Ảnh chữ viết tắt 48px nền `gold-soft` chữ `brand-950`; tên 20/28 700 trắng; nút tròn 40px nền `brand-700` mở Thông tin tài khoản.
- Hàng dưới: nhãn vai trò như HomeHeader (`canSwitchRole`: nút có mũi tên, mở danh sách vai trò; không có: nhãn tĩnh) và `subtitle` (ví dụ "Định danh VNeID") màu `on-brand-muted`.
- Bên dùng cung cấp: `name`, `initials`, tùy chọn `role`, `canSwitchRole`, `onRoleClick`, `subtitle`, `onOpen`.

```ts
export interface ProfileCardProps { name: string; initials: string; role?: string; canSwitchRole?: boolean; onRoleClick?: () => void; subtitle?: string; onOpen?: () => void; openLabel?: string }
export declare function ProfileCard(props: ProfileCardProps): React.ReactElement;
```

#### SectionHeader

Tiêu đề phần: nhãn nhỏ chữ hoa, tiêu đề Roboto 700, tùy chọn đường kẻ có dấu thoi đỏ.

- Bên dùng cung cấp: `title`, tùy chọn `eyebrow` (1–2 từ: "Dịch vụ", "Quy trình"), `align="center"`, `tone="dark"` (trên nền đỏ), `action` (thường là `LinkArrow`), `variant`.
- Mặc định: nhãn `overline` màu `brand-text`, tiêu đề `title-lg`. Căn giữa thì có hai đường kẻ `border` với dấu thoi `brand-800`.
- `variant="plain"`: chỉ tiêu đề `title-lg` (20/28 700), dùng giữa các khối trên trang chủ ("Dịch vụ khác", "Tin tức, thông báo").
- `tone="dark"`: nhãn `court-gold` (nhãn nhấn trên nền đỏ), tiêu đề `on-brand`.

```ts
export interface SectionHeaderProps { variant?: 'serif' | 'plain'; title: string; eyebrow?: string; align?: 'start' | 'center'; tone?: 'light' | 'dark'; action?: React.ReactNode }
export declare function SectionHeader(props: SectionHeaderProps): React.ReactElement;
```

#### StatSummary

Khối tổng quan số liệu: Tổng quan hồ sơ, Nghĩa vụ tài chính. Có 2 kiểu, chọn kiểu cuối cùng sau khi xem trên màn hình.

- `variant="brand"` (phương án B, mặc định): nền gradient `brand-950` → `brand-800`, bóng `shadow-panel`; số 28/36 700 trắng, nhãn `on-brand-muted`; các cột ngăn bằng vạch `brand-700`.
- `variant="plain"` (phương án C): thẻ trắng; mỗi số liệu là ô nền `surface-sunken`, số `brand-text`; số tiền đặt trong dải `brand-tint`.
- Bên dùng cung cấp: `title?`, `stats` = `[{value, label, onClick?}]` (mỗi số bấm được để mở danh sách tương ứng), hoặc `amountLabel` + `amount` + `subs` = `[{label, value}]` cho nghĩa vụ tài chính.

```ts
export interface StatSummaryProps { variant?: 'brand' | 'plain'; title?: string; stats?: { value: string; label: string; onClick?: () => void }[]; amountLabel?: string; amount?: string; subs?: { label: string; value: string }[] }
export declare function StatSummary(props: StatSummaryProps): React.ReactElement;
```

### Dữ liệu

#### CalendarCard

Lịch tháng (ghép phương án B và C): nút chuyển Tháng / Tuần / Danh sách.

- Thẻ trắng; đầu thẻ là tháng 16/22 700 và 2 nút chuyển tháng. `mode="month"`: lưới 7 cột, ô 42px; `mode="week"`: dải 7 ô 52px nền `surface-sunken`; `mode="list"`: chỉ đầu thẻ và nút chuyển, danh sách `EventCard` đặt bên dưới.
- Ngày chọn: tròn đặc `brand-800` (tuần: cả ô đỏ, chấm vàng); hôm nay: viền 1.5px `brand-800`; ngày có lịch: chấm 5px `brand-800`; Chủ nhật chữ `brand-text`. Chân thẻ: chú thích chấm và liên kết "Hôm nay".
- Bên dùng cung cấp: `monthLabel`, `mode`, `onModeChange`, `offset` (số ô trống đầu tháng), `days`, `week` (7 ngày), `selected`, `today`, `eventDays`, `onSelect`, `onPrev`, `onNext`, `onToday`; `modes={false}` để ẩn nút chuyển (Lịch cá nhân).

```ts
export interface CalendarCardProps { monthLabel: string; mode?: 'month' | 'week' | 'list'; modes?: boolean; onModeChange?: (m: string) => void; offset?: number; days?: number; week?: number[]; selected?: number; today?: number; eventDays?: number[]; legend?: string; onSelect?: (d: number) => void; onPrev?: () => void; onNext?: () => void; onToday?: () => void }
export declare function CalendarCard(props: CalendarCardProps): React.ReactElement;
```

#### CaseProgress

Tiến trình vụ án trong thẻ Vụ án của tôi (phương án C, chấm nối đường).

- Các giai đoạn chia đều chiều ngang: đã qua là chấm 22px đặc `brand-800` có dấu tích, nối bằng đường 2px `brand-800`; hiện tại là chấm viền `brand-800` có lõi đỏ và quầng `brand-tint`, nhãn `brand-text` 500; chưa tới là vòng `border-strong`, nhãn `ink-subtle`.
- Bên dùng cung cấp: `steps` (ví dụ Thụ lý, Chuẩn bị xét xử, Xét xử, Kết thúc), `current` (chỉ số từ 0).

```ts
export declare function CaseProgress(props: { steps: string[]; current: number; label?: string }): React.ReactElement;
```

### Màn hình mẫu

#### ComplaintScreen

Màn hình mẫu: Tra cứu khiếu nại, tố cáo với thẻ bộ lọc đè lên header và danh sách thẻ đơn, bố cục theo màn "Góp ý - khiếu nại" của VN Post.

#### FilingScreen

Màn hình mẫu: Nộp đơn khởi kiện theo các khối gập/mở, tài liệu kèm theo và thanh án phí cố định ở đáy, bố cục theo màn "Giao hàng trong nước" của VN Post.

#### HomeScreen

Màn hình mẫu: Trang chủ sau khi đăng nhập, bố cục theo app VN Post (lời chào, tìm kiếm, banner, hành động nhanh, lưới dịch vụ, tin tức, nút hỗ trợ, BottomNav).

### Hồ sơ

#### Timeline

Dòng thời gian tiến trình tố tụng của một vụ việc.

- Bên dùng cung cấp: `steps` = `[{title, date?, description?, state}]`; `state` là `done`, `current` hoặc `upcoming`; tùy chọn `currentLabel`.
- `done`: chấm `success-dot` có dấu tích trắng, đường nối `success-dot`. `current`: chấm `brand-800` có vòng `brand-tint` và nhãn 12/16 500 `brand-text` "Đang diễn ra" (chữ thường). `upcoming`: vòng viền `border-strong`, tiêu đề `ink-muted`.
- Ngày giờ dùng số cùng độ rộng, màu `ink-subtle`; ngày dự kiến ghi rõ "Dự kiến".

```ts
export interface TimelineStep { title: string; date?: string; description?: string; state: 'done' | 'current' | 'upcoming' }
export interface TimelineProps { steps: TimelineStep[]; currentLabel?: string }
export declare function Timeline(props: TimelineProps): React.ReactElement;
```

## 10. Quyết định đã chốt

### Cách cập nhật
- Design system được bổ sung dần trong quá trình thiết kế.
- Khi có component mới: đề xuất 3 phương án thiết kế (file HTML so sánh) để chủ dự án chọn; chỉ thêm vào design system sau khi đã chọn.

### Quyết định đã chốt
- Đỏ chủ đạo `brand-800` = #A3131C; thang đỏ tính lại: 950 #63070D, 900 #830D14, 700 #BA3030, 200 #FFC6C0, 50 #FFF2F0. Phông Roboto 400/500/700. Màn mobile 390px.
- Stepper: phương án C. FileUpload: phương án B (khi đã chọn tệp: hiện đủ trạng thái).
- Tabs: 2 kiểu `underline` (mặc định) và `chip` (lọc danh sách). Chọn loại trong form dùng SegmentedControl.
- ProcessSteps: 2 kiểu `brand` (khối đỏ, 1 cột) và `light` (dòng thời gian dọc).
- BottomNav: 5 mục Trang chủ, Hồ sơ, [Nộp đơn], Hộp thư, Cá nhân; mục giữa "Nộp đơn" là nút tròn đỏ nổi. Mục đang chọn không còn gạch đỏ mép trên (bỏ 30/10/2026).
- HomeHeader: nhãn vai trò dưới lời chào; nhiều vai trò thì bấm được (có mũi tên), 1 vai trò thì nhãn tĩnh; có nút Lịch cạnh nút chuông.
- Accordion: mỗi nhóm một thẻ riêng, chọn thủ tục bằng radio.
- Breadcrumb: bỏ.
- RecordCard và CaseCard: giữ 2 tên, dùng chung giao diện phương án D (gọn): nhãn loại chữ đỏ nhỏ (không nền), nút Đánh dấu/Lưu trữ, tiêu đề, mã số có nút sao chép, một dòng thông tin gộp, trạng thái, vùng mở rộng (dòng nhắc việc hoặc CaseProgress), chân thẻ vụ án (chỉ là thông tin đi kèm, không liên kết). Chạm bất kỳ đâu trên thẻ để mở chi tiết; không có nút "Chi tiết"; không có dòng tệp.
- Trạng thái component: nhấn, focus, vô hiệu (màu đặc, không trong suốt), lỗi, đang tải (khung xương thẻ), chỉ đọc.
- Component thêm cho app TATC: TaskList C, StatSummary B (tạm chọn), MenuList F, ProfileCard A, MailList C, NotificationList F, CalendarCard B+C, EventCard B (nút kiểu C), FinanceCard E, CaseProgress C, SearchToolbar C, RatingStars B, EmptyState C.

### Quyết định ngày 30/10/2026 (lần duyệt màn hình)
- **Cỡ chữ**: chỉ dùng 10 · 12 · 14 · 16 · 18 · 20 · 22 · 24 (thêm 18 và 22 ngày 20/11/2026); line-height 10/14, 12/16, 14/20, 16/24, 18/26 (tên app ở màn chào, đăng nhập 18/24), 20/28, 22/28, 24/32. Khối nhãn – giá trị: nhãn 12 (line-height 20 cho thẳng hàng), giá trị 14/20 (20/11/2026). Tiêu đề AppBar màn con 16 đậm; tên ô dịch vụ 12; 10px chỉ cho số đếm, "PDF", nhãn tháng.
- **Chữ dài quá chỗ (20/11/2026)**: quy tắc chung mọi màn – cắt bằng "…" (tiêu đề header, tên đơn, tên tệp, ô chọn, nhãn…); không xuống thêm dòng, không co chữ để vừa.
- **Chiều cao**: nút cỡ thường, ô nhập một dòng, ô chọn, ô tìm kiếm = 46px. Nút nhỏ giữ 36px (thao tác trong dòng, trong thẻ). Ô nhập nhiều dòng cao theo nội dung.
- **Nhãn trạng thái** viết chữ thường ("Đã nhập", không phải "ĐÃ NHẬP").
- **Bố cục**: không đặt thông tin trực tiếp trên nền trang; gom theo nhóm vào khối nền trắng (tiêu đề nhóm 16/24 đậm + nội dung). Bộ lọc gom vào một khối; Stepper nằm trong khối riêng.
- **Trang chủ app**: bỏ banner; header đỏ → thẻ 4 dịch vụ → khối "Việc cần làm".
- **Đăng nhập**: theo bố cục app hiện tại, giữ kiểu header đỏ của design system; nút "Tài khoản định danh điện tử" viền đỏ có logo VNeID.
- **Bảng chọn từ đáy**: mọi dòng dùng icon minh họa nhiều màu (22 icon mới).
- **Thông báo**: không phân loại nhãn; biểu tượng chuông xám chung, chưa đọc là chấm đỏ; bỏ số đếm, bỏ cài đặt thông báo, bỏ nút "Xem thông báo cũ hơn" (tự tải khi cuộn đến cuối).
- **Header màn chức năng con**: phương án A (nền trắng, mũi tên quay lại, tiêu đề 16 đậm căn trái, thao tác chữ đỏ bên phải; luồng nộp đơn đặt "Lưu nháp" ở header). Màn trên thanh điều hướng (Hồ sơ, Hộp thư, Cá nhân) giữ header đỏ.
- **SearchToolbar C** (ô tìm cả hàng + chip Lọc, Sắp xếp) và **EmptyState C** (khung nét đứt một hàng): chốt, đã bỏ kiểu B.
- **Đang chờ**: StatSummary (tạm chọn B).

## 11. Nội dung chờ cung cấp

Hệ thống chưa có các câu chữ sau; preview của `FileItem` và `FileUpload` để trong ngoặc vuông: dung lượng tệp `[dung lượng]`, chữ khi đang tải `[đang tải]`, câu lỗi tệp quá lớn `[Tệp vượt quá 10 MB]`. Bảng trạng thái còn thiếu các câu lỗi: `[Câu lỗi khi chưa chọn Tòa án]`, `[Câu lỗi khi chưa đánh dấu cam đoan]`, `[Câu lỗi khi chưa tải tệp bắt buộc]`.

## 12. Cách dùng trong mã

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
<script src="components/bundle.js"></script>
<script>
  var T = window.TuPhap, h = React.createElement;
  ReactDOM.createRoot(document.getElementById('root')).render(
    h(T.AppBar, { variant: 'plain', title: 'Nộp đơn khởi kiện', onBack: function () {}, actions: [{ text: 'Lưu nháp' }] }));
</script>
```

- Mọi màu, cỡ chữ, khoảng cách lấy từ biến CSS trong `tokens.css` (ví dụ `var(--brand-800)`, `var(--space-4)`, `var(--button-height)`), không viết mã màu trực tiếp.
- Kiểu dữ liệu đầy đủ của props nằm trong `components/index.d.ts`.

## 13. Cập nhật 02–03/11/2026 – quy tắc từ màn Soạn đơn

Mục này gom các quy tắc đã chốt khi làm lại màn Soạn đơn (nộp đơn khởi kiện, bước 1–7) trên prototype "Prototype TATC Gen UI". Khi khác các mục 1–12, theo mục này. Các thành phần ghi "mức app" chưa đưa vào design system chính thức; muốn đưa vào thì đề xuất 3 phương án để chủ dự án chọn.

### 13.1. Ô nhập, ô chọn, nút – toàn app

- **Ô nhập, ô chọn, ô tìm**: nền `surface`, viền liền 1px `border`, bo 6px, cao 46px, chữ trong ô 14/20. Nhấn chọn không đổi màu viền. Ô khóa và ô chỉ đọc: nền `surface-sunken`, không có hiệu ứng khi chạm. Thay mô tả nền `surface-sunken`, viền focus 2px, chỉ đọc viền nét đứt ở mục 8, `TextField`, `SelectField`.
- **Icon trong ô** (lịch, tìm kiếm, mũi tên ô chọn): đặt bên phải ô; chữ bắt đầu sát lề trái. Ngoại lệ: màn Đăng nhập giữ icon ở đầu ô.
- **Chữ gợi ý (placeholder)**: ô nhập "Nhập + tên trường" ("Nhập Nơi cấp"); ô chọn, ô ngày "Chọn + tên trường" ("Chọn Ngày cấp"). Giữ các gợi ý riêng đã có: "12 số", "(nếu có)", "(nếu là doanh nghiệp)", "Nhập tên loại việc".
- **Viết tắt**: "Tỉnh/Thành phố" viết "Tỉnh/TP" ở mọi nhãn và gợi ý.
- **Chữ trên nút**: mọi nút 14/20, độ đậm 500 (nút 46px, nút nhỏ 36px, ô tải tệp, "Thay tệp"). Thay `button` 16/24 ở mục 4.
- **Nút "+ Thêm …"** (`Button variant="tint"`): nền trắng, viền 1px `brand-text`, chữ `brand-text`, cao 36px, bo 6px, rộng vừa chữ.
- **Viền**: không dùng nét đứt ở bất kỳ đâu; mọi viền là nét liền 1px, kể cả viền trạng thái đang chọn. Thay nét đứt của `FileUpload`, `EmptyState`, chỉ đọc. Ngoại lệ: ô tải tệp trong màn Soạn đơn dùng viền nét đứt 1px `border` (02/11/2026).
- **Nút radio và ô đánh dấu**: khung 18 × 18px, chấm radio 8px, dấu tích 12px, ô đánh dấu bo 4px, cách chữ 12px; radio của `Accordion` cùng quy tắc. Thay ô 22px ở `Checkbox`, vòng 20px ở `Accordion`. Nút radio (`Radio`) là thành phần mức app: vòng viền `border-strong`; chọn thì viền và chấm `brand-800`; khóa thì nền xám.
- **Nhóm địa chỉ** (phương án B, mọi bộ địa chỉ: thường trú, hiện tại, tạm trú, trụ sở): một nhãn nhóm (dấu * ở nhãn nhóm) → hàng 2 ô chọn "Tỉnh/TP" | "Phường/Xã" không có nhãn riêng → ô "Địa chỉ chi tiết". Khoảng cách trong nhóm 8px. Ô lọc Tỉnh/TP ở màn Trợ giúp pháp lý không thuộc quy tắc này.
- **Bố trí trường**: giữ đúng thứ tự trường của web; chỉ ghép 2 cột ở các cặp đã chốt (Họ và tên | Số điện thoại; Số CCCD | Ngày cấp; Ngày sinh | Quốc tịch; Tỉnh/TP | Phường/Xã). Giới tính dùng radio Nam / Nữ / Khác.

### 13.2. Bảng từ đáy, popup, thông báo

- **Bảng từ đáy** (`Dialog variant="sheet"`): cao tối đa 4/5 chiều cao màn; nội dung ngắn thì co theo nội dung; khi dài, tiêu đề và thanh nút đứng yên, phần giữa cuộn. Tiêu đề 18/26 700 (ngoại lệ thang chữ, chủ dự án yêu cầu 02/11/2026). Không có câu mô tả dưới tiêu đề ở các bảng nhập người.
- **Popup xác nhận giữa màn**: vòng biểu tượng 48px → tiêu đề → mô tả → 2 nút "Hủy" (`tonal`) + nút chính. Xóa: biểu tượng thùng rác trên nền `brand-tint`, nút "Xóa", mô tả "<Tên> sẽ bị xóa khỏi danh sách …". Xác nhận đơn: biểu tượng cảnh báo trên nền `warning-tint`, nút "Đồng ý".
- **Lưu nháp**: bấm "Lưu nháp" ở header thì về Trang chủ và hiện thanh tối nổi ở đáy (nền `ink`, chữ trắng, tích xanh) "Đã lưu nháp đơn." (luồng khác: "Đã lưu nháp."), tự ẩn sau 3 giây – áp cho mọi luồng có Lưu nháp (03/11/2026).
- Không hiện thanh cuộn ở mọi màn (vẫn cuộn được).

### 13.3. Luồng nhập nhiều bước (Soạn đơn)

- **Header**: `AppBar variant="plain"` cao 120px gồm thanh trạng thái 44px; tiêu đề "Soạn đơn" 20/28 700; viền dưới 1px `border` + `shadow-card`. "Lưu nháp" ở header bước 1–6; bước 7 (đơn đã xác nhận) không có.
- **Thanh tiến trình** (phương án C, mức app): dải trắng riêng sát ngay dưới header; 7 đoạn cao 4px, không bo góc, cách nhau 2px, lề trái phải 16px; đoạn đã qua và đang làm `brand-800`, chưa tới `surface-sunken`. Dòng dưới: "n. Tên bước" 14/20 700 + "Bước n/7" 12/16 bên phải; dòng tiếp "Tiếp theo: <bước sau>" (bước 7: "Bước cuối"). Kẻ 1px `border` dưới dải. Không bấm được. Thay `Stepper` trong luồng này.
- **7 bước**: Loại đơn, Người khởi kiện, Người bị kiện, Nội dung, Tài liệu, Xem lại, Ký số.
- **Khối nội dung rộng 100%** (phương án A): khối trắng kéo hết chiều ngang; bỏ bo góc, viền hai bên và bóng; các khối cách nhau 8px nền `surface-page`, khối đầu cũng cách dải tiến trình 8px; nội dung trong khối lề 16px. Chữ và nút không thuộc khối vẫn lề 16px; ô cam kết đặt trong dải trắng riêng. Thay quy tắc khối bo `radius-lg` ở mục 5, 6.1 cho luồng này.
- **Khối gập/mở** (`FormSection`): không còn nhãn "Đã nhập" / "Chưa nhập". Chỉ khối Ký số (bước 7) có nhãn "Chưa ký số" (xám) / "Đã ký số" (xanh, dấu tích).
- **Đầu khối có tiêu đề 2 dòng** (03/11/2026): đầu `FormSection` đệm trên dưới 16px; khối 1 dòng vẫn cao 56px; chữ cách nội dung khối 16px.
- **Danh sách người** (đồng khởi kiện, người bị kiện, người liên quan, người làm chứng): dòng đếm "n …" 12/16 xám ngay trên danh sách (ẩn khi chưa có ai); thẻ tóm tắt thu gọn: số thứ tự tròn đỏ, tên đậm, dòng phụ, mũi tên mở/thu gọn, nút thùng rác 32px (bước 3, từ 03/11/2026: bỏ số tròn, tên, dòng phụ – thẻ chỉ còn nhãn vai trò + STT đậm "Người bị kiện 1", "Người liên quan 1", "Người làm chứng 1"; bước 2 và 6 giữ kiểu cũ); chạm thẻ để mở form. Thêm mới → thẻ mở sẵn và cuộn tới (chỉ cuộn vùng nội dung, header đứng yên). Xóa → popup xác nhận. Danh sách bắt buộc có ít nhất 1 người thì ẩn nút xóa khi chỉ còn 1. Không dùng ô tìm và "Thu gọn tất cả" của web.
- **Thẻ người đại diện**: không số thứ tự, không thu gọn; Họ tên (đậm), Số định danh/Số CCCD (tổ chức: Mã số thuế/MSDN), Thời hạn, nút xóa.
- **Ô tải tài liệu** (mức app): 2 ô vuông một hàng "Tải lên từ thiết bị" / "Từ kho dữ liệu", viền nét đứt xám, vòng biểu tượng 36px nền `brand-tint`, biểu tượng và chữ căn giữa; chỉ một nguồn thì một ô cả hàng (có dòng mô tả nhỏ). Ghi chú định dạng chữ xám. Có tệp → thẻ tài liệu: tích xanh, tên tài liệu (sửa được), tên tệp chữ xanh, Loại tài liệu*, nút Xem / "Thay tệp" (Tải từ thiết bị, Lấy từ kho dữ liệu cá nhân) / Xóa.
- **Kho dữ liệu cá nhân**: bảng chồng "Chọn tệp từ kho dữ liệu cá nhân"; thẻ tệp 3 dòng (tên tài liệu / loại · ngày / "Nguồn: …"), nút Xem chỉ biểu tượng 32px viền xám; bộ lọc "Tất cả loại tài liệu", "Mọi lần gắn kèm"; hơn 10 tệp thì phân trang 10 tệp/trang.

### 13.4. Nội dung từng bước (theo web `/nop-don-khoi-kien`, cập nhật 03/11/2026)

- **Bước 1 – Loại đơn**: các mục đặt phẳng trên nền trắng, hiện lần lượt: Loại thủ tục, Lĩnh vực (hàng chọn ngang 4 ô minh họa + ô chú thích điều khoản), Loại việc cụ thể, câu hỏi phân định (nếu có), Loại việc chi tiết (nếu có). Đơn soạn dở: popup "Bạn có một đơn đang soạn dở gần đây." (Tiếp tục / Bắt đầu mới).
  - Loại việc cụ thể: ô chọn "— Chọn loại việc cụ thể —" → bảng từ đáy "Chọn loại việc cụ thể" (ô "Tìm nhanh loại việc" khi trên 6 mục; danh sách dòng ký hiệu điều luật đỏ + tên + mô tả). Không hiện mô tả dưới ô chọn. Danh mục theo web (DM_PHANLOAIDON, Khởi kiện vụ án): Dân sự 14, Hôn nhân và gia đình 8, Lao động 10, Kinh doanh thương mại 5.
  - Câu hỏi phân định (Đ.26.4 ↔ Đ.30.2): khung nền `surface-sunken`, câu hỏi 14/20 700 + mô tả 12/16, Có / Không (`SegmentedControl`, chưa chọn sẵn); trả lời lệch → khung cảnh báo `warning-tint` + câu cảnh báo + nút viền cả hàng "Chuyển sang …" (đổi cả lĩnh vực và loại việc).
  - Loại việc chi tiết*: chỉ hiện khi loại việc có danh mục con (Đ.26.4, Đ.30.2: 6 mục sở hữu trí tuệ; Đ.32.3: 4 mục); ô chọn → bảng từ đáy "Chọn loại việc chi tiết". Đổi lĩnh vực / loại việc thì xóa lựa chọn chi tiết.
- **Bước 2 – Người khởi kiện**: khối "Danh sách người khởi kiện" kiểu bước 3 (03/11/2026): dòng đếm "n người khởi kiện", thẻ gập/mở chỉ nhãn + STT – "Người khởi kiện 1" là người đăng nhập (mở sẵn, không xóa; trường lấy từ định danh khóa), nút "+ Thêm người khởi kiện" trong khối mở bảng tra CCCD/MST → thẻ "Người khởi kiện 2, 3…" điền sẵn, khóa trường, có nút xóa (popup "Xóa người khởi kiện?"); trước đây là khối "Người khởi kiện" (trường lấy từ định danh khóa) + người đại diện theo ủy quyền (bảng từ đáy, xác minh, tài liệu minh chứng); khối "Danh sách người đồng khởi kiện" (bảng từ đáy Đối tượng + Số CCCD/MST; sau Đồng ý điền sẵn và khóa trường như người khởi kiện).
  - Người khởi kiện / người đồng khởi kiện là **Tổ chức** (03/11/2026, theo web plDescs nhánh tổ chức): nút chia đoạn Cá nhân | Tổ chức đổi bộ trường; Tên tổ chức / doanh nghiệp*, Mã số thuế / MSDN*, nhóm Địa chỉ trụ sở* (khóa – lấy từ tài khoản / tra cứu MST); "Có người đại diện hợp pháp (Đại diện theo ủy quyền và đại diện theo pháp luật)" → khung "Người đại diện theo pháp luật" (thẻ người đã chọn: tên, CCCD · chức vụ, nút xóa; nút "+ Thêm người đại diện theo pháp luật" → bảng từ đáy chọn nhiều người chưa chọn, dòng chọn chữ đỏ + dấu tích, đáy Hủy | "Thêm (n)"; không bắt buộc) + khung "Người đại diện theo ủy quyền" (+ Thêm người đại diện).
- **Bước 3 – Người bị kiện**: 3 khối. "Danh sách người bị kiện" (người thứ nhất mở sẵn): Cá nhân/Tổ chức + trường theo web (Cá nhân: Họ và tên* | SĐT, Email, Số giấy tờ (nút tiền tố CCCD / CMND / Hộ chiếu → bảng "Chọn loại giấy tờ"), Ngày cấp | Nơi cấp, Ngày sinh | Quốc tịch, Giới tính, 3 nhóm địa chỉ (thường trú bắt buộc), Nghề nghiệp, Nơi làm việc; Tổ chức: Tên tổ chức* | Mã số thuế, địa chỉ trụ sở*, SĐT | Email) + "Có người đại diện hợp pháp". "Danh sách người có quyền lợi, nghĩa vụ liên quan": radio Có / Không (mặc định chưa chọn); Có → thẻ "Người liên quan n" + "Mối quan hệ / Lý do liên quan"*. "Danh sách người làm chứng" ban đầu trống; bấm "Thêm người làm chứng" mới hiện thẻ (Họ và tên*, Địa chỉ*, Nội dung có thể làm chứng).
- **Bước 4 – Nội dung**: khối "Nội dung đơn" + câu mô tả theo web; "Nhập thông tin" / "Tải đơn có sẵn". Nhập thông tin: chỉ 1 ô nhập nhiều dòng "Nội dung đơn"* (khác web). Tải đơn có sẵn: 1 ô tải "Tải lên từ thiết bị", "Định dạng PDF, DOCX · tối đa 10MB/tệp."; chọn tệp → bảng từ đáy "Tài liệu đơn có sẵn" như bước 5 (dòng tệp + "Thay tệp" – chỉ tải từ thiết bị, Tên tài liệu*, Loại giấy tờ* → bảng chồng "Chọn loại giấy tờ", Xóa | Hủy | Lưu); lưu xong ô tải ẩn, hiện 1 thẻ tài liệu như bước 5 (tích xanh, tên, "tệp · loại giấy tờ", nút bút sửa); xóa thì hiện lại ô tải (03/11/2026).
- **Bước 5 – Tài liệu** (phương án S1, 03/11/2026): khối "Tài liệu & chứng cứ", "Định dạng PDF, JPG, PNG, DOCX · tối đa 10MB/tệp.".
  - Mỗi tài liệu một thẻ riêng (viền 1px, bo `radius-md`, cách nhau 8px): biểu tượng trạng thái 32px (tải lên đỏ / tích xanh), Loại văn bản* (tài liệu bắt buộc) hoặc tên tài liệu bổ sung, dòng phụ "tên tệp · Loại giấy tờ" / "Chưa tải lên" / chữ đỏ "Chưa chọn loại giấy tờ"; có tệp: nút sửa chỉ biểu tượng bút xám 32px; chưa có: "Tải lên" (menu Tải từ thiết bị / Lấy từ kho dữ liệu cá nhân). Ô nét đứt "Tải lên tài liệu bổ sung" / "Từ kho dữ liệu cá nhân" nằm trên màn. Nút "Tải lên" và "Thay tệp" không có mũi tên (03/11/2026); mục trong menu vẫn là "Tải từ thiết bị" / "Lấy từ kho dữ liệu cá nhân".
  - Chọn xong tệp hoặc bấm sửa → bảng từ đáy "Tài liệu bắt buộc" / "Tài liệu bổ sung": "Loại văn bản: …" dưới tiêu đề (chỉ tài liệu bắt buộc); dòng tệp + "Thay tệp"; Tên tài liệu (khóa với tài liệu bắt buộc – tạm lấy tên tệp; bổ sung: nhập, bắt buộc); Loại giấy tờ* (Bản chính / Bản sao có chứng thực / Bản sao không có chứng thực / Khác; ô chọn → bảng từ đáy chồng "Chọn loại giấy tờ" (danh sách dòng phương án B, mục đã chọn chữ `brand-text` đậm + dấu tích), chọn xong tự đóng về bảng tài liệu, nút Lưu mở); đáy Xóa (biểu tượng) | Hủy | Lưu (khóa tới khi đủ). Không có nút Xem.
- **Bước 6 – Xem lại**: khối cha "Xem lại & Xác nhận" gồm 5 khối con viền xám gập/mở, mặc định mở (cả thẻ người bên trong): Loại việc, Thông tin người khởi kiện, Thông tin người bị kiện, Nội dung đơn, Tài liệu đính kèm (n tệp). Đầu khối con: mũi tên + tiêu đề + nút sửa chỉ biểu tượng bút xám 32px (về đúng bước). Thông tin dạng nhãn trái 12/16 xám – giá trị phải 14/20 chữ thường (mỗi hàng đệm 8px, kẻ 1px); Nội dung đơn chỉ hiện nội dung, căn đều 2 lề; tài liệu: tên, "tệp · loại", nút xem chỉ biểu tượng xám. Khối riêng "Gợi ý tòa án có thẩm quyền" + Tòa án nhận đơn*; ô cam kết; "Xác nhận" → popup "Xác nhận đơn?" → bước 7.
- **Bước 7 – Ký số**: khối "Ký số" (Chưa ký số / Đã ký số): mô tả theo web, "Đơn khởi kiện" + nút xem chỉ biểu tượng, người cần ký (số tròn, tên, vai trò) + "Ký số" → bảng "Ký số hồ sơ (n tệp)": danh sách tệp, "Ký từ xa" / "USB ký số", danh sách nhà cung cấp chữ ký số chọn một, Đóng | Ký (khóa tới khi chọn). Ký xong: "Đã ký lúc …", nhãn "Đã ký", "Nộp đơn" (không biểu tượng) mở. Khối "Tài liệu đính kèm (n tệp)" + nút xem chỉ biểu tượng.
- **Nộp đơn thành công** (phương án C): màn kết quả toàn trang, không header, nền trắng, nội dung giữa màn: vòng tích xanh, "Đã gửi đơn thành công", mô tả theo web; khung viền 3 hàng nhãn trái – giá trị phải (Mã tiếp nhận đỏ đậm, Thời điểm gửi, Trạng thái "Đã gửi đơn" tông info); đáy "Xem tại Quản lý đơn" (đỏ) trên, "Về trang chủ" (viền) dưới.

### 13.4a. Thành phần mức app dùng lại (03/11/2026)

- **Bảng chọn danh sách dòng** (phương án B): trong bảng từ đáy, mỗi mục một dòng cao ≥ 48px, kẻ 1px `border`, không radio, không viền thẻ; chữ 14/20 500 (+ mô tả 12/16 xám nếu có); mục đang chọn chữ `brand-text` 700 + dấu tích 20px bên phải; chạm là chọn và đóng bảng. Dùng cho Loại việc cụ thể, Loại việc chi tiết.
- **Danh sách nhãn trái – giá trị phải**: nhãn 12/16 `ink-subtle` (tối đa 45% bề ngang, nằm trên cùng), giá trị 14/20 400 căn phải, xuống dòng khi dài; hàng đệm 8px, kẻ 1px. Dùng ở bước 6 và màn Nộp đơn thành công.
- **Nút sửa / xem chỉ biểu tượng**: `Button variant="secondary" size="sm"` 32px, viền và biểu tượng xám (`pen`, `eye`), không chữ.
- **Thẻ tài liệu + bảng nhập tài liệu** (bước 5) và **câu hỏi phân định** (bước 1): xem 13.4.
- **Ô chọn mở bảng từ đáy** (03/11/2026): `SelectField` 46px → bảng từ đáy dùng danh sách dòng phương án B; có ô tìm khi trên 10 mục (bảng thủ tục: trên 6 mục) và luôn có ở danh mục Tòa án. Chọn xong tự đóng. Dùng cho Mục đích sử dụng, Năm ban hành, Loại án, Tòa án ban hành, Tòa án nhận đơn, Tư cách người yêu cầu, Thủ tục.
- **Thẻ chọn một trên màn**: thẻ viền 1px, tên 14/20 700 + mô tả 12/16; mục đang chọn nền `brand-tint`, viền `brand-800`. Dùng cho Loại sản phẩm cần cấp, Loại văn bản, Hình thức nhận bản giấy.
- **Danh sách dòng trong khung viền**: danh sách dòng phương án B đặt trong khung viền 1px bo `radius-md`, lề trong 12px; dùng khi chọn trực tiếp trên màn (vụ án, văn bản còn thời hiệu, hồ sơ giao nộp).
- **Nhóm vụ án gập/mở**: thẻ viền, đầu thẻ tên vụ án đậm + 2 dòng phụ 12/16 + mũi tên; mở ra là danh sách dòng văn bản.
- **Bộ đếm số lượng**: nhãn trái, cụm "− n +" bên phải (nút 36px, viền 1px); "−" khóa khi bằng 1.
- **Dải tên thủ tục**: dải trắng rộng 100% đầu nội dung các bước khiếu nại, tố cáo: nhãn `Tag` loại đơn + tên thủ tục 16/24 700.
- **Thẻ đã xác minh**: nền `success-tint`, viền `success-border`, biểu tượng khiên, dòng đậm + mô tả 12/16.
- **Bước cuối "Xem lại & ký gửi"** dùng chung: khối xem lại (nhãn trái – giá trị phải) + khối "Ký số" (nhãn Chưa ký số / Đã ký số, bảng "Ký số hồ sơ (n tệp)" như bước 7) + khối tài liệu đính kèm (nếu có) + ô cam đoan; nút gửi khóa tới khi ký.
- **Màn kết quả toàn trang** dùng chung (phương án C của Nộp đơn thành công): vòng tích xanh, tiêu đề 24/32, mô tả, khung nhãn trái – giá trị phải, 2 nút (đỏ trên, viền dưới).

### 13.4b. Các luồng khác dùng khung Soạn đơn (03/11/2026)

Mọi luồng nhiều bước dùng chung: header `AppBar plain` + "Lưu nháp" (trừ Giao nộp tài liệu) + thanh tiến trình (số đoạn bằng số bước) + khối nội dung rộng 100% + thanh đáy "Quay lại" | "Tiếp theo ›" (bước 1 chỉ "Tiếp theo"). Màn một khối (Rút đơn, Chỉnh sửa liên hệ, Xác thực, Rà soát, Thông tin tài khoản) dùng khối 100% không có thanh tiến trình; thông tin chỉ đọc dạng nhãn trái – giá trị phải.

- **Cấp trích lục, bản sao** (theo web `/trich-luc/moi`, 4 bước: Chọn bản án / quyết định → Loại & hình thức nhận → Tư cách người yêu cầu → Xem lại & gửi). Bước 1: tab "Từ vụ án của tôi" (ô tìm, dòng đếm "n vụ án / n bản án, quyết định", nhóm vụ án gập/mở, chọn văn bản → "Loại sản phẩm cần cấp"* thẻ chọn một) / "Nhập thông tin bản án" (Loại văn bản* thẻ chọn một, Số bản án / quyết định*, Năm ban hành, Loại án, Tòa án ban hành*, Tên các bên đương sự). Bước 2: loại văn bản cần cấp (tự khai) hoặc ghi chú phần cần trích; Hình thức nhận kết quả (bộ đếm Số lượng bản giấy, Gửi qua bưu chính / Nhận tại Bộ phận một cửa; bưu chính → Tên người nhận* | Số điện thoại*, nhóm Địa chỉ nhận*); Tài liệu đính kèm (nếu có) dùng thẻ tài liệu bước 5; Mục đích sử dụng* (+ Chi tiết khi "Mục đích khác" hoặc tự khai). Bước 3: thẻ đã xác minh (từ vụ án) hoặc ô chọn "Bạn yêu cầu với tư cách"* (tự khai) + ô cam kết. Bước 4: xem lại & ký gửi, nút "Gửi yêu cầu" → màn kết quả "Đã gửi yêu cầu".
- **Chọn thủ tục khiếu nại, tố cáo** (theo web `/khieu-nai-to-cao/chon-thu-tuc`, kiểu bước 1 Soạn đơn): câu dẫn "Bạn muốn khiếu nại hoặc tố cáo việc gì?" → Nhóm thủ tục* (hàng 4 ô minh họa: Trong vụ án của tôi, Khiếu nại hành chính, Tố cáo, Kiến nghị, phản ánh; ô chú thích "<tên nhóm> · n thủ tục") → Thủ tục* (ô chọn → bảng "Chọn thủ tục") → ô chú thích nền xám: mô tả, nhãn trái – giá trị phải (Cơ quan giải quyết, Thời hiệu, Thời hạn giải quyết, Căn cứ pháp lý), "Hồ sơ cần có". Nút đáy "Bắt đầu khai đơn" khóa tới khi chọn thủ tục. Danh mục 16 thủ tục theo web.
- **Khiếu nại hành chính / Tố cáo / Kiến nghị, phản ánh** (5 bước: Người gửi đơn → Cá nhân, đơn vị bị khiếu nại / Người, đơn vị bị tố cáo / Cơ quan, cá nhân liên quan → Nội dung và nơi nhận → Tài liệu kèm theo → Xem lại và ký gửi). Bước 1: thông tin định danh nhãn trái – giá trị phải, Số điện thoại liên hệ*, nhóm Địa chỉ liên hệ*, ô đánh dấu "Có người khác cùng …" → danh sách thẻ "Người cùng đứng đơn n". Bước 2: Cá nhân / Cơ quan, tổ chức + trường. Bước 3: ô chú thích "Mỗi đơn chỉ một loại nội dung…", Tiêu đề*, Tòa án nhận đơn*, Nội dung* + dòng đếm ký tự. Bước 4: thẻ tài liệu; tố cáo thêm khối "Tùy chọn của đơn tố cáo" (Gửi đơn nặc danh / Đề nghị áp dụng biện pháp bảo vệ – loại trừ nhau; nặc danh → khung cảnh báo). Kết quả: "Đã gửi đơn …", Xem chi tiết hồ sơ / Về danh sách hồ sơ.
- **Trong vụ án, vụ việc của tôi** (Quyết định tố tụng, Hành vi của người tiến hành tố tụng, Tố cáo hành vi vi phạm pháp luật; 4 bước: Đối tượng & thời hiệu → Nội dung & người khiếu nại / tố cáo → Tài liệu, chứng cứ → Xem lại & ký gửi). Bước 1: khối "Thủ tục bạn đã chọn" (Gửi tới, Thời hạn giải quyết + liên kết "Đổi thủ tục") + khối đối tượng: chọn vụ án (danh sách dòng trong khung viền, có "Không gắn vụ án" → Tòa án + số hồ sơ), văn bản còn thời hiệu (quyết định tố tụng) hoặc người có hành vi + ngày biết được hành vi / người bị tố cáo. Bước 2: nội dung theo thủ tục + khối "Người … & tư cách" (thông tin lấy từ vụ án). Bước 3: tài liệu hệ thống tự tạo (biểu tượng khóa) + thẻ tài liệu; tố cáo bắt buộc ít nhất 1 chứng cứ.
- **Giao nộp tài liệu, chứng cứ** (3 bước: Hồ sơ → Tài liệu → Xem lại và ký số; không Lưu nháp): bước 1 chọn hồ sơ bằng danh sách dòng trong khung viền; bước 2 khối "Hồ sơ đã chọn" + thẻ tài liệu bước 5; lỗi hiện khung `danger-tint` phía trên khối tài liệu.
- **Khai đơn khiếu nại, tố cáo** (màn cũ) thay bằng bước 1 luồng Quyết định tố tụng.
### 13.5. Quy tắc làm việc

- Không tự chốt rồi mới hỏi; điểm nào chưa rõ phải hỏi và chờ trả lời. Thay đổi giao diện mới thì làm trang demo (thường 3 phương án) trước khi áp dụng.
- Không đổi thứ tự trường của web khi chưa được yêu cầu.
- Câu chữ chưa có trong nguồn để trong ngoặc vuông, ví dụ `[Nội dung đơn]`, `[Loại tài liệu]`, `[Họ và tên]`.
- Prototype không kiểm tra bắt buộc nhập; chỉ giữ dấu * để đánh dấu.
- 03/11/2026 (v114): Hộp thư tống đạt áp dụng phương án C (demo https://claude.ai/artifact/MVQ1oJEkp8WbbKHg86xhDV): thư mục dạng nút chia đoạn có số đếm (Tất cả 20 / Quan trọng 3 / Lưu trữ 0); ô tìm + Lọc + Đổi kiểu xem; dòng "20 văn bản" + sắp xếp Mới nhất; mỗi văn bản một thẻ, viền trái màu theo hạn (đỏ quá hạn, vàng sắp hết hạn, xanh còn hạn, xám không hạn), nhãn loại văn bản + mã vụ án, nút sao (bật/tắt) và lưu trữ, chấm chưa đọc, dòng "Hạn xử lý"; chạm thẻ mở Văn bản tống đạt.
- 03/11/2026 (v115): Hộp thư – thẻ văn bản bỏ viền trái màu theo hạn (chỉ còn viền 1px như thẻ thường; mức hạn thể hiện qua nhãn "Còn n ngày / Đã quá hạn"); nút sao / lưu trữ bỏ viền.
- 03/11/2026 (v116): Hộp thư tống đạt hoàn thiện theo web /hop-thu (screens/hop-thu/index.tsx, khoi-theo-nhom.tsx; bản mã nguồn trên máy, chưa pull). Danh sách: thư mục Hộp thư / Quan trọng / Đã lưu trữ (số đếm như web: chưa đọc, quan trọng, lưu trữ); nút Lọc mở bảng từ đáy "Lọc văn bản" (Theo hồ sơ, Nhãn văn bản dạng chip có số đếm, Tình trạng đọc Tất cả/Chưa đọc/Đã đọc có số đếm, Khoảng thời gian 6 lựa chọn + Từ ngày/Đến ngày, Tòa án; Đặt lại | Áp dụng; nút Lọc có chấm đỏ khi đang lọc); dòng "Đang lọc: … — n văn bản" + Xóa lọc; Sắp xếp mở bảng từ đáy (Ngày gửi mới nhất / cũ nhất / Thời hạn xử lý gần nhất); tự tải thêm 10 văn bản khi cuộn, cuối danh sách "Đã hiển thị hết n văn bản"; trạng thái trống theo thư mục / theo bộ lọc. Thẻ: chân thẻ = nhãn trạng thái (Chưa đọc / Cần hành động / Đã đọc) bên trái, ngày hạn + nhãn còn/quá hạn bên phải (bỏ chữ "Hạn xử lý:"). Chi tiết "Văn bản tống đạt": nhãn + số hiệu + tên, 4 nút Tải xuống / In / Quan trọng / Lưu trữ (Bỏ lưu trữ); đơn vị ban hành + người ký (chức vụ) + ngày, Đơn liên quan; trích yếu; khung xem văn bản; khối theo nhóm đủ 10 kiểu của web (Khoản phải nộp, Yêu cầu sửa đổi bổ sung hồ sơ, Lịch phiên + Phòng họp trực tuyến, Bản án quyết định, Yêu cầu trả lời, Thông báo thụ lý, Hòa giải đối thoại, Biện pháp khẩn cấp tạm thời, Ý kiến phản hồi, Quyết định) gồm thông tin, dòng Hạn (còn / quá / vô thời hạn), nút hành động (khóa khi quá hạn + câu "Đã hết hạn — công dân không thể thực hiện…"); văn bản không thuộc nhóm có khối "Xem hồ sơ"; Tài liệu đính kèm; dải "Đã ký số bởi … · CKS hợp lệ · Tống đạt điện tử …"; ghi nhận "Bạn đã mở văn bản này lần đầu lúc …". Mở văn bản = đã đọc.
- 03/11/2026 (v117): Hộp thư – nút sao / lưu trữ trên thẻ sát nhau hơn (nút rộng 30px, không khoảng cách); khi chọn chỉ tô đỏ nét biểu tượng, không tô đặc.
- 03/11/2026 (v118): Hộp thư – tách 2 bảng từ đáy theo ảnh người dùng gửi: nút Lọc → "Bộ lọc hộp thư" (Hồ sơ, vụ án · Tòa án ban hành · Thời gian gửi + Từ ngày/Đến ngày khi chọn khoảng tùy chọn; mặc định "Tất cả"; Nhập lại | Áp dụng); nút ô lưới (thay "Đổi kiểu xem") → "Phân loại thư" (Trạng thái đọc: Tất cả / Đã đọc / Chưa đọc; Nhãn văn bản: Tất cả nhãn + các nhãn theo ABC có chấm màu theo web; mỗi dòng biểu tượng/chấm + tên + số đếm + nút tròn, dòng chọn nền đỏ nhạt chữ đậm; Áp dụng). Mỗi nút có chấm đỏ khi điều kiện của nó khác mặc định; giữ dòng "Đang lọc … · Xóa lọc".
- 03/11/2026: Cập nhật trang design system (https://claude.ai/artifact/1GbaHfiE2GAprpV1qBCwQ7, bản 49): bundle đồng bộ với prototype v118; thêm 12 thành phần IconButton, InboxCard, ChoiceList, DocToolbar, IssuerInfo, DocumentPreview, DeadlineBlock, SignatureNote, UrgencySummary, TaskCard, DetailHeader, SignerList (README + preview mỗi thành phần); README thêm mục "Mẫu màn app TATC". Không tạo được file Figma: Figma chưa cho phép kết nối trong loại phiên này.
- 03/11/2026 (v119): Chọn bộ màu nhãn A · Trầm (demo https://claude.ai/artifact/LQhtrmQtUfMYd9nA39EEQP), thêm vào design system (bản 50) thành 20 màu × 3 token tag-N / tag-N-text / tag-N-bg, dùng chung cho mọi chức năng (Tag color, InboxCard kindColor, ChoiceList tag). Hộp thư: nhãn loại văn bản trên thẻ và trang chi tiết đổi màu theo màu nhãn (nền tag-N-bg, chữ tag-N-text); chấm màu bảng Phân loại thư dùng tag-N. Bảng màu nhãn: Thông báo 3, Quyết định 8, Bản án 10 (tím, bỏ hồng), Biên bản 6, Giấy xác nhận 5, Giấy mời triệu tập 9, Đơn yêu cầu 2, Hành chính 7, Hòa giải đối thoại 4, Dân sự 13, Không có văn bản 15, Chưa xác định 11; dự phòng 1, 12, 14, 16–20.
- 03/11/2026 (v120): Hộp thư – bỏ thanh thư mục ở đầu màn; thư mục (Hộp thư / Quan trọng / Đã lưu trữ, có số đếm) chuyển vào bảng "Phân loại thư" thành nhóm đầu, trên nhóm Nhãn văn bản (demo https://claude.ai/artifact/UjSkVdBMF9JqmLV2MHxVsk). Dòng "20 văn bản" thay bằng hàng: trái chip trạng thái đọc Tất cả / Chưa đọc (số đếm nền đỏ) / Đã đọc (phương án B, demo https://claude.ai/artifact/GL5aY7AWndRiNob5irKUmK), phải Sắp xếp có chữ. Bảng Phân loại thư bỏ nhóm Trạng thái đọc. Đang xem thư mục khác Hộp thư hoặc lọc nhãn: dòng "Đang lọc: … — n văn bản" + Xóa lọc (đưa về Hộp thư, giữ trạng thái đọc), nút ô lưới có chấm đỏ.
- 03/11/2026 (v121): Hộp thư – bỏ dòng "Đang lọc: … — n văn bản" + Xóa lọc (điều kiện lọc chỉ báo bằng chấm đỏ trên nút Bộ lọc / Phân loại thư; bỏ lọc bằng Nhập lại hoặc chọn lại Hộp thư / Tất cả nhãn); ô tìm + hàng chip trạng thái đọc / Sắp xếp cố định ở đầu danh sách khi cuộn (nền surface-page).
- 03/11/2026 (v122): Hộp thư – thanh công cụ màu xám (phương án B, demo https://claude.ai/artifact/Sdhp7JDaKD5zxzjK2LNEef): nút Bộ lọc / Phân loại thư nền trắng không viền, biểu tượng ink-muted; số chưa đọc viên surface-sunken chữ ink-muted; Sắp xếp ink-muted. Biểu tượng (demo https://claude.ai/artifact/PY9Nbf47tCnuCAh1Ri41En): Bộ lọc = phễu `funnel` (B), Sắp xếp = 3 vạch ngắn dần + mũi tên xuống `sortDesc` (A), Phân loại thư giữ `grid`. Design system bản 51: thêm icon funnel, sortDesc; IconButton màu xám không viền.
- 03/11/2026 (v123): Hộp thư – nút Bộ lọc / Phân loại thư theo ảnh mẫu: viền 1px border, bo 8px, nền trắng, biểu tượng 24px nét 1.8 màu đỏ đậm brand-900 (#830d14). Số chưa đọc và Sắp xếp giữ xám. Design system bản 52: IconButton cùng kiểu.
- 03/11/2026 (v124): Hộp thư – biểu tượng Bộ lọc / Phân loại thư chọn C (demo https://claude.ai/artifact/PeWUtsL4818WmhNLuohMNA): 22px, nét 1.4, màu đỏ chủ đạo brand-800; nút giữ nền trắng, viền 1px border, bo 8px. Design system bản 53: IconButton cùng kiểu.
- 03/11/2026 (v125): Hộp thư – chân thẻ bỏ nhãn trạng thái (Chưa đọc / Cần hành động / Đã đọc), thay bằng "🕒 Hạn xử lý: dd-mm-yyyy" bên trái + nhãn còn/quá hạn bên phải; văn bản không có hạn không có chân thẻ; chưa đọc vẫn báo bằng chấm đỏ + chữ đậm.
- 03/11/2026 (v126): Chi tiết văn bản tống đạt – bỏ dải "Đã ký số bởi … · CKS hợp lệ · Tống đạt điện tử …" và dòng "Bạn đã mở văn bản này lần đầu lúc …"; màn kết thúc ở khối Tài liệu đính kèm (hoặc khối theo nhóm). Mở văn bản vẫn ghi nhận đã đọc.
- 03/11/2026 (v127): Chi tiết văn bản tống đạt – gộp khối tiêu đề và khối đơn vị ban hành thành 1 (phương án A, demo https://claude.ai/artifact/K6jPeUrWoLzLPYRPM71ZMQ): nhãn + số hiệu + nút Quan trọng / Lưu trữ dạng biểu tượng bên phải (như C) → tên văn bản → tên Tòa án (không biểu tượng) + người ký · ngày → trích yếu → ô Đơn liên quan. Bỏ nút Tải xuống, In (mở văn bản qua khung xem bên dưới).
- 03/11/2026 (v128): Chi tiết văn bản tống đạt – bỏ dòng trích yếu "V/v … trong hồ sơ …" ở khối đầu.
- 03/11/2026 (v129): Đổi tên tài khoản mẫu "Nguyễn Minh An" thành "Hoàng Dương" (chữ viết tắt HD) ở mọi màn. Chi tiết văn bản tống đạt (phương án B, demo https://claude.ai/artifact/SKWUijMkycDgnRwSnAFz6T; ban đầu chọn C rồi đổi B): bỏ khung xem trực tiếp văn bản; cuối khối đầu là thẻ tên tệp (biểu tượng tệp, tên, PDF · dung lượng, nút Xem → màn xem tệp, nút Tải xuống); Tài liệu đính kèm cùng kiểu thẻ; Đơn / vụ án liên quan thành 1 dòng chữ "Hồ sơ: ĐKK-… · DS-… ›" dưới người ký (chạm mã đơn → chi tiết đơn, mã vụ án → chi tiết vụ án). Design system: thêm icon `download`.
- 03/11/2026 (v130): Chi tiết văn bản tống đạt – mã hồ sơ liên quan (mã đơn, mã vụ án) hiển thị dạng nút viên cùng dáng nhãn còn/quá hạn: bo tròn, nền brand-tint, chữ brand-text 12/16 500; bỏ mũi tên.
- 03/11/2026 (v131): Chi tiết văn bản tống đạt – nút Xem trên thẻ tên tệp mở màn xem tệp PDF (header là tên tệp + nút Tải xuống; các trang PDF cuộn dọc, số trang). Tệp không mở được: màn thông báo "Không mở được bản số hóa. Vui lòng thử tải xuống hoặc liên hệ Tòa án." + nút Tải xuống (mẫu: Danh-sach-tai-lieu.pdf; màn mới attachmentErr). Đồng nhất nút biểu tượng: Quan trọng / Lưu trữ và Xem / Tải xuống đều 36×36, biểu tượng 20px, liền nhau. Bỏ ô biểu tượng ở tiêu đề khối theo nhóm (Lịch phiên, Hòa giải đối thoại…).
- 03/11/2026 (v132): Chi tiết văn bản tống đạt – mọi nút hành động trong khối theo nhóm (Sửa đổi bổ sung đơn, Bổ sung tài liệu, Xác nhận tham dự, Nộp tạm ứng án phí…) và nút Xem hồ sơ dùng nền trắng (secondary: viền và chữ đỏ), không còn nút đỏ nền đặc.
- 03/11/2026 (v133): Thẻ tên tệp (văn bản tống đạt và tài liệu đính kèm) bỏ dòng "PDF · dung lượng"; chỉ còn biểu tượng tệp, tên tệp, nút Xem, Tải xuống.
- 03/11/2026 (v134): Tiêu đề header đỏ của 3 màn trên thanh điều hướng (Hồ sơ, Hộp thư tống đạt, Cá nhân) tăng từ 16/24 lên 20/28, đậm 700. Design system bản 55: AppBar variant page cùng cỡ.
- 03/11/2026 (v135): Bảng Phân loại thư – tên dòng (thư mục, nhãn văn bản) giảm từ 16/24 xuống 14/20.
- 03/11/2026 (v136): Hộp thư – trạng thái trống hiển thị giữa màn: biểu tượng thư 48px `ink-subtle`, tiêu đề 18/26 700, mô tả 14/20 `ink-muted`. Không tìm thấy: "Không có văn bản phù hợp" / "Vui lòng điều chỉnh bộ lọc hoặc từ khóa tìm kiếm." + nút secondary "Xóa bộ lọc" (xóa từ khóa, bộ lọc, nhãn, trạng thái đọc; thư mục về Hộp thư). Thư mục trống dùng cùng kiểu, không có nút.
- 03/11/2026 (v137): Bảng Phân loại thư bỏ nút radio bên phải (dòng chọn: nền `brand-tint`, chữ đậm, biểu tượng và số đếm đỏ); dòng cao 40px (trước 46px), không khe giữa các dòng.
- 03/11/2026 (v137): Trạng thái trống Hộp thư thu gọn: biểu tượng thư 32px, tiêu đề 14/20 700, mô tả 12/16, nút "Xóa bộ lọc" cỡ sm (cao 36px, như các nút trong nội dung).
- 03/11/2026 (v138): Màn Hồ sơ – mỗi chức năng 1 dòng (MenuList, giữ 2 nhóm, mô tả, số hồ sơ, mũi tên); biểu tượng nét thay bằng ô minh họa tròn 44px như Dịch vụ trực tuyến: Danh sách đơn `nopDon`, Hòa giải `hoaGiai`, Giao nộp `chungCu`, Vụ án `banAn`, Vụ việc `phaSan`, Nghĩa vụ tài chính `anPhi`.
- 03/11/2026 (v139): Màn Hồ sơ bỏ số lượng hồ sơ (06, 02, 01) ở các dòng chức năng; còn ô minh họa, tên, mô tả, mũi tên.
- 03/11/2026 (v140): Màn Hồ sơ – mỗi chức năng là 1 thẻ trắng riêng (bo góc lớn, đổ bóng thẻ, cách nhau 8px, giữa 2 nhóm 16px); bỏ mũi tên ">".
- 03/11/2026 (v141): Việc cần làm – giữ bộ màu trạng thái hiện có (`danger` / `warning` / `success`), không đổi màu. Khối Việc cần làm ở Trang chủ dùng cùng thẻ với màn Xem tất cả (ô biểu tượng theo mức, nhãn loại việc, mã hồ sơ, tiêu đề, dòng hạn, liên kết hành động; 3 việc đầu) thay cho TaskList ô ngày. Dòng hạn tô theo mức ở cả hai màn: quá hạn `danger`, sắp hết hạn `warning`, trong hạn `success` (trước đây chữ xám) – cùng màu nhãn hạn trên thẻ Hộp thư; "Không có thời hạn" `ink-subtle`.
- 03/11/2026 (v142): Thẻ Việc cần làm (Trang chủ và màn Xem tất cả) – liên kết hành động (Xem văn bản, Bổ sung hồ sơ, Nộp tạm ứng…) căn trái, trước đây căn phải.
- 03/11/2026 (v143): Màn Việc cần làm (Xem tất cả) – thanh lọc nhóm (Tất cả, Tống đạt, Hồ sơ và đơn…) cố định dưới header khi cuộn lên; bỏ dòng "n việc cần làm".
- 03/11/2026 (v144): Màn Hồ sơ – phương án A: 6 chức năng xếp lưới 2 cột × 3 hàng (bỏ chia nhóm), thẻ trắng cao tối thiểu 178px: ô minh họa tròn 56px trên, tên 16/22 500, mô tả 12/16 `ink-muted` tối đa 3 dòng; không số lượng, không mũi tên. Thứ tự giữ như web: Danh sách đơn và tiến trình, Hòa giải đối thoại, Giao nộp tài liệu chứng cứ, Vụ án của tôi, Vụ việc của tôi, Nghĩa vụ tài chính.
- 03/11/2026 (DS v56–v57): Design system đồng bộ prototype v135–v144: thêm `FeatureCard` + `FeatureGrid` (màn Hồ sơ lưới 2 cột); `EmptyState variant="center"` (biểu tượng 32px, tiêu đề 14/20 700, mô tả 12/16, nút secondary sm "Xóa bộ lọc"); `ChoiceList` bỏ nút radio, dòng 40px, tên 14/20; `TaskCard` liên kết hành động căn trái, dòng hạn mức trong hạn `success`, `deadlineMuted` cho "Không có thời hạn"; `MenuList` không còn dùng cho màn Hồ sơ; README mục "Mẫu màn app TATC" viết lại theo prototype hiện tại.
- 03/11/2026 (v145): Nghĩa vụ tài chính vẽ lại đầy đủ theo web /nghia-vu-tai-chinh: danh sách (dòng phụ "Bao gồm tạm ứng án phí, tạm ứng lệ phí."; StatSummary Còn phải nộp / Quá hạn hoặc còn ≤ 3 ngày / Đã nộp; phần dính đầu: tab Phải nộp · Đã nộp, được miễn + ô tìm "Mã thông báo, số văn bản, mã hồ sơ" + nút Bộ lọc (Hồ sơ, vụ án; Ngày nộp – chỉ nhóm đã xong; Nhập lại | Áp dụng) + chip Loại khoản có số đếm; thẻ FinanceCard + ghi chú màu (sắp/quá hạn, được giảm, chưa xác định số tiền) + nút Nộp tiền / Xem chi tiết; nhóm đã xong: ngày nộp, kênh, số biên lai, Tải biên lai PDF / Xem quyết định miễn, dòng "Tổng đã nộp"), trống và lỗi tải (EmptyState center), chi tiết khoản (khối đầu: loại, trạng thái, còn hạn, tên, người + hồ sơ, số tiền + bằng chữ; ghi chú theo tình huống; khối Nộp tiền + Đề nghị miễn, giảm; khối Biên lai; Thông tin khoản + "Đây là khoản gì?" + Xem văn bản gốc; Lịch sử khoản), Nộp tiền 2 bước (xác nhận khoản có sao chép mã → Đã mở Cổng DVCQG) và "Khoản đã được Tòa án xác nhận". Thêm 13 màn (129 màn). Bundle design system trong prototype đồng bộ bản 57.
- 03/11/2026 (v146): Danh sách đơn và tiến trình vẽ lại theo web /quan-ly-don: dòng phụ "Theo dõi trạng thái và việc cần làm cho tất cả đơn bạn đã tạo." + nút + (Nộp đơn mới) trên header; phần dính đầu: tab loại đơn cuộn ngang (chỉ tab có đơn, tab GĐT luôn hiện), ô tìm "Tìm số tiếp nhận, mã vụ án,…" + nút Sắp xếp (Mới nhất / Mã tiếp nhận), chip trạng thái Tất cả · Chưa gửi · Chờ ký số · Đã gửi đơn · Đang giải quyết · Đã giải quyết (bỏ Chờ ký số ở tab phản tố); dải "N đơn cần bạn xử lý — …" (Xem ngay → / Xem tất cả, Đóng); thẻ đơn (ô lĩnh vực, tên loại việc, tóm tắt nguyên đơn/bị đơn, sao đánh dấu, vai trò, mã tiếp nhận · ngày gửi, trạng thái + tình trạng giải quyết, hạn thực hiện, nút thao tác viền trắng – khóa khi quá hạn, "Xem đơn" khi không có thao tác); trống theo tab + nút "Đề nghị Tái thẩm"/"Đề nghị Giám đốc thẩm"; hộp thoại "Xác nhận nộp thêm đơn". Chi tiết đơn thêm 6 tình huống: chờ ký số (Tiến độ ký số – SignerList, "Chờ đủ chữ ký để nộp đơn" / "Nộp đơn"), đã thụ lý (khối đỏ "VỤ ÁN ĐÃ THỤ LÝ" + Xem chi tiết Vụ án), nộp tạm ứng án phí (còn hạn: Thanh toán qua Cổng DVCQG + Đề nghị miễn, giảm; quá hạn: chỉ thông báo đỏ), trả lại đơn (Lập lại đơn từ phần hợp lệ ✓/✗, Lập đơn mới từ đơn này, Khiếu nại việc trả lại đơn). 138 màn.
- 03/11/2026 (v147): Danh sách đơn – 6 luồng đơn liên quan (mục "Tạo đơn liên quan" ở Chi tiết đơn) vẽ theo web, cùng khung Soạn đơn (thanh bước, Lưu nháp, Quay lại / Tiếp theo; bước cuối ký số + cam đoan, nút gửi chỉ bật khi đã ký; màn kết quả): Đề nghị miễn, giảm tạm ứng án phí (4 bước; danh mục Điều 12 / Điều 13 NQ 326; quá hạn / không có quyền), Yêu cầu rút đơn khởi kiện (3 bước; 5 lý do RD-1..5; hệ quả; xác nhận "Tạo thêm yêu cầu rút đơn?"), Sửa đổi, bổ sung đơn theo yêu cầu của Tòa án (4 bước; chưa có yêu cầu), Thay đổi, rút một phần yêu cầu khởi kiện (5 bước; TD-01/TD-02, hệ quả, cam đoan), Yêu cầu áp dụng biện pháp khẩn cấp tạm thời (4 bước; đối tượng, biện pháp bảo đảm; chưa thể yêu cầu), Sao gửi tài liệu, chứng cứ (6 bước; tự sao gửi / đề nghị Tòa án hỗ trợ). Nút ở Chi tiết đơn và banner tạm ứng án phí trỏ đúng luồng. Danh mục biện pháp BPKCTT, lý do thay đổi/rút lấy từ API nên để trong [ ]. 175 màn.
- 03/11/2026 (v148): Danh sách đơn – chi tiết đơn kháng cáo (lưới thông tin vụ án/văn bản bị kháng cáo/tư cách; dải việc cần làm "Tòa án yêu cầu sửa đổi, bổ sung đơn kháng cáo"; khối Nội dung kháng cáo · Văn bản tống đạt · Đơn phát sinh · Lịch sử đơn), đơn giám đốc thẩm, tái thẩm (lưới thông tin bản án; Nội dung đề nghị · Văn bản tống đạt · Danh sách đơn · Lịch sử), đơn phản tố/YCĐL (tiến trình 3 bước Gửi đơn → Xem xét đơn → Kết quả; Rút yêu cầu / Thay đổi yêu cầu; trả lại đơn + khiếu nại). Thẻ ở danh sách trỏ đúng màn. Luồng con riêng của kháng cáo/GĐT/phản tố tạm dùng khung chung (sửa đổi, rút, thay đổi). 179 màn.
- 03/11/2026 (v149): Vụ án của tôi vẽ lại theo web /vu-an: danh sách (dải "Phiên tòa sắp diễn ra" + Xem vụ án; ô tìm "Tìm theo mã vụ án, tên vụ án, mã đơn…" + Bộ lọc Loại án / Cấp xét xử / Trạng thái / Vai trò; thẻ vụ án: ô loại án, mã + sao chép, loại án, sao theo dõi, trạng thái, vai trò, chuỗi cấp xét xử ✓/đang, Tòa án, ngày thụ lý, nhãn phiên tòa, hạn kháng cáo; trống/không phù hợp), chi tiết thêm tình huống tạm đình chỉ (Điều 214, 215 BLTTDS) và xem xét lại GĐT/TT, mục "Tạo đơn liên quan — giai đoạn sau thụ lý" theo web (rút đơn, thay đổi/rút một phần, BPKCTT áp dụng/thay đổi/hủy bỏ, chi phí tố tụng, đơn yêu cầu khác, giao nộp, sao gửi), Yêu cầu sao chụp tài liệu, chứng cứ (đương sự khác / Tòa án thu thập: chọn đương sự, lý do + gợi ý nhanh, nhận bản giấy tại Tòa án / qua bưu chính + địa chỉ, xem trước & ký số, Lưu nháp, Gửi yêu cầu → đã gửi). Nút "Chia sẻ quyền xem" web đang tạm ẩn nên chưa vẽ. 185 màn.
- 03/11/2026 (v150): Phương thức giao dịch điện tử (web /phuong-thuc-giao-dich + wizard-chuyen-phuong-thuc): danh sách theo hồ sơ (tìm + chip trạng thái PT-01..04 có đếm; thẻ pt-c: loại · mã, tên, Tòa án, Tống đạt qua, nhãn trạng thái + vai trò, thao tác theo trạng thái: Tạm chuyển sang giấy / Chuyển giấy đến khi kết thúc / Hủy yêu cầu / Tiếp tục điện tử / ghi chú PT-04); 3 trạng thái rỗng/lỗi; wizard 3 bước (Lý do chuyển → Phương thức thay thế → Xem lại và xác nhận) cho tạm chuyển và chuyển giấy đến khi kết thúc; kết quả chờ Tòa duyệt / áp dụng ngay. Bỏ màn methodDetail/methodForm cũ (web không có màn chi tiết). Nhãn PT-03 dùng tone neutral, PT-04 danger.
- 03/11/2026 (v151): Câu hỏi thường gặp (web /faq): 2 tab (Câu hỏi thường gặp / Góp ý của tôi + đếm; khách không có tab); tìm không dấu + chip chủ đề (Tất cả chủ đề…); nhóm theo chủ đề (faq-nhom: tên in hoa + n câu hỏi); câu hỏi dạng gập/mở (faq-q: ô ? vàng, Cập nhật ngày, câu hỏi, đoạn xem trước 180 ký tự, Xem chi tiết →/Thu gọn, mũi tên xoay), mỗi lúc mở 1; khối phản hồi Hữu ích / Cần cải thiện (góp ý 10–1000 ký tự, lỗi theo web), nhắc đăng nhập khi là khách, trạng thái đã phản hồi; Góp ý của tôi dạng thẻ (mã, ngày, câu hỏi, nội dung); rỗng/lỗi. IbEmpty thêm tham số icon. Nội dung câu hỏi mẫu lấy theo đường đi trong prototype (web lấy từ API).
- 03/11/2026 (v152): Đánh giá mức độ hài lòng (web /danh-gia-hai-long): 4 tab cuộn ngang (Chờ đánh giá + đếm / Đánh giá đã gửi / Đánh giá Cổng dịch vụ / Kết quả công khai) + dòng tóm tắt; khối Vụ án / Đơn (dg-khoi: biểu tượng, tên + số, mô tả, ô tìm riêng); thẻ hồ sơ chờ (nhãn loại, tên, mã, Tòa án, Có kết quả · Hạn đánh giá, nút Đánh giá dịch vụ); màn chấm sao (sao chung bắt buộc + nhãn mức, tiêu chí dạng dòng sao nhỏ, nhận xét ≤500, ẩn danh; hộp thoại web → màn riêng) → Cảm ơn; Đã gửi (điểm TB, thẻ phiếu: sao, ngày, Ẩn danh, góp ý nền xám, chip tiêu chí); Đánh giá Cổng theo kỳ (form / phiếu đã gửi / sửa) + Kết quả các kỳ; Kết quả công khai (chọn kỳ, 4 ô chỉ số, thanh điểm tiêu chí, Theo Tòa án / Theo loại hồ sơ dạng danh sách có thanh %); khách: khung mời đăng nhập. Tên tiêu chí là mẫu (web lấy từ API). Proto: window.__ptSnack để màn gọi thanh thông báo.
- 03/11/2026 (v153): Hòa giải đối thoại (web /hoa-giai-doi-thoai): danh sách thẻ kiểu Quản lý đơn (ô HG vàng / DT xanh, vụ việc, A vs B, mã tiếp nhận · Tòa án, nhãn trạng thái + chấm tình trạng, hạn theo hành động, Xem chi tiết) + tìm + bảng Tình trạng (có đếm) + bảng Sắp xếp (Mặc định / Hạn xử lý gần nhất / Mới nhất / Mã hồ sơ) + rỗng; chi tiết 2 tab (Tiến trình / Thông báo-Tống đạt): Việc bạn cần làm (đối tượng, văn bản, thời hạn, nút theo ma trận), nút phụ (lịch, biên bản, vụ án liên quan), mốc tiến trình dạng dòng văn bản (mốc đang chờ trả lời nền vàng), đổi thứ tự; văn bản tống đạt 3 mục; Trả lời lựa chọn (Đồng ý/Không đồng ý, ý kiến đồng nguyên đơn + báo thống nhất, phạm vi → Tòa án → Hòa giải viên/Thẩm phán chỉ định, lý do, ghi chú, Tạo đơn để ký số → Ký số, Lưu lựa chọn / Gửi Tòa án); Đề nghị thay đổi HGV, hoãn phiên (+ xem lại), xem xét lại QĐ công nhận (Điều 33). Proto: data-pt-snack = thanh thông báo khi đi tiếp.
- 03/11/2026 (v154): Theo dõi yêu cầu cấp trích lục, bản sao (web /trich-luc): danh sách (nút Tạo yêu cầu mới, tìm, chip 6 trạng thái có đếm; thẻ: nhãn loại Trích lục/Bản sao (+n bản giấy), nhãn trạng thái, loại văn bản + số, vụ án · Tòa án, mã · ngày gửi · dự kiến trả, dải việc cần làm vàng: Bổ sung hồ sơ / Nghĩa vụ tài chính → Thanh toán / nháp → Tiếp tục soạn); chi tiết 6 tình huống (đang giải quyết, bổ sung, nghĩa vụ TC, đã cấp + khối kết quả ký số Xem trước/Tải xuống, từ chối, nháp + xác nhận xóa) gồm đầu thẻ (mã, nhãn, bước DVCQG, tên, Xem vụ án, dự kiến trả), Hồ sơ bạn đã gửi, Thông tin yêu cầu, Diễn biến xử lý + Bước tiếp theo; Nộp tài liệu bổ sung (tệp/giải trình ≥30, liên hệ mới, Ký số và gửi bổ sung); Rút yêu cầu (lý do, khác ≥30, cam kết). Sheet Trích lục: Theo dõi yêu cầu → danh sách. QdConfirm thêm danger/snack.
- 03/11/2026 (v155): Theo dõi đơn khiếu nại, tố cáo (web /khieu-nai-to-cao): màn chính (Nộp đơn mới + 2 thẻ nguồn Hành chính · Hệ thống KNTC / Trong tố tụng · Hệ thống QLA có số hồ sơ); tab tố tụng: 4 ô tổng quan bấm để lọc (Tổng hồ sơ/Đang xử lý/Đã có kết quả/Quá hạn xử lý), tìm + bảng Bộ lọc (loại việc, từ–đến ngày), chip Tất cả/Lưu nháp/Đã gửi/Gửi lỗi, thẻ hồ sơ (mã + thủ tục, tóm tắt, đơn gốc, loại việc · mã QLA, trạng thái Tòa + tình trạng, thanh thời hạn đã gửi x/y ngày, Khiếu nại lần hai · còn n ngày, nháp: Xóa nháp/Tiếp tục soạn); tab hành chính: thẻ (loại đơn, mã, nhóm trạng thái, tóm tắt, chủ đơn, ngày gửi · cơ quan, dải hạn); chi tiết hành chính (tiến trình giải quyết theo nhóm trạng thái, nội dung, người bị KN/TC, tài liệu, thông tin xử lý, thủ tục & căn cứ, hành động tiếp theo, bảo vệ người tố cáo, Rút đơn); chi tiết tố tụng 3 tab; Rút đơn 2 bước (hình thức toàn bộ/một phần, lý do, xác nhận); Khiếu nại lần hai, Tố cáo tiếp, Cho ý kiến dự thảo kết luận (ký số và gửi); Khiếu nại việc trả lại đơn 4 bước (Điều 194) nối từ chi tiết đơn bị trả lại.
- 03/11/2026 (v156): Tab Cá nhân – phương án H (kết hợp E + F, người dùng chọn sau 2 vòng demo A–C, D–F, G–H): header đỏ giữ tiêu đề 'Cá nhân'; thông tin tài khoản tách thành banner thẻ trắng nằm trong header (ảnh chữ tắt tròn 56 nền brand-800, tên 16/24 700, chip vai trò có mũi tên, logo VNeID + 'Định danh VNeID' màu success, 'Số định danh' che, chữ 'Xem ›' bên phải; bấm cả thẻ → Thông tin tài khoản, chip vai trò bấm riêng); bỏ dòng 'Thông tin tài khoản' khỏi menu.
- 03/11/2026 (v157): Trang chủ – khối 'Dịch vụ trực tuyến' đổi tên thành 'Dịch vụ và hỗ trợ'; bỏ ô Nộp đơn khởi kiện (đã có banner Nộp đơn ngay); thêm ô 'Đánh giá' (minh họa danhGia) ở vị trí cuối → màn Đánh giá mức độ hài lòng; vẫn lưới 4 × 2.
- 03/11/2026 (v158): Trang chủ – khối Dịch vụ và hỗ trợ: ô Trợ giúp pháp lý chuyển xuống vị trí cuối (thứ tự: Lịch, phiên tòa · Cấp trích lục, bản sao · Khiếu nại, tố cáo · Phản ánh, kiến nghị · Chữ ký số · Phương thức giao dịch · Đánh giá · Trợ giúp pháp lý).
- 03/11/2026 (v159): Tab Hồ sơ đổi tên thành 'Theo dõi vụ án, vụ việc' (tiêu đề màn + nhãn thanh điều hướng); Trang chủ – đổi chỗ Trợ giúp pháp lý và Đánh giá: ô Đánh giá ở vị trí cuối, Trợ giúp pháp lý thứ 7.
- 03/11/2026 (v160): Việc cần làm (Trang chủ + Xem tất cả) – thẻ gọn kiểu A nhưng mỗi việc 1 thẻ riêng (người dùng chọn sau demo A/B/C): biểu tượng 32 nền theo mức hạn, tên 1 dòng 14/20 600 (cắt …), dòng phụ 12/16 'loại · mã · Còn n ngày' (hạn tô màu success/warning/danger, đậm), mũi tên phải; bấm cả thẻ mở việc; bỏ dòng hạn riêng và liên kết hành động riêng.
- 03/11/2026 (v161): Sửa lỗi – bấm tab Theo dõi vụ án, vụ việc trên thanh điều hướng không chuyển màn (quy tắc điều hướng còn khớp nhãn cũ 'Hồ sơ'); đã đổi theo nhãn mới.
- 03/11/2026 (v162): Cá nhân / Giao dịch điện tử (web /giao-dich-dien-tu): tiêu đề 'Giao dịch điện tử' + mô tả NQ 01/2026; dải vàng 'Bạn chưa xác nhận cam kết giao dịch điện tử' (Xác nhận cam kết ngay → cuộn tới khối cam kết); khối 'Cam kết lại giao dịch điện tử' (nhãn Quy định áp dụng; chưa chọn vai trò → dòng hướng dẫn; khung cuộn nội dung điều khoản theo vai trò đang xem + quy định đính kèm Tải file; danh sách vai trò dạng ô tích, vai trò không có cam kết áp dụng bị khóa kèm lời nhắc; phải đọc hết điều khoản vai trò đang chọn mới chọn vai trò khác; ô 'Tôi đã đọc, hiểu và cam kết tuân thủ Quy chế…' chỉ mở khi cuộn hết; nút Xác nhận lại); khối 'Lịch sử giao dịch điện tử' dạng danh sách (mã, thời gian, tên điều khoản + ngày, vai trò, 'Điều khoản cam kết' → bảng Danh sách quyết định/nghị quyết). 4 tình huống: commit / commitNone / commitOk / commitRegs. Thông báo cam kết ở Trang chủ → commitNone.
- 03/11/2026 (v163): Giao dịch điện tử – bỏ dòng mô tả dưới tiêu đề ('Quản lý cam kết và trạng thái giao dịch điện tử với Tòa án theo Nghị quyết 01/2026/NQ-HĐTP.').
  + (v163) Khối Cam kết lại: đưa phần chọn vai trò lên trước, nội dung điều khoản hiển thị sau (dòng hướng dẫn đổi thành 'ở trên'/'bên dưới' cho khớp vị trí); mô tả dưới tiêu đề khối căn đều 2 lề.
  + (v163) Lời nhắc dưới ô xác nhận đổi thành 'Vui lòng đọc hết nội dung điều khoản trước khi xác nhận.'
  + (v163) Nút Xác nhận lại bỏ biểu tượng.
- 03/11/2026 (v164): Lịch sử giao dịch điện tử – mỗi phiên ký cam kết 1 thẻ (phương án A, người dùng chọn): đầu thẻ 'Phiên ký dd/mm/yyyy · hh:mm:ss' + nhãn 'Mới nhất' cho phiên gần nhất; tên điều khoản (đậm, theo dữ liệu: 'CAM KẾT THỰC HIỆN CÁC ĐIỀU KIỆN PHÁP LÝ KHI GIAO DỊCH ĐIỆN TỬ VỚI TÒA ÁN'); 'Mã giao dịch CK-… · Điều khoản ngày …'; chip vai trò xác nhận; cuối thẻ ngăn vạch mảnh: '⤓ Tải quyết định/nghị quyết (n)' → bảng Danh sách quyết định/nghị quyết. Trường thông tin theo bảng web (Mã giao dịch, Tên điều khoản + ngày, Vai trò xác nhận, Thời gian xác nhận, Thao tác).
- 03/11/2026 (v165): Giao dịch điện tử – khi cần ký (chưa cam kết / cần xác nhận lại) hiện khối nhắc giống Trang chủ (Notice reminder: minh họa uyQuyen, 'Bạn chưa hoàn thiện cam kết giao dịch điện tử', mô tả theo tình huống, nút 'Xác nhận cam kết ngay') thay cho khối cam kết trong trang; nút mở màn riêng 'Cam kết giao dịch điện tử' (mô tả căn đều; thẻ 'Giao dịch điện tử với vai trò *' → thẻ 'Điều khoản cam kết' (khung cuộn + quy định đính kèm) → ô xác nhận (mở khi đọc hết) → nút cuối màn 'Xác nhận lại' hoặc 'Xác nhận cam kết' lần đầu) → về trang đã xác nhận đủ + thanh thông báo. Thông báo cam kết ở Trang chủ vào thẳng màn Cam kết (lần đầu). Người dùng duyệt sau demo.
- 03/11/2026 (v166): Đồng nhất màn Cam kết giao dịch điện tử theo bản lần đầu (người dùng chọn): Cá nhân > Cam kết giao dịch điện tử mở trang tình huống 'chưa xác nhận cam kết' → Xác nhận cam kết ngay → màn Cam kết lần đầu (vai trò Công dân, Luật sư; nút Xác nhận cam kết), giống hệt lối vào từ Trang chủ. Tình huống ký lại (commit, commitForm) chỉ còn trong menu nhảy màn, ghi '(tình huống phụ)'.
- 03/11/2026 (v167): Lịch sử giao dịch điện tử – bỏ dòng đầu thẻ 'Phiên ký … · giờ' và nhãn 'Mới nhất'; tên điều khoản hiển thị chữ thường (sentence case) thay vì in hoa.
- 03/11/2026 (v168): Khối nhắc 'Bạn chưa hoàn thiện cam kết giao dịch điện tử' (Trang chủ + trang Giao dịch điện tử) đổi minh họa từ uyQuyen (trùng ô Chữ ký số) sang yeuCau (bảng kê có dấu tích) – người dùng chọn sau demo 3 phương án.
- 03/11/2026 (v169): Khối nhắc cam kết giao dịch điện tử (Trang chủ + trang Giao dịch điện tử) – bỏ dòng mô tả xám, chỉ còn minh họa, tiêu đề, nút 'Xác nhận cam kết ngay' (và nút đóng ở Trang chủ).
- 03/11/2026 (v170): Khối nhắc cam kết giao dịch điện tử đổi sang dạng banner (phương án F): nền đỏ nhạt (brand-tint), tiêu đề + nút nhỏ "Xác nhận cam kết ngay" bên trái, hình minh họa yeuCau lớn bên phải; nút đóng chỉ ở Trang chủ. Dùng chung component CkBanner cho Trang chủ và trang Giao dịch điện tử.
- 03/11/2026 (v171): Hình trong banner nhắc cam kết đổi sang minh họa phẳng đơn sắc tông đỏ (phương án C: văn bản + nét chữ ký + khiên tích, dùng brand-200/brand-700, không viền) để khác kiểu minh họa của các ô Dịch vụ và hỗ trợ. Component CkArt trong s1.
- 03/11/2026 (v172): Hoàn tác v171 theo yêu cầu người dùng – hình trong banner nhắc cam kết quay lại minh họa bảng kê có dấu tích (yeuCau) như v170; bỏ CkArt.
- 03/11/2026 (v173): Banner nhắc cam kết giao dịch điện tử đổi nền sang vàng nhạt (phương án A): background --warning-tint, viền --warning-border; áp dụng Trang chủ và trang Giao dịch điện tử.
- 04/11/2026 (v174): Màn Cam kết giao dịch điện tử – chọn vai trò đổi sang checkbox thường (DS Checkbox), bỏ dạng thẻ có viền/nền; vai trò khóa (K1) hiển thị checkbox disabled + ghi chú nghiêng; logic đọc hết điều khoản giữ nguyên.
- 04/11/2026 (v175): Màn Cam kết giao dịch điện tử – quy định đính kèm có thể nhiều tệp (phương án C): dưới điều khoản chỉ hiện 1 dòng tóm tắt "n quy định đính kèm · Áp dụng từ … · Chạm để xem và tải"; chạm mở bảng dưới đáy "Quy định đính kèm" liệt kê từng tệp (loại tệp, tên, ngày áp dụng, dung lượng, nút tải icon) + nút "Tải tất cả (n)". Dữ liệu mẫu 3 tệp.
- 04/11/2026 (v176): Khung đọc điều khoản cam kết (.gd-dk-sc) tăng chiều cao tối đa từ 260px lên ~60% màn hình: max-height:min(60vh,506px) (506 = 60% khung 844).
- 04/11/2026 (v177): Màn Khiếu nại — Tố cáo – 2 thẻ nguồn (Hệ thống KNTC / QLA): thẻ đang chọn đổi sang style banner GDĐT (nền --warning-tint, viền 1px --warning-border, bỏ viền vàng đậm 2px); thêm hình minh họa trái 28px (70% của 40px) – hành chính: hanhChinh, tố tụng: banAn – nhãn hệ thống bên phải cùng hàng.
- 04/11/2026 (v178): Quản lý chữ ký số theo web /quan-ly-chu-ky-so (đọc mã nguồn screens/quan-ly-chu-ky-so): 3 tab Phương thức & chứng thư · Lịch sử ký · Hướng dẫn cài USB ký số. Tab 1: khối "Phương thức ký mặc định" (thẻ "Chữ ký của bạn", chip Mặc định/Chưa đặt mặc định, chọn nguồn Ký số từ xa/USB ký số bằng SegmentedControl, ô chọn chứng thư, Xóa mặc định + Lưu mặc định) + khối "Chứng thư số của bạn" (nút Khai báo chứng thư, thẻ chứng thư: nguồn·CA, chủ thể, CA cấp, nhãn Còn hạn/Sắp hết hạn/Hết hạn, Số serial/Hiệu lực/Dùng gần nhất/Kiểm tra gần nhất, Kiểm lại · Xóa khỏi danh sách). Tab 2: Từ ngày/Đến ngày + bảng lọc Đơn/Nguồn ký/Trạng thái, thẻ phiên ký (thời gian, đơn, nhãn Thành công/Ký một phần/Thất bại/Hết thời gian chờ/Đang chờ, lý do, phương thức, tư cách, n/m tệp, Xem tệp → danh sách tệp Đã ký/Lỗi + Xem). Tab 3: trên điện thoại hiện câu "chưa dùng được USB ký số – vẫn ký từ xa". Màn Khai báo chứng thư số (nguồn, nhà cung cấp, Hủy / Kiểm tra & khai báo). Popup xóa mặc định / xóa chứng thư. Màn mới: signNone, signErr, signDelDef, signDelCert, signHist, signHistOpen, signHistEmpty, signHistBad, signGuide, certCa, certUsb. Test art/t_sk.js.
- 04/11/2026 (v179): Trợ giúp pháp lý theo web /tro-giup-phap-ly (công khai, đọc mã nguồn screens/tro-giup-phap-ly): 2 tab Tra cứu điểm (số lượng) · Điều kiện miễn phí. Tab điểm: khối "Tìm điểm trợ giúp pháp lý" (Tên tổ chức – ô tìm không dấu, Tỉnh/Thành – Tất cả), dòng đếm "n điểm · tỉnh · “từ khóa”", thẻ điểm (loại tổ chức, tên, địa chỉ, chip lĩnh vực, Xem chi tiết; chạm cả thẻ), rỗng "Không tìm thấy điểm trợ giúp pháp lý phù hợp" + Xoá bộ lọc. Chi tiết điểm: Loại tổ chức, Địa chỉ, Người đại diện, Số điện thoại (gọi), Giờ làm việc, Lĩnh vực trợ giúp, "Hoạt động từ", nút Xem vị trí & chỉ đường. Tab điều kiện: khối lưu ý vàng + nút Tra cứu điểm trợ giúp, ô tìm diện, danh sách diện + "Giấy tờ chứng minh" (mặc định "Liên hệ điểm trợ giúp pháp lý để được hướng dẫn"), rỗng "Không tìm thấy diện phù hợp" + Xoá tìm kiếm, lỗi tải. Màn mới: aidNone, aidCond, aidCondNone, aidCondErr. Dữ liệu điểm để ngoặc vuông (lấy từ DM_DIEM_TGPL). Test art/t_tg.js.
- 04/11/2026 (v180): Đánh giá hài lòng – rà soát lại với mã nguồn /danh-gia-hai-long (không đổi so với lúc làm v152; popup.tsx không được dùng). Bổ sung trạng thái lỗi tải từng tab theo web: "Không tải được danh sách hồ sơ chờ đánh giá." / "Không tải được đánh giá đã gửi." / "Không tải được thông tin đánh giá Cổng." / "Không tải được kết quả đánh giá." + Thử lại (màn ratingsErr). Các luồng khác giữ như v152.
- 04/11/2026 (DS v58 · prototype v181): Cập nhật trang design system (DS v58): thêm 11 thành phần từ prototype v145–v180 – ReminderBanner (khối nhắc cam kết nền vàng, hình phải, X tùy chọn), AccountBanner (banner tài khoản tab Cá nhân), TaskRow (Việc cần làm gọn 1 dòng ở Trang chủ), SourceSwitch (2 thẻ nguồn KNTC/QLA), CommitCard (lịch sử cam kết GDĐT), AttachmentSummary (dòng tóm tắt nhiều tệp đính kèm → sheet), CertificateCard, SignSessionCard (Quản lý chữ ký số), PlaceCard (điểm trợ giúp pháp lý), DeadlineBar (thanh thời hạn KNTC), MethodCard (thẻ phương thức giao dịch); mỗi thành phần có README + preview, index.d.ts bổ sung kiểu; README mục "Mẫu mới từ prototype v145–v180". Prototype v181 nhúng bundle DS mới (màn chưa đổi). Còn dùng thành phần sẵn có: Accordion (FAQ gập/mở), RatingStars (chấm sao), Checkbox (chọn vai trò), EmptyState center (lỗi tải).
- 04/11/2026 (v182): Đơn phản tố + đơn yêu cầu độc lập + nộp ý kiến theo web /nop-don-phan-to, /nop-don-yeu-cau-doc-lap, /nop-y-kien-phan-to, /nop-y-kien-yeu-cau-doc-lap (đọc mã nguồn): wizard 6 bước Giải thích · Thông tin vụ án · Các bên · Nội dung yêu cầu · Tài liệu · Xem lại & gửi (ký số bắt buộc + cam đoan), màn gửi thành công (Mã đơn, Thời điểm gửi), 4 màn chặn (qua giai đoạn / không có quyền / đã có bản án / quá hạn), cảnh báo chưa nộp tạm ứng án phí; ý kiến 4 bước Thông báo của Tòa án · Ý kiến (Đồng ý toàn bộ / một phần / Không đồng ý; 10–1000 và 20–2000 ký tự) · Tài liệu · Xem lại & ký gửi, hộp "Bạn đã nộp ý kiến trước đó". Lối vào: chi tiết vụ án theo vai trò (bị đơn: Nộp đơn phản tố; người có QL, NV liên quan: Nộp đơn yêu cầu độc lập; cả hai: "Nộp ý kiến tố tụng" mở bảng chọn đơn), đang có đơn chờ → thông báo. VuAnChiTiet nhận vaiTro. 45 màn mới (nhóm "Phản tố, yêu cầu độc lập"). Test art/t_px.js.
- 04/11/2026 (v183): Đề nghị giám đốc thẩm / tái thẩm theo web /nop-don-giam-doc-tham, /nop-don-tai-tham (đọc mã nguồn): wizard 5 bước Bản án, quyết định (Từ vụ án của tôi | Nhập thông tin bản án; mặc định theo vụ án đã chọn; không có bản án có hiệu lực) · Căn cứ đề nghị (Điều 326 / Điều 352 BLTTDS; tái thẩm thêm "Thời điểm biết được căn cứ" + hạn 01 năm) · Nội dung đề nghị (20–2000 ký tự + cảnh báo không tạm dừng thi hành án) · Tài liệu kèm theo (Thành phần hồ sơ + tài liệu bổ sung) · Xem lại & ký số (ký số CHƯA bắt buộc theo web – KyGuiDon thêm kyTuyChon), màn gửi thành công (Mã tiếp nhận, Bản án đề nghị, Trạng thái), hộp "Đã nộp đơn cho bản án này". Lối vào: Quản lý đơn tab GĐT, nút Đề nghị Giám đốc thẩm / Đề nghị Tái thẩm. 24 màn mới. Test art/t_gx.js.
- 04/11/2026 (v184): Rút đơn / sửa đổi, bổ sung đơn đề nghị GĐT, tái thẩm theo web quan-ly-don/:id/giam-doc-tham-rut-don và giam-doc-tham-sua-doi-bo-sung (đọc mã nguồn). Rút đơn 3 bước Đơn cần rút · Lý do & hệ quả (hệ quả theo loại đơn/tình trạng, thêm "Yêu cầu sửa đổi, bổ sung đang mở" khi RS-21; lý do từ danh mục LYDO_RUTDONGDT – để ngoặc vuông; "Lý do khác" bắt buộc trình bày ≥15 ký tự) · Xác nhận & ký gửi. Sửa đổi, bổ sung 4 bước Bản án, vụ án & thông báo (đơn đang có yêu cầu, hạn 30 ngày, hậu quả) · Nội dung (20–2000 ký tự) · Tài liệu · Xem lại & ký nộp; màn đã gửi. Chi tiết đơn GĐT: nút Rút đơn; biến thể gdtDetailFix (Yêu cầu sửa đổi, bổ sung đơn) có nút Sửa đổi, bổ sung đơn + Rút đơn. 25 màn mới. Test art/t_gr.js.
- 04/11/2026 (v185): Khiếu nại, tố cáo trong vụ án theo web /khieu-nai-to-cao/nop-don-trong-vu-an?kind=&tongDatId= (đọc mã nguồn trong-vu-an/qd, hv-tc, chung). Quyết định tố tụng: vụ án đã chọn thu gọn 1 dòng + Đổi vụ án / Giữ vụ án hiện tại; văn bản chia nhóm Còn trong thời hiệu (đếm) · Đã nộp đơn khiếu nại (mờ, kèm mã hồ sơ) · Đã hết thời hiệu (thu gọn) · Chưa mở khiếu nại qua Cổng; "Thủ tục bạn đã chọn" = Gửi tới + Thời hiệu (qd), chỉ Gửi tới (hv, tc); mở từ Hộp thư (kqd1Tong, chọn sẵn văn bản); chưa có vụ án (kqd1Empty). Khiếu nại/tố cáo lần hai (?hoSoGocMa=): khối hồ sơ lần đầu thay phần chọn, Gửi tới Tòa án cấp trên, tài liệu "Đơn … lần 2" (kqd/khv/ktv 1L–4L). Không gắn vụ án (khv/ktv 1Kg–4Kg): Tòa án, số hồ sơ khai, "Chính tôi tự khiếu nại", Tư cách tố tụng của bạn (bắt buộc) → người bảo vệ phải tải giấy tờ chứng minh tư cách. Hết thời hiệu hành vi (khv1Het): trở ngại khách quan + lý do ≥20 ký tự. Tố cáo: giữ bí mật danh tính mặc định bật + mô tả. Xem lại theo web (Loại việc, Tòa án, Ngày biết, Thủ tục áp dụng, Tư cách, Bảo vệ người tố cáo). Màn đã gửi: Mã hồ sơ, Mã tiếp nhận tại Tòa án, Vụ án, Cơ quan giải quyết, Trạng thái + Thời hạn giải quyết; biến thể tố cáo, lần hai, gửi lỗi. Sửa lỗi: chữ hướng dẫn ô nhập (helper→help) trước đây không hiện. Nút "Khiếu nại lần hai" (tố tụng) nay vào kqd1L; bản nháp "KN Hành vi" vào khv1. 27 màn mới.
- 04/11/2026 (v186): Đăng ký người bảo vệ theo web /dang-ky-nguoi-bao-ve (đọc mã nguồn index, bieu-mau, khoi-nhap, tong-hop, buoc-ky, quy-tac, ban-xem). Lối vào: Theo dõi vụ án, vụ việc › thẻ "Đăng ký người bảo vệ" đặt sau Giao nộp tài liệu, chứng cứ (chọn C; minh họa uyQuyen). Danh sách: nút Đăng ký người bảo vệ, tìm mã đăng ký/mã hồ sơ/người bảo vệ, chip Tất cả · Đã gửi đăng ký · Chấp nhận · Từ chối (có đếm), thẻ (mã, trạng thái, mã hồ sơ, Tòa án, người bảo vệ, bảo vệ cho, tư cách, ngày gửi; nháp có Tiếp tục soạn), "Hiển thị n / N đăng ký", màn trống. Biểu mẫu 5 bước, 2 luồng theo Người thực hiện đăng ký (Tôi là đương sự | Tôi là người bảo vệ; đổi thì về bước 1 luồng kia): đương sự = Thông tin người đăng ký (Loại hồ sơ, Đơn/vụ án, thẻ hồ sơ, thông tin người đăng ký chỉ xem) · Người bảo vệ (CCCD, họ tên, ngày sinh → Xác thực → giới tính, quốc tịch, dân tộc, địa chỉ) + Tư cách bảo vệ (Luật sư / Trợ giúp viên / Đại diện lao động – chỉ hành chính / Công dân Việt Nam, trường con theo tư cách) · Tải tài liệu chứng minh (tên file + loại Bản gốc/Bản photo/Bản chụp – TaiLieuCard thêm tùy chọn loai) · Xem lại (4 nhóm + Gửi Tòa án có thẩm quyền, khóa) · Ký số (Xem đăng ký, Xem bản in, Người ký, Nộp đăng ký); người bảo vệ = Thông tin người bảo vệ · Thông tin đương sự (mã nhập tự do, ô hành chính, đương sự được bảo vệ, vai trò tố tụng) + Tư cách · … · Xem lại có chọn Tòa án nhận đăng ký. Màn Nộp đăng ký thành công; xem đăng ký Đã gửi / Chấp nhận / Từ chối (lý do từ chối, ngày gửi, ngày có kết quả, đã ký số, xem bản đã ký). 25 màn mới. Test art/t_bv.js. Sửa lỗi đóng gói: bản v185 chứa trùng mã s5 (thừa ~330 KB, không đổi hành vi) – v186 đã bỏ phần trùng, deploy.py thêm kiểm tra chống trùng.
- 04/11/2026 (v187): Hộp thư tống đạt – thẻ thư rộng 100% màn hình, chọn A · Danh sách liền mạch: danh sách tràn hết bề ngang (bỏ lề 16px hai bên; ô tìm, nút lọc, chip giữ nguyên), các thư nối liền trên nền trắng, ngăn bằng đường kẻ mảnh, không bo góc; thư chưa đọc nền đỏ nhạt (--brand-tint) + vạch đỏ 3px bên trái (--brand-800), vẫn giữ chấm đỏ + chữ đậm; bỏ đường kẻ trên dòng Hạn xử lý; nút ★/lưu trữ nền trong suốt. Phương án B (khối tràn viền cách 8px) không chọn.
- 04/11/2026 (v188): Theo dõi vụ án, vụ việc gom 2 nhóm thẻ không tiêu đề, tách bằng khoảng cách 24px (nhóm 1: Danh sách đơn và tiến trình, Hòa giải đối thoại, Giao nộp tài liệu chứng cứ, Đăng ký người bảo vệ; nhóm 2: Vụ án của tôi, Vụ việc của tôi, Nghĩa vụ tài chính). Hộp thư tống đạt: thư chưa đọc bỏ nền đỏ nhạt và vạch đỏ trái – chỉ còn chấm đỏ + chữ đậm.
- 04/11/2026 (v189): Cá nhân – đổi nhãn mục "Thay đổi phương thức giao dịch điện tử" thành "Phương thức giao dịch điện tử" (FAQ cập nhật theo); tiêu đề màn bên trong giữ nguyên.
- 04/11/2026 (v190): Trang chủ › Dịch vụ và hỗ trợ sắp xếp lại 7 ô: Đăng ký lịch tiếp dân (bổ sung, mở bảng chọn Tiếp công dân) · Lịch, phiên tòa · Cấp trích lục, bản sao · Khiếu nại, tố cáo | Chữ ký số · Phương thức giao dịch · Trợ giúp pháp lý. Bỏ ô Phản ánh, kiến nghị. Bỏ ô Đánh giá – dùng mục "Đánh giá mức độ hài lòng" ở Cá nhân.
- 04/11/2026 (v191): Việc cần làm (màn riêng) – thẻ mới theo ảnh: ô biểu tượng trái (màu theo mức hạn), nhãn loại chip xám + mã hồ sơ, tiêu đề đậm, dòng "Còn n ngày · hạn dd/mm/yyyy" tô theo mức, kẻ mảnh, liên kết hành động đỏ có mũi tên (Xem văn bản, Bổ sung hồ sơ, Nộp tạm ứng…); thẻ ở Trang chủ giữ nguyên. Trang chủ › Dịch vụ và hỗ trợ bỏ thêm 3 ô Chữ ký số, Phương thức giao dịch, Trợ giúp pháp lý – còn 4 ô: Đăng ký lịch tiếp dân · Lịch, phiên tòa · Cấp trích lục, bản sao · Khiếu nại, tố cáo.
- 04/11/2026 (v192): Trang chủ › ô Đăng ký lịch tiếp dân – bỏ thao tác mở bảng chọn Tiếp công dân; bấm ô chỉ hiện thông báo "Chức năng đang được phát triển".
- 04/11/2026 (v193): Trang chủ (và Việc cần làm – xem tất cả) › ô Cấp trích lục, bản sao vào thẳng màn Theo dõi yêu cầu trích lục, bản sao (copyList); ô Khiếu nại, tố cáo vào thẳng màn danh sách Khiếu nại — Tố cáo (complaints) – không qua bảng chọn. Bảng chọn ở tab Nộp đơn giữ nguyên.
- 04/11/2026 (v194): Danh sách đơn và tiến trình (cả tab Giám đốc thẩm, tái thẩm) – bỏ dòng mô tả "Theo dõi trạng thái và việc cần làm cho tất cả đơn bạn đã tạo."
- 04/11/2026 (v195): Hàng trạng thái + sắp xếp dùng chung StRow, cùng kiểu Hộp thư tống đạt (chip nhỏ 32px bên trái, cuộn ngang khi nhiều, số đếm xám – không hiện ở "Tất cả", nút chữ "Mới nhất" có biểu tượng bên phải mở bảng chọn Sắp xếp). Áp cho: Danh sách đơn và tiến trình (bỏ nút sắp xếp biểu tượng cạnh ô tìm; sắp xếp Mới nhất / Mã tiếp nhận), Cấp trích lục bản sao, Khiếu nại tố cáo trong tố tụng, Đăng ký người bảo vệ, Trung tâm thông báo (Tất cả / Chưa đọc / Đã đọc; nút Đánh dấu tất cả đã đọc xuống dòng dưới). Không đổi: chip phân loại (Việc cần làm, Nghĩa vụ tài chính, Loại lịch, Phương thức, Tin tức, FAQ) và chip sắp xếp của Hòa giải.
- 04/11/2026 (v196): Theo dõi vụ án, vụ việc – chọn A · Danh sách dòng (B lưới 2 cột thẻ gọn, C lưới ô dịch vụ 4 cột không chọn): giữ 2 nhóm v188, mỗi nhóm 1 khối trắng bo góc; mỗi chức năng 1 dòng – minh họa tròn 44px, tên 15/21 đậm vừa + mô tả 12/16 xám, mũi tên >; kẻ mảnh giữa các dòng; cả màn vừa 1 khung không cần cuộn.
- 04/11/2026 (v197): Cá nhân – chữ các mục menu (Cam kết giao dịch điện tử … Đăng xuất) 14px/20px (trước 16px/24px).
- 04/11/2026 (v198): Danh sách đơn và tiến trình – thay thanh tab loại đơn bằng bộ lọc, chọn C: thanh "Đang xem: <loại đơn> · n đơn" có biểu tượng phễu + liên kết "Đổi loại đơn" (trên ô tìm) → bảng "Xem loại đơn": 6 loại, mỗi loại có mô tả ngắn dễ hiểu cho công dân + số đơn. Áp cho mọi biến thể màn (đơn khởi kiện, GĐT tái thẩm, xác nhận thêm). Phương án A (ô chọn) và B (lưới thẻ) không chọn.
- 04/11/2026 (v199): Lịch, phiên tòa thiết kế lại theo web /lich (đọc mã nguồn lich/index.tsx, phien-toa.tsx, modals, components/phien-vu-an-section, cai-dat-thong-bao-nhan, canh-bao-hoan-khan-cap, canh-bao-trung-lich) – bỏ hẳn thiết kế cũ (Lịch cá nhân / Phiên tòa, phiên họp, bảng chọn Tham dự và Lịch và nhắc việc). Màn "Quản lý lịch, phiên tòa" 4 tab: Lịch, phiên tòa (ô tìm, chip 5 loại sự kiện bật/tắt, CalendarCard Tháng/Tuần/Danh sách, khung "Ngày dd/mm/yyyy · n việc trong ngày" với thẻ viền trái màu loại – loại, giờ, tiêu đề, hình thức · địa điểm · tòa án, nút Xem giấy triệu tập / Vào phòng chờ / Xem phiếu hẹn; Danh sách sự kiện trong kỳ; bảng Chi tiết sự kiện lịch) · Buổi phải dự (cảnh báo phiên hôm nay bị hoãn, tìm + bộ lọc Tòa án/Hình thức/Thời gian, thẻ phiên: loại, trạng thái, vụ án, tư cách, giờ + đếm ngược, hình thức, tòa án, giấy triệu tập, trạng thái phản hồi, nút Phản hồi tham dự / Vào phòng chờ / Xem giấy triệu tập; cảnh báo khẩn hoãn; cảnh báo trùng lịch) · Phiên đã diễn ra (Đã tham dự/Đã hoãn/Vắng mặt, kết quả, Xem quyết định/biên bản/thông báo hoãn) · Nhắc lịch (nhắc trước 1/3/5/7 ngày theo nhãn văn bản, Lưu cài đặt). Chi tiết phiên tòa (thông tin, văn bản ấn định, tham dự trực tuyến – mã phòng, mật khẩu, nội quy, phản hồi tham dự, lịch sử tố tụng; biến thể hoãn khẩn), Phản hồi tham dự (có mặt + điểm cầu / báo vắng + lý do, chi tiết ≥50 ký tự, tài liệu ≤3 tệp), Phòng chờ trực tuyến (kiểm tra camera, micrô, đường truyền). Màu 5 loại sự kiện dùng bảng màu nhãn DS (tp-tag 9, 8, 10, 1, 6). 20 màn (thay 3 màn cũ + 2 bảng chọn). Test art/t_lc.js.
- 04/11/2026 (v200): Bảng "Xem loại đơn" – bỏ dòng mô tả; mỗi dòng chỉ còn tên loại đơn + số đơn (ô số xám bên phải, trước dấu chọn).
- 04/11/2026 (v201): Bảng "Xem loại đơn" – bỏ dấu tích ở loại đơn đang chọn; loại đang chọn vẫn tô chữ đỏ.
- 04/11/2026 (v202): Theo dõi vụ án, vụ việc – dòng "Danh sách đơn và tiến trình" bấm để mở rộng/thu gọn (mũi tên xoay), hiện 6 loại đơn (tên + số đơn, cùng kiểu bảng Xem loại đơn); chọn loại → màn Danh sách đơn của loại đó (thanh "Đang xem" đã chọn sẵn, vẫn đổi được loại). 6 màn appK_<loại>.
- 04/11/2026 (v203): Danh sách đơn và tiến trình – chọn A: gộp chọn loại đơn vào header (nút quay lại · dòng nhỏ "Danh sách đơn và tiến trình" · tên loại đơn 18px đậm + ▾, tối đa 2 dòng, không hiện số lượng; bấm mở bảng Xem loại đơn) và nút chính "+ Nộp đơn" bên phải đúng chuẩn DS (Button primary, cao 46px = button-height, đệm 22px). Bỏ thanh "Đang xem" có biểu tượng phễu và nút + trên thanh tiêu đề cũ. Áp cho mọi màn danh sách đơn (theo loại, GĐT tái thẩm, xác nhận nộp thêm). Phương án B (ô chọn + nút nổi) và C (ô chọn + nút cùng hàng) không chọn.
- 04/11/2026 (v204): Danh sách đơn – nút "+ Nộp đơn" trên header chuyển sang cỡ sm của DS (cao 36px, đệm 16px, bo radius-sm).
- 04/11/2026 (v205): Nút "Lưu nháp" trên thanh tiêu đề mọi luồng soạn đơn → chuyển về danh sách của chức năng, kèm thanh thông báo. Nộp đơn khởi kiện và đơn phát sinh từ chi tiết đơn khởi kiện (miễn giảm án phí, rút đơn, sửa đơn, thay đổi/rút yêu cầu, BPKCTT, khiếu nại trả lại đơn) → Danh sách đơn và tiến trình · Đơn khởi kiện. Đề nghị GĐT/tái thẩm, rút/sửa đổi bổ sung đơn GĐT/tái thẩm → · Đơn giám đốc thẩm, tái thẩm. Phản tố, YCĐL, ý kiến về phản tố/YCĐL → · Đơn phản tố, yêu cầu độc lập. Thông báo "Đã lưu nháp đơn.". Trích lục, bản sao → Theo dõi yêu cầu ("Đã lưu nháp yêu cầu."). Khiếu nại/tố cáo/kiến nghị hành chính → Khiếu nại — Tố cáo (hành chính); khiếu nại, tố cáo trong tố tụng → danh sách trong tố tụng. Đăng ký người bảo vệ → danh sách đăng ký. Sao gửi tài liệu và yêu cầu sao chụp hồ sơ không đổi (không phải luồng soạn đơn).
- 04/11/2026 (v206): Danh sách đơn và tiến trình – đưa trạng thái đơn vào bộ lọc, chọn B: bỏ hàng chip trạng thái; thay bằng nút "Bộ lọc" (biểu tượng phễu, viền tròn, cao 36px) mở bảng từ đáy "Bộ lọc" gồm nhóm "Trạng thái đơn" dạng chip có số đơn (Tất cả, Chưa gửi, Chờ ký số, Đã gửi đơn, Đang giải quyết, Đã giải quyết) + chân bảng Xóa lọc (phụ) / Áp dụng (chính); chỉ lọc khi bấm Áp dụng, đóng bảng không đổi. Khi đang lọc: nút Bộ lọc nền brand-tint viền đỏ + huy hiệu số 1, bên cạnh có chip trạng thái ✕ để bỏ lọc nhanh. "Sắp xếp" giữ bên phải. Chỉ áp cho danh sách đơn (mọi loại đơn); các danh sách khác (trích lục, đăng ký người bảo vệ, thông báo…) giữ hàng chip. Phương án A (ô "Trạng thái: … ▾") và C (ô chung "Lọc và sắp xếp") không chọn.
- 04/11/2026 (v207): Hành động theo trạng thái – theo bảng map "Hanh_dong_theo_trang_thai" (122 dòng, 4 nhóm). (1) Trạng thái đơn đổi tên theo bảng map: ST-03 "Đang xử lý", ST-04 "Đã xử lý" (chip bộ lọc, thẻ đơn, chi tiết đơn, hòa giải, KNTC). (2) Dữ liệu demo đủ hành động: Danh sách đơn (khởi kiện DS/HC, việc dân sự, kháng cáo, phản tố, YCĐL, GĐT/TT – tình trạng RS theo tên bảng map); Vụ án của tôi (thêm 18 vụ án HC + 21 vụ án DS theo GS-xx); Vụ việc của tôi vẽ lại kiểu thẻ vụ án (13 vụ việc DS + phá sản); Hòa giải đối thoại (12 hồ sơ RS-03/10/11/13/14/15/31); KNTC trong tố tụng (RS-46 Xem Lịch, RS-49 Khiếu nại lên Chánh án). Dòng «Giữ nguyên» của vụ án: trạng thái "Đang xử lý đơn", tình trạng "Tòa án đã nhận đơn". (3) Thẻ hiện TẤT CẢ hành động của tình trạng (1 nút: bên phải chân thẻ; nhiều nút: xếp dọc rộng hết thẻ, nhãn theo bảng map); các "Xem Lịch" (002/003/005/036/037/040) gộp 1 nút. Nút nộp tiền bị khóa khi quá hạn. (4) Nối màn: nghĩa vụ tài chính → Nghĩa vụ tài chính; sửa đổi bổ sung → Sửa đơn theo yêu cầu; khiếu nại trả lại đơn/BPKCTT/rút gọn → Khiếu nại QĐ tố tụng (từ tống đạt); 008 → Khiếu nại lần hai; GĐT/TT → Đề nghị GĐT/TT; sửa đổi GĐT → Sửa đổi bổ sung đơn GĐT; phản tố/YCĐL → Đơn phản tố/YCĐL; 025 → Giao nộp tài liệu; hòa giải → trả lời lựa chọn/đổi HGV/hoãn phiên/xem xét lại; Xem Lịch → chi tiết phiên tòa (sắp/đã hoãn) hoặc chi tiết sự kiện lịch. Báo "Chức năng đang được phát triển": 029, 030, 031, 035, 047, 048, 050, 051, 052, 053, 054. (5) Màn mới vẽ theo web: Nộp đơn kháng cáo (5 bước), Sửa đơn kháng cáo theo yêu cầu (4 bước), Trình bày lý do kháng cáo quá hạn (4 bước), Nộp ý kiến đối với kháng cáo – YCNEUYEKIEN (4 bước), Cung cấp tài liệu, chứng cứ theo yêu cầu – Mẫu 12-DS (3 bước), Đề nghị thay đổi / hủy bỏ BPKCTT (4 bước mỗi loại), Bổ sung hồ sơ đơn phản tố (4 bước), kèm màn đã gửi; Đề nghị hoãn phiên tòa → Chi tiết vụ án mở tab Đơn trong vụ án, cuộn tới và làm nổi nhóm "Đơn yêu cầu khác". Lưu nháp các luồng mới về danh sách tương ứng.
- 04/11/2026 (v208): Danh sách đơn và tiến trình – nút chính trên header bỏ biểu tượng "+", đổi nhãn thành "Nộp đơn mới" (giữ Button primary cỡ sm 36px).
- 04/11/2026 (v209): Danh sách đơn – dải "n đơn cần bạn xử lý" đổi theo kiểu khối Cam kết giao dịch điện tử, chọn B: nền vàng nhạt (warning-tint), viền vàng (warning-border), bo radius-lg; hình minh họa chuông (Illustration nhacViec, 44px) bên trái; một đoạn chữ (tiêu đề đậm + mô tả xám) kèm liên kết "Xem ngay →"; nút đóng ✕ góc trên phải như khối cam kết. A (nút đỏ + hình lớn bên phải) và C (hình đồng hồ) không chọn.
- 04/11/2026 (v210): Danh sách đơn – đổi vị trí: "Sắp xếp" (Mới nhất) sang trái, nút "Bộ lọc" sang phải; chip trạng thái đang lọc (✕) nằm ngay trước nút Bộ lọc.
- 04/11/2026 (v211): Hộp thư tống đạt – hàng lọc/sắp xếp như Danh sách đơn: trái "Sắp xếp" (Mới nhất), phải nút "Bộ lọc" (phễu, huy hiệu số điều kiện đang lọc). Bỏ hàng chip trạng thái đọc; "Trạng thái đọc" (Tất cả / Chưa đọc n / Đã đọc) chuyển vào đầu bảng "Bộ lọc hộp thư" (Nhập lại xóa cả trạng thái đọc). Bỏ nút phễu cạnh ô tìm; nút Phân loại thư (nhãn văn bản) vẫn bên phải ô tìm.
- 04/11/2026 (v212): Hộp thư tống đạt – icon nút Phân loại thư (nhãn văn bản) cạnh ô tìm đổi sang màu xám (ink-muted), đồng bộ với icon tìm kiếm và nút Bộ lọc; khi đang lọc vẫn có chấm đỏ.
- 04/11/2026 (v213): Thẻ đơn ở Danh sách đơn và tiến trình – sắp lại thứ tự: hàng 1 Trạng thái đơn · Tình trạng đơn · Mã tiếp nhận (bên phải, xuống dòng khi dài) → Tên đơn (15px đậm) + ☆ → các bên dạng 2 cột (Nguyên đơn:, Bị đơn: / Người yêu cầu:…; đơn kháng cáo, phản tố… hiện dòng mô tả) → khối "Việc cần làm": mỗi hành động một thẻ riêng kiểu Việc cần làm ở Trang chủ (biểu tượng theo loại việc, tên việc, "Hạn xử lý · Còn n ngày" màu theo mức hạn, ›), mỗi việc có hạn riêng; Ký số và Tiếp tục soạn cũng thành thẻ việc ("Không có thời hạn"); việc nộp tiền quá hạn bị khóa mờ. Bỏ ô lĩnh vực (DS/HC…), nhãn vai trò và ngày gửi trên thẻ. Đơn không có việc vẫn có nút "Xem đơn".
- 04/11/2026 (v214): Việc cần làm trên thẻ đơn – làm nổi, chọn A: tiêu đề "Việc cần làm" kèm huy hiệu đỏ số việc; mỗi thẻ việc tô nền + viền theo mức hạn (xanh success-tint: còn lâu, vàng warning-tint: sắp hết hạn, đỏ danger-tint: quá hạn, xám: không có thời hạn); hạn ghi dưới tên việc. B (khối nền đỏ nhạt + pill hạn) và C (việc đầu dạng nút đỏ đặc) không chọn.
- 04/11/2026 (v215): Danh sách đơn – thêm 2 đơn khởi kiện mẫu có 2 việc cùng lúc, mỗi việc một hạn riêng (DS: Nộp tạm ứng án phí còn 3 ngày + Nộp tạm ứng chi phí tố tụng còn 9 ngày; HC: Sửa đổi, bổ sung đơn còn 2 ngày + Nộp tạm ứng án phí quá hạn 1 ngày – khóa); khóa việc nộp tiền theo hạn riêng của từng việc. Bỏ huy hiệu số việc cạnh tiêu đề "Việc cần làm". Cột nhãn các bên co theo nhãn dài nhất (Người khởi kiện:, Người bị kiện: không xuống dòng).
- 04/11/2026 (v216): Danh sách đơn – rà dữ liệu theo bảng map (nhóm Đơn): mỗi tình trạng RS của từng loại đơn = 1 thẻ đơn, có đủ các việc của tình trạng đó, mỗi việc 1 thẻ và 1 hạn riêng (bổ sung hạn cho RS-05 phản tố/YCĐL và GĐT/TT phiên tòa hoãn); giữ các đơn chưa có tình trạng xử lý (lưu nháp, chờ ký số, đã gửi chờ xem xét) và 2 đơn mẫu 2 việc. Bỏ mũi tên › ở các thẻ việc cần làm trên thẻ đơn.
- 04/11/2026 (v217): Danh sách đơn – dải "n đơn cần bạn xử lý" đổi màu, chọn A: nền đỏ nhạt thương hiệu (brand-50 #FFF2F0), viền brand-200 (#FFC6C0) để không trùng màu vàng của trạng thái Chờ ký số / hạn sắp hết. B (tím nhạt) và C (trắng + vạch đỏ trái) không chọn.
- 04/11/2026 (v218): Thẻ việc cần làm trên thẻ đơn – bỏ biểu tượng việc bên trái; còn tên việc + "Hạn xử lý · …" trên nền màu theo mức hạn.
- 04/11/2026 (v219): Thẻ đơn – nhãn trạng thái đơn bỏ dấu chấm; nút ☆ đánh dấu quan trọng chuyển về góc phải hàng trạng thái (chọn A; B góc phải trên thẻ, C trước tên đơn không chọn); mã tiếp nhận xuống dòng riêng "Mã tiếp nhận: …" trước tên đơn. Hàng trạng thái luôn 1 dòng: tình trạng dài cắt bằng "…" (xem đủ ở chi tiết đơn).
- 04/11/2026 (v220): Thẻ đơn – đổi vị trí: tên đơn ngay dưới hàng trạng thái, dòng "Mã tiếp nhận: …" xuống dưới tên đơn (trước các bên).
- 04/11/2026 (v221): Thẻ đơn – "Mã tiếp nhận" đưa vào cùng khối nhãn – giá trị với các bên (cột nhãn xám 13px, giá trị đậm vừa 13px, thẳng cột), đồng nhất kiểu chữ với Nguyên đơn / Bị đơn.
- 04/11/2026 (v222): Thẻ đơn – đơn đã đánh dấu quan trọng: biểu tượng ☆ tô vàng đặc (#F5B400, viền #E0A100); chưa đánh dấu giữ ☆ viền xám.
- 04/11/2026 (v223): ☆ đã đánh dấu trên thẻ đơn – viền và nền cùng màu vàng #F5B400.
- 04/11/2026 (v224): Danh sách đơn – bảng "Bộ lọc": nhóm Trạng thái đơn đổi từ chip sang danh sách dòng (tên trái, số đơn phải dạng pill xám; dòng đang chọn chữ đỏ đậm + dấu tích; ngăn bằng đường kẻ mảnh); vẫn chỉ lọc khi bấm Áp dụng, Xóa lọc về Tất cả.
- 04/11/2026 (v225): Thẻ đơn – bỏ nút "Xem đơn" ở đơn không có việc cần làm (trùng với bấm vào thẻ để xem chi tiết).
- 04/11/2026 (v226): Thẻ đơn yêu cầu việc dân sự – bổ sung dòng "Người bị yêu cầu" dưới "Người yêu cầu" (cùng khối nhãn – giá trị); việc không có người bị yêu cầu (thuận tình ly hôn) hiện "—".
- 04/11/2026 (v227): Thẻ đơn yêu cầu phá sản, phục hồi – nhãn "Doanh nghiệp" đổi thành "Tổ chức, doanh nghiệp bị yêu cầu". Cột nhãn khối các bên rộng tối đa ~45% thẻ, nhãn dài tự xuống dòng.
- 04/11/2026 (v228): Thẻ đơn – mọi loại đơn hiển thị thông tin dạng nhãn – giá trị đồng nhất: kháng cáo / phản tố / YCĐL (Vụ án, Số thụ lý nếu có, Tòa án), GĐT/TT (Bản án, Tòa án). Bổ sung dòng "Vai trò" ngay sau Mã tiếp nhận cho mọi thẻ (Người khởi kiện, Người đồng khởi kiện, Người yêu cầu, Chủ nợ, Người kháng cáo, Bị đơn, Người có quyền lợi, nghĩa vụ liên quan, Người đề nghị).
- 04/11/2026 (v229): Thẻ đơn – thứ tự dòng: Mã tiếp nhận → Vụ án (hoặc Bản án với GĐT/TT) → Vai trò → Số thụ lý / các bên; bỏ dòng Tòa án.
- 04/11/2026 (v230): Thẻ đơn phản tố – bỏ dòng Số thụ lý (còn Mã tiếp nhận → Vụ án → Vai trò).
- 04/11/2026 (v231): Chi tiết đơn (khởi kiện, việc dân sự…) – tên đơn ở đầu trang giảm từ 18px xuống 16px (dòng 24px); chi tiết vụ án và các màn chi tiết khác giữ 18px.
- 04/11/2026 (v232): Logic chung mọi màn chi tiết (đơn các loại, vụ án, vụ việc, hòa giải, khiếu nại tố cáo, trích lục, nghĩa vụ tài chính, đăng ký người bảo vệ…): luôn hiển thị đủ nhãn; giá trị trống (null, rỗng, "—") hiển thị gạch ngắn "-" (áp trong khối nhãn – giá trị RvKV / InfoList và thẻ đơn). Khối "Các bên trong đơn / vụ án": mỗi đương sự luôn đủ Số CCCD (tổ chức: Mã số thuế) · Điện thoại · Địa chỉ như web, thiếu thì "-". Thay toàn bộ chữ mẫu trong ngoặc vuông trên các màn chi tiết bằng dữ liệu mẫu cụ thể (nội dung kháng cáo, căn cứ GĐT, lý do trả lại đơn / tạm đình chỉ, quyết định kháng nghị, nội dung khiếu nại – tố cáo, khoản phải nộp, điểm TGPL, số biên nhận…).
- 04/11/2026 (v233): Khối việc cần làm ở đầu các màn chi tiết (đơn khởi kiện, kháng cáo, phản tố, hòa giải, khiếu nại…) – chọn B: banner đỏ nhạt thương hiệu (brand-50, viền brand-200, như dải "đơn cần bạn xử lý"), hình minh họa chuông 44px bên trái, tiêu đề 14px đậm + mô tả 13px xám, hạn dạng pill vàng đậm (warning) có biểu tượng đồng hồ, các nút cùng hàng. A (thẻ việc tô màu theo hạn) và C (dải hạn trên đầu) không chọn.
- 04/11/2026 (v234): Mọi màn chi tiết – khối nhãn – giá trị theo mẫu thẻ chứng thư số: nhãn xám 13px cột trái (tự co, tối đa 42%), giá trị 13px đậm vừa căn trái thẳng cột, khoảng cách dòng 6px, bỏ đường kẻ giữa các dòng (áp RvKV và InfoList rows; không áp cho bước soạn đơn có thanh bước và màn kết quả). Thẻ đương sự (Các bên trong đơn / vụ án): bỏ ô chữ tắt; dòng vai trò nhỏ xám ở trên, tên 15px đậm, nhãn "Bạn" bên phải; các dòng Số CCCD / Điện thoại / Địa chỉ… cùng kiểu nhãn – giá trị.
- 04/11/2026 (v235): Mobile không có USB ký số – bỏ mọi phần liên quan USB và thiết kế lại ký số: (1) Bảng ký số (mọi luồng ký): bỏ chọn "Ký từ xa / USB ký số"; tiêu đề "Ký số từ xa (n tệp)", danh sách tệp, nhóm "Nhà cung cấp chữ ký số" chọn sẵn nhà cung cấp mặc định (nhãn "Mặc định"), ghi chú chỉ hỗ trợ ký số từ xa; bấm Ký → bước "Xác nhận ký trên ứng dụng" (biểu tượng điện thoại, "Đã gửi yêu cầu ký đến …", hướng dẫn mở ứng dụng ký số của nhà cung cấp, pill đếm ngược 5 phút, Hủy yêu cầu / Tôi đã xác nhận). (2) Quản lý chữ ký số: còn 2 tab "Chứng thư số" · "Lịch sử ký" (bỏ tab và màn Hướng dẫn cài USB ký số); thêm ghi chú "Ký số từ xa trên điện thoại"; khối "Chứng thư ký mặc định" bỏ chọn nguồn ký; lọc lịch sử bỏ "Nguồn ký". (3) Khai báo chứng thư: chỉ ký số từ xa – nhà cung cấp + "Tài khoản ký số từ xa" (số điện thoại / mã định danh đã đăng ký); bỏ màn khai báo USB. (4) Hướng dẫn sử dụng: "Hướng dẫn cài USB ký số" → "Hướng dẫn ký số từ xa".
- 04/11/2026 (v236): Khối việc cần làm ở đầu các màn chi tiết – thêm lề trái/phải 16px (trên 12px, dưới 4px); nền đổi sang vàng nhạt (warning-tint) + viền vàng mảnh (warning-border), chọn A (B vạch vàng trái, C vàng ấm + hạn đỏ không chọn); pill hạn vàng đậm giữ nguyên; nút dài tự xuống dòng trong khối.
- 04/11/2026 (v237): Chi tiết đơn – khối "Các bên trong đơn" thêm dữ liệu mẫu: người bị kiện là tổ chức (Công ty TNHH Thương mại An Phú – Mã số thuế, Điện thoại, Địa chỉ, Người đại diện theo pháp luật) và người có quyền lợi, nghĩa vụ liên quan (Lê Thị Hoa – Số CCCD, Điện thoại, Địa chỉ). Thẻ đương sự: cột nhãn tối đa 40%, nhãn dài tự xuống dòng.
- 04/11/2026 (v238): Chi tiết đơn – khối "Nội dung yêu cầu" hiển thị theo 2 cách nhập ở bước 4 Soạn đơn: (1) Nhập thông tin: dòng "Cách nhập nội dung: Nhập thông tin", nội dung đã nhập trong khung nền xám (thu gọn ~5 dòng, mờ dần, "Xem đầy đủ / Thu gọn"), thẻ "Bản in đơn khởi kiện" do hệ thống tạo (PDF, Đã ký số, nút Xem); (2) Tải đơn có sẵn: dòng "Cách nhập nội dung: Tải đơn có sẵn", thẻ tệp (biểu tượng PDF, tên tài liệu, tên tệp · dung lượng, Loại tài liệu, Đã ký số, nút Xem / Tải về) + ghi chú "Nội dung đơn nằm trong tệp bạn đã tải lên". Dữ liệu trộn: chi tiết mặc định / chờ ký số / tạm ứng án phí → Nhập thông tin; đã thụ lý / trả lại đơn / án phí quá hạn → Tải đơn có sẵn; thêm 2 màn xem riêng từng cách.
- 04/11/2026 (v239): Sửa lỗi màn chi tiết (đơn, vụ án, kháng cáo…): khi cuộn xuống, thanh tab dính sát thanh tiêu đề (top -8px bù đệm trên của vùng cuộn), không còn hở lộ nội dung giữa tiêu đề và tab.
- 04/11/2026 (v240): Chi tiết đơn khởi kiện: bỏ số lượng ở các tab (Danh sách đơn, Tài liệu chứng cứ, Văn bản tống đạt); các màn chi tiết khác giữ nguyên.
- 04/11/2026 (v241): Chi tiết đơn khởi kiện, tab Danh sách đơn: thẻ đơn đồng bộ kiểu thẻ ở màn Danh sách đơn (chọn A) – nhãn trạng thái trên cùng, tên đơn đậm, nhãn – giá trị (Loại đơn, Mã tiếp nhận, Ngày gửi/Lưu nháp); đơn nháp có khối Việc cần làm "Tiếp tục soạn"; bấm thẻ nháp mở màn soạn. Chỉ áp dụng màn này.
- 04/11/2026 (v242): Chi tiết đơn khởi kiện, tab Danh sách đơn: bỏ khối "Tạo đơn liên quan", thay bằng nút "+ Tạo đơn liên quan đến vụ việc". Bấm nút mở bảng từ đáy "Chọn loại đơn cần tạo" (chọn C3 + D3): tên nhóm ngắn (Khởi kiện / Biện pháp khẩn cấp / Án phí, lệ phí / Yêu cầu khác), bỏ mô tả nhóm; mỗi nhóm một khối nền xám; mỗi dòng = biểu tượng tờ đơn + huy hiệu tròn màu theo nhóm (đỏ / xanh dương / vàng / xanh lục) có biểu tượng hành động riêng (bổ sung, sửa, đổi, rút, khiên, ví, gửi) + tên loại đơn; bấm dòng mở màn soạn tương ứng. Không dùng lại hình minh họa của trang chủ, menu.
- 04/11/2026 (v243): Chi tiết đơn khởi kiện, tab Danh sách đơn: nút "+ Tạo đơn liên quan đến vụ việc" ghim ở thanh cuối màn (không cuộn theo nội dung), chỉ hiện khi đang chọn tab Danh sách đơn; các tab khác không có thanh này.
- 04/11/2026 (v244): Chi tiết đơn khởi kiện, tab Tài liệu chứng cứ: tiêu đề nhóm chỉ còn thứ + ngày ("Thứ Ba, 20/10/2026", bỏ chữ "Nộp ngày"); bỏ nút "Tải lên tài liệu bổ sung"; mỗi tài liệu thêm nút tải về (chỉ biểu tượng) bên phải nút xem. Các danh sách tài liệu khác giữ nguyên.
- 04/11/2026 (v245): Chi tiết đơn khởi kiện (đơn đang yêu cầu bổ sung tài liệu): khối nhắc việc rút gọn (chọn E1, bỏ viền màu trái) và đặt trước thanh tab, liền phần đầu: nền vàng nhạt viền mảnh; trái = tiêu đề đậm + "Hạn 26/10/2026 · còn 3 ngày" (chữ vàng đậm); phải = nút "Bổ sung tài liệu". Bỏ đoạn mô tả, hình chuông và nút "Xem văn bản" (văn bản xem ở tab Văn bản tống đạt). Các biến thể chi tiết đơn khác và các màn chi tiết khác giữ khối cũ dưới thanh tab.
- 04/11/2026 (v246): Chi tiết đơn khởi kiện, tab Văn bản tống đạt: danh sách nhiều văn bản dùng thẻ cùng kiểu Hộp thư tống đạt (chọn F1, bỏ hạn xử lý): nhãn loại văn bản màu + số văn bản; chưa xem = chấm đỏ + tên in đậm; dòng Tòa án · ngày giờ tống đạt; bấm thẻ mở màn chi tiết đúng văn bản đó, xem xong thẻ hết chấm đỏ. Dữ liệu mẫu 3 văn bản (TB yêu cầu sửa đổi, bổ sung 12/2026/TB-TA; TB nhận đơn 09/2026/TB-TA; Giấy xác nhận đã nhận đơn trực tuyến 45/2026/GXN-TA).
- 04/11/2026 (v247): Chi tiết đơn khởi kiện: bỏ tab "Hòa giải đối thoại" (còn 5 tab). Tab Lịch sử: bỏ tiêu đề khối và nút thu gọn/mở rộng; dòng thời gian theo ảnh mẫu – chấm đỏ có viền nhạt + đường dọc xám; mỗi mốc: tên đậm, ngày giờ (giây), mã tống đạt · Tòa án, nhãn trạng thái (cam: Yêu cầu sửa đổi, bổ sung đơn / Đã chuyển Tòa án khác / Chờ nộp tạm ứng chi phí tố tụng; xanh dương: Tòa án đã nhận đơn). Dữ liệu mẫu 6 mốc theo ảnh, ngày 20/10/2026 và Tòa án nhân dân khu vực 1 - Hà Nội cho khớp đơn.
- 04/11/2026 (v248): Chi tiết đơn khởi kiện, tab Lịch sử: dòng thời gian kiểu G1 – ngày làm tiêu đề nhóm ("Thứ Ba, 20/10/2026", tự tính thứ, nhiều ngày thì nhiều nhóm); cột trái giờ:phút đậm, giây nhỏ bên dưới; chấm nhỏ trên đường dọc (mốc mới nhất chấm đỏ có quầng nhạt, mốc cũ chấm rỗng viền xám); bên phải tên mốc, mã tống đạt · Tòa án, nhãn trạng thái giữ màu cam/xanh như v247.
- 04/11/2026 (v249): Chi tiết đơn khởi kiện, tab Tài liệu chứng cứ: mỗi tài liệu một thẻ riêng (viền mảnh, bo góc, nền trắng, cách nhau 10px) thay cho các dòng ngăn bằng đường kẻ; nội dung thẻ và nút xem / tải về giữ nguyên.
- 04/11/2026 (v250): Mọi bước "Xem lại…" trong các luồng soạn đơn (39 màn: bước 6 đơn khởi kiện, Xem lại & ký gửi / ký số / gửi / ký nộp của kháng cáo, GĐT, tái thẩm, phản tố, yêu cầu độc lập, ý kiến, khiếu nại, tố cáo, BPKCTT, miễn giảm án phí, trích lục, người bảo vệ…): khối nhãn – giá trị đổi sang kiểu như màn chi tiết (v234) – cột nhãn xám bên trái, giá trị căn trái thẳng cột, chữ 13px, không đường kẻ giữa các dòng. Nhận diện bằng tên bước có chữ "Xem lại" (lớp ph-stepbar-xl). Các bước "Xác nhận & ký gửi" của luồng rút đơn chưa đổi.
- 04/11/2026 (v250 – nơi lưu): Theo yêu cầu, từ bản v250 không ghi prototype vào Desktop nữa (file và các bản sao lưu cũ trên Desktop giữ nguyên). Bản hiện tại lưu ở vùng làm việc cloud (prototype-app-tatc.html, có sao lưu prototype-app-tatc.bak-20261104-2333.html) và cập nhật trang "Prototype app TATC" (RsNHijiJbodLQbodMuAVsH) cùng trang "Prototype TATC Gen UI" (CKnVgGSByzDJD7vDSWCnDd).
- 04/11/2026 (nơi lưu, chốt): Từ giờ chỉ làm việc và lưu trên trang "Prototype TATC Gen UI" (https://claude.ai/artifact/CKnVgGSByzDJD7vDSWCnDd; file nguồn trong vùng làm việc cloud: prototype-tatc-gen-ui-mobile.html, sao lưu trước mỗi lần sửa). Không ghi Desktop, không cập nhật trang "Prototype app TATC" (RsNHijiJbodLQbodMuAVsH, dừng ở v250) và bản duyệt (QyVS6ngwmdVEyPyvtfpEwU).
- 05/11/2026 (v251): Áp UI đơn khởi kiện (danh sách, phần đầu chi tiết, nội dung tab, nút "Tạo đơn liên quan") cho các đơn còn lại và các chức năng; giữ nội dung riêng từng loại. Chi tiết đơn kháng cáo / GĐT / phản tố: tab không số đếm, tên đơn 16px, việc cần làm gọn đặt trước tab (DtTodoGon), đơn phát sinh dạng thẻ DonThe2, văn bản tống đạt kiểu hộp thư (VbCards), tài liệu mỗi tệp một thẻ có nút xem + tải về, lịch sử timeline G1 (LsG1); kháng cáo có nút ghim "Tạo đơn liên quan đến vụ việc" ở tab đơn phát sinh, bấm báo "Chức năng đang được phát triển" (luồng làm sau). Vụ án / Vụ việc của tôi: thẻ 5–6 dòng kiểu QdCard, sắp xếp + Bộ lọc dạng pill, dải nhắc phiên tòa; chi tiết dùng cùng khung, tab Đơn có nút ghim mở bảng chọn loại đơn (tên nhóm đầy đủ, nhóm "Đơn yêu cầu khác" được tô và tự cuộn tới ở biến thể hoãn phiên tòa); lịch sử không cột giờ. Hòa giải đối thoại: thẻ kiểu QdCard, việc cần làm "Trả lời lựa chọn hòa giải" đặt trước tab, các thao tác phụ chuyển vào tab Tiến trình, tiến trình dạng G1, thông báo kiểu hộp thư. Đăng ký người bảo vệ: thẻ kiểu QdCard, màn xem có phần đầu như chi tiết đơn. Nghĩa vụ tài chính: thẻ kiểu QdCard, chip loại khoản chuyển vào bảng Bộ lọc, chi tiết dùng khung DtScreen (Thông tin chung / Lịch sử) với việc cần làm "Nộp tiền". Không đổi: Giao nộp tài liệu chứng cứ (không có màn danh sách/chi tiết, mở thẳng luồng soạn); Việc dân sự dùng chung màn chi tiết đơn khởi kiện. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-0013.html.
- 05/11/2026 (v252): Khối hành động gắn với đơn đặt ở đầu màn như mẫu "Yêu cầu bổ sung tài liệu" (dưới nhãn trạng thái, trước hàng tab) cho mọi màn chi tiết đơn trong Danh sách đơn và tiến trình (khởi kiện: chờ ký số, đủ chữ ký, tạm ứng án phí, quá hạn, trả lại đơn, đã thụ lý; kháng cáo; GĐT đã gửi / yêu cầu sửa; phản tố đã gửi / trả lại). Màn chi tiết vụ án không đổi (theo lựa chọn). Quy tắc khối (DtViec): nút chính bên phải; hành động phụ vào nút mũi tên xuống (chevronDown có sẵn, không thêm biểu tượng mới) mở bảng chọn từ đáy, tiêu đề bảng = tên việc; chưa xác định nút chính thì hiện cả 2 nút chia đôi ở hàng dưới (trả lại đơn, phản tố đã gửi); nhãn dài hiện một phần kèm "…" (đủ chữ ở title/aria-label); ẩn dòng mô tả; màu theo mức độ: vàng = việc có hạn, xám = hành động tùy chọn/thông tin (đủ chữ ký, đã thụ lý, GĐT/phản tố đã gửi), đỏ = quá hạn/bị trả lại. Kháng cáo, GĐT, phản tố (chọn C): phần đầu chỉ còn mã, tên, nhãn + khối (+ tiến trình 3 bước của phản tố); bảng thông tin chuyển vào đầu tab thứ nhất, tên khối tạm "[Thông tin đơn]". Hiện lại các nút phụ bị ẩn từ v251: Xem văn bản (kháng cáo), Rút đơn (GĐT yêu cầu sửa), Thay đổi yêu cầu (phản tố). Banner đỏ "Vụ án đã thụ lý" và khối việc cần làm sau tab của tạm ứng án phí, trả lại đơn được thay bằng khối đầu màn; danh sách người ký và khối "Lập lại đơn từ phần hợp lệ" giữ ở tab. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-0050.html.
- 05/11/2026 (v253): Màn Cá nhân – header theo ảnh mẫu người dùng gửi (chọn S2): bỏ tiêu đề "Cá nhân"; nền ảnh trang chủ phủ lớp đỏ; ảnh chữ tắt 80px viền trắng, tên 24px chữ trắng, chip vai trò (Công dân ▾). Bỏ khỏi header: Định danh VNeID, số định danh, "Xem ›" (xem ở màn Thông tin tài khoản). "Thông tin tài khoản" (biểu tượng user) thành dòng đầu menu, mở màn Thông tin tài khoản. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1024.html.
- 05/11/2026 (v254): Màn Cá nhân – thu nhỏ ảnh chữ tắt ở header 80→48px (chữ 16px, viền trắng 3px) và tên tài khoản 24→16px; chip vai trò giữ nguyên. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1026.html.
- 05/11/2026 (v255): Màn Cá nhân – tăng khoảng cách giữa ảnh chữ tắt và tên/vai trò ở header 12→16px. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1027.html.
- 05/11/2026 (v256): Hộp thư tống đạt – nhấn giữ thẻ thư 0,5 giây để vào chế độ chọn (chọn A): ô vuông (checkbox) đầu thẻ, thẻ đã chọn nền xám (surface-sunken), ẩn nút sao/lưu trữ trên thẻ; bảng chọn từ đáy tự mở "Đã chọn N văn bản" với Đánh dấu đã đọc, Đánh dấu quan trọng, Lưu trữ (thư mục Lưu trữ: Bỏ lưu trữ). Đóng bảng vẫn ở chế độ chọn; bấm thẻ để tick/bỏ tick, mỗi lần tick bảng mở lại; bỏ tick hết hoặc làm xong một thao tác thì thoát chế độ chọn và báo snack (câu mới: "Đã đánh dấu đã đọc N văn bản." …). Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1038.html.
- 05/11/2026 (v257): Hộp thư tống đạt – chế độ chọn thư (nhấn giữ) chỉ còn thao tác "Đánh dấu đã đọc" (bỏ Đánh dấu quan trọng, Lưu trữ); bỏ bảng chọn từ đáy của v256, thay bằng thanh ghim đáy (chọn H) thế chỗ thanh điều hướng khi đang chọn: nút ✕ (bỏ chọn) · "Đã chọn N văn bản" · nút "Đánh dấu đã đọc". Bỏ tick hết hoặc bấm ✕ thì thoát chế độ chọn, thanh điều hướng hiện lại. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1047.html.
- 05/11/2026 (v258): Hộp thư tống đạt – thẻ thư đã chọn đổi từ nền xám (trùng nền trang) sang nền đỏ nhạt brand-tint, viền brand-200 (màu "mục đang chọn" của token). Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1052.html.
- 05/11/2026 (v259): Hộp thư tống đạt – thẻ thư đã chọn không tô màu nền, không viền (bỏ nền đỏ nhạt của v258); chỉ ô tick đỏ báo đã chọn. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1057.html.
- 05/11/2026 (v260): Thanh điều hướng hiện tên dưới biểu tượng (labels): Trang chủ · Hồ sơ · Hộp thư · Cài đặt. Tab 2 (màn Theo dõi vụ án, vụ việc) đặt tên "Hồ sơ" (đã chọn); tab Cá nhân đổi tên "Cài đặt", biểu tượng người → menu 3 gạch có sẵn (đã chọn). Tiêu đề các màn giữ nguyên. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1102.html.
- 05/11/2026 (v261): Thanh điều hướng cao hơn 64→76px; biểu tượng + tên căn giữa theo chiều dọc (bỏ đệm lệch 8px trên / 6px dưới). Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1107.html.
- 05/11/2026 (v262): Màn Cài đặt (Cá nhân) – đổi chỗ 2 khối menu: khối Câu hỏi thường gặp / Đánh giá mức độ hài lòng lên trước khối Đổi mật khẩu / Đăng ký lại thiết bị. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1108-v261.html.
- 05/11/2026 (v263): Danh sách đơn – loại Đơn giám đốc thẩm, tái thẩm: 2 nút "+ Đề nghị Tái thẩm" và "+ Đề nghị Giám đốc thẩm" trên 1 hàng (trước xếp 2 hàng), mỗi nút giãn theo độ dài chữ, đệm 8px. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1110.html.
- 05/11/2026 (v264): Danh sách Hòa giải, đối thoại – bỏ dòng mô tả dưới tiêu đề ("Theo dõi trạng thái và tiến trình cho các vụ việc hòa giải, đối thoại trước khi thụ lý."). Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1112.html.
- 05/11/2026 (v265): Bảng Bộ lọc trạng thái (dùng chung: Danh sách đơn, Hòa giải đối thoại, Đăng ký người bảo vệ) theo kiểu Phân loại thư: nhãn nhóm xám, dòng tên + số, dòng đang chọn nền xám (surface-sunken, như nền trang) chữ đậm đen, không dấu tích; chân bảng chỉ còn nút "Áp dụng" (bỏ "Xóa lọc" – bỏ lọc bằng chọn "Tất cả"). Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1119.html.
- 05/11/2026 (v266): Trung tâm thông báo đổi tên chức năng thành "Thông báo" (tiêu đề màn, tên màn, câu hướng dẫn ở cài đặt nhắc hạn) và vẽ lại: giữ hàng chip Tất cả / Chưa đọc / Đã đọc + Mới nhất; nhóm Hôm nay / Hôm qua là nhãn xám; danh sách tràn mép, không biểu tượng đầu thẻ; chưa đọc = chấm đỏ trước tên + chữ đậm; giờ bên phải; mô tả 1 dòng; mã hồ sơ dạng nhãn xám; bỏ "Đánh dấu tất cả đã đọc". Nhấn giữ 0,5 giây để chọn (ô tick đầu dòng), thanh ghim đáy "✕ · Đã chọn N thông báo · Đánh dấu đã đọc" như Hộp thư. Đích bấm từng thông báo chuyển từ luật R sang NOTI_GO. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1136.html.
- 05/11/2026 (v267): Màn chào (splash) – bỏ dòng "Tòa án nhân dân tối cao"; tên đổi thành "CỔNG DỊCH VỤ TƯ PHÁP TÒA ÁN". Màn Đăng nhập chưa đổi. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1508.html.
- 05/11/2026 (v268): Màn Đăng nhập – dòng chân màn "Phiên bản: v1.0.0 (1)" thay bằng "Tòa án nhân dân tối cao". Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1509.html.
- 05/11/2026 (v269): Màn chào – tên "CỔNG DỊCH VỤ TƯ PHÁP TÒA ÁN" giảm từ 24px xuống 18px (line-height 24px) theo yêu cầu; 18px nằm ngoài thang cỡ chữ đã chốt (10/12/14/16/20/24). Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1509-b.html.
- 05/11/2026 (v270): Màn Đăng nhập – sửa như màn chào: bỏ dòng "Tòa án nhân dân tối cao" ở phần đầu, tên đổi thành "CỔNG DỊCH VỤ TƯ PHÁP TÒA ÁN" in hoa 700 18px/24px (ngoài thang cỡ chữ, theo yêu cầu). Chân màn vẫn là "Tòa án nhân dân tối cao" (v268). Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1510.html.
- 05/11/2026 (v271): Màn Đăng nhập – ô Tài khoản đổi gợi ý (placeholder) từ "Nhập số căn cước hoặc mã số thuế" thành "Số định danh cá nhân hoặc tổ chức". Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1512.html.
- 05/11/2026 (v272): Cam kết giao dịch điện tử – bỏ dòng "N quy định đính kèm · Áp dụng từ … · Chạm để xem và tải" dưới điều khoản cam kết (bảng Quy định đính kèm không còn lối mở); Lịch sử giao dịch điện tử – bỏ nút "Tải quyết định/nghị quyết (n)" ở từng thẻ. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1540.html.
- 05/11/2026 (v273): Theo dõi vụ án, vụ việc (tab Hồ sơ) – mô tả mục "Danh sách đơn và tiến trình" đổi thành "Đơn khởi kiện, yêu cầu dân sự và các đơn khác". Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1614.html.
- 05/11/2026 (v274): Mô tả mục "Danh sách đơn và tiến trình" đổi tiếp thành "Đơn khởi kiện, yêu cầu và các đơn khác". Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1615.html.
- 05/11/2026 (v275): Theo dõi vụ án, vụ việc – mục "Vụ án của tôi" đổi tên thành "Vụ án, vụ việc của tôi", mô tả "Dân sự, hôn nhân và gia đình, kinh doanh thương mại..." (luật bấm cập nhật theo tên mới). Mục "Vụ việc của tôi" và tiêu đề các màn vụ án giữ nguyên. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1622.html.
- 05/11/2026 (v276): Theo dõi vụ án, vụ việc – mục "Vụ việc của tôi" đổi tên thành "Vụ việc phục hồi phá sản" (mô tả giữ nguyên; luật bấm cập nhật). Tiêu đề màn khi mở vẫn là "Vụ việc của tôi". Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1623.html.
- 05/11/2026 (v277): Theo dõi vụ án, vụ việc – mô tả mục "Nghĩa vụ tài chính" đổi thành "Tạm ứng án phí, lệ phí, chi phí tố tụng". Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1623-b.html.
- 05/11/2026 (v278): Màn Theo dõi vụ án, vụ việc – bộ biểu tượng mới, mỗi mục một hình, sát nghĩa (chọn C; mục 5 cách 3; mục 6 dùng banAn): Danh sách đơn và tiến trình = traCuuHoSo; Hòa giải, đối thoại = hoaGiai; Giao nộp tài liệu, chứng cứ = chungCu; Đăng ký người bảo vệ = nguoiBaoVe (mới: người + khiên đỏ có dấu tích); Vụ án, vụ việc của tôi = canCongLy (mới: cân công lý + búa); Vụ việc phục hồi phá sản = banAn; Nghĩa vụ tài chính = taiChinh (mới: ví xanh + đồng xu "đ"). Ba hình minh họa mới thêm vào bundle design system của prototype (TuPhap.Illustration). Đồng thời sửa lỗi từ v275–v276: 2 mục đổi tên bị mất hình (hiện hình dự phòng) do bảng biểu tượng khóa theo tên cũ. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1634.html.
- 05/11/2026 (v279): Nghĩa vụ tài chính – khối tổng hợp đầu màn thay khối đỏ StatSummary bằng kiểu D (đã chọn): thẻ trắng; trái "Còn phải nộp · N khoản" + số tiền 24px; phải "Đã nộp · N khoản" + số tiền xanh; thanh tiến độ đã nộp / (còn phải nộp + đã nộp); dòng đỏ "N khoản quá hạn hoặc còn ≤ 3 ngày" (ẩn khi 0). Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1645.html.
- 05/11/2026 (v280): Nghĩa vụ tài chính – bỏ dòng mô tả "Bao gồm tạm ứng án phí, tạm ứng lệ phí." dưới tiêu đề (cả các màn trống / lỗi dùng chung dòng này). Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261105-1647.html.
- 09/11/2026 (v281): Sau đăng nhập (bấm Đăng nhập hoặc Tài khoản định danh điện tử), tài khoản chưa ký cam kết → hiện ngay hộp giữa màn Trang chủ: hình minh họa, "Bạn chưa hoàn thiện cam kết giao dịch điện tử", câu "Xác nhận cam kết theo (các) vai trò tham gia tố tụng để nộp đơn và nhận tống đạt văn bản điện tử.", nút "Xác nhận cam kết ngay" → màn Cam kết (lần đầu). Lớp phủ che cả thanh điều hướng, bấm ra ngoài không làm gì → không dùng được chức năng khác. Nút ✕ tạm giữ để đi tiếp trong prototype (đóng thì không hiện lại đến lần đăng nhập sau). Nhảy thẳng tới Trang chủ từ danh sách màn không hiện hộp. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261109-0905.html.
- 09/11/2026 (v282): Hộp yêu cầu ký cam kết sau đăng nhập – tiêu đề xuống dòng "Bạn chưa hoàn thiện / cam kết giao dịch điện tử", nút đổi thành "Ký cam kết ngay". Bỏ khối nhắc cam kết (banner đỏ nhạt) ở Trang chủ. Sửa: bấm "Ký cam kết ngay" tắt hẳn hộp (trước đó cờ không được xóa). Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261109-0910.html.
- 09/11/2026 (v283): Hộp thư tống đạt – thẻ thư thêm thông tin vụ án (chọn D có sửa): dòng "Tòa án · Tống đạt dd-mm-yyyy · vai trò"; ô nền xám gồm "Số TL … · Thụ lý dd/mm/yyyy" (vụ việc chưa thụ lý: "Chưa thụ lý") và tên vụ án, hoặc tên đơn nếu văn bản tống đạt cho đơn chưa thụ lý (1 dòng, cắt "…"). Dữ liệu vụ án lấy theo mã hồ sơ (IB_VA, dữ liệu mẫu). Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261109-0924.html.
- 09/11/2026 (v284): Thẻ thư Hộp thư tống đạt – in đậm ngày hạn xử lý (`.ib-c-hxl-d` 700, màu --ink).
- 09/11/2026 (v285): Thẻ thư Hộp thư – dòng trên bỏ vai trò (Tòa án · Tống đạt ngày); ô xám hiển thị liền, đủ thông tin: Số TL - Ngày thụ lý - Tên vụ án - **Vai trò** (vai trò đậm 500); đơn chưa thụ lý: Tên đơn - Vai trò (bỏ số + ngày).
- 09/11/2026 (v286): Thẻ thư Hộp thư – ô xám in thường toàn bộ text (400), bỏ đậm vai trò.
- 09/11/2026 (v287): Đổi "Lịch, phiên tòa" thành "Lịch tố tụng": ô Trang chủ ('Lịch\\ntố tụng'), tiêu đề màn (trước là 'Quản lý lịch, phiên tòa'), tab đầu, tên màn trong proto, luật R '=Lịch tố tụng'.
- 09/11/2026 (v288): Thông tin tài khoản – bỏ thẻ hồ sơ đỏ (ProfileCard), đổi 'Định danh · Chỉ đọc' thành 'Định danh', bỏ khối 'Vai trò sử dụng'.
- 09/11/2026 (v289): Thông tin tài khoản – giả lập đủ thông tin, không che (dùng ME_MAU: ngày sinh, giới tính Nam, số định danh 001090012345, nơi thường trú/ở hiện tại, SĐT 0912345678, email); 2 khối tĩnh AccSec (`.acc-sec`), bỏ nút thu gọn/mở rộng.
- 09/11/2026 (v290): Thông tin tài khoản theo mã nguồn web /tai-khoan (nhánh main, file ngày 20/10/2026; không pull được): tab demo Cá nhân / Tổ chức; tiêu đề 'Hồ sơ cá nhân' / 'Hồ sơ tổ chức'; khối 'Thông tin cá nhân' (Định danh · Chỉ đọc, nhãn 'Số định danh cá nhân (CCCD)'; Thông tin liên hệ sửa tại chỗ → hộp 'Xác thực hai yếu tố' nhập mã 6 số); 'Thông tin tổ chức' (Pháp nhân: Tên tổ chức, Mã số thuế, Địa chỉ trụ sở, Giấy phép hoạt động); 'Người đại diện pháp luật' (thẻ người + kỳ hiệu lực, trạng thái Đang hiệu lực/Hết hiệu lực cuối hôm nay/Chưa tới hiệu lực/Hết hiệu lực; Thêm, Bổ nhiệm lại, Sửa hiệu lực, Thu hồi + cảnh báo người cuối); 'Xác thực hai yếu tố' (Ngày bật, Mã dự phòng còn lại, Đổi thiết bị → QR → 10 mã dự phòng, Sinh lại mã dự phòng, Bật khi chưa bật, cảnh báo ≤2 mã). Bỏ luồng contact → verify → review. Màn mới: accountSua, accountOtp, accountQr, accountMaDp, accountTat2, accountSapHet, accountOrg, accountOrgThem. Lớp CSS `.acc-*`; nút cục bộ `.acc-l` trong LOCAL. Dữ liệu mẫu.
- 09/11/2026 (v291): Thêm người đại diện / Bổ nhiệm lại – ghép 2 trường một hàng (Two/fx-2): Số căn cước + Ngày sinh; Giới tính + Quốc tịch; Chức vụ + Số điện thoại; Hiệu lực từ + Hiệu lực đến. Họ và tên, Email giữ cả hàng.
- 09/11/2026 (v292): Xác thực hai yếu tố – bỏ icon nút 'Đổi thiết bị'; demo màn tài khoản bắt đầu từ chưa bật (Bật → quét QR → 10 mã dự phòng → Xong → Đã bật); trạng thái giữ ở màn, đổi tab Cá nhân/Tổ chức không mất. Màn accountTat2 thay bằng accountDaBat.
- 09/11/2026 (v293): Bật xác thực hai yếu tố – không dùng bảng từ đáy; nút 'Bật xác thực hai yếu tố' mở màn riêng (account2faBat: khối 'Quét mã QR bằng ứng dụng Authenticator' + ô mã 6 số → khối '[Mã dự phòng]' 10 mã, tích đã lưu, Xong) → quay lại màn tài khoản trạng thái Đã bật (ngày 09/11/2026, 10/10 mã; cờ window.__accBat). Đổi thiết bị, Sinh lại mã dự phòng giữ trong khối.
- 09/11/2026 (v294): Thông báo nổi (.ph-snack) đẩy sát đáy mọi màn: cách đáy màn hình 24px (trước 96px), chấp nhận che thanh tab/nút chân trong lúc hiện.
- 09/11/2026 (v295): Màn Bật xác thực hai yếu tố – chọn B: 2 bước xếp dọc trên cùng một màn (1. Cài ứng dụng, quét mã QR – gộp cài ứng dụng + quét QR + nhập mã; 2. Lưu mã dự phòng); số tròn đỏ cho bước đang làm, bước xong thu gọn có dấu tích xanh + 'Đã xong', bước chưa tới chữ mờ; lớp `.acc-st*`. Sửa token màu `--brand` (không tồn tại) thành `--court-red` cho liên kết Android/iOS và ô tích.
- 09/11/2026 (v296): Ô thông báo '10 mã dự phòng đã được tạo…' – chọn A: nền --warning-tint, biểu tượng --warning-dot, chữ giữ màu cũ.
- 09/11/2026 (v297): Thông tin liên hệ (cá nhân + tổ chức) – 'Chỉnh sửa' mở bảng từ đáy 'Thông tin liên hệ' (Số điện thoại, Địa chỉ email; Hủy / Lưu thay đổi) thay cho sửa tại chỗ; Lưu thay đổi → hộp nhập mã 6 số → đóng bảng, cập nhật giá trị, báo 'Đã lưu thông tin liên hệ.'
- 09/11/2026 (v298): Hộp nhập mã 6 số (AccOtp – lưu liên hệ, đổi thiết bị, sinh lại mã) – ẩn nhãn 'Mã 6 chữ số trên ứng dụng Authenticator' (giữ cho trình đọc màn hình, lớp .acc-nolbl); ô hiện chữ gợi ý. Ô mã trên màn Bật xác thực giữ nhãn.
- 09/11/2026 (v299): Màn Giao dịch điện tử – bỏ khối nhắc 'Bạn chưa hoàn thiện cam kết giao dịch điện tử / Xác nhận cam kết ngay' (CkBanner); màn chỉ còn Lịch sử giao dịch điện tử. (Đề xuất 3 kiểu thẻ người đại diện đã dừng theo yêu cầu, không áp dụng.)
- 09/11/2026 (v300): Thẻ thư Hộp thư tống đạt – thư đã đọc có nhãn 'Đã đọc' (StatusBadge neutral) đặt trước nhãn loại văn bản; thư chưa đọc không có nhãn, giữ chấm đỏ + chữ đậm.
- 09/11/2026 (v301): Thẻ thư Hộp thư tống đạt – bỏ nhãn 'Đã đọc'; thư chưa đọc có nhãn đỏ 'Chưa đọc' (StatusBadge danger) trước nhãn loại văn bản; vẫn giữ chấm đỏ + chữ đậm.
- 09/11/2026 (v302): Thẻ thư Hộp thư tống đạt – chọn C1 (sau 2 vòng đề xuất A/B/C → C1/C2/C3): thẻ rời bo góc viền xám, cách nhau 8px trên nền trang (không còn danh sách tràn mép); nhãn loại văn bản dạng viền màu (màu theo loại, nền trong); chân thẻ 'Hạn xử lý' là dải tràn mép đáy thẻ tô màu theo mức hạn (đỏ/vàng/xanh, chữ cùng màu, nhãn còn hạn thành chữ đậm); thẻ không có hạn không có dải; giữ nguyên thứ tự và nhóm thông tin. Chế độ chọn: chừa 44px cho ô tích, dải hạn vẫn tràn mép; nhãn loại không xuống dòng, mã hồ sơ cắt '…'.
- 09/11/2026 (v303): Thẻ thư Hộp thư tống đạt – chọn D3a (theo thẻ đơn khởi kiện, sau demo D1/D2/D3 → D3 giữ nhóm cũ → bỏ ô xám): khung thẻ như thẻ đơn (radius-lg, shadow-card + viền 1px, padding 14), nhãn loại văn bản nền màu (bỏ kiểu viền C1), mã hồ sơ 500 12px, tên văn bản 700 15px cho mọi thư, bỏ chấm đỏ trước tên (thư chưa đọc chỉ còn nhãn đỏ 'Chưa đọc'), sao bật màu vàng #F5B400 như thẻ đơn; dòng 'Tòa án · Tống đạt' 13px xám; dòng vụ án (Số TL - Ngày - Tên vụ án/đơn - Vai trò) 13px chữ thường, không còn ô xám; giữ dải 'Hạn xử lý' tràn mép đáy thẻ màu theo mức hạn; chế độ chọn chừa 46px.
- 09/11/2026 (v304): Thẻ thư Hộp thư – đồng nhất dòng 'Tòa án · Tống đạt' và dòng vụ án: 400 12px/16px, màu --ink-muted (#3B4660).
- 09/11/2026 (v305): Thẻ vụ án (Vụ án / Vụ việc của tôi – VaCard) – dòng thông tin: Mã định danh (thay Mã vụ án), Số - Ngày thụ lý (vd 12/2026/TLST-DS - 15/10/2026; số thụ lý mẫu suy từ mã, cấp hiện tại, lĩnh vực – vaSoTL), Tư cách (thay Vai trò), Cấp xét xử, Tòa án; giữ Phiên tòa và dòng hạn khi có.
- 09/11/2026 (v306): Thẻ vụ án – giá trị các dòng thông tin in thường (400, lớp .va-ben); thẻ đơn giữ 500.
- 09/11/2026 (v307): Khung điện thoại theo iPhone 14 Pro Max: màn 430×932 (trước 390×844), viền khung 454px, bo góc màn 40px; .ph mặc định 430×932; mốc màn hẹp 480px.
- 11/11/2026 (v308): Tab Hồ sơ – tiêu đề màn theo tên mục: "Vụ án của tôi" → "Vụ án, vụ việc của tôi", "Vụ việc của tôi" → "Vụ việc phục hồi phá sản" (chỉ tiêu đề; nút, câu trống, tên màn trong ô Đi tới màn giữ nguyên; "Hòa giải đối thoại" giữ nguyên). Vụ việc phục hồi phá sản: danh sách chỉ còn hồ sơ phục hồi, phá sản (5 hồ sơ mẫu PS-2026-0001…0005, thẻ như Vụ án, vụ việc của tôi: trạng thái + tình trạng + sao, tên vụ việc, Mã định danh, Số - Ngày thụ lý, Tư cách, Cấp xét xử, Tòa án, Việc cần làm); bộ lọc riêng (Loại vụ việc: Phục hồi / Phá sản; Vai trò: Chủ nợ / Người yêu cầu / Người lao động); 13 vụ việc dân sự (VDS-…) chuyển sang Vụ án, vụ việc của tôi (mở Chi tiết vụ án), bộ lọc Vụ án bỏ loại "Phá sản". Chi tiết vụ việc (proceedingDetail) làm theo khung Chi tiết vụ án: tiêu đề "Chi tiết vụ việc", phần đầu mã · loại, tên, trạng thái + "Vai trò của bạn", dải cấp xét xử; 8 tab Thông tin chung · Đơn trong vụ việc · Các cấp xét xử · Lịch phiên tòa · Văn bản tống đạt · Tài liệu, chứng cứ · Bản án / Quyết định · Lịch sử vụ việc; không có nút Tạo đơn liên quan; lịch phiên họp để [ngoặc vuông]. Tên vụ việc, tình trạng, số văn bản là dữ liệu mẫu. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261111-1428.html.
- 11/11/2026 (v309): Vụ án, vụ việc của tôi – nút X trên dải "Phiên tòa sơ thẩm sắp diễn ra" chỉ ẩn thông báo, ở lại màn (trước đó nhãn "Đóng" khớp luật quay lại nên X đưa về màn Hồ sơ); nhãn đọc màn hình đổi thành "Đóng thông báo". Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261111-1435.html.
- 11/11/2026 (v310): Cài đặt › Cam kết giao dịch điện tử mở thẳng màn Giao dịch điện tử đã xác nhận, có Lịch sử giao dịch điện tử (3 phiên mẫu), thay cho tình huống "chưa xác nhận cam kết" (lịch sử trống, vẫn có trong ô Đi tới màn). Lối vào màn Cam kết lần đầu từ Trang chủ không đổi. Sao lưu: prototype-tatc-gen-ui-mobile.bak-20261111-1440.html.
- 11/11/2026 (v311): Quản lý chữ ký số › thẻ chứng thư số – chân thẻ chọn phương án A (đề xuất A/B/C): 2 nút nhỏ 36px chia đôi thay 2 liên kết chữ căn phải; "Kiểm lại" Button secondary (icon swap), "Xóa khỏi danh sách" Button secondary viền border-strong, chữ danger (icon trash), vẫn mở popup xác nhận xóa. Lớp .sk-ct-btns / .sk-del-btn (page.css). Chưa cập nhật component CertificateCard trong design system.
- 11/11/2026 (v312): Design system – CertificateCard áp phương án A như prototype v311: chân thẻ hành động là Button size="sm" variant="secondary" chia đều (gap 8px); hành động danger viền border-strong, chữ danger, nhấn nền surface-sunken (lớp .tp-cert-btns / .tp-cert-btn-danger). API giữ nguyên (actions: label, icon, danger, onClick); SignSessionCard không đổi. Đã sửa design-system/components/bundle.js, bundle.css, CertificateCard/README.md, design-system/README.md; đồng bộ prototype-src/ds; sao lưu tại design-system/backups/20261111-1523/.
- 11/11/2026 (v313): Phương thức giao dịch điện tử – đọc lại web /phuong-thuc-giao-dich (bundle đang chạy [web nội bộ]; repo tatc.workspace mọi nhánh chưa có route này). (1) Wizard Tạm chuyển giấy / Giấy đến khi kết thúc kiểm tra thật khi bấm Tiếp tục (bỏ quy tắc "không kiểm tra bắt buộc nhập" cho riêng chức năng này): bước 1 lý do rỗng hoặc toàn khoảng trắng → "Vui lòng nhập lý do chuyển phương thức.", chưa tích → "Vui lòng xác nhận bạn đã hiểu hậu quả."; bước 2 chọn Bưu chính mà địa chỉ rỗng → "Vui lòng nhập địa chỉ nhận văn bản."; lỗi chỉ hiện sau khi bấm, tự ẩn khi đã nhập; lý do tối đa 300 ký tự (đếm n/300); bước 2 bỏ nút mờ và lỗi hiện sẵn. Giá trị giữ giữa các bước (PT_WZ_ST); bấm từ thẻ hồ sơ thì làm mới. (2) Bước 3 hiện đúng phương thức thay thế + địa chỉ và lý do đã nhập; bỏ dòng Hồ sơ (web không có). (3) Không tìm thấy: chỉ "Không tìm thấy hồ sơ phù hợp." (bỏ câu phụ và Xóa bộ lọc). (4) Danh sách 4 hồ sơ mỗi lần như pageSize web, cuộn tới cuối tự tải thêm ("Đang tải hồ sơ…"). Nút kiểm tra tại chỗ dùng lớp .pt-chk (thêm vào LOCAL của proto.js).
- 11/11/2026 (v314): Hộp thư tống đạt – thẻ thư thêm viền: chọn phương án A "viền xám" (đề xuất A viền xám đậm / B viền đỏ nhạt brand-200 / C vạch trái 4px theo mức hạn): viền liền 1px border-strong (#5D6B86), bỏ bóng (trước: viền giả box-shadow 0 0 0 1px border + shadow-card). Sửa .ib-cardlist .ib-c trong page.css.
- 11/11/2026 (v315): Hộp thư tống đạt – thẻ thư thiết kế lại, chọn K1 "hàng biểu tượng" (sau các vòng đề xuất A–C viền, D–F, G–I, I2, J1–J3, K1–K3): thẻ nổi không viền, bóng shadow-card, bo 16, cách nhau 12px; đầu thẻ nhãn loại + mã hồ sơ + Quan trọng/Lưu trữ; chưa đọc = chấm đỏ court-red trước tiêu đề + chữ đậm (bỏ nhãn "Chưa đọc"); tiêu đề 16/24 tối đa 2 dòng; dòng "Tòa án · Tống đạt ngày"; thông tin vụ án tách thành hàng có biểu tượng dưới đường kẻ: file "Số TL … - ngày TL" · scale tên vụ án/đơn · user tư cách (đậm); Hạn xử lý là dòng chữ màu theo mức hạn dưới đường kẻ (bỏ dải nền màu). Giữ chế độ nhấn giữ để chọn. Sửa MailCard (s2.js), lớp .ibk/.ibk-rows/.ibk-dot (page.css).
- 11/11/2026 (v316): Thẻ thư Hộp thư tống đạt (K1) – tiêu đề 14/20 (trước 16/24; thư chưa đọc vẫn đậm 700); các hàng thông tin vụ án đều in thường 400 (Số TL và Tư cách bỏ đậm).
- 11/11/2026 (v317): Thẻ thư Hộp thư tống đạt – trạng thái chưa đọc theo ảnh mẫu người dùng gửi (sau đề xuất U1 nền đỏ nhạt / U2 nhãn đỏ đặc / U3 viền đỏ nhạt): nhãn "Chưa đọc" StatusBadge danger (nền đỏ nhạt, chữ đỏ) đặt trước nhãn loại văn bản + tiêu đề đậm; bỏ chấm đỏ trước tiêu đề. Dữ liệu mẫu thêm 3 thư chưa đọc (Biên bản phiên họp kiểm tra việc giao nộp tài liệu, chứng cứ; Quyết định đưa vụ án ra xét xử; Thông báo kết quả xử lý đơn yêu cầu) → 5 thư chưa đọc xen kẽ thư đã đọc.
- 11/11/2026 (v318): Phương thức giao dịch điện tử – (1) bỏ đoạn mô tả đầu màn "Mỗi đơn, vụ án chọn phương thức điện tử hoặc giấy độc lập (Điều 4.5 NQ 01/2026)…" (người dùng yêu cầu); (2) nút trên thẻ hồ sơ chọn P1 (đề xuất P1 xếp chồng / P2 nút rộng + liên kết chữ / P3 chân thẻ 2 ô): nút nhỏ 36px rộng hết thẻ, xếp dọc cách 8px – nút chính trên (Tạm chuyển sang giấy viền đỏ; Tiếp tục điện tử đỏ đặc), "Chuyển giấy đến khi kết thúc" là nút viền xám đậm border-strong chữ danger bên dưới (thay liên kết chữ); Chờ Tòa duyệt: dòng ⏱ "Còn n ngày Tòa trả lời" chữ warning (thay viên vàng) + nút Hủy yêu cầu rộng. Lớp .pt-btns/.pt-btn-dg/.pt-info (page.css).
- 11/11/2026 (v319): Thẻ đơn (Quản lý đơn / danh sách đơn) – nhãn "Vai trò" đổi thành "Tư cách" (dòng sau Mã tiếp nhận). Các chỗ khác có chữ "Vai trò" (Vai trò của bạn, Vai trò tố tụng, bộ lọc Vai trò, Vai trò giao dịch điện tử…) giữ nguyên.
- 11/11/2026 (v320): "Vai trò của bạn" đổi thành "Tư cách của bạn" ở mọi chỗ (5 chỗ trong mã: Thông tin vụ án và các biến thể tạm đình chỉ / xem xét lại / đề nghị hoãn, Thông tin vụ việc, chi tiết vụ án theo tư cách bị đơn / người có QL, NV liên quan, ý kiến phản tố / YCĐL đã nộp, Nộp đơn kháng cáo, Ý kiến về kháng cáo – 13 màn). "Vai trò tố tụng" (Đăng ký người bảo vệ) và các chữ "vai trò" khác giữ nguyên.
- 12/11/2026 (v321): Hộp "Bạn có một đơn đang soạn dở gần đây." (Nộp đơn khởi kiện – draftAsk) thêm nút đóng X ở góc phải trên (tp-icon-btn 44px, aria-label "Đóng"): bấm đóng hộp, quay lại màn trước.
- 12/11/2026 (v322): Nhãn "Chưa đọc" trên thẻ thư Hộp thư tống đạt – nền đỏ chủ đạo brand-800 (#A3131C), viền cùng màu, chữ trắng (tương phản ~7,4:1; trước: nền danger-tint, chữ danger).
- 12/11/2026 (v323): Nộp đơn khởi kiện – luồng tài khoản tổ chức chưa có người đại diện theo pháp luật (theo web /nop-don-khoi-kien, GD.NGUOI_DAI_DIEN): màn mới draftNoRep – hộp chặn trên Trang chủ, hiện trước hộp đơn soạn dở: biểu tượng khiên trong vòng đỏ nhạt, tiêu đề "Chưa có người đại diện theo pháp luật", mô tả "Tổ chức chưa có người đại diện theo pháp luật đang có hiệu lực. Vui lòng khai báo người đại diện trong Hồ sơ tổ chức trước khi nộp đơn.", 1 nút "Khai báo người đại diện" → Thông tin tài khoản – Tổ chức (accountOrg; web /tai-khoan). Như web: không có nút đóng, nền mờ không đóng hộp. Trang chủ "Nộp đơn ngay" → draftNoRep; các lối khác (thẻ Nộp đơn khởi kiện, Nộp đơn mới) vẫn vào hộp đơn soạn dở.
- 12/11/2026 (v324): Nộp đơn khởi kiện – 3 hộp xác nhận cùng kiểu hộp đơn soạn dở, chọn bộ biểu tượng M3 (đề xuất M1/M2/M3 sau C1/C2/C3): hình minh họa trong vòng đỏ nhạt + huy hiệu đỏ, chữ căn giữa, nút đỏ trên + nút xám dưới. (1) "Chưa có người đại diện theo pháp luật": hình cccd + huy hiệu cảnh báo, thêm nút "Bỏ qua" (xám) → hiện tiếp hộp đơn soạn dở rồi đi tiếp luồng (người dùng yêu cầu; web không có). (2) "Đổi loại việc?" (theo web KD): ở bước 1 đơn soạn dở (sub1d) đổi Loại thủ tục / Lĩnh vực / Loại việc cụ thể → hộp; Tiếp tục = áp dụng, Hủy = giữ nguyên; hình xemXet + cảnh báo. (3) "Đổi cách nhập nội dung đơn?" (theo web): bước 4 đổi giữa Nhập thông tin / Tải đơn có sẵn khi cách đang dùng đã có nội dung → hộp; Tiếp tục = đổi và xóa nội dung cách cũ, Hủy = giữ; hình banSao + cảnh báo. Màn mới để xem nhanh: sub1Doi, sub4Doi. Hàm chung IlloBadge, XnDoi (s3.js).
- 12/11/2026 (v325): Nộp đơn – Bước 3: chặn trùng đương sự (theo web lw/uw/gw), chọn phương án T1 (đề xuất T1 lỗi dưới ô / T2 + khóa Tiếp theo / T3 + thẻ viền đỏ): ô Số giấy tờ của người bị kiện / người có QL, NV liên quan trùng người khởi kiện hoặc người đồng khởi kiện (Bước 2) → "Người này đã có ở bước Người khởi kiện (là người khởi kiện hoặc người đại diện) — không được xuất hiện lại ở bước Bị kiện/Người liên quan."; trùng đương sự khác ở Bước 3 → "Số giấy tờ này đã được dùng cho một đương sự khác trong đơn — mỗi người chỉ được xuất hiện 1 lần."; ô viền đỏ nền đỏ nhạt + dòng lỗi có biểu tượng; chỉ kiểm tra khi đủ độ dài số; "Tiếp theo" vẫn đỏ nhưng khi còn lỗi không sang Bước 4, cuộn tới ô lỗi. Màn xem nhanh sub3Trung. (Mã số thuế tổ chức: chưa làm – ô MST bước 3 là ô nhập thường.)
- 12/11/2026 (v326): Nộp đơn – Bước 1: loại việc không phù hợp loại tài khoản, chọn phương án K1 như web (đề xuất K1 thông báo nổi / K2 dòng khóa + thông báo / K3 dòng khóa + lỗi dưới dòng): bấm loại việc không phù hợp → thanh thông báo nổi, không chọn được, bảng chọn vẫn mở. Câu theo web: "Bạn không thể tạo đơn với loại việc này" (loại việc chi tiết không dành cho loại tài khoản đang đăng nhập); "Loại đơn này chỉ dành cho cơ quan có thẩm quyền." (loại việc chỉ cho cơ quan). Dữ liệu mẫu (web lấy từ danh mục): loại việc chi tiết "Bí mật kinh doanh" (Đ.26.4) – không dành cho tài khoản cá nhân; loại việc cụ thể VA-DS-7 (Đ.26.7) – chỉ dành cho cơ quan. Biến LVCT_CHAN, LV_CO_QUAN (s3.js).
- 12/11/2026 (v327): Nộp đơn – Bước 4 "Nhập thông tin" đổi theo trường web (thay 1 ô Nội dung đơn chọn 02/11/2026): Thời điểm phát sinh vụ việc* (ngày, gợi ý "Là mốc đối chiếu thời hiệu khởi kiện"), Tóm tắt quá trình sự việc* ("Mô tả theo trình tự thời gian (tối thiểu 100 ký tự)"), Căn cứ pháp lý (tùy chọn); khối "Yêu cầu Tòa án giải quyết*" chọn Y1 thẻ con (đề xuất Y1/Y2 thẻ gọn mở-thu/Y3 danh sách liền): mỗi yêu cầu 1 thẻ "Yêu cầu n" + nút xóa (aria "Xóa dòng yêu cầu"), Nội dung yêu cầu*, Giá trị kê khai (VNĐ) (ngăn cách nghìn bằng dấu chấm, gợi ý "Yêu cầu không tính tiền thì để trống"), Mô tả chi tiết yêu cầu; nút "Thêm nội dung yêu cầu"; "TỔNG GIÁ TRỊ KÊ KHAI: n đ" (— khi 0). Bước 6 khối Nội dung đơn theo web: Thời điểm phát sinh (trống → —), Tóm tắt sự việc, Căn cứ pháp lý (nếu có), Yêu cầu n "nội dung — n VNĐ / không kê khai giá trị", Tổng giá trị kê khai n VNĐ (chỉ khi > 0, chỉ hiển thị); không có yêu cầu → "Nội dung yêu cầu: —". "Đổi cách nhập… → Tiếp tục" xóa cả các trường mới. Màn xem nhanh sub4Yc (2 yêu cầu 100.000.000 + 50.000.000). Prototype luôn hiện Thời điểm phát sinh (web: loại việc dùng biểu mẫu điện tử thì không có các trường này).
- 12/11/2026 (v328): Nộp đơn – Bước 6 hộp "Xác nhận đơn?": biểu tượng đổi sang kiểu hộp đơn soạn dở (hình minh họa đơn nopDon trong vòng đỏ nhạt + huy hiệu cảnh báo đỏ); xác nhận lại đơn đã có người ký mà danh sách đương sự phía nguyên đơn đã thay đổi → thêm khối cảnh báo vàng (chọn W2, đề xuất W1 khối đỏ nhạt / W2 khối vàng / W3 dòng chữ đỏ): biểu tượng cảnh báo + "Danh sách đương sự phía nguyên đơn đã thay đổi so với lần xác nhận trước và đã có người ký — toàn bộ chữ ký hiện có sẽ mất hiệu lực và cần ký lại từ đầu." (cụm "toàn bộ chữ ký hiện có sẽ mất hiệu lực" đậm đỏ; câu theo web). Nút giữ nguyên (Hủy | Đồng ý cạnh nhau). Màn xem nhanh sub6Lai (prototype không lưu trạng thái ký nên chỉ xem qua màn này).
- 12/11/2026 (v329): Danh sách đơn và tiến trình – thẻ đơn: dòng "Mã tiếp nhận" thêm ngày tiếp nhận sau mã, dạng "TN-20261020-0012 - 20/10/2026" (người dùng yêu cầu); đơn nháp chưa có mã (—) thì không thêm ngày.
- 12/11/2026 (v330): Nộp đơn – Bước 7 Ký số khi người khởi kiện là tổ chức, chọn O1 (đề xuất O1 nhóm 2 dòng / O2 bước dọc / O3 thanh tiến độ + 1 nút; theo web jD/sie/oie): khung nhóm (biểu tượng tòa nhà + tên tổ chức + nhãn "cần 2 chữ ký"), dòng 1 "Chữ ký cá nhân đại diện" + nút "Ký số đại diện", dòng 2 "Chữ ký tổ chức" + nút "Ký số tổ chức" (khóa, biểu tượng ổ khóa, ghi "Cần chữ ký của cá nhân đại diện trước." tới khi đại diện ký xong); ký xong mỗi dòng hiện "Đã ký" + thời điểm; ký đủ 2 thì bật "Nộp đơn". Trạng thái: hồ sơ đang có người ký → khối vàng "Hồ sơ đang có người ký, hệ thống đang xử lý — vui lòng chờ rồi thử lại." và khóa các nút; tải lỗi → "Không tải được tiến độ ký. Vui lòng thử lại." (chữ đỏ có biểu tượng). Màn xem nhanh: sub7Tc, sub7TcBan, sub7TcLoi. Màn Bước 7 cá nhân (sub7) giữ nguyên.
- 12/11/2026 (v331): Soạn đơn – nhóm địa chỉ (AddrG: Địa chỉ thường trú / hiện tại / tạm trú…) tách mỗi ô một dòng: Tỉnh/TP, Phường/Xã, Địa chỉ chi tiết xếp dọc rộng hết khung (trước: Tỉnh/TP và Phường/Xã cùng một hàng). Hàm dùng chung nên áp dụng cả 4 chỗ dùng AddrG ở s5.js.
- 12/11/2026 (v332): Mở đơn nháp (Danh sách đơn và tiến trình) – chọn L3 (đề xuất L1 toàn màn giữa màn / L2 khung xương / L3 hộp trên danh sách; câu theo web): bấm thẻ đơn nháp ("Tranh chấp hợp đồng thuê nhà", Tiếp tục soạn) → ở lại danh sách, hộp giữa màn vòng quay "Đang tải đơn để chỉnh sửa…", tải xong tự vào Bước 1 đơn soạn dở (sub1d); lỗi → hộp cùng kiểu hộp đơn soạn dở (hình minh họa đơn + huy hiệu cảnh báo) "Không tải được đơn để chỉnh sửa." + "Thử lại" (đỏ, tải lại) / "Về Quản lý đơn" (xám, đóng hộp về danh sách). Màn: draftLoad, draftLoadErr (nền applications).
- 12/11/2026 (v333): Chia 2 luồng theo loại tài khoản (theo web loaiTaiKhoan = DoanhNghiep): Đăng nhập thêm thanh chọn Cá nhân | Tổ chức trên ô Tài khoản (mặc định Cá nhân); danh sách chọn màn giữ nguyên, nội dung màn đổi theo loại đã chọn. Tổ chức: tên mẫu "Công ty ABC" (giữ MST 0101234567 + trụ sở Số 25 Láng Hạ) – Trang chủ/Cá nhân: tên, avatar CA, nhãn "Tổ chức"; Thông tin tài khoản bỏ tab demo, hiện Hồ sơ cá nhân/Hồ sơ tổ chức theo loại; Nộp đơn ngay → hộp chưa có người đại diện chỉ với tổ chức (cá nhân → hộp đơn soạn dở); bước 1 loại việc "Bí mật kinh doanh" chỉ chặn cá nhân; bước 2 người khởi kiện mặc định Tổ chức (Công ty ABC); bước 7 ký 2 chữ ký (đại diện + tổ chức); Chữ ký số: chứng thư mặc định theo tư cách "Cá nhân đại diện" (Họ tên · Chức vụ) + "Tổ chức"; Giao nộp: "Ký số tổ chức"; Khiếu nại hành chính/Tố cáo/Kiến nghị: Người gửi đơn = Tên tổ chức, Mã số thuế / mã định danh, Địa chỉ trụ sở, Người đại diện theo pháp luật, Chức vụ người đại diện, bỏ "Có người khác cùng…", xem lại "Tổ chức gửi đơn"; Trích lục bước 3 + Sao chụp tài liệu: thêm khối "Giấy giới thiệu / Công văn" (Số / ký hiệu, Ngày ký; bắt buộc khi tư cách Cơ quan nhà nước thực hiện công vụ và tự nhập bản án); các màn khác: lớp dữ liệu thay Hoàng Dương → Công ty ABC, CCCD → Mã số thuế, thường trú → Địa chỉ trụ sở, ẩn Ngày sinh/Giới tính/Quốc tịch/Ngày cấp/Nơi cấp của tổ chức.
- 12/11/2026 (v334): Luồng Tổ chức – sửa 3 chỗ câu chữ (đề xuất 3 phương án, chọn P1 / P1 / theo web): (1) câu khối Ký số theo web soạn đơn KNTC "…được ký một lần bằng chữ ký số cá nhân của bạn."; (2) Chữ ký số: chứng thư theo tư cách ký – Cá nhân đại diện dùng chứng thư NGUYỄN VĂN BÌNH (VNPT-CA), Tổ chức dùng CÔNG TY ABC (Viettel-CA), ô chứng thư mặc định chọn theo nhóm; danh sách "Chứng thư số của bạn" chia nhóm "Cá nhân đại diện · Nguyễn Văn Bình" / "Tổ chức" (web U5/Dhe; dữ liệu mẫu); (3) dòng người ký ở các màn ký dùng chung (KyGui: trích lục, khiếu nại tố cáo…; KyGuiDon: đơn liên quan, phản tố…; Giao nộp tài liệu) đổi thành khối "Công ty ABC – cần 2 chữ ký" (Ký số đại diện → Ký số tổ chức) như web (rO → jD/sie), giống bước 7 nộp đơn.
- 12/11/2026 (v335): Phương thức giao dịch điện tử – đề xuất P1 thẻ riêng / P2 một khối / P3 nhóm theo phương thức (theo design system: bộ lọc trong khối trắng, MethodCard); người dùng chọn sắp xếp thẻ tương tự Danh sách đơn và tiến trình: hàng đầu nhãn phương thức (+ tình trạng "Còn n ngày Tòa trả lời" khi Chờ Tòa duyệt), tên hồ sơ đậm, các dòng nhãn – giá trị Đơn/Vụ án/Vụ việc (mã) · Tòa án · Tư cách (thay chip vai trò) · Tống đạt qua (khi có), vạch kẻ rồi nút thao tác như v318; ô tìm, chip lọc, tự tải thêm 4 hồ sơ giữ nguyên.
- 12/11/2026 (v336): Lấy Danh sách đơn và tiến trình làm chuẩn – làm lại 2 màn Cấp trích lục, bản sao (Theo dõi yêu cầu) và Khiếu nại — Tố cáo (nguồn KNTC hành chính + QLA trong tố tụng): header kiểu Danh sách đơn (quay lại, tên màn, nút đỏ góc phải "Tạo yêu cầu mới" / "Nộp đơn mới"; bỏ nút đỏ rộng và dòng mô tả); thẻ kiểu QdCard: hàng nhãn trạng thái + tình trạng (vd Đang giải quyết · Yêu cầu bổ sung; Đã giải quyết · Đã cấp), tên đậm (tên vụ án / nội dung đơn), dòng nhãn – giá trị (Mã yêu cầu/Mã hồ sơ + ngày gửi, Loại yêu cầu/Loại đơn, Văn bản, Thủ tục, vụ án liên quan, Mã QLA, Người gửi, Tòa án, Dự kiến trả), khối "Việc cần làm" (Bổ sung hồ sơ, Thực hiện nghĩa vụ tài chính (lệ phí, án phí), Tiếp tục soạn / Xóa nháp); ô tìm, chip trạng thái, thẻ nguồn KNTC/QLA, ô tổng hồ sơ, thanh thời hạn và nút thao tác QLA giữ nguyên.
- 12/11/2026 (v337): Cài đặt (menu Cá nhân) – mục đầu "Thông tin tài khoản" đổi tên theo loại tài khoản: cá nhân "Hồ sơ cá nhân", tổ chức "Hồ sơ tổ chức" (vẫn mở màn Hồ sơ tương ứng).
- 12/11/2026 (v338): So sánh web (/faq, /danh-gia-hai-long, develop @ 3a125483) với app; thiết kế lại 2 màn Câu hỏi thường gặp và Đánh giá mức độ hài lòng theo khung Danh sách đơn và tiến trình (tự chọn 1 phương án theo yêu cầu): header kiểu Danh sách đơn; ô tìm + chip lọc dính đầu (FAQ: chủ đề kèm số câu hỏi; Đánh giá: Tất cả / Vụ án / Đơn thay 2 khối có ô tìm riêng); mỗi mục một thẻ – FAQ: nhãn nhóm chủ đề in hoa, thẻ câu hỏi (Cập nhật ngày · câu hỏi đậm · đoạn xem trước · Xem chi tiết/Thu gọn · khối phản hồi hữu ích ngăn vạch kẻ), Góp ý của tôi (câu hỏi · Mã · Ngày gửi · Nội dung góp ý); Chờ đánh giá (Chờ đánh giá · Hạn đánh giá; Mã hồ sơ, Loại, Tòa án, Có kết quả; Việc cần làm "Đánh giá dịch vụ"); Đánh giá đã gửi (sao + Ẩn danh; Mã hồ sơ, Loại, Tòa án, Ngày đánh giá; nhận xét + sao từng tiêu chí). Bổ sung luồng web có mà app chưa có: gửi đánh giá hồ sơ lỗi "Bạn đã đánh giá hồ sơ này." / "Hồ sơ đã hết thời hạn đánh giá." / "Hồ sơ chưa hoàn thành hoặc không tồn tại." (về danh sách + thông báo; màn ratingErrDa/Het/Hs), đánh giá Cổng lỗi "Bạn đã đánh giá Cổng trong kỳ này. Hãy sửa đánh giá đã gửi." / "Kỳ đánh giá đã kết thúc, không sửa được phiếu." (ratingsPortalDaCo/Dong), Kết quả công khai – khối Cổng dưới ngưỡng lượt chỉ còn tiêu đề (ratingsPublicLow). Câu chữ thiếu: [Không có hồ sơ chờ đánh giá], [Bạn chưa gửi đánh giá nào].
- 12/11/2026 (v339): Câu hỏi thường gặp sắp xếp theo chủ đề (PA B người dùng chọn): mỗi chủ đề 1 khối (biểu tượng · tên · số câu hỏi), câu hỏi là dòng gọn; chạm câu hỏi mở chi tiết dạng bảng từ đáy (chủ đề, ngày cập nhật, câu trả lời, Hữu ích / Cần cải thiện). Biểu tượng chủ đề: web/CSDL chưa có trường biểu tượng [Cần bổ sung ở web], tạm gán theo chủ đề mẫu. 505 màn × 2 luồng không lỗi.
- 12/11/2026 (v339b): Đánh giá mức độ hài lòng: bỏ dòng tóm tắt (số hồ sơ chờ · đã gửi · đánh giá Cổng) dưới thanh tab và câu mô tả ở tab Chờ đánh giá. 505 màn × 2 luồng không lỗi.
- 12/11/2026 (v340): Đánh giá mức độ hài lòng › Chờ đánh giá: thay khối "Việc cần làm" bằng chân thẻ: "Hạn đánh giá: dd/mm/yyyy" bên trái + nút đỏ nhỏ "Đánh giá" bên phải (PA B người dùng chọn). 505 màn × 2 luồng không lỗi.
- 12/11/2026 (v340b): Thẻ Chờ đánh giá: bỏ "Hạn đánh giá" ở hàng trên cùng (chỉ còn nhãn Chờ đánh giá); hạn chỉ hiện ở chân thẻ cạnh nút Đánh giá. 505 màn × 2 luồng không lỗi.
- 12/11/2026 (v341): Thẻ Chờ đánh giá: nhãn mã theo loại hồ sơ (Đơn → "Mã tiếp nhận", Vụ án → "Mã định danh"); "Loại" chuyển thành thẻ (StatusBadge tone neutral) cạnh nhãn trạng thái, bỏ dòng Loại. 505 màn × 2 luồng không lỗi.
- 12/11/2026 (v341b): Thẻ Đánh giá đã gửi áp dụng như Chờ đánh giá: nhãn mã theo loại (Đơn → Mã tiếp nhận, Vụ án → Mã định danh); Loại thành thẻ xám ở hàng đầu (trước sao, Ẩn danh), bỏ dòng Loại. 505 màn × 2 luồng không lỗi.
- 12/11/2026 (v342): Phương thức giao dịch điện tử: nút "Chuyển giấy đến khi kết thúc" bỏ style riêng (viền xám, chữ đỏ danger), dùng chung kiểu secondary như "Tạm chuyển sang giấy" (viền + chữ đỏ #A3131C). 505 màn × 2 luồng không lỗi.
- 12/11/2026 (v343): Quản lý chữ ký số › thẻ chứng thư: nút "Xóa khỏi danh sách" bỏ style riêng (viền xám đậm, chữ đỏ danger), dùng chung kiểu secondary như "Kiểm lại" (viền + chữ đỏ #A3131C). 505 màn × 2 luồng không lỗi.
- 12/11/2026 (v344): Quản lý chữ ký số › Lịch sử ký: chạm vào vùng thẻ mở bảng từ đáy "Danh sách tệp đã ký" (giữ kiểu danh sách cũ: ô nền xám, Đã ký/Lỗi, Xem); bỏ nút Xem tệp/Thu gọn, thêm dấu › cạnh số tệp. Màn signHistOpen mở sẵn bảng. 505 màn × 2 luồng không lỗi.
- 12/11/2026 (v345): Hộp thư tống đạt bổ sung theo so sánh web /hop-thu (develop @ ae854d37), người dùng duyệt từng mã: HT-W05 tên việc cần làm trên dòng hạn xử lý của thẻ thư; HT-W06 lỗi tải danh sách (inboxErr) và lỗi tải văn bản (mailDetailErr); HT-W07 mở từ Việc cần làm giữ chưa đọc (mailDetailGiu); HT-W09 trích yếu [Trích yếu văn bản]; HT-W10 chưa có bản số hóa (mailDetailNoFile) + "Không tải được tệp."; HT-W11 dải "Đã ký số bởi … · CKS hợp lệ · Tống đạt điện tử …"; HT-W12 dòng "Bạn đã mở văn bản này lần đầu lúc …"; HT-W13 nút khóa vì có văn bản mới hơn (mailDetailThay); HT-W14 "việc bạn có thể làm" ngoài nhóm + hết hạn nộp (mailDetailViec, mailDetailViecHet); HT-W15 gợi ý theo loại văn bản (mailCtaBs/Ap/Tt/Kq/NoHs); HT-M05 bỏ "Xem vụ án" ở khối BPKCTT và Quyết định. Không áp dụng: W01–W04, W08. 517 màn × 2 luồng không lỗi.
- 12/11/2026 (v346): Chi tiết văn bản tống đạt: khối "Đã ký số / mở lần đầu" đổi sang PA B trong khối trắng tách nền – 3 dòng chữ nhỏ có biểu tượng: "Đã ký số bởi … · CKS hợp lệ" (xanh), "Tống đạt điện tử …", "Bạn đã mở văn bản này lần đầu lúc …" (xám). 517 màn × 2 luồng không lỗi.
- 12/11/2026 (v347): Chi tiết văn bản tống đạt: trích yếu 14px in thường (trước in đậm 600). 517 màn × 2 luồng không lỗi.
- 12/11/2026 (v348): Hòa giải, đối thoại bổ sung theo so sánh web /hoa-giai-doi-thoai (develop @ ae854d37, coreapi @ 554bcb14), người dùng duyệt từng mã. Chi tiết theo khung Chi tiết đơn (PA B): khối việc gọn (tên việc · hạn · nút chính · nút mở hành động khác) + dòng "Đối tượng xử lý · Theo văn bản", 2 tab Tiến trình | Thông báo/Tống đạt (số chưa đọc). HG-W01 lỗi tải danh sách; W02 lỗi chi tiết (mã không hợp lệ, lỗi tải, không tìm thấy); W03 tab thông báo: chưa đọc nổi bật, "Chưa có bản số hóa", rỗng, lỗi; W04 đối tượng xử lý + theo văn bản; W05 hết hạn khóa nút; W06 Vào phòng họp trực tuyến (khóa khi chưa có đường dẫn); W07 nút Xem ở từng mốc, mốc "Đã trả lời — Đồng ý", rỗng; W08 văn bản: phòng họp trực tuyến, chưa có bản số hóa; W09 trạng thái ý kiến đồng nguyên đơn; W10 khóa sau ký + "Sửa … và ký lại"; W11 tổ chức ký đại diện → ký tổ chức; W12 tài liệu đính kèm (Xem · Thay tệp · Xóa, 20 tệp/20MB) + ký số tài liệu PDF; W13 hoãn phiên khi chưa có phiên; W14 xem xét lại khi chưa có QĐ, "Sinh năm [năm sinh]"; W15 hồ sơ Đối thoại (nhãn đối thoại, đối thoại viên). HG-M01 bỏ nút ★; HG-M02 đề nghị/rút đơn chỉ trong khối việc. 17 màn mới. 534 màn × 2 luồng không lỗi.
- 12/11/2026 (v349): Đăng ký người bảo vệ theo khung Danh sách đơn và tiến trình (người dùng chọn): header có nút "Đăng ký mới" góc phải (bỏ nút đỏ rộng), chip trạng thái thêm Lưu nháp, bỏ nút ★; thẻ: nhãn trạng thái · tiêu đề "Tư cách + tên người bảo vệ" · Mã đăng ký, Hồ sơ liên quan, Ngày gửi · Việc cần làm "Tiếp tục soạn" khi lưu nháp. Chi tiết đăng ký theo khung Chi tiết đơn: 2 tab Thông tin đăng ký | Kết quả xử lý, khối lý do khi bị từ chối. 534 màn × 2 luồng không lỗi.
- 13/11/2026 (v350): Quản lý đơn nhóm 1 theo so sánh web /quan-ly-don (develop @ ae854d37), người dùng duyệt demo. W01 trình tự "Bổ sung, sửa đổi hồ sơ" 4 bước (bs1–bs4, bsOk; hộp "Đơn này đã được bổ sung hồ sơ") thay cho Giao nộp tài liệu ở chi tiết đơn; W02 khối "Tòa án yêu cầu bổ sung tài liệu" ở tab Tài liệu chứng cứ (Tải lên → danh sách tệp + Lưu; quá hạn đỏ, ẩn nút); W04 thẻ đơn đã nộp có "Xem đơn", bấm thẻ mở tệp đơn; W05 hộp xác nhận nộp thêm (sửa đổi bổ sung, thay đổi rút một phần, BPKCTT); W06 dòng kết quả giải quyết (nhãn + diễn giải); W07 khối "Khiếu nại văn bản, thông báo tố tụng" (khóa khi hết thời hiệu); W08 khối Vụ án và Tạm ứng án phí ở tab Thông tin chung; W09 khối bổ sung hồ sơ hết hạn (đỏ, khóa 2 nút) và đã nộp bản sửa (xanh); W10 chấm đỏ tab Văn bản tống đạt; W11 chip Tất cả loại / Phản tố / Yêu cầu độc lập ở tab phản tố; W12 nút theo loại đơn khi chưa có đơn (Xem danh mục vụ án / Đề nghị GĐT, tái thẩm / Nộp đơn mới); W13 lỗi tải danh sách (Mã lỗi), chi tiết (Thử lại + Quay lại), không tìm thấy đơn, lỗi tab Danh sách đơn / Tài liệu / Văn bản; W14 việc bị khóa có biểu tượng khóa, bấm báo lý do. 22 màn mới.
- 13/11/2026 (v351): Quản lý đơn nhóm 2 – đơn phản tố, yêu cầu độc lập theo so sánh web /quan-ly-don (develop @ ae854d37), người dùng duyệt demo. W01 màn chi tiết riêng đơn yêu cầu độc lập (ycDetail; nhãn "Đơn yêu cầu độc lập", tư cách Người có quyền lợi, nghĩa vụ liên quan; danh sách mở đúng màn); W02 bổ sung hồ sơ đơn YCĐL 4 bước (ybs1–ybs4); W03 khối đầu màn theo trạng thái (chờ xử lý rút đơn, Tòa yêu cầu bổ sung / hết hạn, nộp tạm ứng / hết hạn, chưa gửi chờ ký số, đã đến hệ thống, trả lại đơn còn / hết hạn khiếu nại); W04 nút theo ma trận, nút khóa mờ có biểu tượng khóa, bấm báo lý do (DtViec b.khoa, tone info); W05 hộp "Xác nhận nộp thêm đơn"; W06 thông tin đơn thêm Ngày gửi đơn, Mã tiếp nhận; W07 Đơn phát sinh: đã gửi bấm xem đơn, nháp Tiếp tục soạn mở đúng trình tự; W08 báo "Đơn không còn ở trạng thái được rút.", không tìm thấy đơn, lỗi tải; W09 bổ sung hồ sơ bắt buộc ≥1 tài liệu + so sánh trước/sau; W10 rút đơn / rút toàn bộ yêu cầu 3 bước riêng (prd, prdVA, yrd); W11 thay đổi / rút một phần yêu cầu 5 bước riêng (ptd, ytd); W12 khiếu nại trả lại đơn 3 bước riêng (pkn, ykn) + màn "Không thể khiếu nại việc trả lại đơn"; W13 màn đã gửi dùng chung (Mã hồ sơ, Đơn liên quan, Trạng thái, Xem đơn liên quan). Bỏ M02 dòng Nội dung yêu cầu thứ tư, M03–M05 (luồng riêng không còn khối của đơn khởi kiện), M06 Thời điểm gửi. Góp ý mới: Mobile không xem tệp trực tiếp trong màn – mọi nút Xem tệp (IcoBtn con mắt, DtDocs, khối Ký số, thư viện tệp, dòng tài liệu tải lên) mở màn xem tệp (attachment); bỏ 3 ô xem văn bản nhúng (DocumentPreview). 57 màn mới.
- 13/11/2026 (v352): Quản lý đơn nhóm 3 – Kháng cáo theo so sánh web /quan-ly-don (develop @ ae854d37), người dùng duyệt demo. W01 trình tự "Thay đổi, rút kháng cáo" 3 bước (kct1–kct3, kctOk; chọn Thay đổi, bổ sung / Rút một phần / Rút toàn bộ; vào từ nút Rút đơn); W02 hàng nút theo ma trận ở khối đầu màn: Bổ sung (khóa khi Tòa chưa yêu cầu, có dòng lý do), Rút đơn; Bổ sung mở đúng Sửa đơn kháng cáo (kcs1, trước mở nhầm sd1); W03 hộp "Nộp thêm bản sửa đổi, bổ sung đơn?"; W04 khối đầu màn theo tình trạng (quá hạn cần giải trình, nộp tạm ứng án phí phúc thẩm, đang lưu tạm, chờ ký số, đã đến hệ thống) có nút X đóng; W05 tiến trình Đã gửi đơn → Đang xử lý đơn → Đã xử lý đơn; W06 nút Tải về tài liệu đính kèm; W07 văn bản của đương sự khác ghi "Không có trong Hộp thư của bạn"; W08 Đơn phát sinh: đã gửi bấm xem đơn, nháp Tiếp tục soạn mở đúng trình tự (kcs1, kqh1); W09 không tìm thấy đơn kháng cáo, lỗi tải có Mã lỗi. Thẻ kháng cáo ở danh sách mở đúng trạng thái (appealSua, appealQuaHan, appealTamUng). DtViec thêm o.note, o.dong. 18 màn mới.
- 13/11/2026 (v353): Quản lý đơn nhóm 4 – Giám đốc thẩm, tái thẩm theo so sánh web /quan-ly-don (develop @ ae854d37), người dùng duyệt demo. W01 khối "Đơn đang lưu tạm" + Tiếp tục soạn; W02 đơn tái thẩm riêng (gdtTt; nhãn "Đơn tái thẩm", Ngày biết căn cứ · đã quá hạn N ngày, khối Cách biết được căn cứ chỉ ở đơn tái thẩm; danh sách mở đúng màn); W03 khối Biên nhận tiếp nhận điện tử có nút Xem; W04 văn bản tống đạt có nút Xem tại dòng, văn bản người khác ghi "Không có trong Hộp thư của bạn"; W05 hộp "Nộp thêm bản sửa đổi, bổ sung đơn?"; W06 nút khóa có dòng lý do; W07 nút Nộp tiền + Đề nghị miễn, giảm án phí; W08 Danh sách đơn: nháp Tiếp tục soạn mở đúng trình tự; W09 không tìm thấy / lỗi tải; W10, W11 ô cam đoan bắt buộc ở Rút đơn, Sửa đổi bổ sung; W12 sửa đổi bước 1 banner hạn (Còn N ngày / ≤3 ngày đỏ / Quá hạn / Vô thời hạn) – bỏ M02 thẻ "Thông báo của Tòa án"; W13 tệp bắt buộc tên + loại tài liệu; W14 rút đơn bị chặn khi đã có kết quả; W15 nạp lại bản nháp rút đơn có thông báo. 13 màn mới.
- 13/11/2026 (v354): Quản lý đơn nhóm 1 theo chuẩn Soạn đơn (người dùng duyệt demo; luồng giữ theo web). Trình tự "Bổ sung, sửa đổi hồ sơ" giữ tiêu đề tên chức năng, đầu mỗi bước có thẻ loại đơn + mã, tên đơn (KnTT); bước 2 Tài liệu dùng khối bước 5 Soạn đơn (TaiLieuCard: dòng tệp ✓ tên, tệp · loại, nút sửa; 2 ô Tải lên / Kho dữ liệu); bước 4 Xem lại gồm khối con gập/mở có nút sửa về đúng bước (RvKhoi) + khối Ký số, Tài liệu đính kèm kiểu bước 7 + cam đoan; màn đã gửi kiểu "Đã gửi đơn thành công" (Mã tiếp nhận, Đơn liên quan, Thời điểm gửi, Trạng thái). Hộp "Đơn này đã được bổ sung hồ sơ" và các hộp xác nhận nộp thêm (W05) dùng kiểu hộp thoại có hình của Soạn đơn (SdDlg). Khối "Tòa án yêu cầu bổ sung tài liệu" ở tab Tài liệu chứng cứ dùng khối bước 5 (nhãn hạn, nội dung yêu cầu, dòng tệp, 2 ô tải lên, Lưu khi đã chọn tệp; quá hạn ẩn tải lên).
- 13/11/2026 (v355): Quản lý đơn nhóm 2–6 theo chuẩn Soạn đơn (người dùng duyệt demo từng nhóm; luồng, nội dung giữ theo web) và bỏ khối thẻ loại đơn + mã, tên đơn ở đầu bước cho mọi trình tự đã đổi, kể cả nhóm 1. Các trình tự Bổ sung hồ sơ, Rút đơn, Thay đổi/bổ sung yêu cầu, Khiếu nại trả lại đơn (phản tố, yêu cầu độc lập); Thay đổi, rút kháng cáo, Sửa đơn kháng cáo, Kháng cáo quá hạn; Rút đơn và Sửa đổi, bổ sung đơn GĐT/TT; Miễn giảm, Rút đơn, Sửa đơn, Thay đổi/rút yêu cầu, BPKCTT dùng khung chung: tiêu đề giữ tên chức năng; bước Tài liệu kiểu bước 5 (TaiLieuCard, câu lỗi dưới khối); bước Xem lại & ký gửi gồm khối con gập/mở có nút sửa về đúng bước (SdBlk, nhóm 2 chia theo tên bước của web), khối Ký số kiểu bước 7, khối Tài liệu đính kèm riêng, cam đoan; màn đã gửi kiểu "Đã gửi đơn thành công" (giá trị đầu đỏ, Trạng thái dạng nhãn); hộp xác nhận ở chi tiết đơn dùng SdDlg. Nhóm 5 bổ sung W01–W17 (đã nộp miễn giảm, khóa sửa sau ký, hạn tạm ứng, tệp bắt buộc tên + loại, chặn rút đơn, biện pháp khác, đơn gốc là tệp, quá hạn/không quy định hạn, chặn thay đổi khi đã thụ lý/chưa tiếp nhận, bảng nhập, biểu mẫu điện tử). Nhóm 6 "Đề nghị xem xét lại quyết định công nhận" thành trình tự 4 bước W01–W08 (chọn QĐ, hạn 15 ngày, bất khả kháng, chi tiết QĐ, căn cứ chọn 1, trình bày ≥30 ký tự, ≥1 tài liệu, nháp, cam đoan, màn đã gửi); bỏ M03 (chọn nhiều căn cứ) và M04 (màn chưa có quyết định – gỡ hgReviewNoQd).
- 13/11/2026 (v356): Khối đầu "Chi tiết hồ sơ" khiếu nại, tố cáo (tly-head: thẻ loại, mã, trạng thái, tên hồ sơ, ngày gửi) rộng 100% như các khối bên dưới (bỏ lề 16px, bo góc, bóng; viền dưới). Tiến trình (Timeline) ở mọi nơi: vòng biểu tượng 26px → 20px (hình bên trong 14px → 12px), tên bước 16px → 14px (dòng 20px), đường nối căn lại theo vòng mới.
- 13/11/2026 (v357): Soạn đơn khiếu nại, tố cáo, kiến nghị theo chuẩn Soạn đơn – Nộp đơn khởi kiện (người dùng duyệt demo, giữ thứ tự khối, tab). Tiêu đề trình tự là tên thủ tục như tiêu đề trang của web (khc/ktc/kpa: tên thủ tục; trong vụ án: "Quyết định tố tụng trong vụ án của tôi", "Khiếu nại lần hai quyết định tố tụng", "Hành vi của người tiến hành tố tụng", "Tố cáo hành vi vi phạm pháp luật"); bỏ khối thẻ loại đơn + tên thủ tục ở đầu bước. Bước Xem lại của khc/ktc/kpa (bước 5) và kqd/khv/ktv kể cả lần hai, không gắn vụ án (bước 4) chia khối con gập/mở theo bước, có nút sửa về đúng bước ("Loại đơn" nằm trong khối Người gửi đơn). Khiếu nại lần hai, Tố cáo tiếp, Cho ý kiến dự thảo kết luận giữ 1 màn như web, khối tải tài liệu kiểu bước 5; thêm màn đã gửi theo thẻ kết quả của web (Mã hồ sơ mới, Hồ sơ gốc, nút Xem hồ sơ) – knSecondOk, knSecondTtOk, knNextOk, knOpinionOk. Rút đơn khiếu nại, tố cáo dùng thanh bước chuẩn (Lý do rút · Xác nhận & gửi). Khiếu nại việc trả lại đơn: "Thủ tục bạn đã chọn" dạng khối thường, bước 3 tài liệu kiểu bước 5, bước 4 khối con có nút sửa + khối ký tên "Xem lại & ký số" (tên bước web) + Tài liệu đính kèm riêng, màn đã gửi kiểu chuẩn. Chi tiết đơn – khối "Khiếu nại văn bản, thông báo tố tụng" có nhãn hạn (Hạn khiếu nại / Đã hết thời hiệu khiếu nại), nút rộng hết khối. Màn Chọn thủ tục giữ nguyên (đã cùng thành phần bước 1 Loại đơn).
- 13/11/2026 (v358): Hộp thư tống đạt bổ sung theo web (hop-thu/index.tsx, portal-layout.tsx; người dùng duyệt demo). (1) Nút hành động chưa có đường dẫn vô hiệu kèm lý do "Chức năng đang được cập nhật"; nút đã có màn trong prototype được gắn màn (Nộp đơn kháng cáo → kc1, Nộp ý kiến về kháng cáo → ykc1, Trả lời lựa chọn hòa giải → hgReply), "Chọn hòa giải viên" giữ làm mẫu chưa có đường dẫn ("Gửi ý kiến, phản hồi" chưa có màn tương ứng). (2) Nút bị khóa: lý do lấy từ hệ thống (lyDoKhoa, ghi [ ]), không có thì "Bạn chưa thể thực hiện thao tác này."; bỏ câu ghi cứng "Văn bản này đã được thay thế…". Lý do hiện dòng chữ nhỏ có ổ khóa dưới nút (app không có chú thích khi rê chuột); các nút cùng lý do thì hiện một dòng dưới nhóm nút. Màn mới mailDetailChuaLink, mailDetailKhoa. (3) Bộ lọc hộp thư: số đếm cạnh cả Tất cả / Chưa đọc / Đã đọc (luôn hiện, kể cả 0). (4) Thanh điều hướng: huy hiệu đỏ số văn bản chưa đọc trên mục Hộp thư, ẩn khi bằng 0, quá 99 hiện 99+.
- 13/11/2026 (v359): Nghĩa vụ tài chính – thẻ khoản (Phải nộp; Đã nộp, được miễn) đồng nhất với thẻ danh sách chuẩn (Danh sách đơn, Khiếu nại — Tố cáo, Trích lục bản sao; người dùng duyệt demo): nhãn các dòng có dấu hai chấm; ghi chú trong thẻ (sắp/quá hạn, được giảm, chưa ghi số tiền) đổi từ khung cảnh báo lớn thành dòng gọn kiểu kn-ban, giữ màu theo mức độ (đỏ nhạt / vàng nhạt / xám); "Chưa xác định" ở Số tiền cỡ chữ thường, màu xám. Hàng mã biên lai + nút "Tải biên lai PDF" của thẻ Đã nộp giữ nguyên.
- 13/11/2026 (v360): Theo dõi vụ án, vụ việc – mũi tên cuối mọi dòng đồng nhất ">" (dòng "Danh sách đơn và tiến trình" trước đây là mũi tên xuống); dòng này vẫn mở danh sách loại đơn tại chỗ, khi mở mũi tên ">" xoay xuống 90°.
- 13/11/2026 (v361): Cấp trích lục, bản sao – bước 1 "Chọn bản án / quyết định": lựa chọn nguồn "Từ vụ án của tôi / Nhập thông tin bản án" đổi từ tab gạch chân sang ô chọn 2 nửa (SegmentedControl, lớp sk-seg) như Đề nghị giám đốc thẩm/tái thẩm bước 1 (người dùng chọn PA A trong 3 phương án: A ô chọn 2 nửa, B nút chip, C thẻ lựa chọn).
- 13/11/2026 (v362): Rà soát tên bước trên thanh tiến trình của 50 trình tự nộp đơn với nhãn bước của web (develop ae854d37). 49 trình tự đã trùng web; sửa "Giao nộp tài liệu, chứng cứ" bước 3 "Xem lại và ký số" → "Xem lại & ký số" (giao-nop-chung-cu/index.tsx:23-25). Còn chờ người dùng: Nộp đơn khởi kiện bước 2–3 trên web lấy tên theo cấu hình thủ tục (field-defs.ts:319-322), nhãn tĩnh khởi kiện vụ án là "Người bị khởi kiện" trong khi prototype ghi "Người bị kiện".
- 13/11/2026 (v363): Nộp đơn khởi kiện – bước 3 trên thanh tiến trình đổi "Người bị kiện" → "Người bị khởi kiện" theo nhãn tĩnh của web cho Khởi kiện vụ án (nop-don-khoi-kien/field-defs.ts:363-364; web lấy tên bước 2–3 theo cấu hình thủ tục, cấu hình trống thì dùng nhãn tĩnh). Bước 2 giữ "Người khởi kiện"; prototype chỉ có mẫu luồng Khởi kiện vụ án nên chưa có biến thể "Người yêu cầu / Người bị yêu cầu".
- 13/11/2026 (v364): Nghĩa vụ tài chính – tab "Đã nộp, được miễn": bỏ dòng "Tổng đã nộp: …" phía trên danh sách thẻ.
- 13/11/2026 (v365): Nghĩa vụ tài chính – tab "Phải nộp": bỏ dòng ghi chú cuối danh sách "Sau khi nộp trên Cổng Dịch vụ công quốc gia, Tòa án thường xác nhận trong 03 ngày làm việc; khi đó khoản tự chuyển "Đã nộp" và có biên lai."
- 13/11/2026 (v366): Nghĩa vụ tài chính – bỏ số quyết định miễn, giảm tự đặt, sai ký hiệu ("Quyết định số 05/2026/QĐ-MGTƯAP", "… 06/2026/QĐ-MGTƯAP"; không có trong mã web, tài liệu hay git, có từ bản v307 trở về trước). Thay bằng "[Lý do miễn, giảm]" theo trường lyDoMienGiam của web (nghia-vu-tai-chinh/danh-sach.tsx:45, chi-tiet.tsx:76, 94): thẻ Phải nộp "Được giảm theo [Lý do miễn, giảm].", Chi tiết khoản được giảm "… theo [Lý do miễn, giảm].", Chi tiết khoản được miễn "Theo [Lý do miễn, giảm]. Không phải nộp."
- 13/11/2026 (v367): Thay số hiệu văn bản mẫu không có nguồn trên web bằng ngoặc vuông theo loại văn bản (người dùng duyệt sau rà soát, xem tai-lieu/ra-soat-so-hieu-van-ban-2026-11-13.md, nhóm 4): 57 số hiệu dùng 35 ký hiệu không có trên web (TB-TA, TB-HG, GTT, QĐXXST-DS, QĐST-DS, HNGĐ-ST, HC-ST, QĐ-HPT, QĐ-CCTLCC…), 106 chỗ, kể cả dạng tên tệp (số-năm-ký hiệu) → [Số thông báo] / [Số quyết định] / [Số giấy triệu tập] / [Số giấy mời] / [Số biên bản] / [Số giấy xác nhận] / [Số bản án] / [Số thụ lý] / [Số văn bản]; "Nghị định 154/2026/NĐ-CP" (không có trên web, API) → [Nghị định hướng dẫn]. Giữ nguyên số hiệu pháp luật trùng web, số hiệu trùng web và số hiệu có ký hiệu trên web. Khóa danh sách Hộp thư và tab Văn bản tống đạt thêm phần phân biệt để không trùng khi nhiều văn bản cùng ngoặc vuông.
- 13/11/2026 (v368): Khiếu nại — Tố cáo (danh sách) bổ sung theo web /khieu-nai-to-cao (develop ae854d37; người dùng duyệt từng mục). Tab hành chính: khối "Đơn chưa lưu" (bước x/5, Tiếp tục khai / Tiếp tục gửi đơn – W1), thẻ đơn đang soạn trên máy chủ (W2), 4 ô thống kê (W3), chip 10 nhóm trạng thái có số đếm, chỉ hiện nhóm có hồ sơ (W4), ô tìm "Tìm mã đơn, tiêu đề đơn,…" + "Không tìm thấy hồ sơ phù hợp" (W5), thẻ theo web: nhãn loại đơn có màu, "Bảo vệ người tố cáo", Tòa án tiếp nhận / Ngày gửi, nhãn hạn [Nhãn hạn] đỏ/xanh, bỏ dòng "Người gửi" (W6, M1), câu rỗng "Không có hồ sơ nào trong mục này" (W14, M3). Cả 2 tab: đang tải / lỗi tải + Thử lại (W7). Tab tố tụng: chip "Đang gửi" khi có, "Gửi lỗi" chỉ hiện khi có (W8, L2); bỏ Sắp xếp (M4); bộ lọc theo web – nút "Bộ lọc" có số điều kiện, chip loại việc có số đếm, Ngày gửi Từ/Đến báo lỗi và khóa Áp dụng, Xóa bộ lọc / Hủy / Áp dụng (W9); nút "Theo dõi thời hạn" dạng dòng gọn (W10); thẻ thêm Mã đơn tại Tòa án, Loại/Tên tống đạt · cấp xét xử, Yêu cầu, Người làm đơn, Ngày gửi, Tòa án tiếp nhận, Thời hạn giải quyết (W11); bỏ nút "Xem Lịch" (M2); nút lần hai theo web "Khiếu nại lần hai · còn n ngày" / "Tố cáo lần hai", khóa kèm lý do, liên kết "Đã gửi … lần hai" (W12, L1); thẻ nháp "Lưu lúc…", nháp lần hai có hạn lần hai hoặc lý do chặn và khóa Tiếp tục soạn (W13). 14 màn trạng thái mới complaintsNhap … complaintsTtNhapL2Het.
- 13/11/2026 (v369): Khiếu nại — Tố cáo – bỏ khối 4 ô thống kê (Tổng hồ sơ / Đang xử lý / Đã có kết quả / Quá hạn xử lý) ở cả tab hành chính và tab tố tụng (ở tab tố tụng các ô này trước dùng để lọc theo tiến độ, nay bỏ cùng).
- 13/11/2026 (v370): Khiếu nại — Tố cáo, tab tố tụng – thẻ hồ sơ chỉ giữ Mã hồ sơ, Thủ tục, Loại, Vụ án liên quan (hoặc đơn liên quan), Người làm đơn, Ngày gửi, Tòa án tiếp nhận; bỏ Mã QLA, Hồ sơ lần đầu, Mã đơn tại Tòa án, Loại tống đạt, Tên tống đạt, Yêu cầu, Thời hạn giải quyết.
- 13/11/2026 (v371): Khiếu nại — Tố cáo, tab tố tụng – thẻ hồ sơ bỏ dòng "Loại"; còn Mã hồ sơ, Thủ tục, Vụ án liên quan (hoặc đơn liên quan), Người làm đơn, Ngày gửi, Tòa án tiếp nhận.
- 13/11/2026 (v372): Khiếu nại, tố cáo – Chọn thủ tục: bỏ ô chọn "— Chọn thủ tục —" và bảng từ đáy; sau khi chọn nhóm, danh sách thủ tục hiện thẳng dưới "Thủ tục" dạng thẻ viền có ô tròn chọn (thẻ đang chọn viền đỏ nền đỏ nhạt), dòng "n thủ tục", ô tìm khi trên 6 thủ tục (người dùng chọn PA C trong 3 phương án: A thẻ trong bảng, B dòng gọn trong bảng, C trên màn). Khối chi tiết thủ tục giữ dưới danh sách khi đã chọn.
- 13/11/2026 (v373): Hủy thay đổi v372 (PA C) theo yêu cầu người dùng; Khiếu nại, tố cáo – Chọn thủ tục dùng PA A: giữ ô chọn "— Chọn thủ tục —" mở bảng từ đáy, trong bảng có ô tìm (trên 6 thủ tục), dòng "tên nhóm · n thủ tục", mỗi thủ tục là thẻ viền có ô tròn chọn (thẻ đang chọn viền đỏ nền đỏ nhạt). Khối chi tiết thủ tục giữ như cũ.
- 13/11/2026 (v374): Khiếu nại, tố cáo – Chọn thủ tục, bảng "Chọn thủ tục": bỏ ô tròn chọn trên thẻ; chạm thẻ chỉ đánh dấu (viền đỏ nền đỏ nhạt), bảng không tự đóng; thêm nút "Áp dụng" ở chân bảng (khóa khi chưa đánh dấu thủ tục nào), bấm mới chọn thủ tục và đóng bảng.
- 16/11/2026 (v375): Chi tiết đơn – khối "Nội dung yêu cầu" bỏ dòng "Cách nhập nội dung" (cả "Nhập thông tin" và "Tải đơn có sẵn"); ô chọn "Cách nhập nội dung" ở bước soạn đơn giữ nguyên.
- 16/11/2026 (v376): Khối hành động ở đầu màn chi tiết (chi tiết đơn, hòa giải, kháng cáo, phản tố/yêu cầu độc lập, giám đốc thẩm… – 61 màn): mỗi hành động một thẻ (người dùng chọn PA B trong 4 phương án, các thẻ cùng kiểu thẻ đầu: nền vàng, nút chính). Mỗi thẻ: nội dung yêu cầu + hạn bên trái, nút hành động bên phải (tối đa 2 dòng chữ); mức gấp thể hiện ở màu dòng hạn (vàng còn hạn, đỏ quá hạn, xám "Không giới hạn thời hạn"). Bỏ nút mũi tên xuống và bảng chọn từ đáy. Hạn theo web: mỗi hành động có hạn riêng theo ma trận tống đạt – hành động (hanhDongMaTran[].han / ngayHan; null = không giới hạn thời hạn); hạn chưa có trong dữ liệu mẫu để ngoặc vuông: [Hạn đề nghị miễn, giảm], [Hạn khiếu nại], [Hạn đề nghị thay đổi], [Hạn thực hiện]. (Lần áp dụng đầu nền trắng đã gỡ trước khi demo.)
- 16/11/2026 (v377): Thẻ đơn ở tab Danh sách đơn của Chi tiết đơn (và tab đơn phát sinh dùng chung thẻ): dòng chữ "Xem đơn" thay bằng dòng tệp đơn (người dùng chọn PA A trong 3 phương án): ô xám có nhãn PDF, tên tệp đơn, "Bản đơn đã ký số", biểu tượng mắt; chạm mở màn xem tệp. Đơn nháp không có dòng này.
- 16/11/2026 (v378): Chi tiết đơn, tab Tài liệu chứng cứ – khối "Tòa án yêu cầu bổ sung tài liệu" rộng 100%, bỏ lề hai bên và bo góc, thẳng hàng với các khối ngày bên dưới (nội dung trong khối giữ nguyên). (Lần hiểu trước – 2 ô tải lên rộng 100% – đã hoàn tác.)
- 16/11/2026 (v379): Danh sách đơn và tiến trình – thay dữ liệu thẻ đơn: mỗi đơn 1 việc cần làm (thẻ đầu 2: Sửa đổi, bổ sung đơn khởi kiện + Bổ sung), đủ các hành động có đường dẫn trong DM_HANHDONG trừ "Xem đơn" (trùng bấm thẻ) – 54 thẻ (Đơn khởi kiện 43, việc dân sự 4, kháng cáo 5, GĐT 1, phản tố 1) + giữ thẻ phá sản. Trạng thái, tình trạng đơn, tình trạng vụ án đúng với hành động (DM-03 cho hành động ma trận; DM_TINHTRANG_HANHDONG/DM_TINHTRANG cho hành động khác; ACTION_132, ACTION_133, Xem vụ án, Xem kết quả là suy ra). Hạn mẫu đủ 3 trường hợp với màu thẻ việc: còn hạn (xanh), sắp hết hạn (vàng), quá hạn (đỏ, việc nộp tiền quá hạn bị khóa); việc ngoài ma trận "Không có thời hạn". Giữ thẻ Ký số (Chờ ký số) và Tiếp tục soạn (Chưa gửi). Thêm màn appTabVb (Chi tiết đơn – tab Văn bản tống đạt) làm đích "Xem kết quả". Bảng đối chiếu: prototype-src/shots/viec-can-lam/bang-trang-thai.md.
- 16/11/2026 (v380): Sửa đổi, bổ sung đơn khởi kiện – bước 2: khối "Đơn đã nộp" mở sẵn (trước thu gọn ở cách nhập Tải đơn có sẵn).
- 16/11/2026 (v381): Khối "Tài liệu bổ sung / Tài liệu kèm theo / Tài liệu chứng minh" ở bước tài liệu của các luồng sửa đổi, bổ sung (22 màn: sửa đổi đơn khởi kiện, kháng cáo, trình bày quá hạn, phản tố, yêu cầu độc lập, miễn giảm án phí, thay đổi yêu cầu, BPKCTT, giám đốc thẩm, tái thẩm, hòa giải…) và khối thông tin khi đã ký số (3 màn mg1Ky, bp2Ky, tr2Ky) rộng 100%, bỏ lề và bo góc như các khối khác. Rà 689 màn: các khối thẻ còn lại đã rộng 100%; thẻ con trong khối lớn (Đánh giá Cổng, Phản hồi tham dự phiên) giữ nguyên.
- 16/11/2026 (v382): Cung cấp tài liệu, chứng cứ theo yêu cầu của Tòa án – bước 1: bỏ khối ghi chú "Trong thời hạn 15 ngày" cuối màn.
- 16/11/2026 (v383): Khối tải tệp (FileUpload) – ô "Tải lên tệp mới" đổi viền từ màu đậm sang màu viền thẻ tệp (var(--border)); giữ nguyên bố cục và thông tin (Cung cấp tài liệu, chứng cứ bước 2 và các màn dùng khối này – 5 màn).
- 16/11/2026 (v384): Thống nhất khối tải tệp – 11 màn dùng khối FileUpload (kiểu khung tải trống: kc4, ykc3, bpt3, bph3, pyk3, yyk3; kiểu danh sách + hàng tải lên: cc2, px5, yx5, gx4, tx4) chuyển sang kiểu chung: dòng định dạng + "n / 10 tệp", thẻ tệp (dấu tích, tên tệp, loại/dung lượng, nút sửa), ô nét đứt "Tải lên …" (giữ nhãn cũ) và "Từ kho dữ liệu cá nhân". Không có ô Kho ở Cung cấp tài liệu, chứng cứ, Thay đổi BPKCTT, Hủy bỏ BPKCTT (web không cho chọn từ kho). Giữ khối Thử ký tệp. Danh sách rà soát: tai-lieu/ra-soat-tai-len-tai-lieu-2026-11-16.md.
- 16/11/2026 (v385): Nộp đơn khởi kiện – bước 2, khối "Danh sách người đồng khởi kiện": nút đổi tên "Thêm người khởi kiện" → "Thêm đồng khởi kiện" (khối "Danh sách người khởi kiện" giữ "Thêm người khởi kiện").
- 16/11/2026 (v386): Danh sách người (người khởi kiện, người đồng khởi kiện, người bị kiện, người có quyền lợi nghĩa vụ liên quan, người làm chứng): chỉ có 1 người thì không hiện số thứ tự (VD "Người khởi kiện", "Người bị kiện"); từ người thứ 2 mới đánh số 1, 2… Người khởi kiện đầu tiên theo loại tài khoản (cá nhân/tổ chức), bỏ ô chọn "Cá nhân / Tổ chức"; người thứ 2 trở đi mới chọn loại.
- 16/11/2026 (v387): Trả lời lựa chọn hòa giải / đối thoại (hgReply, hgReplyNo, hgReplyView, hgReplyDt): không để trường thông tin trên nền – dòng "Phiếu ý kiến…" + 2 thẻ lựa chọn gom vào khối trắng "Lựa chọn hòa giải" (đối thoại: "Lựa chọn đối thoại"); ô "Lý do không đồng ý" + "Ghi chú (nếu có)" gom vào khối "Lý do và ghi chú" (đồng ý: khối "Ghi chú").
- 16/11/2026 (v388): Quy tắc nền – chữ cố định (tiêu đề, lời dẫn, ghi chú, tiêu đề nhóm, số đếm) được để trên nền; trường thông tin (ô nhập, ô chọn, ô chọn dạng thẻ, sao đánh giá, ô cam kết, dữ liệu nhãn – giá trị) đặt trong khối trắng, các trường liền nhau nối thành một khối. Áp dụng 74 màn có trường nằm trên nền (màn kết quả – bảng mã/trạng thái 40, trường nhập ngoài khối 21, ô tìm ở Lịch 8, chọn loại đơn/nhóm thủ tục 5) + 7 màn dòng lỗi dưới khối tài liệu. Quét lại 689 màn: không còn trường thông tin trên nền. Danh sách: tai-lieu/ra-soat-chu-tren-nen-2026-11-16.md.
- 16/11/2026 (v389): Cung cấp tài liệu, chứng cứ – bước 1: bỏ dòng hạn đầu màn "Hạn 15/11/2026 · còn 11 ngày." (hạn vẫn hiện ở dòng "Hạn cung cấp" trong khối "Yêu cầu của Tòa án").
- 16/11/2026 (v390): Cung cấp tài liệu, chứng cứ – bước 2: khối "Tài liệu, chứng cứ cung cấp" trả về kiểu khối tải tệp cũ theo ảnh người dùng (dòng "1 / 10 tệp", thẻ tệp có nhãn PDF, hàng "Tải lên tệp mới" có nút tròn "+", viền nhạt như v383); các màn khác giữ kiểu v384.
- 16/11/2026 (v391): Khối tải tệp ở màn không có lấy từ Kho dữ liệu cá nhân – Thay đổi BPKCTT, Hủy bỏ BPKCTT (bước 3) – theo kiểu màn Cung cấp tài liệu, chứng cứ: dòng số tệp (khi có tệp), thẻ tệp có nhãn PDF, hàng "Tải lên tệp mới" có nút tròn "+". 8 màn có Kho giữ kiểu v384.
- 16/11/2026 (v392): Hủy bỏ BPKCTT – bước 2: "Căn cứ đề nghị hủy bỏ" đổi từ danh sách thẻ chọn sang ô chọn mở bảng từ đáy "Chọn căn cứ đề nghị hủy bỏ" (8 căn cứ Điểm a–h); bỏ lời dẫn "Chọn căn cứ đề nghị hủy bỏ biện pháp khẩn cấp tạm thời."; bỏ ghi chú "Sau khi gửi".
- 16/11/2026 (v393): Hủy bỏ BPKCTT – bước 2: gộp "Căn cứ đề nghị hủy bỏ" và "Trình bày căn cứ hủy bỏ" vào một khối trắng rộng hết màn, bỏ tiêu đề khối và nút thu gọn (nhãn trường giữ nguyên).
- 16/11/2026 (v394): Văn bản tống đạt (9 màn) – các khối thông tin (tiêu đề văn bản, yêu cầu/việc cần làm, tài liệu đính kèm, ký số – tống đạt) rộng 100%, bỏ lề và bo góc như khối ở Chi tiết đơn (v378/v381).
- 16/11/2026 (v395): Văn bản phát sinh đơn yêu cầu phá sản, phục hồi (web /quan-ly-don/$id/phps, UC-115 ND-03..06): thanh dưới "Tạo văn bản" ở tab Thông tin chung của Chi tiết vụ việc → bảng chọn từ đáy nhóm "Quản lý đơn yêu cầu đã nộp" (mục chưa gửi được hiện mờ kèm lý do); 4 luồng Sửa đổi, bổ sung đơn · Đề nghị xem xét lại việc trả lại đơn · Rút đơn yêu cầu mở thủ tục phá sản · Rút đơn yêu cầu áp dụng thủ tục phục hồi, mỗi luồng 4 bước (Người gửi · Nội dung · Tài liệu · Xem lại & ký gửi) + màn đã gửi (20 màn mới).
- 16/11/2026 (v396): Quản lý đơn – bổ sung màn còn thiếu theo web: Chi tiết đơn yêu cầu phá sản, phục hồi (5 tab như Chi tiết đơn; thẻ đơn phá sản, "Đơn gốc của bạn" và thẻ đơn ở chi tiết vụ việc mở màn này), dòng nháp văn bản phát sinh ở tab Danh sách đơn (mở lại form ND-03), form PHPS: cảnh báo "Chưa gửi được", màn "Không mở được văn bản" và "Không tìm thấy đơn" (5 màn mới).
- 16/11/2026 (v397): Vụ án – bổ sung màn còn thiếu theo web: Đơn yêu cầu, đề nghị khác trong tố tụng (/don-yeu-cau-khac; 11 loại, 2 loại "Đang xây dựng" hiện mờ; bước 2 riêng cho 8 loại; bước "Chi phí tố tụng" cho giám định, định giá; xem đơn đã gửi), lối vào từ "Tạo đơn liên quan" (Đề nghị về chi phí tố tụng, Đơn yêu cầu khác) và 3 nút nhanh ở Các bên đương sự; 3 luồng ý kiến về yêu cầu trong đơn khởi kiện của đương sự khác (ACTION_029/030/031) + mục trong "Nộp ý kiến tố tụng" (33 màn mới). Không thêm "In / xuất hồ sơ" (người dùng chốt không cần).
- 16/11/2026 (v398): Chi tiết hồ sơ khiếu nại, tố cáo – bỏ nút "Về danh sách" ở thanh dưới (còn "Rút đơn"; hồ sơ đã rút không còn thanh dưới).
- 16/11/2026 (v399): Chi tiết hồ sơ khiếu nại, tố cáo – bỏ khối/tiêu đề "Hành động tiếp theo" và thanh dưới; các nút (kể cả Rút đơn) nằm trong khối đầu màn, hiển thị theo web (chi-tiet.tsx): tố cáo chưa rút → Cho ý kiến dự thảo kết luận · Tố cáo tiếp · Rút đơn; khiếu nại chưa rút → Khiếu nại lần hai · Rút đơn; kiến nghị, phản ánh và hồ sơ đã rút không có nút; không phụ thuộc nhóm trạng thái. Thêm 8 màn mẫu theo nhóm trạng thái + kiến nghị, phản ánh.
- 17/11/2026 (v400): Khiếu nại quyết định tố tụng (web /khieu-nai-to-cao/nop-don-trong-vu-an?kind=qd) – bước 1 gọn, thứ tự như web: Thủ tục bạn đã chọn (Gửi tới, Thời hiệu đổi theo văn bản) → ô chọn đơn/vụ án mở bảng từ đáy (dòng đã nộp bị khóa) → thẻ văn bản (Mẫu, số, ngày nhận, hạn cuối, Thủ tục, nhãn hạn – tô vàng khi còn ≤2 ngày) → 3 nhóm văn bản không chọn được, thu gọn → khối cảnh báo sắp hết thời hiệu; khiếu nại việc trả lại đơn gộp vào luồng (kqd1Don → kvaOkDon); tài liệu tự đính kèm có nút xem tệp; lỗi tải danh sách, không mở được bản nháp. ChonThe thêm d2, tone.
- 17/11/2026 (v401): Khiếu nại quyết định tố tụng – khối "Thủ tục bạn đã chọn" theo phương án B: tiêu đề và nút Đổi thủ tục cùng hàng; dòng có biểu tượng, nhãn trên giá trị dưới; Gửi tới tách Tòa án (đậm) và cơ quan giải quyết (dòng phụ); thứ tự Gửi tới, Thời hiệu như web; cùng bề ngang với khối biểu mẫu.
- 17/11/2026 (v402): Khiếu nại quyết định tố tụng – bảng chọn đơn hoặc vụ án theo phương án A, bỏ nút tròn: mỗi mục là thẻ chọn (ChonThe) – dòng đậm mã — tên, dòng loại · vai trò · Tòa án, nhãn xanh số văn bản còn hạn; mục đang chọn viền đỏ nền đỏ nhạt; đơn/vụ án đã nộp đơn khiếu nại hiện mờ ở cuối, có ghi chú và nhãn Đã nộp đơn khiếu nại.
- 17/11/2026 (v403): Khiếu nại quyết định tố tụng – "Quyết định, văn bản còn trong thời hiệu khiếu nại" đổi thành ô chọn mở bảng từ đáy "Chọn quyết định, văn bản" (cùng kiểu bảng chọn đơn hoặc vụ án: thẻ chọn không nút tròn, dòng số văn bản còn hạn); dưới ô hiện Mẫu, số, ngày nhận, hạn cuối, Thủ tục và nhãn hạn của văn bản đã chọn; màn kqd1Vb.
- 17/11/2026 (v404): Khiếu nại quyết định tố tụng – bỏ dòng loại · vai trò · Tòa án dưới ô chọn đơn hoặc vụ án.
- 17/11/2026 (v405): Khiếu nại quyết định tố tụng – thẻ văn bản trong bảng "Chọn quyết định, văn bản" tối giản theo phương án C: tên văn bản; một dòng Hạn cuối · Còn N ngày (chữ thường, tô vàng đậm khi còn ≤2 ngày); không nút tròn, không khung nhãn. Mẫu, số, ngày nhận, Thủ tục vẫn hiện dưới ô chọn sau khi chọn.
- 17/11/2026 (v406): Khiếu nại, tố cáo trong vụ án – bỏ 7 thông tin thừa so với web nop-don-trong-vu-an (develop 10167de0): khối Xem lại ở bước 4 Quyết định tố tụng; bản sao văn bản bị khiếu nại trong danh sách tệp ký; dòng Hồ sơ lần đầu ở bước 4 lần hai (hành vi, tố cáo); ghi chú Mở từ Hộp thư tống đạt; dòng Mã lỗi khi lỗi tải danh sách; ghi chú Cần giấy tờ chứng minh tư cách ở bước 2; nhãn, gợi ý, chữ mẫu riêng của ô trở ngại khách quan (dùng chữ mẫu web, tối thiểu 15 ký tự).
- 17/11/2026 (v407): Khiếu nại hành vi, tố cáo trong vụ án – chữ theo web: "Không gắn vụ án" ở dòng đã chọn ghi "Bạn khai Tòa án và số hồ sơ (nếu biết) ở phần bên dưới.", ở dòng trong danh sách ghi câu theo loại đơn; nhãn ô trở ngại khách quan "Có sự kiện bất khả kháng hoặc trở ngại khách quan làm tôi không thể khiếu nại trong thời hiệu".
- 17/11/2026 (v408): Khiếu nại, tố cáo trong vụ án (quyết định tố tụng, hành vi, tố cáo) – bỏ chữ dẫn: lời dẫn khối Nội dung, gợi ý dưới Tóm tắt và Diễn biến, ghi chú "Bạn không cần tự chia loại đơn" (bước 2); mô tả khối Tài liệu, chứng cứ (bước 3); lời dẫn khối Ký số (bước 4).
- 17/11/2026 (v409): Khiếu nại quyết định tố tụng – bước 2: chữ mẫu ô nhập theo cấu trúc "Nhập + tên ô" (Nhập tóm tắt nội dung khiếu nại, Nhập diễn biến, nội dung khiếu nại, Nhập yêu cầu giải quyết khiếu nại); chỉ sửa màn này.
- 17/11/2026 (v410): Khiếu nại quyết định tố tụng, bước 2 – bỏ ghi chú "Thông tin định danh lấy từ VNeID…" ở khối Người khiếu nại & tư cách (Hành vi, Tố cáo giữ nguyên).
- 17/11/2026 (v411): Khiếu nại quyết định tố tụng, bước 1 – bỏ 3 nhóm văn bản không chọn được (Đã nộp đơn khiếu nại, Đã hết thời hiệu khiếu nại, Chưa mở khiếu nại qua Cổng) và màn kqd1Kc.
- 17/11/2026 (v412): Hành vi người tiến hành tố tụng và Tố cáo trong vụ án của tôi – áp theo Quyết định tố tụng: khối Thủ tục bạn đã chọn kiểu PA B (chỉ Gửi tới), Vụ án liên quan thành ô chọn mở bảng từ đáy có tìm kiếm ("Không gắn vụ án" ở cuối; màn khv1Doi, ktv1Doi), bỏ lời dẫn/gợi ý dưới ô và ghi chú Cần chứng cứ ở bước 1, chữ mẫu "Nhập/Chọn + tên ô", bỏ ghi chú VNeID ở bước 2.
- 17/11/2026 (v413): Tố cáo trong vụ án, bước 3 – bỏ khối ghi chú "Đơn tố cáo bắt buộc kèm chứng cứ", thay bằng dòng vàng trong thẻ tài liệu bắt buộc "Bắt buộc ít nhất một tài liệu để gửi đơn"; nút Tải lên thành nút chỉ biểu tượng tải lên, bấm mở bảng từ đáy "Tải lên tài liệu, chứng cứ" (Tải từ thiết bị / Lấy từ kho dữ liệu cá nhân). Các chức năng khác giữ nút Tải lên cũ.
- 17/11/2026 (v414): Khiếu nại — Tố cáo, tab trong tố tụng – thẻ danh sách chỉ còn Mã hồ sơ, Tòa án tiếp nhận, Ngày gửi, Thủ tục (tên đầy đủ: Khiếu nại quyết định/trả lại đơn/hành vi, Tố cáo), Hồ sơ (mã — tên đơn hoặc vụ án); bỏ Người làm đơn. Bản nháp: Mã hồ sơ, Thủ tục, Hồ sơ.
- 17/11/2026 (v415): Khiếu nại — Tố cáo, tab hành chính – thẻ danh sách theo kiểu tab tố tụng, không có dòng Hồ sơ: Mã hồ sơ, Tòa án tiếp nhận, Ngày gửi, Thủ tục (tên thủ tục theo danh mục). Đơn đang soạn: Mã hồ sơ, Thủ tục.
- 17/11/2026 (v416): Khiếu nại — Tố cáo, tab hành chính – bỏ nhãn hạn trên thẻ danh sách.
- 17/11/2026 (v417): Khiếu nại — Tố cáo, tab tố tụng – Bộ lọc hồ sơ theo kiểu Bộ lọc hộp thư: bỏ lời dẫn và nút Xóa bộ lọc; Loại việc là ô chọn (bảng chồng, dòng có số hồ sơ); Ngày gửi là ô chọn khoảng thời gian (Mọi thời gian, 7/30/90 ngày gần nhất, Trong năm nay, Khoảng tùy chọn… → Từ ngày | Đến ngày); chân bảng Nhập lại | Áp dụng.
- 17/11/2026 (v418): Khiếu nại — Tố cáo, tab tố tụng – bỏ nút "Xóa bộ lọc" ở trạng thái "Không có hồ sơ phù hợp".
- 17/11/2026 (v419): Khiếu nại — Tố cáo, tab tố tụng – Bộ lọc hồ sơ trả trường về đúng web (lời dẫn; Loại việc kèm số hồ sơ; Ngày gửi: Từ ngày | Đến ngày luôn hiện), bỏ ô chọn khoảng thời gian của v417; giữ kiểu Bộ lọc hộp thư (Loại việc là ô chọn mở bảng chồng, chân bảng Nhập lại | Áp dụng).
- 17/11/2026 (v420): Khiếu nại — Tố cáo – thẻ danh sách cả 2 tab (hành chính, tố tụng) đổi nhãn "Mã hồ sơ" thành "Mã tiếp nhận".
- 17/11/2026 (v421): Khiếu nại — Tố cáo, tab tố tụng – thẻ danh sách đổi nhãn "Hồ sơ" thành "Hồ sơ bị khiếu nại".
- 17/11/2026 (v422): Khiếu nại — Tố cáo, tab tố tụng – bỏ thanh thời hạn xử lý (Còn/Quá hạn N ngày, Hạn, thanh, Đã gửi x/y ngày) trên thẻ danh sách; chế độ Theo dõi thời hạn giữ nguyên.
- 17/11/2026 (v423): Khiếu nại — Tố cáo, tab tố tụng – thẻ bản nháp bỏ khối "Việc cần làm" (Xóa nháp, Tiếp tục soạn); chạm thẻ vẫn mở lại bản nháp.
- 17/11/2026 (v424): Khiếu nại — Tố cáo, tab tố tụng – thẻ danh sách bỏ dòng "Tòa án đã có văn bản giải quyết", dòng "Bản nháp, chưa tính thời hạn · Lưu lúc …" và dòng "Tòa án đã gửi Quyết định giải quyết khiếu nại · hạn …" dưới nút khiếu nại lần hai (lý do khóa lần hai vẫn giữ).
- 17/11/2026 (v425): Khiếu nại — Tố cáo, tab tố tụng – nút "Khiếu nại (Tố cáo) lần hai" trên thẻ danh sách đổi thành thẻ kiểu Việc cần làm (tên việc · "Hạn xử lý · Còn N ngày", màu theo mức hạn: ≤3 ngày vàng, quá hạn đỏ, còn lại xanh); hết điều kiện: thẻ xám không bấm được, dòng lý do.
- 17/11/2026 (v426): Chi tiết hồ sơ tố tụng (đang xử lý) – bỏ thanh thời hạn xử lý ở đầu tab Nội dung khiếu nại, tố cáo.
- 17/11/2026 (v427): Bộ lọc hồ sơ tố tụng – bỏ lời dẫn "Lọc hồ sơ khiếu nại, tố cáo trong tố tụng của bạn."
- 17/11/2026 (v428): Chi tiết hồ sơ khiếu nại, tố cáo trong tố tụng – sắp xếp thông tin theo web chi-tiet-to-tung.tsx (develop 06e166be): đầu màn (loại việc · mã · trạng thái · tình trạng, tiêu đề, tên thủ tục, khối việc cần làm "Khiếu nại lần hai" kiểu Yêu cầu bổ sung tài liệu, dãy thông tin theo thứ tự web); tab Nội dung (Nội dung khiếu nại, tố cáo: tóm tắt, diễn biến, yêu cầu, quyết định bị khiếu nại · Người gửi đơn · Tài liệu đã nộp có Xem, Tải về); tab Văn bản tống đạt thẻ kiểu Chi tiết đơn (nhãn loại, số, tên, chấm chưa xem, Tòa án · ngày giờ); tab Lịch sử tiến trình giữ như cũ.
- 17/11/2026 (v429): Chi tiết hồ sơ tố tụng – dãy thông tin (Tòa án tiếp nhận … Ngày lập hồ sơ) chuyển từ đầu màn sang tab mới "Thông tin chung", đặt đầu tiên và mở sẵn.
- 17/11/2026 (v430): Chi tiết hồ sơ tố tụng, tab Thông tin chung – trường theo ảnh người dùng gửi: bỏ "Mã hồ sơ trên hệ thống Gtel"; ngày giờ dạng "giờ:phút ngày/tháng/năm"; hồ sơ đang xử lý dùng dữ liệu như ảnh (GIALAP-KN-2026-68007, biểu mẫu 19-DS, Điều 140 BLTTDS, Đã gửi đơn · Tòa án đã nhận đơn, VA-2026-20261002154326, Người khởi kiện).
- 17/11/2026 (v431): Chi tiết hồ sơ tố tụng – tab chỉ có một khối (Thông tin chung, Văn bản tống đạt, Lịch sử tiến trình) bỏ tiêu đề khối và nút thu gọn/mở rộng.
- 17/11/2026 (v432): Hoàn tác v431 theo yêu cầu – các tab Thông tin chung, Văn bản tống đạt, Lịch sử tiến trình của chi tiết hồ sơ tố tụng có lại tiêu đề khối và nút thu gọn/mở rộng.
- 17/11/2026 (v433): Chi tiết hồ sơ tố tụng – gộp tab Thông tin chung vào tab "Nội dung khiếu nại, tố cáo" (khối Thông tin chung đứng đầu, rồi Nội dung khiếu nại, tố cáo · Người gửi đơn · Tài liệu đã nộp); còn 3 tab.
- 17/11/2026 (v434): Chi tiết hồ sơ tố tụng – đầu màn như thẻ danh sách: trạng thái · tình trạng → tiêu đề → Mã tiếp nhận, Tòa án tiếp nhận, Ngày gửi, Thủ tục, Hồ sơ bị khiếu nại (bỏ nhãn loại việc, mã và dòng tên thủ tục cũ); khối Thông tin chung bỏ dòng trùng (Tòa án tiếp nhận, Ngày gửi, Trạng thái tại Tòa án, Tình trạng, Vụ án liên quan/Đơn khởi kiện bị trả lại).
- 17/11/2026 (v435): Chi tiết hồ sơ tố tụng – khối Tài liệu đã nộp dùng thẻ tài liệu như ảnh mẫu: mỗi tài liệu một thẻ viền, tên đậm, dòng "tên tệp · loại", nút xem và tải về.
- 17/11/2026 (v436): Dòng thời gian lịch sử G1 (tab Lịch sử của Chi tiết đơn khởi kiện, danh sách đơn và các màn dùng LsG1) – giờ:phút:giây hiện trên một dòng (giây cùng hàng, cỡ 12), cột giờ rộng 68px.
- 17/11/2026 (v437): Dòng thời gian lịch sử G1 – chọn PA C: giữ tiêu đề nhóm ngày; cột trái giờ:phút:giây đậm, ngày rút gọn dd/mm bên dưới (cột 76px). Áp cho tab Lịch sử Chi tiết đơn khởi kiện và mọi màn dùng LsG1.
- 17/11/2026 (v437): Dòng thời gian lịch sử G1 – phần giây cùng kiểu giờ:phút (in đậm, chữ đen, cỡ 14).
- 17/11/2026 (v438): Dòng thời gian Lịch sử G1 (tab Lịch sử Chi tiết đơn khởi kiện, tiến trình Hòa giải và các màn dùng LsG1) – ngày bên trái đường kẻ, chỉ hiện ở mốc đầu tiên của mỗi ngày; giờ:phút:giây chữ xám, nét thường, bên phải đường kẻ ngay trên tên mốc; bỏ tiêu đề nhóm ngày.
- 17/11/2026 (v439): Dòng thời gian lịch sử G1 – người dùng chốt giữ PA C (giờ:phút:giây đậm, ngày dd/mm bên dưới, giữ tiêu đề nhóm ngày); bỏ kiểu của v437 (giây đậm cùng hàng) và v438 (ngày trái đường kẻ, giờ xám phải) do phiên khác đăng.
- 17/11/2026 (v440): Dòng thời gian lịch sử G1 theo ảnh người dùng – bỏ tiêu đề nhóm ngày; cột trái giờ:phút:giây đậm, ngày dd/mm/yyyy bên dưới (cột 80px). Thay PA C (v437/v439) và kiểu v438 của phiên khác.
- 17/11/2026 (v441): Chuẩn hóa dòng tiến trình theo tab Lịch sử Chi tiết đơn (hàm G1Std: cột trái giờ đậm + ngày, chấm trên đường kẻ, mốc mới nhất chấm đỏ, mốc chưa tới chữ xám) cho 4 màn: Khiếu nại/tố cáo hành chính – Tiến trình giải quyết; Trích lục, bản sao – Diễn biến xử lý; Hồ sơ tố tụng – tab Lịch sử tiến trình; Chi tiết phiên tòa – bảng Lịch sử tố tụng. Không còn màn nào dùng dòng thời gian kiểu cũ (T.Timeline).
- 17/11/2026 (v442): Đầu màn theo kiểu Chi tiết đơn khởi kiện (dòng "mã · Ngày gửi", tiêu đề, nhãn trạng thái dạng thẻ, khối việc cần làm) cho Chi tiết hồ sơ tố tụng (tiêu đề màn đổi thành "Chi tiết khiếu nại"; Tòa án tiếp nhận, Thủ tục, Hồ sơ bị khiếu nại chuyển vào đầu khối Thông tin chung) và Chi tiết khiếu nại, tố cáo hành chính (nhãn trạng thái + loại, dòng Tòa án tiếp nhận, các nút hành động gom vào khối "Việc bạn có thể làm").
- 17/11/2026 (v443): Chi tiết khiếu nại (tố tụng) – đổi vị trí: nhãn trạng thái, tình trạng lên trên tiêu đề; dòng "mã · Ngày gửi" xuống dưới tiêu đề.
- 17/11/2026 (v444): Chi tiết khiếu nại (tố tụng) – chọn PA B: nhãn loại việc (KN Quyết định…) ở đầu dòng mã · Ngày gửi; hồ sơ lần hai có thêm dòng "Khiếu nại lần hai của hồ sơ [mã]" (liên kết mở hồ sơ lần đầu). Thêm màn mẫu complaintTtL2 (hồ sơ khiếu nại lần hai).
- 17/11/2026 (v445): Chi tiết khiếu nại (tố tụng) – tách lại tab "Thông tin chung" (đứng đầu, mở sẵn) khỏi tab "Nội dung khiếu nại, tố cáo" (Nội dung khiếu nại, tố cáo · Người gửi đơn · Tài liệu đã nộp); màn có 4 tab.
- 17/11/2026 (v446): Chi tiết khiếu nại, tố cáo hành chính – tách 2 tab dưới đầu màn: "Nội dung khiếu nại, tố cáo" (Nội dung, Người/đơn vị bị khiếu nại tố cáo, Tài liệu kèm theo, Thông tin xử lý, Thủ tục & căn cứ pháp lý) và "Tiến trình giải quyết"; thêm màn mẫu complaintDetailTt mở sẵn tab Tiến trình.
- 17/11/2026 (v447): Chi tiết khiếu nại, tố cáo hành chính – khối "Tài liệu kèm theo" đổi tên "Tài liệu đã nộp" và tách thành tab riêng ở vị trí 2 (Nội dung khiếu nại, tố cáo · Tài liệu đã nộp · Tiến trình giải quyết).
- 17/11/2026 (v448): Chi tiết khiếu nại, tố cáo hành chính – về 2 tab: "Nội dung khiếu nại, tố cáo" (Nội dung đơn · Tài liệu đã nộp · Người gửi đơn · Người/đơn vị bị khiếu nại, tố cáo · Thông tin xử lý · Thủ tục & căn cứ pháp lý) và "Tiến trình giải quyết" (Văn bản kết quả xử lý, giải quyết · Tiến trình xử lý). Thêm khối Người gửi đơn và Văn bản kết quả (chưa có thì ghi "Chưa có văn bản kết quả xử lý, giải quyết.").
- 17/11/2026 (v449): Chi tiết khiếu nại, tố cáo hành chính theo web khieu-nai-hanh-chinh/chi-tiet.tsx (develop 91297b0b), giữ 2 tab: đầu màn (mã · Gửi ngày, tiêu đề, nhãn trạng thái + loại, Cơ quan tiếp nhận, nút đúng chữ web: Gửi yêu cầu rút đơn, Khiếu nại lần hai, Cho ý kiến về dự thảo kết luận nội dung tố cáo, Gửi đơn tố cáo tiếp); tab 1 Nội dung đơn và đối tượng bị khiếu nại, tố cáo · Tài liệu đã nộp (Xem, Tải về) · Người gửi đơn (có Tư cách, Đề nghị bảo vệ) · [Yêu cầu rút đơn]; tab 2 Văn bản kết quả xử lý, giải quyết · Tiến trình xử lý. Bỏ khối Thông tin xử lý, Thủ tục & căn cứ pháp lý, Yêu cầu giải quyết (web không có).
- 17/11/2026 (v450): Chi tiết khiếu nại, tố cáo hành chính – tiêu đề khối đầu tab 1 rút gọn thành "Nội dung đơn" (bỏ "và đối tượng bị khiếu nại, tố cáo").
- 17/11/2026 (v451): Chi tiết khiếu nại, tố cáo hành chính – khối Người gửi đơn lên đầu tab "Nội dung khiếu nại, tố cáo" (Người gửi đơn · Nội dung đơn · Tài liệu đã nộp · [Yêu cầu rút đơn]).
- 17/11/2026 (v452): Chi tiết khiếu nại, tố cáo hành chính – nút theo trạng thái (dữ liệu demo): Đang giải quyết → Gửi yêu cầu rút đơn; Đã có kết quả → Cho ý kiến về dự thảo kết luận nội dung tố cáo, Gửi đơn tố cáo tiếp; Đơn đang soạn / Gửi không thành công → Sửa đơn, Gửi lại đơn; trạng thái khác không có nút. Thêm màn mẫu complaintDetailLoi (gửi không thành công).
- 17/11/2026 (v453): Rút đơn khiếu nại, tố cáo hành chính theo web rut-don-modal.tsx (develop 91297b0b): một màn – đầu màn (Rút đơn · mã, tiêu đề, tóm tắt), Người yêu cầu rút (chỉ xem; cá nhân 3 dòng, tổ chức 6 dòng), Nội dung rút đơn (Hình thức rút, Lý do rút đơn ≥15 ký tự), Ký số đơn rút bắt buộc (Ký số đơn rút → bảng ký số từ xa; đã ký: Ký lại, Xem đơn đã ký, Tải về), thanh Hủy | Gửi yêu cầu rút với 2 lỗi của web. Bỏ luồng 2 bước, danh sách lý do, ô xác nhận. Thêm màn mẫu withdrawLoi, withdrawOrg; withdrawConfirm = đã ký số.
- 17/11/2026 (v454): Rút đơn khiếu nại, tố cáo hành chính – bỏ khối đầu màn (Rút đơn · mã, tiêu đề, tóm tắt) và khối Người yêu cầu rút; Hình thức rút đổi từ nút chip sang ô chọn tròn (Rút toàn bộ / Rút một phần). Màn còn: Nội dung rút đơn · Ký số đơn rút · Hủy | Gửi yêu cầu rút.
- 17/11/2026 (v455): Rút đơn khiếu nại, tố cáo hành chính – khối ký số theo kiểu khối "Ký số" của soạn đơn khởi kiện (hàm RutKySo): tiêu đề Ký số + nhãn Chưa ký số/Đã ký số, mô tả, dòng tệp Đơn rút (xem; đã ký thêm tải về), dòng người ký (1 · Hoàng Dương · Người yêu cầu rút · nút Ký số / nhãn Đã ký + giờ ký); tổ chức 2 dòng ký; lỗi chưa ký hiện dưới khối.
- 17/11/2026 (v456): Chi tiết khiếu nại, tố cáo hành chính – nút "Cho ý kiến về dự thảo kết luận nội dung tố cáo" mở luồng soạn đơn Kiến nghị, phản ánh (kpa1, như web soan-don?kind=pa1) thay cho màn Cho ý kiến dự thảo cũ (knOpinion).
- 17/11/2026 (v457): Chi tiết khiếu nại, tố cáo hành chính – nút "Gửi đơn tố cáo tiếp" mở luồng soạn đơn Tố cáo (ktc1, như web soan-don?kind=…&maHoSoGoc=…) thay cho màn Tố cáo tiếp cũ (knNext).
- 17/11/2026 (v458): Soạn đơn tố cáo tiếp (web khieu-nai-hanh-chinh/soan-don?kind=…&maHoSoGoc=…) – màn ktc1T…ktc5T: khung "Đơn tố cáo tiếp — hồ sơ gốc …" ở mọi bước; bước 2 điền sẵn người bị tố cáo từ hồ sơ gốc; bước 3 Tòa án nhận đơn mặc định, ô "Lý do tố cáo tiếp", khối Nội dung đơn gốc (để tham chiếu) và gợi ý; bước 4 khối Văn bản kết quả hồ sơ gốc (Cổng tự đính kèm khi gửi), giữ đề nghị bảo vệ người tố cáo; bước 5 Loại đơn "Tố cáo tiếp — …", dòng Hồ sơ đã tố cáo, văn bản kết luận gốc ký cùng đơn. Nút Gửi đơn tố cáo tiếp ở chi tiết đơn đã có kết quả mở ktc1T.
- 17/11/2026 (v459): Soạn đơn khởi kiện – Họ và tên, Số điện thoại tách thành 2 dòng (mỗi trường rộng hết hàng) ở thẻ Người khởi kiện / người đồng khởi kiện (bước 2), Người bị kiện và Người có quyền lợi, nghĩa vụ liên quan loại Cá nhân (bước 3); các cặp trường khác giữ 2 cột.
- 18/11/2026 (v460): Thay toàn bộ ký tự "&" trong chữ của prototype bằng "và" (153 chỗ: tiêu đề khối, tên bước, nhãn nút, tên màn, ghi chú); giữ "&" trong đường dẫn web ở ghi chú mã.
- 18/11/2026 (v461): Thẻ danh sách khiếu nại, tố cáo trong tố tụng – hồ sơ lần hai (đã gửi và bản nháp) bỏ nhãn "Khiếu nại/Tố cáo lần hai", thêm chân thẻ theo RecordCard (tp-hs-case): "Hồ sơ lần đầu {mã} · {tên hồ sơ}" (web tab-to-tung.tsx NhanLanHai: mã hồ sơ lần đầu). Màn mới complaintsTtL2Gui – có hồ sơ lần hai đã gửi (dữ liệu ví dụ KNTT-2026-0011).
- 18/11/2026 (v462): Thẻ bản nháp khiếu nại, tố cáo trong tố tụng – thêm chân thẻ (kẻ trên) một hàng: "Lưu lúc {giờ ngày}" · nút chính Tiếp tục soạn (khóa khi nháp lần hai hết điều kiện) · nút phụ "Xóa" có biểu tượng thùng rác (mở hộp xác nhận Xóa bản nháp), theo web tab-to-tung.tsx NutNhap; nằm cuối thẻ, dưới dòng Hồ sơ lần đầu.
- 18/11/2026 (v463): Khiếu nại, tố cáo trong tố tụng (danh sách) – bỏ hàng chip trạng thái; thêm trường "Trạng thái" (Tất cả · Đã gửi · Lưu nháp, Đang gửi khi có; kèm số hồ sơ) lên đầu Bộ lọc hồ sơ, Nhập lại đưa về Tất cả; số trên nút Bộ lọc tính cả trạng thái. Hàng công cụ: nút chữ "Theo dõi thời hạn" bên trái, Bộ lọc bên phải. Câu rỗng: "Thử đổi bộ lọc."
- 18/11/2026 (v464): Khiếu nại, tố cáo trong tố tụng – "Theo dõi thời hạn" không còn đổi kiểu xem tại chỗ: nút (giữ bên trái, không mũi tên) mở màn riêng "Theo dõi thời hạn" (complaintsTtBang): lời dẫn, hồ sơ đã gửi xếp nhóm theo mức hạn Quá hạn xử lý → Sắp hết hạn → Còn hạn → Đã có kết quả (nhóm rỗng ẩn, kèm số hồ sơ), mỗi hồ sơ có DeadlineBar (Còn/Quá hạn N ngày, Hạn, thanh) và dòng thời hạn; bản nháp không tính thời hạn. Danh sách chính luôn ở dạng thẻ.
- 18/11/2026 (v465): Khiếu nại, tố cáo trong tố tụng – bỏ hẳn chức năng Theo dõi thời hạn: bỏ nút "Theo dõi thời hạn" ở hàng công cụ (chỉ còn Bộ lọc bên phải), danh sách luôn dạng thẻ; bỏ màn complaintsTtBang (Theo dõi thời hạn) khỏi danh mục màn, nhóm màn và BASE. Các phương án thẻ theo cột web (demo 18/11) không áp dụng.
- 18/11/2026 (v466): Khiếu nại, tố cáo trong tố tụng (danh sách) – ô tìm và nút Bộ lọc gộp một hàng (mẫu .ph-ibar như Hộp thư tống đạt): ô tìm co giãn bên trái, nút "Bộ lọc" (biểu tượng + chữ + số điều kiện) bên phải, cao 46px bằng ô tìm; đang lọc → nền đỏ nhạt, viền đỏ.
- 18/11/2026 (v467): Khiếu nại, tố cáo hành chính (danh sách) – bỏ hàng chip trạng thái; ô tìm và nút Bộ lọc cùng một hàng như tab tố tụng (v466); bảng "Bộ lọc hồ sơ" có trường Trạng thái (Tất cả · Đơn đang soạn · Đang giải quyết · Đã có kết quả…, kèm số hồ sơ, chỉ các trạng thái đang có hồ sơ như hàng chip cũ), Nhập lại | Áp dụng; đang lọc → nút Bộ lọc nền đỏ nhạt, số 1. Câu rỗng: "Thử đổi bộ lọc hoặc nộp đơn…". Màn mới complaintsLoc (Khiếu nại HC – bộ lọc).
- 18/11/2026 (v468): Bộ lọc hồ sơ khiếu nại, tố cáo (tab hành chính và tab tố tụng) – trường Trạng thái bỏ ô chọn, hiện sẵn các lựa chọn trong bảng từ đáy: viên chọn có số hồ sơ, chọn một (như "Trạng thái đọc" của Bộ lọc hộp thư); Loại việc, Ngày gửi của tab tố tụng giữ nguyên.
- 18/11/2026 (v469): Bộ lọc hồ sơ khiếu nại, tố cáo (tab hành chính và tab tố tụng) – trường Trạng thái đổi từ viên chọn sang kiểu danh sách như bảng chọn "Hồ sơ, vụ án" (mỗi dòng một trạng thái kèm số hồ sơ, ngăn bằng đường kẻ mảnh, dòng đang chọn chữ đỏ đậm + dấu tích), hiện sẵn trong bảng Bộ lọc.
- 18/11/2026 (v470): Bộ lọc tab khiếu nại, tố cáo hành chính – tiêu đề bảng đổi thành "Trạng thái hồ sơ", bỏ nhãn "Trạng thái" phía trên danh sách (bảng chỉ có trường này); bảng Bộ lọc tab tố tụng giữ nguyên.
- 18/11/2026 (v471): Bộ lọc tab khiếu nại, tố cáo trong tố tụng – trường Trạng thái quay lại ô chọn (droplist) như Loại việc; bảng Trạng thái hồ sơ tab hành chính giữ danh sách hiện sẵn.
- 18/11/2026 (v472): Danh sách khiếu nại, tố cáo (tab tố tụng và tab hành chính) – nút Bộ lọc đổi sang kiểu viên sf-pill (bo tròn, biểu tượng lọc, cao 36px) như các danh sách khác, vẫn cùng hàng ô tìm; đang lọc → sf-on và số điều kiện.
- 18/11/2026 (v473): Đổi chỗ Trang chủ và tab Hồ sơ – thanh điều hướng: Trang chủ | Dịch vụ | Hộp thư | Cài đặt (tab Dịch vụ thay tab Hồ sơ, biểu tượng grid). Trang chủ: banner, khối Theo dõi vụ án, vụ việc dạng lưới ô (7 mục, ô Danh sách đơn và tiến trình dẫn sang danh sách đơn), Việc cần làm. Tab Dịch vụ (màn services2, tiêu đề Dịch vụ và hỗ trợ): 4 dịch vụ dạng danh sách dòng có mô tả (mô tả lấy từ bảng Dịch vụ tư pháp; Lịch tố tụng theo các tab của màn Lịch tố tụng). Màn records hiển thị Trang chủ để các màn con quay về đúng chỗ.
- 18/11/2026 (v474): Lịch tố tụng ra Trang chủ – ô thứ 8 (cuối) của lưới Theo dõi vụ án, vụ việc, bấm vào màn Lịch tố tụng; tab Dịch vụ bỏ dòng Lịch tố tụng, còn Đăng ký lịch tiếp dân, Cấp trích lục, bản sao, Khiếu nại, tố cáo.
- 18/11/2026 (v475): Khiếu nại quyết định tố tụng – bước 1, bảng Chọn quyết định, văn bản: thẻ đủ thông tin như web (nop-don-qd.tsx hangVanBan) – tên; tên biểu mẫu khi khác tên; Mẫu · số · nhận ngày · hạn cuối; nhãn Thủ tục và nhãn hạn (xanh lá, vàng khi còn ≤2 ngày).
- 18/11/2026 (v476): Khiếu nại, tố cáo – màn chọn loại khiếu nại, tố cáo: bỏ câu dẫn "Bạn muốn khiếu nại hoặc tố cáo việc gì?".
- 18/11/2026 (v477): Khiếu nại, tố cáo – màn chọn loại: bỏ dòng nhóm đã chọn · số thủ tục (ví dụ "Trong vụ án, vụ việc của tôi · 3 thủ tục").
- 18/11/2026 (v478): Chọn thủ tục khiếu nại, tố cáo – thu hẹp khoảng cách: khối Nhóm thủ tục/Thủ tục không nền nên bỏ lề trong 14px và lề dưới 8px; trên cùng 30→16px, giữa 2 khối 60→24px.
- 18/11/2026 (v479): Tab Dịch vụ – tách Khiếu nại, tố cáo thành 2 mục: Khiếu nại, tố cáo trong tố tụng (hình banAn, mở complaintsTt) và Khiếu nại, tố cáo hành chính (hình hanhChinh, mở complaints); màn danh sách bỏ hàng tab nguồn Hành chính/Tố tụng, tiêu đề theo mục.
- 18/11/2026 (v480): Tab Dịch vụ – banner kiểu bento (PA D, mỗi thẻ 1 dòng, không mũi tên): nền chuyển nhạt theo màu từng mục (xanh ngọc, xanh than, đỏ, hổ phách, tím, xanh dương), hình lớn bên phải, bo 20px. Thêm 2 banner Câu hỏi thường gặp, Đánh giá mức độ hài lòng (mô tả theo bảng Tra cứu và hỗ trợ), bỏ 2 mục này khỏi menu Cá nhân; màn faq*/ratings* quay về tab Dịch vụ. Tab Cài đặt đổi tên Cá nhân, biểu tượng user.
- 18/11/2026 (v481): Tab Cá nhân – menu dạng danh sách dòng (PA A, giữ 3 nhóm): hình minh họa tròn (cccd, yeuCau, phanTo, uyQuyen, caiDat, huongDanSD), tên đậm, mô tả một dòng, mũi tên phải; Đăng xuất có hình tròn nền đỏ nhạt, chữ đỏ. Thứ tự: Hồ sơ cá nhân/tổ chức, Cam kết giao dịch điện tử, Phương thức giao dịch điện tử, Quản lý chữ ký số | Đổi mật khẩu, Đăng ký lại thiết bị | Đăng xuất.
- 18/11/2026 (v482): Tab Dịch vụ – thẻ chức năng rõ hơn so với nền màn: thêm viền 1px theo màu từng mục và bóng 2 lớp (0 1px 2px, 0 4px 12px rgba(14,22,38,.06)) viết trực tiếp (biến --shadow-card không có trong bản dựng); nền chuyển và hình minh họa giữ nguyên.
- 18/11/2026 (v483): Tab Dịch vụ – thẻ thấp hơn: cao tối thiểu 112→84px, lề trong 12px 16px, vùng chữ 64→70%, vòng tròn nền sau hình 112→96px; hình minh họa giữ cỡ.
- 18/11/2026 (v484): Tab Dịch vụ – mô tả thẻ theo web: Cấp trích lục, bản sao "Yêu cầu bản điện tử có chữ ký số của Tòa án"; Câu hỏi thường gặp "Tra cứu câu hỏi và góp ý câu trả lời"; Đánh giá mức độ hài lòng "Đánh giá dịch vụ và xem kết quả công khai".
- 18/11/2026 (v485): Tab Dịch vụ – hình minh họa trên thẻ 60→46px (vòng tròn nền giữ 96px).
- 18/11/2026 (v486): Trang chủ – Theo dõi vụ án, vụ việc lưới 3x3 (8 chức năng + ô 9 "Xem tất cả" kiểu thư mục, 4 hình nhỏ nhóm Dịch vụ và hỗ trợ – chọn C); ô "Xem tất cả" mở màn mới "Tất cả chức năng" (allFn): danh sách dòng có hình, tên, mô tả, chia 3 nhóm Đơn và thủ tục / Vụ án, vụ việc và nghĩa vụ (gồm Lịch tố tụng) / Dịch vụ và hỗ trợ – chọn B; bấm dòng sang đúng màn chức năng.
- 18/11/2026 (v487): Danh sách đơn và tiến trình (ô ở Trang chủ và dòng ở màn Tất cả chức năng) mở bảng từ đáy chọn loại đơn (sh:application-list): 6 loại theo QD_KIND, mỗi dòng hình minh họa, tên, số đơn, mũi tên; chọn loại → danh sách đơn của loại đó (appK_*). Hình tự chọn: Đơn kháng cáo = banAn, Đơn giám đốc thẩm, tái thẩm = xemXet.
- 18/11/2026 (v488): Nút (+) giữa thanh điều hướng (cả 4 tab chính; chọn B, thẻ rộng 80%): nút tròn đỏ nổi, bấm → nền tối, 3 thẻ dạng viên bung trên nút (Nộp đơn khởi kiện → draftAsk, tổ chức → draftNoRep; Nộp đơn khiếu nại, tố cáo → choose; Yêu cầu cấp trích lục, bản sao → tl1), (+) đổi thành X; bấm X hoặc nền tối để đóng; màn xem nhanh navNew. Lưới Theo dõi vụ án, vụ việc: tên ô tối đa 2 dòng (Giao nộp tài liệu,|chứng cứ; Vụ việc phục hồi|phá sản).
- 18/11/2026 (v489): Trang chủ – khối Theo dõi vụ án, vụ việc gọn (chọn B, B1): lưới 4 cột × 2 hàng, 8 chức năng (Lịch tố tụng ở ô 8), vòng hình 48px, tên 12/16 tối đa 2 dòng, dài quá thì "…"; bỏ ô 9 "Xem tất cả" kiểu thư mục, thay bằng liên kết "Xem tất cả" ở tiêu đề khối → màn Tất cả chức năng. Khối cao 398→252px.
- 18/11/2026 (v490): Bảng chọn loại đơn (Danh sách đơn và tiến trình) – bỏ dòng mô tả "Chọn loại đơn cần theo dõi.".
- 18/11/2026 (v491): Khối Theo dõi vụ án, vụ việc – ô chức năng rộng cố định 78px (trước 88,5px), 4 cột dàn đều; "Danh sách đơn và tiến trình" thành "Danh sách đơn và tiến…" (quá 2 dòng).
- 18/11/2026 (v492): Trả khối Theo dõi vụ án, vụ việc về giao diện v488 theo ảnh người dùng: lưới 3x3, ô 9 "Xem tất cả" kiểu thư mục (→ Tất cả chức năng), tên tối đa 2 dòng; bỏ liên kết Xem tất cả ở tiêu đề khối và ô 78px (hủy v489, v491). Giữ v490 (bảng chọn loại đơn không có dòng mô tả).
- 19/11/2026 (v493): Khối Theo dõi vụ án, vụ việc thu ngắn (chọn A, icon nhỏ hơn): vòng hình 53→44px, hình 37→28px, ô Xem tất cả kiểu thư mục 44px, khoảng cách hàng 16→8px, chữ 12/16 sát hình; khối cao 398→324px; giữ lưới 3x3.
- 19/11/2026 (v494): Danh sách Tạo mới của nút (+) – hình minh họa lên đầu, tên đứng sau, căn trái (trước: tên trái, hình phải).
- 19/11/2026 (v495): Ô Xem tất cả ở khối Theo dõi vụ án, vụ việc đổi từ ô vuông bo góc sang vòng tròn 44px như các icon khác (chọn C): nền đỏ nhạt brand-tint, viền brand-200, 4 hình nhỏ 12px, chữ đỏ.
- 19/11/2026 (v496): Thanh điều hướng đổi chỗ Dịch vụ và Hộp thư: Trang chủ · Hộp thư · (+) · Dịch vụ · Cá nhân.
- 19/11/2026 (v497): Lưới Theo dõi vụ án, vụ việc – icon đặt trong ô vuông bo mềm 14px (44px), nền trắng chuyển xám nhạt, viền mảnh (chọn G2); ô Xem tất cả cùng dáng ô vuông bo 14px, giữ nền đỏ nhạt. Header và banner giữ nguyên (người dùng chọn giữ).
- 19/11/2026 (v498): Trang chủ làm lại từng khối theo lựa chọn người dùng – Header: bỏ "Xin chào", tên 20px, dưới tên là nhãn vai trò + Định danh VNeID, nút tròn chuyển vai trò (biểu tượng đổi chiều) bên trái chuông (R2); Banner giữ nguyên; Theo dõi vụ án, vụ việc: 4 cột × 2 hàng, bỏ ô Lịch tố tụng; Việc cần làm dạng dòng – trái "Hạn cuối dd/mm" + "Còn N ngày" (màu theo mức hạn), phải tên việc + loại · mã; thêm khối Lịch tố tụng riêng – dải 7 ngày trong tuần (chấm ngày có lịch) + buổi gần nhất, liên kết Xem lịch đầy đủ.
- 19/11/2026 (v499): Khối Việc cần làm ở Trang chủ – dòng hạn đổi "Hạn cuối 25/10" thành "Hạn: 25/10/2026" (đủ năm).
- 19/11/2026 (v500): Ô Xem tất cả ở lưới Theo dõi vụ án, vụ việc – bỏ 4 hình nhỏ nền đỏ nhạt, dùng cùng khung ô vuông bo mềm như các ô khác với biểu tượng mũi tên sang phải màu đỏ (chọn phương án 2/5); chữ đỏ.
- 19/11/2026 (v501): Banner Nộp đơn khởi kiện ở Trang chủ – ảnh nền thu từ 62% còn 50% bề ngang, sát phải, lấy phần trái ảnh (object-position 0%), vùng mờ dần 0–20%; tòa nhà nằm hẳn bên phải, không bị chữ che.
- 19/11/2026 (v502): Nút (+) giữa thanh điều hướng nằm gọn trong thanh, không nhô ra ngoài – tròn 48px (trước 56px nhô lên 30px), căn giữa theo chiều dọc, biểu tượng 26px; danh sách Tạo mới giữ nguyên.
- 19/11/2026 (v503): Biểu tượng mục Dịch vụ trên thanh điều hướng đổi từ lưới 4 ô vuông (grid) sang 4 ô vuông bo góc 2px (gridRound, chọn số 18 trong 23 phương án), vẽ cùng nét 1.8 với bộ biểu tượng; thêm qua lớp bọc T.Icon ở s5.js, không sửa bundle design system.
- 19/11/2026 (v504): Khối Lịch tố tụng ở Trang chủ – dải tuần đổi kiểu (theo S3, chỉ phần dải tuần): ngày chọn là vòng tròn đỏ 36px chữ trắng, thứ của ngày chọn đỏ đậm; hôm nay vòng viền đỏ; bỏ ô nền đỏ cả cột. Thẻ buổi gần nhất giữ nguyên.
- 19/11/2026 (v505): Khối Lịch tố tụng ở Trang chủ – thẻ buổi gần nhất đổi sang kiểu dòng thời gian (chọn E5 trong 8 phương án): bỏ nền xám, chấm đỏ có quầng nhạt + vạch dọc bên trái, giờ 14px đỏ ở trên, rồi nhãn loại phiên, tên phiên, hình thức · phòng; bấm vẫn sang Lịch tố tụng.
- 19/11/2026 (v506): Khối Lịch tố tụng ở Trang chủ – chạm ngày bất kỳ trong dải tuần để xem lịch ngày đó (mặc định ngày có buổi gần nhất); mỗi buổi một mục dòng thời gian; ngày không có lịch hiện "Không có sự kiện" + câu hướng dẫn của màn Lịch tố tụng. Sửa lỗi do v498: hàm lcNgay trùng tên làm màn Lịch tố tụng hiện "Ngày 05" – nay lại "Ngày 05/11/2026".
- 19/11/2026 (v507): Khối Lịch tố tụng ở Trang chủ – mỗi buổi: giờ ở cột trái (48px), đường kẻ dọc + chấm đỏ ở giữa, nội dung (loại phiên, tên, hình thức · phòng) bên phải đường kẻ; nhiều buổi trong ngày thì đường kẻ nối các buổi.
- 19/11/2026 (v508): Ô tìm kiếm và nút Bộ lọc cùng hàng chung style (chọn C): cả hai dạng viên bo tròn hẳn, cao 44px; chỉ áp cho hàng có nút Bộ lọc dạng viên (danh sách khiếu nại, tố cáo), các ô tìm khác giữ nguyên.
- 19/11/2026 (v509): Danh sách khiếu nại, tố cáo – khoảng cách đều 12px: đầu màn đến ô tìm (16→12px), ô tìm đến thẻ đầu (20→12px), giữa các thẻ 12px; khi cuộn ô tìm vẫn cách đầu màn 12px.
- 19/11/2026 (v510): Bảng Trạng thái hồ sơ (danh sách khiếu nại, tố cáo hành chính) theo kiểu bảng Sắp xếp: danh sách chọn một (tên · số hồ sơ, mục đang chọn chữ đỏ + dấu tích), chọn xong tự đóng và lọc ngay; bỏ chân Nhập lại/Áp dụng.
- 19/11/2026 (v511): Khiếu nại, tố cáo hành chính – dữ liệu mẫu đủ 9 trạng thái (thêm 6 hồ sơ: Gửi không thành công, Đã gửi — chờ tiếp nhận, Đang kiểm tra điều kiện thụ lý, Chờ trả kết quả, Không thụ lý, Lưu theo dõi); mỗi trạng thái một màu nhãn riêng (lớp knst-<nhóm>: vàng, đỏ, xám, cam, xanh ngọc, xanh dương, hồng, xanh lá, nâu; Đề nghị rút đơn màu chàm); bảng Trạng thái hồ sơ theo thứ tự nhóm gnhap, gerr, g0, g1–g6.
- 19/11/2026 (v512): Khiếu nại, tố cáo hành chính – bỏ hồ sơ KN-2026-0007 "Đề nghị rút đơn" khỏi danh sách (không thuộc 9 trạng thái); danh sách còn 9 hồ sơ, Tất cả · 9. Màn chi tiết rút đơn (complaintDetailRut) vẫn giữ trong danh mục màn.
- 19/11/2026 (v513): Thẻ hồ sơ khiếu nại, tố cáo hành chính – nút việc tiếp theo theo trạng thái, cùng màu và kiểu nút màn Chi tiết hồ sơ (T.Button sm, rộng hết thẻ, việc chính đỏ đặc, việc còn lại viền; ngăn bằng đường kẻ): Đơn đang soạn/Gửi không thành công: Sửa đơn · Gửi lại đơn; Đang giải quyết: Gửi yêu cầu rút đơn; Đã có kết quả (tố cáo): Cho ý kiến về dự thảo kết luận nội dung tố cáo · Gửi đơn tố cáo tiếp; trạng thái khác không có nút.
- 19/11/2026 (v514): Thẻ khiếu nại, tố cáo hành chính – Đơn đang soạn chỉ còn nút Sửa đơn (bỏ Gửi lại đơn); Gửi không thành công giữ Sửa đơn · Gửi lại đơn. Màn Chi tiết hồ sơ giữ nguyên.
- 19/11/2026 (v515): Khiếu nại, tố cáo hành chính – nút ở thẻ danh sách và Chi tiết hồ sơ theo web develop 19/11 (coreapi KntcHanhChinhService.toDetail, web chi-tiet.tsx): Rút (g1–g4 có hồ sơ VNPT, đỏ) · Khiếu nại lần hai (khiếu nại có kết quả hoặc quá hạn, kèm "còn [số ngày] ngày") · Cho ý kiến về dự thảo kết luận (g5, viền) · Gửi đơn tố cáo tiếp (tố cáo có kết luận hoặc quá hạn, viền) · Sửa đơn (gửi không thành công, đỏ) · Gửi lại đơn (viền). Đơn đang soạn, Lưu theo dõi, Không thụ lý: không nút.
- 19/11/2026 (v516): Thẻ khiếu nại, tố cáo hành chính – Đơn đang soạn có nút Sửa đơn (đỏ), mở lại soạn đơn (khc3) theo yêu cầu người dùng; các trạng thái khác giữ quy tắc web v515.
- 19/11/2026 (v517): Khiếu nại, tố cáo hành chính – bấm thẻ nào thì Chi tiết hồ sơ hiện đúng dữ liệu thẻ đó: mã, ngày gửi, tiêu đề, nhãn trạng thái cùng màu thẻ, loại đơn, thủ tục, nút theo trạng thái (v515/v516), tiến trình theo trạng thái, văn bản kết quả (chỉ khi Đã có kết quả), dòng/khối bảo vệ người tố cáo chỉ khi hồ sơ có đề nghị bảo vệ. Đơn đang soạn vẫn mở soạn đơn.
- 19/11/2026 (v518): Mẫu khối trống thống nhất cho danh sách chưa có dữ liệu và tìm/lọc không có kết quả (40 màn): 1 biểu tượng tam giác cảnh báo + 1 dòng "Không tìm thấy kết quả phù hợp" (như màn lỗi tải), bỏ câu phụ và nút. Không áp cho lỗi tải, không mở được, không tìm thấy hồ sơ/đơn ở chi tiết, chặn quyền/giai đoạn/hạn. Ảnh đối chiếu: shots/ra-soat-danh-sach/demo-toan-bo.
- 19/11/2026 (v519): Chi tiết hồ sơ khiếu nại, tố cáo hành chính – tab Tiến trình giải quyết: không có văn bản kết quả thì ẩn cả khối "Văn bản kết quả xử lý, giải quyết" (bỏ dòng "Chưa có văn bản kết quả nào được trả cho hồ sơ này."); chỉ hiện khi hồ sơ Đã có kết quả.
- 19/11/2026 (v520): Chi tiết hồ sơ khiếu nại, tố cáo hành chính – thêm tab "Yêu cầu rút đơn" (chỉ khi hồ sơ có yêu cầu rút) theo web chi-tiet.tsx: Mã đơn rút · Trạng thái · Người yêu cầu · Hình thức · Ngày gửi · Lý do · nút Xem đơn rút đã ký; dữ liệu mẫu ở KN-2026-0010 (Đã gửi, chờ cơ quan giải quyết phản hồi), có yêu cầu rút đang chờ thì ẩn nút Gửi yêu cầu rút đơn. Nút Khiếu nại lần hai bỏ phần "· còn [số ngày] ngày".
- 19/11/2026 (v521): Header các màn danh sách có nút tạo mới (6 loại Danh sách đơn, KNTC hành chính, KNTC trong tố tụng, Cấp trích lục, Đăng ký người bảo vệ): nút chữ thay bằng nút tròn đỏ 40px có dấu (+) (tên nút giữ trong aria-label), tiêu đề còn 1 dòng.
- 19/11/2026 (v522): Nút (+) thanh điều hướng – bảng Tạo mới từ đáy (tiêu đề "Tạo mới", danh sách dòng có hình minh họa + mũi tên, không chia nhóm), 7 mục: Đơn khởi kiện, Đơn yêu cầu việc dân sự, Đơn yêu cầu phá sản, phục hồi, Đơn giám đốc thẩm, tái thẩm, Khiếu nại, tố cáo (gộp hành chính và trong tố tụng, mở Chọn thủ tục), Cấp trích lục, bản sao, Đăng ký người bảo vệ.
- 19/11/2026 (v523): Bảng Tạo mới của nút (+) – bỏ tiêu đề "Tạo mới" hiển thị (trình đọc màn hình vẫn đọc tên bảng "Tạo mới"); danh sách liền 7 mục giữ như v522.
- 19/11/2026 (v524): Khối Lịch tố tụng ở Trang chủ – bỏ nhãn loại sự kiện (Phiên tòa, Phiên họp, Phiên hòa giải…) ở từng dòng sự kiện; còn giờ, tên sự kiện, hình thức · địa điểm. Màn Lịch tố tụng giữ nhãn.
- 19/11/2026 (v525): Header Danh sách đơn – bỏ dòng nhỏ "Danh sách đơn và tiến trình", tên loại đơn 1 dòng; thêm nút tròn viền 40px biểu tượng ba gạch (menu) cạnh nút (+) để đổi loại đơn (chọn E2). Bấm mở bảng từ đáy giống bảng "Danh sách đơn và tiến trình" ở Trang chủ (tiêu đề, dòng hình minh họa + tên loại đơn + số đơn + mũi tên); chọn dòng thì đổi loại đơn tại chỗ và đóng bảng (thay bảng "Xem loại đơn" cũ).
- 19/11/2026 (v526): Danh sách Khiếu nại, tố cáo hành chính – thẻ hồ sơ bỏ khối nút hành động (Sửa đơn, Gửi lại đơn, Gửi yêu cầu rút đơn, Khiếu nại lần hai, Cho ý kiến về dự thảo kết luận nội dung tố cáo, Gửi đơn tố cáo tiếp); bấm thẻ vẫn mở Chi tiết hồ sơ (đơn đang soạn mở lại soạn đơn); nút hành động chỉ còn ở màn Chi tiết hồ sơ. Khối "Đơn chưa lưu" đầu danh sách giữ nút Tiếp tục.
- 20/11/2026 (v527): Trang chủ – khối Việc cần làm (chọn I): giữ đủ thông tin; bên trái tên việc (15px) + dòng "loại việc · mã hồ sơ"; bên phải căn phải "Hạn: dd/mm/yyyy" + "Còn n ngày" (tô theo mức hạn: vàng sắp hết hạn, xanh trong hạn, đỏ quá hạn); việc không có hạn hiện "Không có thời hạn". Áp dụng cả Trang chủ và Xem tất cả.
- 20/11/2026 (v528): Trang chủ – khối Việc cần làm: tên việc 14px (đậm vừa 500); dòng "loại việc · mã hồ sơ", "Hạn: dd/mm/yyyy", "Còn n ngày" 12px.
- 20/11/2026 (v529): Trang chủ – liên kết đầu khối Việc cần làm ("Xem tất cả" / "Thu gọn") và Lịch tố tụng ("Xem lịch đầy đủ") thành nút tròn 36px chỉ biểu tượng (T.IconButton), nền đỏ nhạt brand-50, biểu tượng brand-800: mũi tên sang phải; "Thu gọn" là mũi tên xuống xoay lên. Chữ cũ giữ làm nhãn đọc màn hình; đầu khối vẫn cao 24px; bấm vẫn sang Việc cần làm / Lịch tố tụng / thu gọn như cũ.
- 20/11/2026 (v530): Trang chủ – ô "Xem tất cả" ở lưới Theo dõi vụ án, vụ việc (cả màn Xem tất cả, records): biểu tượng ba chấm ngang (⋯) màu đỏ brand-800 thay mũi tên (chọn C); 3 chấm tròn 6px cách 4px dựng bằng CSS vì bộ biểu tượng design system chưa có. Khung ô, chữ "Xem tất cả" và đích bấm (Tất cả chức năng) giữ nguyên.
- 20/11/2026 (v531): Ô "Xem tất cả" ở lưới Theo dõi vụ án, vụ việc – thu nhỏ biểu tượng ba chấm: chấm 6px → 4px, khoảng cách 4px → 3px (cụm rộng 26px → 18px).
- 20/11/2026 (v532): Sửa theo rà soát UX (ux-audit.js, skill gen-ui-mobile). APP-6 vùng chạm: mọi nút nhỏ hơn 44px trong khung điện thoại được nới vùng bấm vô hình 44×44px bằng ::after/::before (lớp hit44/hit44b), hình nút giữ nguyên; nhãn ô chọn "Tôi đã lưu các mã dự phòng" cũng có vùng bấm 44px. UX-36 tương phản: nhãn Đơn kháng cáo, Đơn phản tố, Đơn tái thẩm, Tố cáo đổi sang cặp màu token --tag-12/17/15/11; mô tả thẻ tab Dịch vụ sang --ink-muted. APP-26: chữ 11px (nhãn loại đơn khiếu nại, nhãn lịch, nhắc lịch, "Áp dụng cho hồ sơ", nhãn Mặc định) lên 12px.
- 20/11/2026 (v533): Sửa theo rà soát UX (UX-74 cỡ chữ ngoài thang), người dùng chốt: thang cỡ chữ thêm 18 và 22 (giữ nguyên các chỗ đang dùng); 13px → nhãn cột trái (dt) 12px/20, giá trị và dòng phụ 14/20; 15px → 16/24; 12,5px và 11px → 12/16; 17px → 16/24; 28px → 24/32; 14,5px → 14/20. Sửa tại chỗ 119 khai báo trong page.css; số trong huy hiệu giữ line-height cũ.
- 20/11/2026 (v534): Sửa theo rà soát UX lượt 2 (UX-35, APP-26), người dùng chọn 1, 3, 4 sau demo. (1) Phương thức giao dịch điện tử – nút "Hủy yêu cầu" ở thẻ "Chờ Tòa duyệt" hỏi xác nhận trước: hộp thoại "Hủy yêu cầu chuyển phương thức?" (nêu mã hồ sơ, không khôi phục được), nút "Không" / "Hủy yêu cầu"; xác nhận xong thẻ về giao dịch điện tử và báo "Đã hủy yêu cầu.". (3) Cá nhân – "Đăng xuất" hỏi xác nhận: hộp thoại "Đăng xuất?", nút "Hủy" / "Đăng xuất" (màn mới personalOut). (4) Chi tiết trích lục, bản sao – dòng Tòa án · thời điểm dưới "Đã ký số hợp lệ" 10px → 12/16. Không áp dụng (2) xác nhận / hoàn tác khi "Xóa dòng yêu cầu".
- 20/11/2026 (v535): Sửa theo rà soát UI (skill ra-soat-ui, file testcase Khiếu nại tố cáo sheet 1, người dùng duyệt từng case). Case 1.5, 1.15: mọi ngày mẫu trên prototype đổi sang DD-MM-YYYY, ngày có giờ thành DD-MM-YYYY HH:mm (bỏ dấu "·" giữa ngày và giờ), không tự thêm giờ cho ngày không có giờ; chữ gợi ý ô ngày dd-mm-yyyy (703 chỗ). Case 1.14: ô tìm ở màn Khiếu nại hành chính và trong tố tụng chỉ lọc khi nhấn Enter hoặc rời ô. Case 1.8, 1.18: hai màn danh sách Khiếu nại hiện 10 hồ sơ, cuộn tới cuối thì hiện "Đang tải thêm hồ sơ…" và tải thêm 10 (dữ liệu mẫu nhân thêm hồ sơ đã gửi). Case 1.10 giữ nguyên (trạng thái do API trả).
- 21/11/2026 (v536): Sửa luồng Nộp đơn khởi kiện theo rà soát UI (skill ra-soat-ui, file testcase TATC_Mobile_TC_NopDonKhoiKien sheet 1, demo từng case, người dùng duyệt 63 case; không áp 1.31 lĩnh vực Xử lý hành chính – web không có, danh mục DM_PHANLOAIDON không có – và 1.33 ghi chú người đại diện của đơn nháp cũ). Quy tắc chung mới: (a) không còn thanh báo đáy cho lỗi nhập liệu và cho thao tác thành công (xác nhận đơn, ký số, nộp đơn); chỉ giữ thanh báo lỗi khi gọi máy chủ thất bại (lưu nháp, xác nhận – đóng hộp xác nhận, gửi đơn); (b) dòng lỗi dưới ô nhập chữ đỏ, bỏ biểu tượng tam giác; ô nằm trong hàng 2 cột thì dòng lỗi trải hết chiều ngang dưới cả hàng; lỗi tệp hiện dưới ô tải; (c) bảng từ đáy tối đa 2 nút ở chân (Hủy/Đóng nền xám + nút chính); (d) mọi ô chọn danh mục theo mẫu SelSheet (tiêu đề/gợi ý "Chọn …", ô Tìm "Nhập để tìm" khi trên 10 mục), bỏ ô tìm ở các danh sách đương sự; (e) nhập bằng bảng nào thì sửa bằng bảng đó (chạm dòng mở bảng Sửa); mục chọn từ danh sách có sẵn thì xóa rồi thêm lại; (f) nút "+ Thêm" chữ đỏ ở đầu mục danh sách và đầu thẻ người đại diện (PA-D), nút xóa thùng rác đỏ không viền, mũi tên thu gọn ở ngoài cùng bên phải, nhãn loại Cá nhân/Tổ chức/Cơ quan nền xám. Bước 1: lĩnh vực và loại việc theo thủ tục (Yêu cầu việc dân sự Điều 27/29/31/33; Khởi kiện hành chính, Phục hồi phá sản không có Lĩnh vực), gợi ý chuyển loại việc, không chặn Đ.26.7. Bước 2: banner hồ sơ tài khoản thiếu thông tin (PA-A, nút Cập nhật hồ sơ tài khoản), thẻ chặn tài khoản không được nộp (khóa Tiếp theo), bảng Thêm đồng khởi kiện (bỏ dòng hướng dẫn, MST tự chèn "-", lỗi sai định dạng/không có tài khoản/trùng), phá sản: ô Đặc điểm của người yêu cầu, nhóm phân loại tổ chức phẳng trên form (PA3); người đại diện theo pháp luật chọn nhiều (ô tìm trên 10 người, bỏ Bỏ chọn tất cả); người đại diện theo ủy quyền: xác minh với câu lỗi web, chọn nhiều tệp minh chứng, tên tài liệu bắt buộc, lỗi Lưu theo thứ tự web, hộp xác nhận khi bỏ đánh dấu, dòng chưa xác minh theo câu web; chưa tích thì ẩn 2 thẻ; lỗi trùng đương sự. Bước 3: nhãn loại trên thẻ, một form cố định khi cấu hình không cho nhập nhiều, loại Cơ quan, bộ trường Cá nhân có thẩm quyền (khởi kiện hành chính), Tên tổ chức và Mã số thuế mỗi ô một dòng, bỏ SĐT/email tổ chức bị kiện, người đại diện theo pháp luật nhập qua bảng từ đáy (Thêm/Sửa). Bước 4–5: lỗi dưới ô, nhãn Loại tài liệu, nút Xóa trên dòng tệp trong bảng tài liệu (PA1), chọn nhiều tệp, nút Xem mọi tệp, kho dữ liệu chọn nhiều tệp, bỏ biểu tượng loại tệp, huy hiệu Đã đính kèm/Vượt quá 10MB/Định dạng không hỗ trợ/Đã ký số, lỗi tải và kho rỗng. Bước 6: dòng Người đại diện, phân loại phá sản, người liên quan và người làm chứng, Loại việc chi tiết, tệp đơn có sẵn có nút Xem, không có tệp thì ẩn khối, cột nhãn 40%, chọn Tòa án nhận đơn từ danh mục, chế độ chỉ đọc sau xác nhận (banner giữ như cũ, Tiếp tục thay Xác nhận). Bước 7: trạng thái đang tải/lỗi tải/hồ sơ đang có người ký, banner vàng khi chưa có tệp đơn hoặc chưa xác nhận, ô ký theo từng đương sự (Chưa ký màu đỏ, ghi chú xám PA-B thay khối vàng), bảng ký số có trạng thái từng tệp, [Mã tệp], Ký lại, lỗi ký là banner trong bảng, ô Ghi nhớ lựa chọn này, tư cách ký và chọn người đại diện ký. Lưu nháp: Đang lưu… và khóa chéo với Xác nhận. Kết quả duyệt: Mobile/TestApp/ra-soat-ui/duyet-demo-ndkk.json.
- 21/11/2026 (v537): Áp 2 nhóm UI đã chốt ở phiên rà soát (fork). (A) Bảng chọn dạng danh sách – droplist PA2 (ra-soat-bottom-sheet-droplist-2026-11-21.md mục F): chạm mục chỉ đánh dấu (nền xám bo góc, chữ đậm màu thường, không dấu tích, không kẻ dòng), bấm "Áp dụng" (nút chính toàn ngang ở chân) mới đóng và nhận giá trị; tiêu đề bảng chỉ là tên ô (bỏ chữ "Chọn"); áp mọi bảng LvSheet + LvRows (ô chọn, ô chọn trong Bộ lọc, Sắp xếp, Xem loại đơn, Kiểu hiển thị, Trạng thái hồ sơ – số đếm bên phải) và bảng chọn riêng Khiếu nại (đơn hoặc vụ án, quyết định văn bản, vụ án liên quan); bảng hành động (Nguồn tệp, menu) giữ bấm là làm. (B) 7 case F sheet 1 Nộp đơn khởi kiện (cau-tra-loi-ndkk-sheet1-f-2026-11-21.md): 1.14 ẩn loại việc không dành cho loại tài khoản theo cấu hình đối tượng Bước 2 (tổ chức: Đ.28.2–28.5, 28.7, Đ.29.x, Đ.33.x; cá nhân: "Bí mật kinh doanh"), bỏ thẻ chặn Bước 2 và màn sub2Chan; 1.28 Phường/Xã khóa nền xám khi chưa chọn Tỉnh/TP, giữ chữ "Phường/Xã", mọi nhóm địa chỉ; 1.39 kiểm người đại diện đã đại diện bên còn lại (câu web) khi Xác minh; 1.42 Tiếp theo Bước 2/3 kiểm trùng số giấy tờ/MST trong đơn và với bước kia (5 câu web), người đại diện trùng: viền đỏ thẻ + câu dưới thẻ (PA A); 1.44 "Tối đa {max} ký tự" căn trái + bộ đếm {n}/{max} căn phải (max theo web field-defs); 1.77 bảng Tòa án nhận đơn đang tải: vòng quay + "Đang tải danh sách tòa án…" (màn sub6TaiToa); 1.91 bảng ký: "Không tra được trạng thái ký số — vui lòng ký lại." và "Không ký được" tiêu đề đậm + câu theo mã lỗi web (màn signKhongTra, signTuChoi, signKyCaLoi, signLoiKhac). Không gồm phần demo compare đang hỏi dở. Kiểm 873 màn không lỗi mới.
- 22/11/2026 (v538): Áp 3 phương án đã chốt ở phiên fork (NDKK sheet 1, lượt chạy 22-11-2026 trên v537; tai-lieu/cau-tra-loi-ndkk-sheet1-f-2026-11-21.md). (1.28) Bảng Tỉnh/thành phố, Phường/xã của mọi nhóm địa chỉ bấm được: trên 10 mục có ô tìm "Nhập để tìm" như web select.tsx, lọc không phân biệt dấu; thêm mẫu tỉnh, phường Hà Nội để quá 10 mục (dữ liệu ví dụ); bảng chọn có ô tìm (LvSheet có top) giữ chiều cao lúc mở – lọc ít/không ra không co bảng, nút Áp dụng vẫn sát đáy (quy tắc chung 21/11). (1.55) Câu lỗi nhóm địa chỉ tự nhập (người bị kiện, người liên quan) theo web: "Bắt buộc chọn tỉnh/thành", "Bắt buộc chọn phường/xã", "Bắt buộc nhập số nhà, đường"; câu "Tài khoản chưa có thông tin …" chỉ cho ô lấy từ tài khoản (Phường/Xã khóa vì chưa chọn tỉnh không tính). (1.90) Bước chờ ký số theo web components/ky-so/xac-nhan-ky-so.tsx, PA B: tiêu đề "Xác thực ký số", biểu tượng khiên, câu "Vui lòng mở ứng dụng {CA} trên điện thoại để xác thực. Nhấn “Xác nhận” trên ứng dụng để hoàn tất quá trình ký số.", nhãn "Còn mm:ss để xác nhận · kiểm tra lúc HH:mm:ss" (đếm ngược thật 5 phút, kiểm tra mỗi 3 giây), ghi chú "Hệ thống đang chờ xác nhận từ ứng dụng chữ ký số — chỉ gửi lại được sau khi phiên hiện tại kết thúc.", nút Đóng / Gửi lại (khóa + vòng quay); bỏ "Tôi đã xác nhận"; mô phỏng ứng dụng xác nhận sau 6 giây thì bảng tự đóng; lỗi vẫn khung vàng + Ký lại như 1.91; hết 5 phút → "Hết thời gian chờ…"; áp mọi bảng ký số (KySheet dùng chung). Thêm màn trạng thái signCho (bảng ký – chờ xác thực). Chưa áp 1.8 (chưa chốt), 1.11 không sửa. 874 màn, lỗi gốc 14 (không có lỗi mới).
- 22/11/2026 (v539): Áp demo đối chiếu web – prototype (75 câu, tai-lieu/cau-tra-loi-compare-2026-11-21.md; kết quả duyệt E:/TATC/Mobile/TestApp/ra-soat-ui/duyet-demo-compare.json). Áp các câu đã duyệt nhóm 1 (Trích lục, bản sao: danh sách, chi tiết, soạn yêu cầu, ký số), 2 (Nghĩa vụ tài chính), 3 (Hộp thư tống đạt; 3D.4 thêm màn soạn UC-116 Đề nghị xem xét lại quyết định mở / không mở thủ tục phá sản theo mẫu Soạn đơn), 4A–4B (danh sách vụ án, thẻ "Vụ án của tôi" ở Trang chủ), 4C.1 (đầu màn Chi tiết vụ án), 2A.1–2A.2 (tab Thông tin chung: khối việc, 2 dòng khung viền, nút chức năng dòng khung viền), 4E.2–4E.4 (Phản hồi tham dự phiên, Báo vắng mặt, Phòng chờ). Quy tắc chung áp mọi màn: bỏ nút sắp xếp và "Xóa bộ lọc"/dòng "Đang lọc"; Bộ lọc cạnh ô tìm, cùng hàng thì ô tìm bo tròn; tìm/lọc không ra dùng khối trống chung; bảng từ đáy giữ chiều cao; chữ gợi ý "Nhập/Chọn + tiêu đề"; lỗi dưới ô căn trái; khối Ký số bỏ trạng thái tiêu đề, nhãn Đã ký chỉ ở người ký và từng tệp; bỏ dòng "Đã hiển thị hết"; nháp vào thẳng màn soạn; chi tiết không có Về danh sách. KHÔNG áp: 3B.4 (giữ nút Quan trọng / Lưu trữ, nhấn giữ chọn nhiều trên thẻ Hộp thư), 4C.2–4F.4 và 4E.1 (người dùng: không sửa màn Chi tiết vụ án nữa – các tab khác, khối nhắc, Tạo đơn liên quan giữ bản gốc). Bỏ màn phương án không chọn (inboxLienKet, tl1PaB, tl2PaB). 1053 màn, lỗi gốc 14.
- 22/11/2026 (v540): Áp 2 phương án ký số đã chốt ở phiên fork (PA B, tai-lieu/cau-tra-loi-ndkk-sheet1-f-2026-11-21.md mục "Ký số: 2 điểm thiếu so với web", web chon-chu-ky-so-phien.tsx). (1) Bấm "Đóng" ở bước chờ "Xác thực ký số": về bảng chọn nhà cung cấp (không đóng hẳn), nút "Ký" khóa + vòng quay, dòng "Đang chờ xác nhận trên ứng dụng {CA} — còn mm:ss · kiểm tra lúc HH:mm:ss"; phiên vẫn tự kiểm tra mỗi 3 giây, xác nhận xong bảng tự đóng, người ký "Đã ký" (không thanh báo thành công). (2) Đóng hẳn bảng khi phiên còn hạn rồi mở lại "Ký số": khung vàng "Hồ sơ đang có người khác ký — còn khoảng mm:ss, vui lòng chờ rồi thử lại." đếm ngược thật, "Ký" khóa; hết phiên khung tắt, "Ký" mở lại; màn signBan dùng chung (bỏ số cố định 45s). Áp mọi bảng ký số (KySheet).
- 23/11/2026 (v541): Chữ gợi ý ô địa chỉ (Soạn đơn khởi kiện, áp mọi nhóm địa chỉ AddrG/AddrChon): "Chọn Tỉnh/TP" (nhóm am='full': "Chọn Tỉnh/Thành phố"), "Chọn Phường/Xã", "Nhập địa chỉ chi tiết" (ô không bắt buộc giữ đuôi " (nếu có)"). Thêm cờ goiYGiu để quy tắc chung "Chọn/Nhập + tiêu đề" (s5.js) không ghi đè thành "Chọn địa chỉ trụ sở – Tỉnh/TP". Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v542): (1) Thẻ đơn nháp ở Danh sách đơn: nút "Tiếp tục soạn" (trước mở thẳng Bước 1 đơn trống – sub1) nay cũng qua hộp "Đang tải đơn để chỉnh sửa…" (draftLoad) rồi mới vào Bước 1 đơn soạn dở, đồng nhất với chạm thẻ. (2) 1.85 – màn Bước 7 có người đồng khởi kiện (sub7Dong): đăng nhập tài khoản tổ chức thì nhóm của mình là "Công ty ABC – cần 2 chữ ký" (Chữ ký cá nhân đại diện → Ký số đại diện; Chữ ký tổ chức → Ký số tổ chức, khóa tới khi đại diện ký) như web tien-do-ky-to-chuc.tsx, thay cho nhóm cá nhân "Hoàng Dương – cần 1 chữ ký"; tiêu đề nhóm luôn hiện khi là tổ chức. Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v543): 1.85 – bỏ ghi chú nền xám "Chờ {tổ chức} ký. Tổ chức này phải tự ký bằng tài khoản tổ chức của mình…" cuối nhóm tổ chức khác ở danh sách ký theo đương sự (sub7Dong); nhóm chỉ còn tiêu đề "cần 2 chữ ký" và 2 ô Chưa ký. Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v544): Mọi nhóm địa chỉ (AddrG/AddrChon) bỏ viết tắt "Tỉnh/TP": nhãn ô và chữ gợi ý thành "Tỉnh/Thành phố" ("Chọn Tỉnh/Thành phố"). Không đổi ô lọc Tỉnh/TP ở Trợ giúp pháp lý (không phải nhóm địa chỉ).
- 23/11/2026 (v545): Bỏ nút "Thu gọn tất cả / Mở rộng tất cả" ở thanh công cụ mọi danh sách đương sự trong Soạn đơn (DsCongCu – Danh sách người khởi kiện, người bị kiện…); giữ dòng số đếm ("1 người khởi kiện").
- 23/11/2026 (v546): Nút thêm của mọi danh sách đương sự trong Soạn đơn (Bước 2: người khởi kiện, đồng khởi kiện – CoList; Bước 3: người bị kiện, người liên quan, người làm chứng – PartyList) đổi theo PA C kiểu 2 đã chọn: nút viền đỏ cỡ nhỏ (36px) ghi đủ đối tượng "+ Thêm người khởi kiện", "+ Thêm đồng khởi kiện", "+ Thêm người bị kiện"…; đã có người thì nằm bên phải hàng số đếm, chưa có ai thì căn trái ngay dưới tiêu đề khối. Thay cho "+ Thêm" trên tiêu đề khối (PA-D 21/11) ở các danh sách này; nút "+ Thêm" của thẻ người đại diện và các khối khác giữ nguyên. Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v547): Thẻ đương sự trong Soạn đơn (Bước 2 CoList, Bước 3 PartyList – dùng Sum) khi thu gọn hiện Họ tên + "Số CCCD: …" (tổ chức: "Mã số thuế: …") thay cho nhãn vai trò "Người khởi kiện"; mở ra giữ nhãn vai trò. Bước 3: tên lấy theo ô Họ và tên đang nhập; chưa có số giấy tờ thì chỉ hiện tên. Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v548): Tiêu đề thẻ đương sự trong Soạn đơn (người khởi kiện, đồng khởi kiện, người bị kiện, người liên quan, người làm chứng – Sum p.the) theo web: số tròn đỏ + "Người … n" + dòng "Họ tên · số giấy tờ"; chỉ 1 người thì không số tròn, nhãn không đánh số; thiếu số giấy tờ chỉ hiện tên, chưa nhập gì chỉ hiện nhãn; hiện cả khi mở và thu gọn (thay v547). Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v549): Đồng nhất chữ "Tỉnh/Thành phố": tiêu đề bảng chọn tỉnh của nhóm địa chỉ "Chọn Tỉnh/Thành phố" (trước "Chọn tỉnh/thành phố"); ô chọn tỉnh ở form địa chỉ nhận (TlSel) nhãn "Tỉnh/Thành phố" (trước "Tỉnh / Thành phố"), chữ gợi ý và tiêu đề bảng "Chọn Tỉnh/Thành phố". Câu lỗi "Vui lòng chọn tỉnh / thành phố" giữ nguyên. Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v550): Khối người có quyền lợi, nghĩa vụ liên quan (.ph-lq) đổi sang cột flex cách 14px – Có/Không, hàng số đếm + nút "+ Thêm người liên quan", thẻ không còn dính nhau. Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v551): Logic chung lỗi dưới ô (ktNghe/ktSoat – mọi màn dùng kiểm tra ktDom): dòng lỗi chỉ ẩn khi NSD đã thao tác ô đó và ô đã có giá trị (ô nhập có chữ, ô chọn đã chọn giá trị qua bảng chọn, nhóm radio đã chọn); chỉ bấm mở rồi đóng không chọn thì lỗi giữ nguyên. Sửa lỗi cũ: chọn Phường/Xã xong vẫn còn "Bắt buộc chọn phường/xã" (React vẽ lại làm mất lớp ph-loi nhưng còn dòng lỗi). Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v552): Soạn đơn khởi kiện Bước 4 (Nội dung, chế độ Nhập thông tin): bỏ câu mô tả "Trình bày diễn biến sự việc và yêu cầu cụ thể đề nghị Tòa án giải quyết.", chữ hướng dẫn dưới ô "Là mốc đối chiếu thời hiệu khởi kiện" và "Mô tả theo trình tự thời gian (tối thiểu 100 ký tự)" (lỗi tối thiểu 100 ký tự vẫn giữ). Bỏ cả câu "Bạn tự viết nội dung yêu cầu, mỗi yêu cầu một dòng kèm giá trị kê khai riêng. Tổng giá trị là căn cứ tính tạm ứng án phí có giá ngạch." dưới tiêu đề Yêu cầu Tòa án giải quyết. Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v553): Áp PA C công tắc thu gọn (chốt ở phiên fork, tai-lieu/cau-tra-loi-cong-tac-chon-2026-11-23.md): công tắc chọn loại đương sự (Loại người đồng khởi kiện, Loại người bị kiện, Loại người liên quan, Loại đối tượng, KindSeg) và câu Có/Không phân định ở Bước 1 – cao 36px (nút 32px + đệm 2px), ôm chữ, căn trái, giữ màu mục đang chọn (lớp .ph-seg-gon). Các công tắc khác (Loại tài khoản, Cách nhập nội dung…) giữ trải toàn dòng. Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v554): (1) Sửa công tắc thu gọn bị che chân – nút giữ min-height 40px gốc, đặt lại 32px. (2) Bảng "Chọn tệp từ kho dữ liệu cá nhân": 2 ô lọc "Tất cả loại tài liệu", "Mọi vụ án gắn kèm" (trước "Mọi lần gắn kèm") mở bảng chọn từ đáy luôn có ô tìm "Nhập để tìm", mục đầu "Tất cả…" để bỏ lọc, lọc danh sách tệp theo lựa chọn (như web modal-chon-tu-kho.tsx; danh mục loại là dữ liệu mẫu); bảng chọn nằm trên bảng kho. (3) Ô "Thời điểm phát sinh vụ việc" (Bước 4) đổi thành ô chọn có biểu tượng lịch, chạm mở bảng bánh xe 3 cột Ngày – Tháng – Năm (1950 – năm hiện tại, số ngày theo tháng), "Áp dụng" mới nhận (NgayChonO/NgayBanhXe). Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v555): Bước 6 Xem lại (Soạn đơn khởi kiện) – câu "Kiểm tra lại toàn bộ thông tin trước khi xác nhận đơn. Sau khi xác nhận…" đổi từ chữ xám thành khối cảnh báo vàng có biểu tượng (kytc-ban), dòng đầu đậm, dòng sau giải thích (PA B người dùng chọn). Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v556): Bước 6 Xem lại – khối "Gợi ý tòa án có thẩm quyền" bỏ câu mô tả "Chọn Tòa án tiếp nhận đơn theo thẩm quyền luật định. Chọn không đúng, Tòa án có thể chuyển đơn.". Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v557): Bước 6 – tiêu đề khối "Xem lại và Xác nhận" đổi thành "Xem lại và xác nhận". Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v558): Mọi khối Xem lại (RvKhoi .ph-rv2-b, PA 3 người dùng chọn): giữ kiểu cũ (nhãn xám 12px, giá trị 14px đậm vừa, không kẻ dòng) nhưng chia cột nhãn 25% · khoảng cách 5% · giá trị 70%, giá trị căn trái; giá trị quá 5 dòng rút 5 dòng + "Xem thêm" chữ đỏ, bấm mở tại chỗ, "Thu gọn" để đóng (RvKV/RvDai – áp mọi bảng nhãn–giá trị dùng RvKV). Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v559): "Xem thêm" ở khối Xem lại (giá trị quá 5 dòng) mở bảng từ đáy – tiêu đề là nhãn trường (ví dụ "Tóm tắt sự việc"), nội dung đầy đủ, đóng bằng ✕ hoặc chạm nền; bỏ mở rộng tại chỗ / "Thu gọn" (v558). Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v560): Khối Xem lại đổi tỉ lệ cột: nhãn 30% · khoảng cách 5% · giá trị 65% (trước 25/5/70). Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v561): Bước 7 Ký số (Soạn đơn khởi kiện) – bỏ câu mô tả "{Người khởi kiện} và từng {đồng khởi kiện} (nếu có) phải ký số trước khi đơn được nộp đến Tòa án. … vào mục \"Quản lý đơn\" để ký phần của mình." đầu khối Ký số. Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v562): Bước 6 Xem lại – (1) đơn đã xác nhận / đã có chữ ký số (chỉ xem sub6x, xác nhận lại sub6Lai) thì ẩn khối cảnh báo vàng "Kiểm tra lại toàn bộ thông tin…"; (2) ô cam kết đã tích ở chế độ chỉ xem giữ màu đỏ (brand-800) thay vì xám. Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v563): Khối Xem lại – nhãn và giá trị đồng nhất cỡ 14px/20px, chữ thường (400); màu giữ như cũ (nhãn ink-subtle, giá trị ink). Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v564): STT thẻ đương sự ở khối Xem lại (PA B người dùng chọn): số tròn nhỏ 22px, nền xám nhạt (surface-sunken), viền xám, số xám đậm 12px – thay số tròn đỏ. Bước 2, 3 giữ số tròn đỏ theo v548. Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v565): Áp kiểu Xem lại mới cho mọi màn Xem lại tương tự có thanh bước (.ph-stepbar-xl – nộp đơn kháng cáo, ý kiến về kháng cáo, cung cấp/giao nộp tài liệu, thay đổi/hủy BPKCTT, đơn yêu cầu khác, các màn ý kiến, PHPS ND-03 – ND-06, đơn phản tố/YCĐL, tạm chuyển giấy, đề nghị GĐT/tái thẩm, trích lục, đăng ký người bảo vệ…): cột 30% · 5% · 65%, nhãn và giá trị 14px chữ thường, giá trị căn trái; "Xem thêm" mở bảng từ đáy khi quá 5 dòng (các màn đều dùng RvKV); STT thẻ đương sự trong khối xem lại dạng số tròn xám. Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v566): Dữ liệu mẫu "Tóm tắt quá trình sự việc" (Soạn đơn khởi kiện – Bước 4 xem nhanh, Bước 6 Xem lại) đổi thành đoạn dài hơn 5 dòng (ND_TT_MAU, dữ liệu ví dụ) để thấy "Xem thêm" mở bảng từ đáy trên prototype. Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v567): Khối Xem lại – thay chữ đỏ "Xem thêm" bằng nút "Xem toàn bộ" (PA 4 người dùng chọn): nền xanh lá nhạt (success-tint), viền success-border, chữ và biểu tượng mắt màu success, cao 32px; bấm vẫn mở bảng từ đáy toàn văn. Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v568): Áp 3 lỗi đã chốt ở phiên fork (tai-lieu/cau-tra-loi-ndkk-sheet1-f-2026-11-21.md, mục "Lỗi prototype v564–v567"): (1) PA A – nút "Áp dụng" của mọi bảng chọn (LvSheet có LvRows/LvTam, kể cả bảng lọc Kho) khóa khi chưa đánh dấu mục nào hoặc ô tìm không ra kết quả; mục "Tất cả" mã rỗng tính là đã đánh dấu. (2) Bảng Tòa án nhận đơn đang tải (sub6TaiToa) có chân "Áp dụng", khóa khi đang tải (LvSheet p.chon). (3) Như web step-7.tsx: đóng hẳn bảng ký khi phiên còn hạn thì Bước 7 hiện khung vàng "Hồ sơ đang có người ký, hệ thống đang xử lý — vui lòng chờ rồi thử lại.", các nút "Ký số" khóa (cá nhân, nhóm đương sự, tổ chức); ứng dụng ký số xác nhận (mô phỏng 6 giây sau khi bấm Ký) thì chuyển "Đã ký"; hết phiên thì khung tắt, "Ký số" mở lại. Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v569): Áp quy tắc đã chốt ở phiên fork (tai-lieu/demo-cot-30-5-65-2026-11-23.md) cho mọi màn xem chi tiết chia khối trái phải: nhãn 30% · khe 5% · giá trị 65%, nhãn và giá trị căn trái, giá trị in thường (400) – áp 3 nhóm: khối ph-rvkv (màn chi tiết, các bước soạn, màn gửi thành công ph-ok-rows), khối tp-info-rows (chi tiết văn bản tống đạt, thanh toán), thẻ danh sách qc-ben. Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v570): Bổ sung quy tắc đã chốt ở phiên fork (demo-cot-30-5-65): nhãn và giá trị cỡ chữ 14px (line-height 20px) ở cả 3 nhóm khối nhãn–giá trị (ph-rvkv gồm ph-ok-rows, tp-info-rows, qc-ben) – trước nhãn 12px. Quy tắc đầy đủ: nhãn 30% · khe 5% · giá trị 65%, căn trái, giá trị in thường, cỡ chữ 14px. Kiểm tra: 1053 màn, 14 lỗi sẵn có (không tăng).
- 23/11/2026 (v571): Sửa lỗi Soạn đơn khởi kiện – Bước 7, bảng ký tài khoản tổ chức (tư cách Chữ ký cá nhân đại diện): chọn Người đại diện ký → Ký → Đóng ở Xác thực ký số để quay lại bảng ký thì ô Người đại diện ký trống ("Chọn người đại diện ký"). Nay ô vẫn hiện người đã chọn (vd. Nguyễn Văn Bình · Giám đốc) – áp cả khi quay lại bảng do hết thời gian chờ hoặc lỗi ký (Ký lại). Người dùng chọn phương án A cho câu hỏi testcase 23/11 (bằng chứng _bang-chung/NopDonKhoiKien/cau-hoi-23-11-nguoi-dai-dien-ky). Mã: s3.js KySheet truyền v: ddv[0] cho ChonDs.
- 23/11/2026 (v572): Bảng ký số theo logic web (người dùng 23/11 "làm theo web"; web components/ky-so/chon-chu-ky-so-phien.tsx – các khối chỉ hiện khi !phienId). Khi phiên ký đang chạy (đã bấm Ký, bấm Đóng ở Xác thực ký số để quay lại bảng): ẩn khối Tư cách ký + Người đại diện ký, nhãn và danh sách Nhà cung cấp chữ ký số, Ghi nhớ lựa chọn này, câu ghi chú ký từ xa; tệp chưa ký hiện vòng quay + [Mã tệp] (web TrangThaiIcon coPhien + docId); nút thành "Ký lại" khóa + vòng quay (web daTungKy: đã bấm Ký một lần thì nút là Ký lại). Giữ dòng "Đang chờ xác nhận trên ứng dụng {CA} — còn mm:ss · kiểm tra lúc …" (PA B v540, web không có). Phiên kết thúc lỗi/hết giờ: các khối hiện lại, giữ người đại diện và nhà cung cấp đã chọn (v571), nút "Ký lại" mở; xác nhận xong bảng tự đóng như cũ. Áp mọi bảng ký số (KySheet). Sửa lại mô tả "PA A như web: về bảng chọn nhà cung cấp" ở v540 – web không hiện danh sách nhà cung cấp khi đang chờ.
- 23/11/2026 (v573): Sửa lỗi trắng toàn bộ prototype khi vào "Bổ sung, sửa đổi hồ sơ – bước 4 xem lại và ký gửi" (bấm Tiếp theo từ bước 3 hoặc nhảy thẳng tới màn; lỗi có từ trước, v570 cũng bị). Nguyên nhân: hàm màn Bs4 gọi React.useState ngay trong thân hàm, còn khung renderScreen gọi hàm màn như hàm thường nên trạng thái nằm chung với khung Proto → sang màn có số trạng thái khác thì React báo lỗi #310. Sửa ở khung (proto.js): mọi màn vẽ qua thành phần ManHinh, kể cả màn nền dưới bảng chọn. Cùng lỗi tiềm ẩn ở dycCp (Đơn yêu cầu khác – 3 chi phí tố tụng) và xxl4 (Đề nghị xem xét lại quyết định mở / không mở thủ tục phá sản – 4 xem lại), nay đã hết. Kiểm tra: bước 3 → Tiếp theo → bước 4 → Ký số → Quay lại; nhảy lần lượt cả 1053 màn trong khung thật không trắng, không lỗi; quét chung vẫn 14 lỗi cũ.
- 23/11/2026 (v574): Áp quyết định của phiên fork (tai-lieu/cau-tra-loi-don-chua-luu-kntc-2026-11-23.md; web khieu-nai-hanh-chinh/index.tsx KhoiNhap): khối "Đơn chưa lưu" của Khiếu nại – Tố cáo hành chính. (1) Vào chức năng từ menu (màn complaints) luôn thấy khối với dữ liệu demo, trạng thái đang khai (bước 2/5 · Cá nhân, đơn vị bị khiếu nại); giữ màn complaintsNhapKy cho trạng thái đã ký số, chưa gửi (bước 5/5); các màn trạng thái khác (đang tải, lỗi, trong tố tụng) không đổi. (2) PA A như web: nền vàng nhạt (--warning-tint), viền vàng (--warning-border); thanh tiến độ đỏ (--brand-800) cao 6px theo số bước trên nền vàng – sửa lỗi thanh cao 0px (.dg-bar flex:1 trong khối xếp cột); nút "Tiếp tục khai" / "Tiếp tục gửi đơn" màu cảnh báo (--warning) chữ trắng, có mũi tên ›, trải toàn ngang (cỡ nhỏ 36px).
- 23/11/2026 (v575): Khối "Đơn chưa lưu" (Khiếu nại – Tố cáo hành chính) đổi lại kiểu cũ theo người dùng chọn "Kiểu trong ảnh" (thay PA A nền vàng của v574): nền trắng, nút "Tiếp tục khai" / "Tiếp tục gửi đơn" viền đỏ cỡ nhỏ (36px) căn trái, không mũi tên. Giữ phần đã chốt riêng ở phiên fork: vào chức năng từ menu luôn thấy khối (đang khai, bước 2/5); thanh tiến độ đỏ (--brand-800) cao 6px theo số bước, nền thanh xám (--surface-sunken).
- 23/11/2026 (v576): Áp quyết định của phiên fork (tai-lieu/cau-tra-loi-don-chua-luu-kntc-2026-11-23.md, mục "Nhãn quá dài trên thẻ danh sách KNTC hành chính"): thẻ danh sách Khiếu nại – Tố cáo hành chính bỏ nhãn loại đơn ("Khiếu nại", "Tố cáo"…) ở hàng trên; loại đơn ghi vào đầu dòng Thủ tục theo mẫu "{Loại đơn} - {tên thủ tục, chữ đầu viết thường}" (vd. "Tố cáo - hành vi vi phạm của cán bộ, công chức trong nhiệm vụ, công vụ", "Khiếu nại - hành vi hành chính của Tòa án"); hàng trên chỉ còn nhãn trạng thái và "Bảo vệ người tố cáo" (nếu có). Hồ sơ nhân thêm khi cuộn tải thêm mang theo tên thủ tục của hồ sơ gốc (trước hiện "—"). Mã: s5.js KnHcCard (bản gán lại đang chạy), knhcThuTuc, knThem.
- 23/11/2026 (v577): Sửa mã hồ sơ bị trùng ở các hồ sơ hiện thêm khi cuộn tải thêm (s5.js knThem): trước đây số = số gốc + 100 + thứ tự nên hai hồ sơ gốc khác nhau có thể ra cùng mã – danh sách Khiếu nại – Tố cáo hành chính trùng KN-2026-0115, KN-2026-0123; danh sách trong tố tụng trùng KNTT-2026-0110, KNTT-2026-0113. Nay mã trùng thì tăng tiếp tới mã chưa dùng (không trùng nhau, không trùng mã có sẵn). Kiểm tra: cuộn hết 2 danh sách, không còn mã hồ sơ trùng.
- 23/11/2026 (v578): Áp kết quả rà soát 11 điểm màn Khiếu nại, tố cáo của phiên fork (tai-lieu/ra-soat-kntc-11-diem-2026-11-23.md), 8 lỗi tab trong tố tụng: (2) Bộ lọc Áp dụng lọc thật theo Ngày gửi Từ ngày – Đến ngày; (3) Từ ngày, Đến ngày thành ô chọn ngày bánh xe DD-MM-YYYY, không hiện ngày, tháng sau hôm nay (NgayBanhXe maxNay), giữ câu lỗi và khóa Áp dụng khi Từ ngày sau Đến ngày; (4) Xóa nháp xác nhận xong thì thẻ nháp mất, số Lưu nháp giảm, thanh "Đã xóa bản nháp."; (5) Thử lại ở màn lỗi tải danh sách → đang tải → danh sách (hành chính và tố tụng); (7) liên kết "Đã gửi khiếu nại lần hai" giữ cuối thẻ, bấm được (trên lớp chạm thẻ), mở Chi tiết hồ sơ lần hai (complaintTtL2); (9) thêm hồ sơ mẫu Gửi lỗi KNTT-2026-0015, Bộ lọc Trạng thái hiện "Gửi lỗi · n" khi có hồ sơ hoặc đang chọn; (10) PA G nhãn trạng thái thẻ theo bảng màu Tag: Lưu nháp --tag-10, Đang gửi --tag-3, Gửi lỗi --tag-1, Đã gửi đơn --tag-7, Đang xử lý đơn --tag-9, Đã xử lý đơn --tag-6, chấm tình trạng cùng màu, chữ xám; đổi tên "Đang xử lý" → "Đang xử lý đơn", "Đã xử lý" → "Đã xử lý đơn"; (11) đổi Bộ lọc / tìm kiếm mà tải lỗi: giữ ô tìm, Bộ lọc, danh sách thay bằng màn lỗi có Thử lại – thêm màn complaintsTtLocTaiLoi, complaintsTtTimTaiLoi. Điểm 1, 6, 8 không sửa.
- 23/11/2026 (v579): Soạn đơn khởi kiện – thêm 3 màn mất kết nối, câu thông báo theo web (người dùng chọn "Theo web"; web không có câu mất kết nối dùng chung, hiện câu lỗi mặc định của từng thao tác): sub2MatMang – bảng Thêm đồng khởi kiện, dưới ô số hiện "Không tìm thấy người dùng với số CCCD trên. Đồng {người khởi kiện} phải có tài khoản trên Cổng dịch vụ tư pháp" (tổ chức: câu mã số thuế), bấm Đồng ý lại vẫn báo như vậy, không thêm người (web them-dong-nd-modal.tsx); sub5MatMang – thanh lỗi "Không chuyển đổi được "{tên tệp}" sang PDF. Vui lòng kiểm tra lại tệp hoặc chọn định dạng khác (PDF/JPG/PNG/DOCX)." (web step-5.tsx); sub4MatMang – cùng câu, cuối "(PDF/DOCX)" (web step-4.tsx).
- 23/11/2026 (v580): Soạn đơn – Bước 1 thu nhỏ khoảng trống (người dùng chọn PA A): giữa các phần Loại thủ tục / Lĩnh vực / Loại việc cụ thể còn 24px (trước 44px), từ thanh bước xuống phần đầu 16px, các phần liền một nền trắng, không kẻ; tiêu đề – nội dung mỗi phần giữ 12px. Áp cho mọi màn dùng bố cục Bước 1 này (sub1 và các biến thể, choose, chooseTc).
- 23/11/2026 (v581): Bảng chọn Loại việc cụ thể (Soạn đơn Bước 1, CaseTypes) – mỗi loại việc một thẻ (người dùng chọn PA A): thẻ nền trắng viền 1px --border, bo --radius-lg, cách nhau 8px, đệm 12px 14px; thẻ đang chọn viền 1.5px --brand-800, nền --brand-tint (như thẻ Chọn thủ tục); bỏ dấu tích. Các bảng chọn khác giữ dạng dòng.
- 23/11/2026 (v582): Trang chủ bỏ thẻ "Vụ án của tôi" (biểu đồ tròn theo trạng thái, Đã đánh dấu) và thẻ "Hộp thư tống đạt" (biểu đồ Chưa đọc/Đã đọc, dải văn bản có hạn xử lý, Đã đánh dấu) theo yêu cầu người dùng. Trang chủ còn: banner, Theo dõi vụ án, vụ việc, Việc cần làm, Lịch tố tụng. Gỡ 4 màn biến thể chỉ dùng để xem 2 thẻ này: homeHtGhim, homeHtGhimLoi, homeCases, homeCasesPin (mã HomeHopThu, HomeVuAnCard giữ lại, không còn gọi).
- 24/11/2026 (v583): Áp kết quả chốt ca F sheet 1 Vụ án (phiên fork, tai-lieu/ra-soat-vuan-sheet1-2026-11-24.md) – người dùng duyệt sửa màn Chi tiết vụ án (thay quyết định v539 giữ nguyên các tab). Danh sách Vụ án: bỏ nút sao chép mã ở thẻ và đầu Chi tiết (1.9); hàng 1 ô tìm + nút vuông biểu đồ tròn (biểu tượng mới chartPie), hàng 2 "{n} vụ án" + Bộ lọc; bảng từ đáy "Trạng thái vụ án" (biểu đồ + danh sách kiểu Phân loại thư + Áp dụng, nút có chấm khi lọc) (1.1). Chi tiết vụ án: banner gợi ý trước thanh tab mọi mức nền --warning-tint viền --warning-border, nút đỏ nút chính, tiêu đề nộp tiền 14 (1.20); chấm "Có mục mới" tab Đơn (có YCĐL) và Văn bản tống đạt, tab Bản án / Quyết định chỉ hiện khi có văn bản (1.21); banner tạm đình chỉ / GĐT-TT câu web, nút Đề nghị tiếp tục giải quyết vụ án (1.22, 1.23); nút Nộp đơn phản tố / YCĐL khóa + dòng lý do (1.24); tab Đơn theo web mới: dòng phụ, 2 ô lọc kênh nộp / lần thụ lý, thẻ đơn (Mã đơn, Người nộp + Bạn, Kênh nộp, Ngày nộp, Lần thụ lý, Xem đơn › / Chưa có tệp đơn), khối Giao nộp / sao gửi / cung cấp (1.26); bảng Chọn loại đơn cần tạo: thêm Đề nghị miễn, giảm tạm ứng án phí, nhãn Sau thụ lý / Trước & sau thụ lý, loại khóa mờ + lý do (1.27); Các cấp xét xử: đầu khối "{cấp} {số thụ lý}", giai đoạn tố tụng, dòng phiên, lý do mở giai đoạn, kết quả, ghi chú khóa; chỉ hiện cấp có dữ liệu (1.28, 1.29); Lịch phiên tòa dùng thẻ Buổi phải dự (thêm biến thể báo vắng, hết hạn, tạm dừng), không nút hoãn (1.30, 1.31); Văn bản tống đạt: nút viền Kháng cáo (1.37); Tài liệu, chứng cứ: bỏ ghi chú đầu tab, (i) --brand-text sau tiêu đề mở bảng Quyền tiếp cận, bỏ nút Thêm khối đã nộp, thêm nhóm cung cấp theo yêu cầu / được sao gửi, khối của tòa gom theo văn bản (1.38, 1.39); Bản án / Quyết định: 2 khối, thẻ nhãn Số / cấp / hiệu lực, Mở ở Hộp thư + liên kết trích lục, khóa có lý do, bỏ ghi chú Điều 219 (1.40, 1.41); Lịch sử vụ án: tiêu đề tình trạng, đậm mốc hiện hành, bỏ dấu › (1.42); trạng thái đang tải / lỗi + Thử lại / rỗng từng tab theo câu web (1.18). Báo vắng mặt: lỗi tệp vượt quá 10MB, màn attendAbsentFileBig (1.33). Bỏ 2 màn casesCopied, caseDetailCopied; thêm 45 màn mẫu.
- 25/11/2026 (v584): Trả lời 4 câu hỏi sau v583: (1) nút "Đề nghị tiếp tục giải quyết vụ án" giữ mở bước 1 Đơn yêu cầu khác; (2) thẻ phiên giữ khối xám "Đã báo vắng mặt" và khối cảnh báo "hết hạn xác nhận"; (3) không khóa "Đơn yêu cầu, đề nghị khác trong tố tụng" trong bảng Chọn loại đơn; (4) ô lọc đã chọn ở tab Đơn trong vụ án không còn nổi bật (bỏ viền đỏ va5-loc-on), hiển thị như ô chưa chọn.
- 25/11/2026 (v585): Danh sách Vụ án (và Vụ việc phục hồi phá sản) chép kiểu thẻ Danh sách đơn khởi kiện – chỉ chép style, giữ trường của vụ án: hàng đầu nhãn trạng thái + sao; tên vụ án; khối nhãn – giá trị (Mã vụ án/vụ việc, Loại án/vụ việc, Tư cách, Cấp xét xử, Tòa án, Thụ lý, Phiên tòa, Hạn kháng cáo); thanh tiến trình tố tụng dưới vạch như khối Việc cần làm. Bỏ ô viết tắt loại án và "Xem chi tiết ›" (chạm cả thẻ để mở). Giữ header, ô tìm + nút Trạng thái vụ án, hàng số vụ án + Bộ lọc, dải nhắc phiên tòa.
- 25/11/2026 (v586): Thẻ danh sách Vụ án / Vụ việc phục hồi phá sản bỏ thanh tiến trình tố tụng (người dùng yêu cầu). Màn Chi tiết vụ án giữ nguyên.
- 25/11/2026 (v587): Thẻ danh sách Vụ án / Vụ việc phục hồi phá sản theo ảnh người dùng: nhãn trạng thái + sao, tên, 5 dòng nhãn – giá trị không dấu hai chấm: Mã định danh, Ngày thụ lý, Tư cách, Cấp xét xử (chữ thường, cấp hiện tại), Tòa án. Bỏ Loại án, Phiên tòa, Hạn kháng cáo trên thẻ. Ngày giữ DD-MM-YYYY.
- 25/11/2026 (v588): Dải nhắc phiên tòa đầu danh sách Vụ án chép kiểu dải nhắc Danh sách đơn khởi kiện (QdBand: nền đỏ nhạt, hình chuông nhắc việc, tiêu đề đậm — mô tả, liên kết đỏ "Xem vụ án →", nút ✕). Giữ nội dung phiên và đích tab Lịch phiên tòa.
- 25/11/2026 (v589): Mã định danh trên thẻ danh sách Vụ án / Vụ việc theo cấu trúc HSVA{yy}-{yyyyMMddHHmmss} (người dùng đưa mẫu HSVA26-20261124113536); dữ liệu mẫu suy từ ngày thụ lý. Dải nhắc, ô tìm và màn chi tiết vẫn dùng mã vụ án cũ.
- 25/11/2026 (v590): Mã định danh HSVA{yy}-{yyyyMMddHHmmss} dùng cả ở dải nhắc phiên tòa đầu danh sách, đầu màn Chi tiết vụ án và tab Thông tin chung (nhãn "Mã vụ án" → "Mã định danh"); ô tìm danh sách tìm được theo mã định danh. Các màn soạn đơn khác vẫn giữ mã vụ án cũ.
- 25/11/2026 (v591): Danh sách Vụ án / Vụ việc: bỏ nút Trạng thái vụ án (biểu đồ tròn); nút Bộ lọc lên cùng hàng ô tìm (ô tìm bo tròn theo quy tắc chung); hàng dưới chỉ còn số vụ án.
- 25/11/2026 (v592): Danh sách Vụ án / Vụ việc bỏ dòng số vụ án ("55 vụ án") dưới hàng tìm kiếm.
- 25/11/2026 (v593): Chi tiết vụ án – tab Thông tin chung: khối việc "Cung cấp tài liệu, chứng cứ" + Xem đơn / In, xuất hồ sơ rộng 100% như các khối FCard (bỏ lề hai bên, bo góc, đổ bóng; viền trên/dưới, đệm 16px).
- 25/11/2026 (v594): Chi tiết vụ án – tab Thông tin chung: bỏ dòng "In / xuất hồ sơ", khung viền chỉ còn "Xem đơn".
- v595 (25-11-2026): Chi tiết vụ án – thêm 55 tình trạng giải quyết (DM_TRANGTHAI × DM_TINHTRANG), mỗi tình trạng 2 màn: Thông tin chung (khối hành động theo MATRAN_BIEUMAU_HANHDONG) và Tạo đơn (mở/khóa/điều kiện theo luật web chi-tiet.tsx); nhóm "Vụ án – Trạng thái và tình trạng giải quyết (55 tình trạng)". Hạn để [hạn xử lý]; ACTION_058/059 chưa có tên.
- v596 (25-11-2026): Vụ án – thẻ danh sách hiện đủ nhãn trạng thái + nhãn tình trạng (tình trạng có chấm, dài thì cắt "…"); bộ màu nhãn theo token tag của design system: trạng thái Đang giải quyết xanh dương (tag-8), Đã tuyên án vàng (tag-3), Có hiệu lực/Đã giải quyết xanh lá (tag-5), Tạm đình chỉ cam (tag-2), Đình chỉ xám, Đang xét lại tím (tag-10); tình trạng theo nhóm nghĩa: thụ lý/chung xanh dương (tag-8), xét xử/phiên tòa/hội nghị chủ nợ xanh ngọc (tag-7), hòa giải lục ngọc (tag-6), cần bổ sung nâu vàng (tag-13), hoãn/tạm ngừng/tạm đình chỉ cam (tag-2), đình chỉ/không mở/không công nhận xám, xét lại tím (tag-10), có hiệu lực xanh lá (tag-5), đã tuyên án vàng (tag-3), giải quyết kháng cáo/khiếu nại chàm (tag-9), phục hồi chàm đậm (tag-19). Áp cả đầu màn Chi tiết vụ án.
- v597 (25-11-2026): Ghi chú "Một số thông tin của đương sự khác được ẩn nhằm bảo vệ dữ liệu cá nhân." đổi thành khung cảnh báo vàng (NvCall warning, biểu tượng khóa), đặt ngay dưới dòng đếm đương sự đầu khối Các bên đương sự / Các bên trong vụ việc (PA A); áp cả Chi tiết vụ án, Chi tiết vụ việc.
- v598 (25-11-2026): Vụ án – mỗi trạng thái một màu, mỗi tình trạng một màu. Trạng thái: nhãn nền nhạt (token tag; thêm màu cho Đang xử lý đơn, Đang xử lý, Đã giải quyết, Đã xử lý). Tình trạng: kiểu thẻ Đơn (chấm + chữ màu) với bảng màu mới --st-1..--st-60 (20 sắc độ × 3 mức đậm, chữ đạt tương phản ≥ 4.5:1 trên nền trắng), gán theo tên tình trạng. Thêm màn tra cứu "Bộ màu trạng thái, tình trạng vụ án" (vaBangMau) đầu nhóm 55 tình trạng.
- v599 (25-11-2026): Nhãn trạng thái vụ án chuyển tông trung tính – nền xám chung (surface-sunken, viền border), chữ mỗi trạng thái một màu riêng đã giảm bão hòa (35% độ bão hòa của token tag, tương phản ≥ 4.5:1); Đình chỉ chữ ink-subtle. Tình trạng giữ bảng màu --st-1..60.
- v600 (25-11-2026): Chi tiết vụ án (55 tình trạng) – Việc cần làm theo PA B: tiêu đề "Việc cần làm" + số đếm, chỉ hiện việc mới nhất được nhận (dòng "Nhận [ngày nhận việc] · Hạn [hạn xử lý]"), nút chữ "Xem tất cả" mở rộng tại chỗ, bấm lại "Thu gọn"; chỉ 1 việc thì không có tiêu đề/nút.
- v601 (25-11-2026): Việc cần làm kiểu PA B áp cho cả màn Chi tiết vụ án gốc (caseDetail…): tiêu đề "Việc cần làm" + số đếm luôn hiện khi có việc; "Xem tất cả / Thu gọn" chỉ hiện khi có từ 2 việc trở lên (màn gốc hiện có 1 việc mẫu nên không có nút). Áp chung cho nhóm 55 tình trạng.
- v602 (25-11-2026): Việc cần làm tuân theo trạng thái + tình trạng vụ án và tư cách người xem: tra MATRAN_BIEUMAU_HANHDONG theo mã tình trạng × LOAI_DOITUONG (TGTTDS_01 Nguyên đơn, 02 Bị đơn, 12 Người yêu cầu, 22 Người có QL, NV liên quan, 24 Người bị yêu cầu); áp cho màn vụ án gốc và nhóm 55 tình trạng (tư cách mẫu Nguyên đơn); việc trùng tên chỉ hiện 1; tình trạng không có việc cho tư cách thì không hiện khối việc. Vụ án mẫu gốc DS-2026-0012 đổi tình trạng sang GS-28 "Yêu cầu bổ sung tài liệu, chứng cứ" (việc: Cung cấp tài liệu, chứng cứ có hạn + Bổ sung tài liệu, chứng cứ). Bỏ 2 việc mẫu cố định của bản dựng trước.
- v603 (25-11-2026): bảng "Chọn loại đơn cần tạo" ở Chi tiết đơn và Chi tiết vụ án theo PA A (dòng phẳng, ô biểu tượng 40px, màu M1: tag-9, tag-2, tag-3, tag-10); NVTC 1.2 nút nộp tiền ở Danh sách đơn và Chi tiết đơn mở thẳng Cổng DVCQG; 1.17 bỏ nhãn "Đã nộp", khoản miễn ghi "Không phải nộp"; 1.18 thẻ nhóm Đã nộp, được miễn chỉ bấm nút (Tải biên lai PDF / Xem quyết định miễn / Xem chi tiết); 1.24 nút "Đề nghị miễn, giảm" trong khối Cách nộp khi khoản chưa nộp được.
- v604 (25-11-2026): áp bộ màu Status-color (st-1…st-30, skill gen-ui-mobile) cho trạng thái và tình trạng Vụ án, Đơn. Trạng thái: nhãn nền -tint, viền -border, chữ st-N, mỗi trạng thái 1 màu (Vụ án 10, Đơn 5). Tình trạng: chấm -dot + chữ st-N, dùng lại màu theo thứ tự danh sách, bước 7 trên vòng 29 màu (bỏ st-30). Màn vaBangMau thành bảng tra Status-color của Vụ án và Đơn.
- v605 (25-11-2026): Status-color còn 22 màu (bỏ hồng, tím st-18…24, st-29). Trạng thái Vụ án: Đình chỉ, Tạm đình chỉ cùng đỏ gạch st-1, nhãn nền 16%, viền 45%, chữ đậm; Đang giải quyết st-15, Đã tuyên án – trong thời hạn kháng cáo st-13, Bản án có hiệu lực st-9, Đang xét lại st-17, Đang xử lý đơn st-27, Đang xử lý st-16, Đã giải quyết st-11, Đã xử lý st-30. Đơn: Chờ ký số st-25. Tình trạng dùng 21 màu (bỏ st-30), bước 5.
- v606 (25-11-2026): Vụ án – dòng "Đã nhập vào {mã hồ sơ}" dưới tên vụ án (thẻ danh sách + Chi tiết vụ án; web vu-an/index.tsx – maHoSoNhapVao): biểu tượng ⓘ, chữ "Đã nhập vào" + mã đậm, ›, viền liền; màu vàng nhạt (nền --warning-tint, viền --warning-border, chữ --tag-3-text); chạm mở vụ án đích. Mẫu: GS-36 nhập vào DS-2026-0012.
- v607 (25-11-2026): Vụ án – dòng "Đã nhập vào" trên thẻ danh sách chuyển xuống cuối thẻ (dưới Tòa án); chạm dòng mở thẳng chi tiết vụ án đích, không qua chi tiết vụ án hiện tại (lớp phủ thẻ không chặn bấm). Chi tiết vụ án giữ vị trí dưới tên.
- v608 (25-11-2026): Màn soạn (mọi màn có "Lưu nháp" trên thanh tiêu đề) – bấm ‹ hiện hộp giữa màn "Thoát khi chưa hoàn tất?" (app: hooks/useConfirmExitWizard.tsx; kiểu hộp "Đổi loại việc?"): hình minh họa nộp đơn + huy hiệu cảnh báo, câu "Bạn có muốn lưu nháp nội dung đang nhập trước khi thoát không?", nút đỏ "Lưu nháp và thoát" (chạy Lưu nháp), nút xám "Thoát, không lưu" (quay lại), ✕ = Ở lại. Màn mẫu: sub2Thoat.
- v609 (25-11-2026): Bấm ‹ ở 5 luồng soạn nhiều bước không có "Lưu nháp" (Giao nộp tài liệu, chứng cứ; Thay đổi, rút kháng cáo; Đăng ký người bảo vệ bước 1, 2, 3, 5; Yêu cầu tạm chuyển sang giấy; Chuyển giấy đến khi kết thúc hồ sơ) – hộp giữa màn "Thoát khi chưa hoàn tất?" bản không lưu: "Nội dung đang nhập sẽ không được lưu. Bạn có chắc muốn thoát không?", nút đỏ "Ở lại", nút xám "Thoát, không lưu", không có ✕. Không áp cho bước 7 Ký số và các bước chỉ xem. Màn mẫu: evidence2Thoat.
- v610 (26-11-2026): Đầu màn Chi tiết vụ án (PA 3B, người dùng chọn sau demo de-xuat/demo-dau-man-vu-an-pa3-2026-11-26.html): bỏ ô chữ viết tắt lĩnh vực; dòng mã hồ sơ · loại vụ án thành chữ thường 12px xám như đầu màn Chi tiết đơn; "Tư cách của bạn" và mới thêm "Lần thụ lý hiện tại" (theo web chi-tiet.tsx: mã vụ án của lần thụ lý mới nhất, chỉ hiện khi có mã hồ sơ) đặt trong một khối xám, mỗi dòng có biểu tượng (người, cán cân), nhãn xám + giá trị đậm. Nhãn tình trạng giữ chấm + chữ (người dùng tạm bỏ qua). Mã: VaHead (s5.js), lớp .va4-tcl (page.css).
- v611 (26-11-2026): Đầu màn Chi tiết vụ án – giãn khoảng cách giữa khối xám (Tư cách của bạn / Lần thụ lý hiện tại) và thanh Cấp xét xử từ 12px lên 24px (.va4-tcl thêm margin-bottom 12px).
- v612 (26-11-2026): Chi tiết vụ án – khối Các bên đương sự (tab Thông tin chung và biến thể s5.js ~7185): bỏ dòng đếm "1 người khởi kiện · 1 người bị kiện · 1 người có quyền lợi, nghĩa vụ liên quan"; thẻ đương sự đổi vị trí: tên + nhãn "Bạn" cùng hàng bên trái, vai trò tố tụng (Nguyên đơn, Bị đơn, Người có quyền lợi, nghĩa vụ liên quan) thành nhãn cùng kiểu "Bạn" ở góc phải, dài thì cắt "…". Chỉ áp màn Chi tiết vụ án (DtParty có vtNhan); thẻ đương sự ở Chi tiết đơn, phá sản giữ nguyên.
- v613 (26-11-2026): Chi tiết vụ án – tab Lịch phiên tòa, thẻ phiên (case 1.30 sheet 1 file TATC_Mobile_TC_VuAn.xlsx, người dùng duyệt sau demo de-xuat/demo-vu-an-1-18-1-30-2026-11-26.html): (a) nhãn "Mở lại sau tạm ngừng" cạnh trạng thái và khối "Lịch sử thay đổi lịch (n lần)", thêm màn caseDetailHearChange; (b) nút "Chi tiết phiên"; (c) chữ theo web: "Chưa trả lời · hạn …", "Đã xác nhận tham dự lúc …", "Hết hạn xác nhận." đầu câu hết hạn, "Vào phòng chờ trực tuyến", "Xem văn bản gốc". Chỉ áp thẻ của tab (cờ va5 trong vaHear5); thẻ ở màn Lịch tố tụng giữ nguyên. Cùng đợt: case 1.1, 1.9, 1.18 người dùng chọn không bổ sung.
- v614 (26-11-2026): Chi tiết vụ án – đầu màn, thanh Cấp xét xử giãn rộng cân đối: cột 1fr 3fr 1fr (bước đầu, cuối sát mép hơn), đường nối tính lại theo cột; chỉ áp .va4-head, thanh tiến trình ở màn khác giữ nguyên.
- v615 (26-11-2026): Chi tiết vụ án – thẻ đương sự đồng nhất kiểu khối "Định danh & tình trạng vụ án" (người dùng duyệt sau demo de-xuat/demo-the-duong-su-2026-11-26.html): nhãn 30% · khe 5% · giá trị 65%, nhãn và giá trị 14px, giá trị chữ thường. Người dùng yêu cầu áp cả thẻ cùng kiểu: mọi thẻ DtParty (Chi tiết vụ án, Chi tiết đơn, phá sản – 17 màn đơn + các màn vụ án). Đầu thẻ (kiểu v612) chỉ ở Chi tiết vụ án.
- v616 (26-11-2026): Chi tiết vụ án (kết quả test sheet 1 TATC_Mobile_TC_VuAn.xlsx chạy 26-11 trên v615, người dùng duyệt demo de-xuat/demo-vu-an-1-30-1-38-2026-11-26.html): (1.30) thẻ phiên tab Lịch phiên tòa, phiên trực tuyến thêm dòng "Điểm cầu tham dự: …" (tên điểm cầu đã chọn in đậm / "Điểm cầu cá nhân (tự bảo đảm thiết bị qua Tokenized URL)" khi đã xác nhận chưa chọn / "Chưa đăng ký điểm cầu (mặc định Điểm cầu cá nhân)"), theo web phien-vu-an-section.tsx; thẻ ở Lịch tố tụng giữ nguyên. (1.38) tab Tài liệu, chứng cứ thêm nhóm "Đơn yêu cầu áp dụng biện pháp khẩn cấp tạm thời" (tài liệu kèm đơn phái sinh của chính người dùng, nhóm theo loại đơn – web nhomPhaiSinh), đếm 8 tài liệu.
- v617 (26-11-2026): Chi tiết vụ án – đầu màn, dòng mã định danh · loại án in đậm (font-weight 600, giữ cỡ 12px, màu xám).
- v618 (27-11-2026): Chi tiết vụ án – tab Đơn trong vụ án, bỏ dòng mô tả "Gồm đơn bạn nộp qua Cổng và đơn Tòa án tiếp nhận trực tiếp".
- v619 (27-11-2026): Chi tiết vụ án – nhãn vai trò trên thẻ đương sự theo Status-color, kiểu nền đậm (nền 16%, viền 45%, chữ 700), PA D người dùng chọn sau demo de-xuat/demo-vai-tro-status-color-pa-2026-11-27.html: Nguyên đơn st-26 Đỏ rượu, Bị đơn st-16 Xanh thép, Người có quyền lợi, nghĩa vụ liên quan st-5 Ô liu (SC_VT trong s5.js). Vai trò khác giữ nhãn cũ; nhãn "Bạn" giữ nguyên.
- v620 (27-11-2026): hoàn tác v619 theo yêu cầu người dùng – nhãn vai trò thẻ đương sự Chi tiết vụ án trở lại như v618 (xám info); mã nguồn khôi phục từ bản sao lưu trước v619, bản dựng trùng v618.
- v621 (27-11-2026): Chi tiết vụ án – thẻ đương sự gọn (PA 2 kiểu 1, người dùng chọn sau demo de-xuat/demo-duong-su-gon-2026-11-27.html): hàng 1 họ tên + nhãn "Bạn", hàng 2 tư cách chữ xám nhỏ (thay nhãn tư cách bên phải của v612), mũi tên ›; chạm mở rộng tại chỗ hiện Số CCCD, Điện thoại, Địa chỉ, người đại diện…, chạm lần nữa thu lại; mặc định thu (DtPartyGon trong s2.js). Thẻ đương sự Chi tiết đơn, phá sản giữ nguyên.
- v622 (27-11-2026): Chi tiết vụ án – khối Các bên đương sự theo PA C3 (người dùng chọn sau demo de-xuat/demo-khoi-duong-su-ux-2026-11-27.html, ảnh demo-khoi-duong-su-pa-c-2026-11-27.png): thẻ của bạn ở đầu, nền trắng viền trái đỏ (brand-800); nhóm "Đương sự khác (n)" kèm dòng khóa "Một số thông tin được ẩn nhằm bảo vệ dữ liệu cá nhân." (thay khung cảnh báo vàng v597), các thẻ liền một khối có đường kẻ; tiêu đề "Thao tác" trên 3 nút chức năng; giữ thẻ gọn mở rộng tại chỗ của v621 (VaDuongSu trong s5.js). Bản gốc VaTabGoc giữ nguyên.
- v623 (27-11-2026): Chi tiết vụ án – khối Các bên đương sự: bỏ vạch đỏ bên trái thẻ của bạn (nền trắng viền thường như thẻ khác); thẻ của bạn luôn hiện đủ thông tin (Số CCCD, Điện thoại, Địa chỉ, người đại diện, người bảo vệ), không thu gọn, không mũi tên; đương sự khác giữ thẻ gọn mở rộng tại chỗ (DtPartyGon trong s2.js).
- v624 (27-11-2026): Chi tiết vụ án – dòng khóa "Một số thông tin được ẩn nhằm bảo vệ dữ liệu cá nhân." dưới "Đương sự khác (n)" đổi sang khung vàng nhạt (PA B, người dùng chọn sau demo de-xuat/demo-dong-khoa-mau-2026-11-27.*): nền warning-tint, viền warning-border, chữ warning 500 12px, biểu tượng khóa warning-dot, đệm 8px 10px, bo góc (.vds-oh small trong page.css).
- v625 (27-11-2026): Chi tiết vụ án – thẻ của bạn trong khối Các bên đương sự bỏ lớp bóng viền trong 1px (box-shadow inset của .sk-ct) chồng lên viền 1px, chỉ còn viền mảnh 1px như khối Đương sự khác (.dt-party.dpg-ban trong page.css).
- v626 (27-11-2026): Chi tiết vụ án (và các màn dùng VaViecDs: caseDetail*, dm0–dm54, pykAgain, yykAgain) – bỏ dòng "Xem đơn TN-20261020-0012" dưới khối Việc cần làm (người dùng yêu cầu bỏ); vụ án không có việc cần làm thì không còn khối trống (VaViecDs trả về null, s5.js).
- v627 (27-11-2026): Chi tiết vụ án (và các màn dùng VaViecDs) – khối Việc cần làm thu gọn / mở rộng theo PA B (người dùng chọn sau demo de-xuat/demo-viec-can-lam-2026-11-27.*): bỏ nút "Xem tất cả" ở tiêu đề; hiện đủ việc mới nhất; các việc còn lại gom thành ô viền nét đứt vàng "+n việc khác" kèm tên các việc (chữ xám, cắt "…"), mũi tên xuống; chạm bung tại chỗ, cuối khối nút chữ "Thu gọn ⌃" (VaViecDs, vaViecTim, vaViecTen trong s5.js; .dv-them, .dv-thu trong page.css).
- v628 (27-11-2026): Chi tiết vụ án – khối Các bên đương sự: tiêu đề "Thao tác" đổi thành "Gửi đề nghị đến Tòa án" kèm dòng "Bạn lập đơn trên ứng dụng, ký số và gửi Tòa án xem xét."; 3 nút thao tác theo PA D (người dùng chọn sau demo de-xuat/demo-thao-tac-2026-11-27.*): mỗi việc một thẻ viền mảnh, tên + mô tả ngắn (lấy theo giải thích loại yêu cầu DYC), bên phải chữ "Lập đơn →" màu brand-text (VaActs, VA_ACTS_MO trong s5.js; .vds-tt, .va-actd* trong page.css).
- v629 (27-11-2026): Chi tiết vụ án (mọi màn dùng VaHead) – bỏ thanh Cấp xét xử "Thụ lý – Sơ thẩm – Phúc thẩm" (T.CaseProgress) ở đầu màn theo yêu cầu người dùng; đầu màn còn mã · loại án, tên vụ án, nhãn trạng thái, khối Tư cách của bạn / Lần thụ lý hiện tại. Thanh tương tự ở Chi tiết phá sản (s2.js headExtra) giữ nguyên. CSS v614 cho .va4-head .tp-cprog không còn tác dụng.
- v630 (27-11-2026): Chi tiết vụ án – đổi ký tự "&" thành "và" theo yêu cầu người dùng: tiêu đề khối "Tòa án và hội đồng xét xử", "Định danh và tình trạng vụ án" (s5.js). Đã quét chữ hiển thị mọi màn caseDetail* và dm0–dm54 cùng các tab: không còn "&". Còn "&" ở màn chọn loại đơn mở từ vụ án ("Giao nộp & sao gửi tài liệu, chứng cứ", "Trước & sau thụ lý") – chưa đổi, chờ người dùng quyết định.
- v631 (27-11-2026): Màn chọn loại đơn mở từ vụ án và dữ liệu việc dm0–dm54 – đổi "&" thành "và" theo yêu cầu người dùng: "Giao nộp và sao gửi tài liệu, chứng cứ" (s5.js), nhãn giai đoạn "Trước và sau thụ lý" (3 chỗ s5.js, 70 chỗ dữ liệu DM trong proto.js). Bản dựng không còn "Giao nộp & sao" / "Trước & sau".
- v632 (27-11-2026): Vụ án, vụ việc của tôi – bổ sung theo danh sách thay đổi (đã demo, người dùng chốt từng câu): thẻ dòng "Thụ lý" theo web "ngày · Số thụ lý: số" (chưa có số để [Số thụ lý]; DS-2026-0012 = 12/2026/TLST-DS); bộ lọc Cấp xét xử theo danh sách người dùng gửi (Giám đốc thẩm, Phúc thẩm, Sơ thẩm, Thủ tục xem xét lại quyết định của Hội đồng TP TANDTC, Tái thẩm; lọc theo đầu chuỗi nên "Sơ thẩm lần 2" thuộc Sơ thẩm); trạng thái thêm "Đã nhập vào vụ án khác" (chỉ Vụ án, vụ việc của tôi, lọc vụ án có nhapVao); chữ gợi ý ô tìm "Tìm theo mã hồ sơ, tên vụ án, mã đơn…"; thẻ khóa (PA B) khi không tham gia lần thụ lý hiện tại: chỉ tên vụ án, Tòa án, Thụ lý + dòng "Bạn không tham gia lần thụ lý này: chỉ xem được tòa, số và ngày thụ lý" (chữ web); 3 vụ án mẫu DS-2024-0031 (Giám đốc thẩm), DS-2025-0044 (Sơ thẩm lần 2), KT-2026-0003 (thẻ khóa); tab Chi tiết vụ án "Bản án, quyết định"; 4 tab Lịch phiên tòa, Văn bản tống đạt, Tài liệu chứng cứ, Lịch sử vụ án có bộ lọc lần thụ lý (PA B, không nhãn từng mục). Dòng "Đã nhập vào" giữ nguyên.
- v633 (27-11-2026): Chi tiết vụ án, khối "Gửi đề nghị đến Tòa án" – chữ "Lập đơn →" ở mỗi thẻ thành biểu tượng (+) trong nền tròn nhạt brand-tint 32px (PA B, đã demo); nút có aria-label "Lập đơn + tên việc".
- v634 (27-11-2026): Chi tiết vụ án, khối "Gửi đề nghị đến Tòa án" – bỏ dòng mô tả "Bạn lập đơn trên ứng dụng, ký số và gửi Tòa án xem xét." dưới tiêu đề.
- v635 (27-11-2026): Chi tiết vụ án, tab Các cấp xét xử – khối "Giai đoạn tố tụng" quay dọc timeline (PA A, đã demo): đủ các bước nối vạch dọc; bước đã qua dấu ✓ đỏ, chữ đen; bước hiện tại chữ đậm, vòng sáng brand-tint quanh số, không chữ "Giai đoạn hiện tại"; bước chưa đến chữ xám. VaGdStep thêm thuộc tính doc (chỉ tab này), thanh ngang ở chỗ khác giữ nguyên.
- v636 (27-11-2026): Chi tiết vụ án, tab Các cấp xét xử – bỏ dòng phiên (ngày giờ · hình thức · phòng xử án · trạng thái phiên) dưới khối Giai đoạn tố tụng.
- v637 (27-11-2026): Chi tiết vụ án theo trang "Vụ án của tôi" bản 1.2 (6 câu: 1–3 PA A, 4–6 PA B) – tab Bản án, quyết định sau Các cấp xét xử, có bộ lọc lần thụ lý "mã · cấp (hiện tại)"; khối Định danh (Mã hồ sơ vụ án, Mã vụ án lần hiện tại, số/ngày thụ lý giai đoạn trước, Vụ án đã nhập vào); thẻ mỗi lần thụ lý có nhãn trạng thái, Mã vụ án, "Sơ thẩm · Lần 2", khối bản án/quyết định có nhãn Bị kháng cáo/kháng nghị/hủy, bỏ dòng Kết quả; banner một dòng trước thanh tab (thụ lý lại, chuyển tòa, gộp, không tham gia); nhóm "Đương sự từ vụ án [Mã hồ sơ bị nhập]"; vụ án bị nhập / không tham gia ẩn 3 nút, chỉ còn dòng khóa; thêm màn mẫu caseDetailPtCap, Gdt, StLai, ChuyenToa, Gop, GopDon, Nhap, Ktg.
- v638 (28-11-2026): Đơn yêu cầu khác theo 16 câu chốt ở phiên fork (de-xuat/demo-don-yeu-cau-khac-2026-11-27/TONG_HOP.md) – bước 1 không chọn sẵn, bỏ thẻ Đang xây dựng, nút Hủy, lỗi khi chưa chọn, hộp cảnh báo thời điểm (Thay đổi THTT) và hộp hạn chứng cứ; vào từ nút ở Chi tiết vụ án chỉ hiện đúng loại, không chọn lại ("Đổi vai trò tố tụng" mở loại Thay đổi THTT theo web); bước 2 lỗi dưới ô + số ký tự tối thiểu theo web, 1 ô Thông tin người làm chứng, mô tả web cho Thay đổi THTT, Bổ sung đương sự có ô CCCD / mã số thuế + nút Tra cứu; Chi phí theo lựa chọn, bắt buộc tích xác nhận; Tài liệu theo TlSd; Xem lại – ký theo KyGuiSd, sau ký các bước trước chỉ xem; Đã gửi theo OkSd; khối Bản nháp của bạn ở tab Đơn; đang tải nền trắng, màn chặn chung; không đặt chữ trên nền xám.
- v639 (30-11-2026): áp dụng 12 mục chọn 29-11 cho Hòa giải G17 (de-xuat/CHO_AP_DUNG.md) – G17-002 PA B (việc kèm khung 'Đối tượng xử lý · Theo văn bản' riêng, liên kết thành khối trắng mỗi dòng một liên kết); G17-029 PA E (ô nét đứt '+n việc khác' bung tại chỗ, 'Thu gọn'); G17-003 bỏ dòng trích yếu; G17-005 bỏ dòng Phiếu ý kiến, ý kiến đồng nguyên đơn bản 'Thẳng hàng' (tên + nhãn tư cách, Lựa chọn/Hòa giải viên, Trạng thái chữ thường); G17-006 PA C khối 100% (khối mã tiếp nhận, khối 'Nội dung đề nghị', Tài liệu chứng minh theo khối tải tệp chung không Kho, bỏ ký số tài liệu đính kèm); G17-013 bỏ dòng hướng dẫn, PA A hộp thời hạn + ô bất khả kháng trong khối trắng; G17-017 bỏ đoạn mô tả; G17-014/019 mỗi căn cứ một thẻ chữ thường, 2 lưu ý gom vào hộp info trong khối trắng (PA C).
- v640 (30-11-2026): áp các kiểu đã chốt cho mọi màn tương tự trong G17 – cụm Đề nghị hoãn phiên (G17-007/008/030/034, hàm HgDelay): mã tiếp nhận thành khối trắng như G17-006, các ô gom vào khối 'Nội dung đề nghị', tài liệu chứng minh theo khối tải tệp chung không Kho (bỏ nút viền 'Tải lên tài liệu chứng minh' và phần ký số tài liệu đính kèm); bước 4 Đề nghị xem xét lại (G17-016, Hgr4): 2 lưu ý cuối gom vào hộp info trong khối trắng như G17-019.
- v641 (30-11-2026): G17-010 bỏ dòng mô tả 'Các chức năng đối với vụ việc đang tham gia.' của bảng chọn Hòa giải, đối thoại; G17-018 (áp mọi luồng dùng TlSd: G07-005, G09-005, G10-006, G15-002, G16-027…) dòng lỗi gộp vào cuối khối tài liệu (TaiLieuCard nhận p.cuoi), bỏ khối trắng riêng q5s-loi.
- v642 (30-11-2026): G17-026 hộp lỗi tải tab Thông báo/Tống đạt hiện lại câu 'Không tải được danh sách văn bản.' (EmptyState kiểu mặc định chỉ đọc text, trước truyền title nên mất chữ).
- v643 (30-11-2026): G06-004 bỏ dòng mô tả 'Ghi chú cho cán bộ tiếp nhận, nếu cần.' ở bước 3 Bổ sung, sửa đổi hồ sơ; G06-023 (lỗi tải chi tiết đơn) bỏ nút 'Quay lại', chỉ còn 'Thử lại'; G06-024 (không tìm thấy đơn) bỏ nút 'Quay lại', quay về bằng ‹ trên thanh tiêu đề.
- v644 (30-11-2026): ô tải lên (ph-up2-it, kể cả trạng thái lỗi; dòng tải tài liệu tlb-b; nút thêm tệp va4-tep-add) đổi viền nét đứt thành nét liền mảnh 1px ở mọi màn (91 màn trong file tổng hợp, ví dụ G04-051).
- v645 (30-11-2026): bỏ mọi viền nét đứt còn lại – khối trống (kv-rong, lc-rong, knh-rong, ph-ds-rong, va5-rong, va5-khoa), ô mã QR (acc-qr-img), nút '+n việc khác' (dv-them) – đổi thành nét liền mảnh 1px (58 màn trong file tổng hợp, ví dụ G17-002, G39-002). Giữ khung tô sáng điểm bấm của công cụ xem prototype.
- v646 (30-11-2026): G05-007 Đơn phản tố, yêu cầu độc lập – bỏ hàng chip Tất cả loại / Phản tố / Yêu cầu độc lập, chuyển thành nhóm 'Loại đơn' (có số đơn) đặt trên 'Trạng thái đơn' trong bảng Bộ lọc; bảng lọc nhiều nhóm không hiện chip đang lọc cạnh nút, nút Bộ lọc hiện số điều kiện; loại đơn xác định bằng qdLoaiPt (YC hoặc tên bắt đầu 'Yêu cầu độc lập', còn lại Phản tố).
- v647 (30-11-2026): bỏ 5 bảng chọn kiểu Trang chủ cũ G02-005→009 (sh:services, sh:copies, sh:complaints, sh:reception, sh:support – đã thay bằng Tất cả chức năng G02-002 và tab Dịch vụ và hỗ trợ G32-001) cùng 23 luật bấm kèm theo; G05-010 tab phản tố chưa có đơn vẽ lại theo bố cục mới (đầu màn chọn loại đơn như G05-007), bỏ thanh tab cũ nên mất G05-012, G05-013. Mức nền kiểm tra nerr giảm 14 → 4 (10 lỗi cũ thuộc 5 bảng chọn đã bỏ). Từ bản này lệnh sửa áp dụng luôn, không ghi chờ.
- v648 (30-11-2026): Thông báo (G03) vẽ lại theo web /thong-bao (develop 26-11) bằng skill gen-ui-mobile: 4 chip lọc có số Tất cả / Chưa đọc / Nhắc hạn / Thông báo từ Tòa (bỏ chip Đã đọc, nút Mới nhất); ô tìm; dòng "N thông báo · M chưa đọc" + Đánh dấu tất cả đã đọc; nhãn loại trên thẻ (Nhắc hạn tag-1, Thông báo từ Tòa tag-9, Lịch · phiên tòa tag-8, Cập nhật trạng thái tag-6, Bảo mật tài khoản tag-11) + mã hồ sơ; nút ✓ đánh dấu đã đọc từng thẻ; Xem thông báo cũ hơn → nhóm Trước đó; câu trống theo web; header có Cài đặt mở bảng Cài đặt thông báo (2 công tắc, tắt cả hai thì cảnh báo, Quay lại / Xác nhận lưu). Thêm màn G03-002→006. ux-audit 0 mục bắt buộc.
- v649 (30-11-2026): Thông báo (G03) bỏ nút "Xem thông báo cũ hơn"; cuộn tới cuối danh sách thì tự tải nhóm Trước đó (dòng "Đang tải thêm thông báo…" có vòng xoay, như Hộp thư). G03-002 đổi tên "Thông báo – đã cuộn tải thông báo cũ hơn".
- v650 (30-11-2026): Thông báo (G03) bỏ dòng "N thông báo · M chưa đọc" (số đã có trên chip), chỉ giữ nút Đánh dấu tất cả đã đọc bên phải; thu nhỏ khoảng cách giữa các nhóm Hôm nay / Hôm qua / Trước đó còn 8px trên và dưới nhãn nhóm.
- v651 (30-11-2026): Thông báo (G03) – nút chữ "Cài đặt" ở header đổi thành biểu tượng bánh răng (biểu tượng mới caiDat ngoài bộ TuPhap, nét 24px như bộ; nhãn đọc màn hình "Cài đặt thông báo"); thêm màn G03-007 "Thông báo – tab Chưa đọc" (chip Chưa đọc đang chọn, chỉ thẻ chưa đọc).
- v652 (30-11-2026): Thông báo (G03) theo PA A người dùng chọn ở phiên fork (de-xuat/demo-thong-bao-loc-2026-11-30): hàng chip cuộn ngang thành Tabs gạch chân 4 mục chia đều có số Tất cả | Chưa đọc | Nhắc hạn | Từ Tòa (nhãn trên thẻ giữ "Thông báo từ Tòa"); bỏ dòng chữ "Đánh dấu tất cả đã đọc", thay bằng nút biểu tượng checkCircle ở header trước nút Cài đặt (khóa khi hết thông báo chưa đọc); bảng Cài đặt thông báo bỏ tiêu đề nhóm "Loại thông báo".
- v653 (30-11-2026): Thông báo (G03) đề xuất lại nút Đánh dấu tất cả đã đọc ở header: checkCircle (vòng tròn xám, dễ hiểu nhầm là đã chọn/đang khóa, trùng nút ✓ từng thẻ) thành biểu tượng 2 dấu tích (checkCheck, quy ước chung "đã đọc hết"), cùng màu nút Cài đặt, có title; hết thông báo chưa đọc thì ẩn nút thay vì làm mờ.
- v654 (30-11-2026): Thông báo (G03) theo demo người dùng duyệt (de-xuat/demo-thong-bao-bo-loc-2026-11-30.png): 4 tab Tất cả | Chưa đọc | Nhắc hạn | Từ Tòa gom vào nút Bộ lọc (sf-pill, biểu tượng filter; đang lọc thì viền đỏ + số 1) mở bảng Bộ lọc nhóm Hiển thị chọn một có số, chân Nhập lại / Áp dụng; "Đánh dấu đã đọc" (2 dấu tích) cùng hàng bên trái, mờ khi hết chưa đọc; bỏ nút đánh dấu ở header (v653). Thêm màn G03-008 notiFilter.
- v655 (30-11-2026): Miễn, giảm án phí bước 1 (G07-001, 009, 010, 011) theo demo người dùng duyệt (PA A, thu khoảng cách): hộp "đã ký số, không thể chỉnh sửa" và hộp "Hạn nộp tạm ứng án phí" đưa vào chung một khối trắng (Blk bx-blk mg-dau), cách nhau 8px – không đặt thẳng trên nền xám.
- v656 (30-11-2026): nhóm G07 Miễn, giảm án phí – sửa các khối đặt thẳng trên nền xám (theo v655): bước 4 (mg4) 3 hộp ghi chú Sau khi gửi / Ba kết quả / Nếu không được chấp nhận vào chung một khối trắng, cách 8px (Blk bx-blk mg-ghi); màn chặn quá hạn (mgLate) và không có quyền (mgDenied) đổi sang style chung màn chặn PknChan (nền trắng, biểu tượng clock/shield, hộp lý do q2-chan, nút Về chi tiết đơn ở chân). Quét lại 11 màn G07 không còn chữ/hộp trên nền xám. Chưa cập nhật file tổng hợp (chờ người dùng yêu cầu).
- v657 (30-11-2026): Miễn, giảm bước 2 (G07-002 mg2) theo người dùng gạch: bỏ tiêu đề khối "Đề nghị miễn 100% / giảm 50% tạm ứng án phí, án phí" (FCard → Blk không tiêu đề) và dòng "Danh mục theo Điều 12/13 Nghị quyết 326/2016/UBTVQH14…" dưới ô chọn. Người dùng chọn PA A cho đoạn lưu ý bước 4 (giữ như v656). Đã cập nhật file tổng hợp (cùng v665).
- v658 (30-11-2026): Rút đơn bước 3 – người không thuộc nhóm khởi kiện (G08-004 rd3Chan): hộp chặn "Chỉ người khởi kiện, đồng khởi kiện hoặc người đại diện…" đặt trong khối trắng (Blk bx-blk), không thẳng trên nền xám. Đã cập nhật file tổng hợp (cùng v665).
- v659 (30-11-2026): sửa tương tự v658 cho 24 màn người dùng liệt kê (G09-004, G10-001, G10-003, G10-005, G11-004, G12-001, G12-003, G13-001, G14-003, G14-005, G15-012, G15-013, G15-014, G15-022, G15-023, G15-034, G15-035, G15-041, G15-042, G15-045, G15-052, G15-053, G15-056, G15-060): hộp ghi chú (HopGhi), cảnh báo (NvCall/NvCallS), hệ quả (rd-hq), hạn nộp (q4-han) đặt thẳng trên nền xám → bọc trong khối trắng bằng hàm mới KhT (Blk bx-blk kh-tr, hộp sát lề khối, nhiều hộp liền nhau chung một khối cách 8px). 13 vị trí mã: Sd4, Tr1, Tr3 (hệ quả rút), Tr5, Bp4, Sg1, Sg3, Kr1 (2 hộp), Kct2, Gs1, Gx3/Tx3 (c.canh), Gr2. Quét lại 24 màn không còn chữ/hộp trên nền xám. Đã cập nhật file tổng hợp (cùng v665).
- v660 (30-11-2026): Câu hỏi thường gặp (G36, màn faq và các trạng thái) theo PA A người dùng duyệt (de-xuat/demo-cau-hoi-thuong-gap-2026-11-30.png): khối lọc trắng tràn mép (ô tìm + hàng Mới nhất … nút Chủ đề), hàng chip chủ đề gom vào nút Chủ đề (sf-pill biểu tượng filter, đang lọc viền đỏ + số 1) mở bảng chọn Chủ đề có số; mỗi chủ đề một khối trắng tràn mép, tiêu đề chủ đề nền trắng (bỏ dải xám). Đã cập nhật file tổng hợp (cùng v665).
- v661 (30-11-2026): Câu hỏi thường gặp – lỗi tải (G36-007), khối trống tìm/lọc (G36-006) và chưa có góp ý (G36-009) đặt trong khối trắng tràn mép (.faq-trang); thẻ Góp ý của tôi (G36-008) tràn mép, không bo góc, cách 8px. Câu khối trống giữ theo quy tắc v518. Đã cập nhật file tổng hợp (cùng v665).
- v662 (30-11-2026): Thêm luồng Đăng ký tài khoản theo web /dang-ky (develop 26-11, screens/dang-ky) bằng skill gen-ui-mobile, lối vào "Đăng ký ngay" ở màn Đăng nhập. Cá nhân 4 bước (Thông tin cá nhân → Mật khẩu → Xác thực hai yếu tố → Cam kết), Tổ chức 5 bước (Thông tin tổ chức → Người đại diện pháp luật → Mật khẩu → Xác thực hai yếu tố → Cam kết); khối chọn loại Cá nhân/Tổ chức ở các bước thông tin; câu lỗi dưới ô theo kiem-tra-dang-ky.ts và chinh-sach-mat-khau.ts; tài khoản đã tồn tại có nút Chuyển sang đăng nhập; người đại diện có nhãn Chưa xác minh/Đã xác minh/Xác minh thất bại + Xác minh danh tính, Thêm người đại diện (tối đa 20); mật khẩu có 6 yêu cầu đánh dấu khi đạt; bước 2 lớp dùng lại khối QR + mã dự phòng, có Để sau; cam kết: điều khoản cuộn hết mới tick, Đương sự tích sẵn; màn Đăng ký thành công. Bấm ‹ hỏi thoát không lưu (v609). Nhóm địa chỉ (AddrChon) thêm câu lỗi dưới ô Tỉnh/Phường. 20 màn mới (dkCn…dkOk), ux-audit 0 mục bắt buộc.
- v663 (30-11-2026): Nút màn kết quả gửi đơn theo đúng web (develop). Bỏ 3 màn kết quả web không có: mgOk (miễn giảm án phí), grgdtOk, grttOk (rút đơn GĐT/TT) – bấm Gửi ở bước ký gửi về thẳng chi tiết đơn kèm thông báo (goSnack; rút GĐT/TT về tab mặc định vì prototype chưa mở được tab Danh sách đơn như web). Đổi nút: rdOk Về đơn khởi kiện + Về trang chủ; sdOk, bpOk Xem đơn liên quan + Về trang chủ; trOk Xem đơn liên quan + Về danh sách đơn; gsgdtOk/gsttOk Về chi tiết đơn đề nghị + Về danh sách đơn (web /quan-ly-don không kèm loại); kcsOk Xem chi tiết đơn + Về Quản lý đơn; ykcOk Xem chi tiết đơn + Về trang chủ; kqhOk giữ nguyên. KyGuiDon/KyGuiSd nhận o.go. Đã cập nhật file tổng hợp: bỏ G07-006, G15-044, G15-055, thay ảnh 8 màn, còn 1666 màn.
- v664 (30-11-2026): Bỏ các dòng chữ người dùng gạch: G10-001 (tr1) câu "Chọn loại điều chỉnh bạn muốn thực hiện."; G10-002 (tr2, nhánh rút) câu "Chọn (các) yêu cầu khởi kiện bạn muốn rút…"; G10-004 (tr4, nhánh rút) câu mô tả Tài liệu kèm theo (TlSd nhận desc null để ẩn); G10-005 (tr5, nhánh rút) câu "Ký số bản đơn và toàn bộ tài liệu…" (kyMoTa false) và chữ "Bản in" trước "Đơn đề nghị rút một phần yêu cầu"; G11-005 (bp3/bp3Err) câu "Theo khoản 1 Điều 136…". Nhánh Thay đổi, bổ sung của tr2/tr4/tr5 giữ nguyên. Đã cập nhật file tổng hợp (cùng v665).
- v665 (30-11-2026): Theo v664, bỏ luôn chữ ở nhánh Thay đổi, bổ sung yêu cầu của Thay đổi, rút yêu cầu: tr2 câu "Chọn (các) yêu cầu bạn muốn thay đổi, bổ sung…"; tr4 câu mô tả Tài liệu kèm theo (desc null); tr5 câu mô tả Ký số (kyMoTa false) và chữ "Bản in" trước "Đơn thay đổi, bổ sung yêu cầu". Đã cập nhật file tổng hợp (cùng v665).
- v666 (30-11-2026): G09-007 (Sửa đơn theo yêu cầu bước 2, đơn gốc là tệp: sd2Tep/sd2TepErr) – theo PA A người dùng chọn (de-xuat/demo-canh-bao-sua-don-2026-11-30.png): câu dẫn chữ xám "Viết thành nội dung hoàn chỉnh…" thành hộp cảnh báo vàng NvCall "Lưu ý: Tòa án đưa nguyên văn nội dung bạn nhập vào hồ sơ. Hãy viết lại đầy đủ toàn bộ nội dung đơn, không chỉ ghi phần cần sửa." Câu tương tự ở nhánh biểu mẫu điện tử của Sd2 và GĐT/TT sửa đổi (gs2) giữ nguyên. File tổng hợp chưa cập nhật.
- v667 (30-11-2026): Áp PA A của v666 cho 2 chỗ cùng câu: Sửa đơn theo yêu cầu bước 2 nhánh biểu mẫu điện tử (sd2 – hộp cảnh báo đặt ngay sau câu dẫn biểu mẫu, bỏ câu xám dưới các ô) và Sửa đổi, bổ sung đơn GĐT/Tái thẩm bước 2 (gsgdt2, gsgdt2Err, gstt2 – câu dẫn thành hộp cảnh báo). File tổng hợp chưa cập nhật.
- v668 (30-11-2026): G09-002 (sd2, Sửa đơn theo yêu cầu bước 2 nhánh biểu mẫu điện tử): bỏ câu dẫn "Biểu mẫu điện tử … đã nạp lại toàn bộ nội dung đơn ban đầu. Bạn có thể sửa đổi, bổ sung trực tiếp…" theo ảnh người dùng gạch; giữ hộp cảnh báo "Lưu ý:" của v667. File tổng hợp chưa cập nhật.
- v669 (30-11-2026): Bỏ câu người dùng gạch: G07-004 (mg4) câu mô tả Ký số "Ký số bản đơn và toàn bộ tài liệu đính kèm trước khi gửi." (kyMoTa false); G08-001 (rd1) "Kiểm tra đúng đơn trước khi tiếp tục. Thông tin lấy tự động, không sửa được."; G08-002 (rd2) "Thông tin này giúp Tòa án xử lý yêu cầu nhanh hơn."; G08-003 (rd3) câu mô tả Ký số (kyMoTa false). Câu tương tự ở các luồng khác (rút đơn GĐT/TT, rút đơn phản tố/yêu cầu độc lập, các màn ký gửi khác) giữ nguyên. File tổng hợp chưa cập nhật.
- v670 (30-11-2026): Theo v669, bỏ 3 câu ở mọi luồng: KyGuiSd không còn câu mặc định "Ký số bản đơn và toàn bộ tài liệu đính kèm trước khi gửi." (chỉ hiện khi truyền kyMoTa riêng) – ảnh hưởng mọi màn ký gửi dùng KyGuiSd (kqh4, pbs4, dyc4, kct3, ybs4, prd3, ptd5, pkn3, sd4, bp4, kr4, gsgdt4/gstt4, hgr4…); bỏ "Kiểm tra đúng đơn trước khi tiếp tục…" và "Thông tin này giúp Tòa án xử lý yêu cầu nhanh hơn." ở rút đơn GĐT/TT (grgdt1/2, grtt1/2) và rút đơn phản tố, yêu cầu độc lập (prd1, prdVA1, yrd1). Quét toàn bộ SCR: không màn nào còn 3 câu. File tổng hợp chưa cập nhật.
- v671 (30-11-2026): G09-001 (Sửa đơn theo yêu cầu bước 1: sd1, sd1Qua, sd1Vo) – theo PA C người dùng chọn (de-xuat/demo-han-sua-don-2026-11-30.png): dòng hạn (nhãn "Còn 3 ngày" + chữ xám) thành hộp NvCall biểu tượng đồng hồ, tiêu đề "Hạn nộp bản sửa — Còn N ngày." kèm "Hạn DD-MM-YYYY, tính từ ngày tống đạt DD-MM-YYYY."; màu vàng khi còn hạn, đỏ khi quá hạn, xanh khi vô thời hạn (giữ câu "Văn bản tống đạt … không quy định hạn nộp bản sửa."). File tổng hợp chưa cập nhật.
- v672 (30-11-2026): Thay đổi, rút yêu cầu – (1) G10-003 (tr3) khối Hệ quả theo PA A người dùng chọn (de-xuat/demo-he-qua-rut-yeu-cau-2026-11-30.png), khối rộng 100%: bỏ hộp vàng lồng thẻ, thay bằng FCard "Hệ quả của việc rút yêu cầu" / "Hệ quả của việc thay đổi, bổ sung yêu cầu", mỗi hệ quả một dòng biểu tượng info + tiêu đề đậm + mô tả, ngăn bằng đường kẻ (lớp hq-ds, hq-dong); (2) bỏ câu người dùng gạch: G10-007 (tr2Bang) "Bạn tự viết nội dung yêu cầu, mỗi yêu cầu một dòng kèm giá trị kê khai riêng…" (cả 2 nhánh, dùng chung), G10-010 (tr2Ky, nhánh rút) "Biểu mẫu điện tử … thể hiện nội dung đơn khởi kiện đã lưu. Bạn có thể xóa hoặc điều chỉnh…"; nhánh thay đổi giữ câu "Điền biểu mẫu điện tử … bên dưới.". File tổng hợp chưa cập nhật.
- v673 (30-11-2026): G10-013 (trChanChuaNhan, màn chặn Thay đổi, rút yêu cầu khi đơn chưa tiếp nhận) – theo PA A người dùng chọn (de-xuat/demo-chan-chua-tiep-nhan-2026-11-30.png): giữ nguyên câu "Chỉ thực hiện được khi đơn ở trạng thái "Đã tiếp nhận" hoặc "Đang giải quyết"." (người dùng: không đổi dòng thông báo), đặt trong hộp cảnh báo vàng NvCall rộng hết màn, căn trái (lớp tr-chan-nv). File tổng hợp chưa cập nhật.
- v674 (30-11-2026): Yêu cầu BPKCTT – bỏ phần người dùng gạch: G11-001 (bp1) câu "Bấm vào (i) để xem điều kiện áp dụng." (giữ câu "Mỗi đơn yêu cầu một biện pháp…"); G11-007 (bp2, bp2Khac) mô tả dưới 2 lựa chọn "Người khác, không phải đương sự" và "Không có đối tượng bị áp dụng" (giữ "Bị đơn" dưới tên bị đơn); G11-009 (bpNone) nút "Quay lại chi tiết đơn" (còn nút ‹ ở header). File tổng hợp chưa cập nhật.
- v675 (30-11-2026): G12-004 (sg4, Sao gửi tài liệu bước 4 Phương thức sao gửi): bỏ câu dẫn "Chọn cách bạn gửi bản sao đến các đương sự đã chọn." và câu dưới ô Ghi chú thêm "Không bắt buộc. Ví dụ thời điểm dự kiến gửi, số vận đơn nếu đã gửi."; nhánh đề nghị Tòa án hỗ trợ giữ nguyên câu của nhánh đó. Khối "Phải báo kết quả cho Tòa án" đang demo đề xuất. File tổng hợp chưa cập nhật.
- v676 (30-11-2026): G12-004 (sg4) – theo PA C người dùng chọn (de-xuat/demo-sao-gui-bao-ket-qua-2026-11-30.png): khối chữ trên nền xám "Phải báo kết quả cho Tòa án" (HopGhi cuối màn) thành hộp cảnh báo vàng NvCall, giữ nguyên chữ, đặt trong thẻ Phương thức sao gửi ngay dưới các lựa chọn, trước ô Ghi chú thêm (lớp sg-bao-kq); vẫn chỉ hiện khi chọn bưu chính hoặc giao trực tiếp. File tổng hợp chưa cập nhật.
- v677 (30-11-2026): Sao gửi tài liệu, chứng cứ – bỏ phần người dùng gạch: G12-001 (sg1) "Nghĩa vụ sao gửi thuộc về người giao nộp tài liệu, chứng cứ (Khoản 5 Điều 96 Bộ luật Tố tụng dân sự)."; G12-002 (sg2) "Danh sách lấy từ lần giao nộp bạn đang sao gửi."; G12-003 (sg3) "Chọn tất cả đương sự cần nhận tài liệu này." (dùng chung cả nhánh đề nghị Tòa án hỗ trợ); G12-006 (sg6) dòng phụ "Xem trước văn bản" dưới tên văn bản (cả 2 nhánh). File tổng hợp chưa cập nhật.
- v678 (30-11-2026): G12-005 (sg5, Sao gửi bước 5 Tình hình) – theo PA B người dùng chọn, khối rộng 100% (de-xuat/demo-sao-gui-nghia-vu-2026-11-30.png): khối chữ trên nền xám "Nghĩa vụ sao gửi theo Khoản 5 Điều 96" thành dải cảnh báo vàng NvCall rộng hết màn (không bo góc, kẻ viền trên dưới), tiêu đề thêm số theo web "…: 1/2 người nhận đã được gửi." kèm câu "Nghĩa vụ chỉ hoàn tất khi đủ mọi đương sự phải nhận…" (lớp sg5-nv). File tổng hợp chưa cập nhật.
- v679 (30-11-2026): G12-005 (Sao gửi – Tình hình sao gửi): hộp cảnh báo nghĩa vụ sao gửi đặt trong khối trắng rộng 100% màn, hộp vàng giữ bo góc bên trong (thay dải vàng sát mép của v678); giữ nguyên câu thông báo. File tổng hợp chưa cập nhật.
- v680 (30-11-2026): Quản lý đơn sheet 1 – áp 41 case F theo demo người dùng đã chốt (de-xuat/demo-qld-sheet1-2026-11-30, quyết định ở qld-sheet1-quyet-dinh-2026-11-30.md). Mã demo chuyển vào cuối proto.js/proto.css; bỏ 2 nhóm "Demo QLĐ", 43 màn mới vào nhóm Theo dõi vụ án, vụ việc; khóa màn dq* đổi thành app* (appSaoLoi, appLoaiKoRo, appKcThieuVb, appVcl, appVclQua, appVclChan, appNhacViec, appBenRong, appTaoMo, appTaoVuAn, appTaoKhoa). Giữ như demo: "Tiếp tục nộp đơn" mở sub7; khối trống tab Danh sách đơn/Tài liệu/Văn bản tống đạt dùng câu web. 357 màn nhóm khớp demo. File tổng hợp chưa cập nhật.
- v681 (01-12-2026): Tên 45 màn Quản lý đơn (v680) bỏ số testcase "1.x –", đặt theo thiết kế giống file tổng hợp (vd "Chi tiết đơn – đang tải"); màn có sẵn lấy lại tên cũ (appDetailSign, appDetailSignReady, appDetailReturned, psDonDetail). Không đổi giao diện.
- v682 (01-12-2026): G22-034 Hủy bỏ BPKCTT bước 4 Xem lại theo kiểu Miễn, giảm án phí (G07-004): khối "Xem lại" + câu dẫn, khối con "Đề nghị" gập/mở có nút sửa về bước 1 (bph1); hộp "Trách nhiệm khi đề nghị không đúng" vào khối trắng. Bx4 nhánh hủy bỏ dùng KyGuiSd; nhánh thay đổi (bpt4) giữ nguyên.
- v683 (01-12-2026): Thay đổi BPKCTT bước 4 Xem lại (bpt4) theo cùng kiểu v682: khối "Xem lại" + khối con "Đề nghị" có nút sửa về bước 1 (bpt1); hộp trách nhiệm vào khối trắng. Bx4 hai nhánh dùng chung KyGuiSd.
- v684 (01-12-2026): G10-010 Thay đổi, rút yêu cầu bước 2 đã ký số (tr2Ky), PA C: hộp "đơn đã ký số" vào đầu khối Biểu mẫu điện tử (khối đầu tiên của bước), hộp vàng biểu tượng khóa, chữ "Chỉ xem." đậm + câu cũ; bỏ hộp xanh đặt riêng trên nền xám. Chỉ áp Tr2; KyKhoa ở Miễn giảm, BPKCTT, đơn đề nghị (dyc) giữ nguyên.
- v685 (01-12-2026): Hộp "đơn đã ký số" kiểu PA C (v684) áp cho Miễn, giảm án phí bước 1 (mg1Ky, trong khối trắng cùng hạn nộp), Yêu cầu BPKCTT bước 2 (bp2Ky, đầu khối Đối tượng bị áp dụng), Đơn yêu cầu, đề nghị khác bước 2 (dyc2_tt_ky, đầu khối đầu tiên). Hàm chung KhoaNv; KyKhoa (hộp xanh) không còn dùng.
- v686 (01-12-2026): G15-049 Sửa đổi, bổ sung đơn GĐT bước 4 (gsgdt4, kèm gstt4 cùng hàm Gs4), PA C: 2 ghi chú "Đơn giữ nguyên mã và thời điểm nộp ban đầu", "Tòa án kiểm tra lại toàn bộ đơn" giữ chỗ cũ, thành hộp thông tin (NvCall info, tiêu đề đậm) trong khối trắng rộng 100% (.nv-khoi) – không còn nằm trên nền xám.
- v687 (01-12-2026): G20-130 Chi tiết vụ án – bộ lọc lần thụ lý (VaLanTab), PA C: khối trắng rộng 100%, nhãn "Lần thụ lý" ở trên, ô chọn rộng hết có viền – không còn nằm trên nền xám. Áp chung 5 tab có bộ lọc này (Bản án quyết định, Lịch phiên tòa, Văn bản tống đạt, Tài liệu chứng cứ, Lịch sử vụ án).
- v688 (01-12-2026): G42-001 Quản lý chữ ký số – tab Chứng thư số, PA C: 2 khối "Chứng thư ký mặc định", "Chứng thư số của bạn" rộng 100% (lớp sk-blk); hộp "Ký số từ xa trên điện thoại" chuyển vào khối mặc định, dưới tiêu đề; khung chọn chứng thư mặc định nền trắng viền. Áp cả sign, signNone, signDelDef, signDelCert.
- v689 (01-12-2026): Nhóm G42 (chữ ký số) – áp kiểu G42-001 cho các màn còn lại: khối rộng 100% (lớp sk-blk), chữ đưa vào khối trắng. cert/certCa: lời dẫn vào khối nhập; signFile: ghi chú bản chạy thử vào khối Thử ký tệp; signErr: trạng thái lỗi trong khối trắng; signHist*: khối lọc rộng 100%, số lần ký + danh sách / trống / lỗi khoảng ngày trong một khối trắng.
- v690 (01-12-2026): G42-009..012 Lịch sử ký, PA C3: dải "Thời gian ký" + khoảng ngày + nút "Bộ lọc" liền dưới thanh tab (lớp sk-ls-loc); Từ ngày/Đến ngày chuyển vào bảng "Lọc lịch sử ký" cùng Đơn, Trạng thái; lỗi khoảng ngày (signHistBad) hiện trong bảng lọc dưới 2 ô ngày.
- v691 (01-12-2026): G42 bảng "Lọc lịch sử ký" (SkLsLoc) theo kiểu Bộ lọc hộp thư: Trạng thái là viên chọn có số (ib-chip2), Đơn là ô chọn IbPick (mặc định Tất cả), nhóm "Thời gian ký" gồm 2 ô ngày NgayChonO; lề trường thẳng tiêu đề bảng; lỗi khoảng ngày kiểu q2-err.
- v692 (01-12-2026): G42 bảng "Lọc lịch sử ký": Trạng thái đổi từ viên chọn sang ô chọn IbPick như Đơn (lựa chọn kèm số · n); bỏ nhãn nhóm "Thời gian ký", giữ 2 ô Từ ngày/Đến ngày.
- v693 (01-12-2026): G42 "Lọc lịch sử ký": bỏ số đếm ở các lựa chọn Trạng thái (giống ô Đơn).
- v694 (01-12-2026): G42-010 bảng "Danh sách tệp đã ký" (SkTepDs), PA A: dòng đầu tên đơn · n/m tệp đã ký; danh sách kẻ ngăn kiểu ph-ky như tệp ở bước ký gửi; dòng nhỏ "Đã ký" xanh hoặc "Lỗi · mô tả" đỏ; nút mắt chỉ ở tệp đã ký; bỏ nền xám sk-tep cũ.
- v695 (01-12-2026): Chi tiết đơn khởi kiện – khối "Các bên trong đơn" (DqCacBen): bỏ dòng tóm tắt "2 nguyên đơn · 2 bị đơn · 1 người liên quan" và tiêu đề nhóm "NGUYÊN ĐƠN · n", "BỊ ĐƠN · n", "NGƯỜI CÓ QUYỀN LỢI, NGHĨA VỤ LIÊN QUAN · n"; thẻ đương sự liền nhau cách 8px; trạng thái rỗng bỏ dòng "Chưa có bên nào", giữ "Chưa có thông tin đương sự."
- v696 (01-12-2026): Chi tiết đơn khởi kiện – "Các bên trong đơn" (DqCacBen) theo kiểu Các bên đương sự của Chi tiết vụ án, PA C: thẻ của bạn mở sẵn (tên + nhãn "Bạn", vai trò dòng nhỏ), giữ phần "Người đại diện theo ủy quyền", Giấy ủy quyền thành dòng tệp có nút mắt; tiêu đề "Đương sự khác (n)" + dòng gọn chạm mở tại chỗ (DtParty vtNhan). DtParty: thêm p.them; giấy tờ là hộ chiếu/CMND thì không chèn dòng "Số CCCD" trống. Ảnh hưởng 34 màn Chi tiết đơn, không đổi màn Chi tiết vụ án.
- v697 (01-12-2026): Chi tiết đơn – Tòa yêu cầu bổ sung hồ sơ có 2 việc (Sửa đổi, bổ sung đơn · Nộp tài liệu bổ sung), PA A: hiện như "Việc cần làm" của Chi tiết vụ án (VaViecDs + KhoiViec): tiêu đề "Việc cần làm n", việc đầu đủ hạn và nút, việc còn lại gom "+n việc khác" chạm bung, "Thu gọn"; bản hết hạn (appBsHet) khối đỏ, nút khóa, ghi chú quá hạn. Người bảo vệ (1 việc) giữ khung cũ.
- v698 (01-12-2026): Chi tiết đơn – áp kiểu "Việc cần làm" (v697) cho khối án phí (AppDetailFee: còn hạn, hết hạn, không thời hạn, chưa có thông báo – 2 việc Nộp tạm ứng án phí · Đề nghị miễn, giảm tạm ứng án phí) và tạm ứng chi phí tố tụng (dqVcl: còn hạn, quá hạn, chặn – 2 việc Nộp tạm ứng chi phí tố tụng · Khiếu nại thông báo nộp tiền). Hàm chung dqViecDs. Số tiền, mã thông báo, văn bản căn cứ của chi phí tố tụng đưa vào ghi chú việc nộp tiền (bỏ nút Xem văn bản trong khung cũ).
- v699 (01-12-2026): Đăng ký người bảo vệ – danh sách, PA B: khi máy chủ cắt danh sách ở 1.000 đăng ký mới nhất (web: daCatBot, soDangKyToiDa = 1000) hiện dòng "Chỉ hiển thị 1.000 đăng ký mới nhất." cuối danh sách, trong khối trắng (.bv-catbot). Màn mới defendersCatBot "Đăng ký người bảo vệ – danh sách quá 1.000 đăng ký"; màn defenders không đổi.
- v700 (01-12-2026): Chi tiết đơn – khối Việc cần làm (VaViecDs) bỏ khung lồng, căn thẳng lề 16px với tiêu đề đơn và thanh tab; đổi nhãn "Ngày, tháng, năm sinh" thành "Ngày sinh" ở mọi màn soạn đơn.
- v701 (01-12-2026): G41-002 và màn tương ứng chuyển giấy đến khi kết thúc hồ sơ (bước 1 lý do) – khung cảnh báo "Nghĩa vụ tố tụng…" và khối "Áp dụng cho hồ sơ" đưa vào khối trắng, không nằm thẳng trên nền xám.
- v702 (01-12-2026): G41-003 và màn tương ứng chuyển giấy đến khi kết thúc hồ sơ (bước 2 phương thức thay thế) – bỏ câu "Theo Điều 9 NQ 01/2026, bạn phải đăng ký cách nhận văn bản…".
- v703 (01-12-2026): bảng "Thêm người khởi kiện" (và các bảng thêm đồng khởi kiện / đương sự dùng chung CoSheet) – bổ sung lại dòng hướng dẫn theo web develop: "Chọn đối tượng rồi nhập số của người/tổ chức có tài khoản trên Cổng để lấy thông tin."
- v704 (01-12-2026): dòng số đếm của các danh sách đương sự (người khởi kiện, đồng khởi kiện, người cùng đứng đơn…) chỉ ghi "số lượng + người" (VD "1 người"), bỏ loại người; giữ kiểu chữ cũ.
- v705 (01-12-2026): áp các quyết định đã duyệt ở phiên fork – G34-005 Khiếu nại lần hai bỏ dòng tiêu đề, 2 ghi chú vào khối Hồ sơ (nền info-tint, biểu tượng (i), ghi chú 30 ngày trước); NoteBox kiểu vàng (nền warning-tint, viền warning-border, biểu tượng tròn chấm than, chữ ink); bảng Chọn tệp từ kho bỏ dòng mô tả, chọn một tệp dùng nút tròn; Tùy chọn của đơn tố cáo mỗi lựa chọn là một thẻ viền, mô tả 12/16 thẳng hàng nhãn; đơn khiếu nại/tố cáo/kiến nghị đã ký số: thêm màn khc/ktc/kpa 1Ky–5Ky, bước 1–4 chỉ xem (dải "Đơn đã được ký số…" trong khối trắng riêng, ẩn Lưu nháp), Quay lại ở bước 5 đã ký sang bước 4 chỉ xem.
- v706 (01-12-2026): áp bản riêng Soạn đơn khởi kiện s02–s21 (prototype-soan-don-kk, nhật ký chi tiết ở HUONG-DAN.md của bản đó): Bước 2, Bước 3 nhập đương sự trong bảng từ đáy (BsNhap, cao theo nội dung tối đa 80%, mở sẵn khi sang bước, tích Có người liên quan/người đại diện ủy quyền mở luôn bảng); thẻ đương sự bỏ số tròn, nhãn Cá nhân/Tổ chức cùng hàng tiêu đề, mũi tên chỉ xuống, thêm dòng địa chỉ; bảng chọn loại giấy tờ theo LvSheet; Bước 1 Loại thủ tục, Lĩnh vực dạng thẻ dọc kèm ghi chú (chữ đen, tên đậm), chọn xong thu gọn + nút Đổi ở hàng tiêu đề; Loại việc cụ thể, Loại việc chi tiết dạng thẻ (mã điều đỏ, tên đậm, mô tả xám, ô tìm khi trên 6 mục) chọn trực tiếp. Mã: s3.js, page.css (cuối tệp, SDKK s02…s21).
- v707 (02-12-2026): Nộp đơn khởi kiện bước 5 Tài liệu – nút Xem (mắt) ở dòng tài liệu đã có tệp đổi thành nút Xóa tệp, biểu tượng đỏ (--danger); bấm là xóa ngay (bắt buộc về "Chưa tải lên", bổ sung bỏ khỏi danh sách). Mã: s3.js TaiLieuCard (.ph-tlr-xoa), page.css cuối tệp.
- v708 (02-12-2026): Nộp đơn khởi kiện bước 5 Tài liệu – bấm "Tải lên tài liệu bổ sung", chọn tệp xong mở luôn bảng "Tài liệu bổ sung" để nhập Tên tài liệu và Loại tài liệu (mỗi lần 1 tệp; trước đó thêm nhiều tệp rồi khai sau). Mã: s3.js TaiLieuCard taiBoSung.
- v709 (02-12-2026): Nộp đơn khởi kiện bước 5 Tài liệu – bảng nhập "Tài liệu bổ sung" / "Tài liệu bắt buộc" (TLSheet) bỏ nút ✕ ở tiêu đề; đóng bằng Hủy hoặc chạm ra ngoài. Mã: s3.js TLSheet.
- v710 (02-12-2026): hộp "Thoát khi chưa hoàn tất?" – nút "Thoát, không lưu" về màn đã mở luồng soạn (lùi qua mọi màn có thanh bước, nút Lưu nháp, luồng soạn không lưu, hộp hỏi đơn soạn dở), không chỉ lùi một bước. Áp mọi luồng soạn. Mã: proto.js hàm thoat trong khối hỏi thoát.
- v711 (02-12-2026): Nộp đơn khởi kiện bước 1 – Loại việc cụ thể chọn xong thu gọn còn thẻ đã chọn + nút "Đổi loại việc" cùng hàng tiêu đề, như Lĩnh vực (bỏ giữ danh sách của s21). Loại việc chi tiết giữ chọn trực tiếp. Mã: s3.js Step1Body (ChonTheGc bỏ giu).
- v712 (02-12-2026): Soạn đơn bước 1 – nút Đổi thủ tục / Đổi lĩnh vực / Đổi loại việc thêm icon bút trước chữ (PA B).
- v713 (02-12-2026): Soạn đơn bước 1 – khối câu hỏi phân định (Đ.26.4) nền trắng; nút Có/Không trải hết bề ngang, mục chọn nền trắng chữ đỏ (PA H).
- v714 (02-12-2026): Soạn đơn bước 1 – câu hỏi phân định dùng radio hệ thống Có/Không cùng hàng; cảnh báo thêm tiêu đề "Nên chuyển loại việc" và dòng căn cứ; nút Chuyển sang tách xuống dưới, trải hết bề ngang.
- v715 (02-12-2026): Soạn đơn bước 1 – khối câu hỏi phân định nền be (st-4-tint, viền st-4-border), khối cảnh báo bên trong nền trắng (PA G).
- v716 (02-12-2026): Soạn đơn bước 1 – câu hỏi phân định: viền khối cảnh báo cùng màu viền khối ngoài (st-4-border); bỏ tiêu đề "Nên chuyển loại việc" và dòng căn cứ, chữ theo web.
- v717 (02-12-2026): Soạn đơn bước 1 – Loại việc chi tiết đổi từ thẻ rời sang danh sách radio hệ thống trong một khối trắng, ngăn bằng vạch mảnh (PA A).
- v718 (02-12-2026): Soạn đơn bước 1 – khối gợi ý chuyển loại việc ly hôn (Đ.28.1, Đ.29.2) cùng kiểu khối câu hỏi phân định: nền be st-4, nội dung trong ô trắng, nút chuyển tách dưới trải hết bề ngang.
- v719 (02-12-2026): Việc cần làm (Chi tiết đơn, Chi tiết vụ án, Chi tiết khoản NVTC) – thẻ việc còn hạn và ô "+n việc khác" đổi nền vàng sang nền be st-4 như khối câu hỏi phân định; thẻ quá hạn/khóa giữ đỏ.
- v720 (02-12-2026): Chi tiết hồ sơ tố cáo hành chính thêm tab thứ 3 "Đơn tố cáo tiếp" – khối kiểu Danh sách đơn trong vụ việc, mỗi thẻ có trạng thái, Loại đơn, Mã tiếp nhận, Ngày gửi.
- v721 (02-12-2026): Chi tiết hồ sơ tố cáo hành chính – khối bảo vệ người tố cáo chỉ còn câu "Danh tính của bạn được giữ bí mật với người bị tố cáo." in đậm, chuyển lên đầu màn (dưới Cơ quan tiếp nhận/Thủ tục, trên các nút).
- v722 (03-12-2026): Soạn đơn khiếu nại hành chính / tố cáo / kiến nghị, phản ánh – Bước 1 người cùng đứng đơn nhập trong bảng từ đáy (kiểu Soạn đơn khởi kiện): tích "Có người khác cùng …" mở luôn bảng; Họ tên, Số định danh, Số điện thoại mỗi ô một dòng; thẻ tóm tắt "Họ tên · Số định danh · Số điện thoại", chạm thẻ mở lại bảng
- v723 (03-12-2026): Trích lục, bản sao – áp 15 case lỗi testcase đã duyệt (demo 03-12): danh sách yêu cầu ẩn dòng Dự kiến trả khi không có hạn, thẻ bổ sung quá hạn mở chi tiết yêu cầu (R22, R24); chi tiết yêu cầu có nút tải tệp, nháp không tệp ẩn khối Hồ sơ bạn đã gửi, sao chụp đủ Ngày ban hành/Tòa án ra bản án/Loại văn bản, màn copyDetailMoc diễn biến dạng mốc (R35, R40, R42); bản án ở chi tiết vụ án mở thẳng bước 2 (tl2VaBa), Quay lại về tl1VaBa cùng vụ án DS-2025-0098 (R49); nháp gắn vụ án Quay lại về khối Thông tin vụ án đã chọn (tl1VaNhap, R57); bước 3 tự khai Đại diện theo ủy quyền có khối Văn bản ủy quyền bắt buộc (R70, R71); gửi xong có 3 nút Xem chi tiết yêu cầu / Về danh sách yêu cầu / Về trang chủ (R79); tab Tài liệu, chứng cứ khóa nút sao chụp tài liệu đương sự khác, màn caseDetailEviKhoa (R83, R84); sao chụp có lỗi lưu nháp trước ký số (R95); Hủy / Về hồ sơ vụ án về tab Tài liệu, chứng cứ (R97); Nộp bổ sung giữ chữ gợi ý Web ô giải trình, lỗi tệp dưới khối và thanh báo thêm từ kho (R110, R111). Không sửa R65, R66, R77, R105, R112. Kèm bản vá fork: khối Lập lại đơn từ phần hợp lệ rộng 100%, nhãn kết quả Trả lại đơn (G06-012, G06-069).
- v724 (03-12-2026): Trích lục, bản sao – áp đợt 2 (14 case lỗi một phần / thiếu trạng thái, demo 03-12): khối tải tệp thêm lỗi máy chủ dưới khối (R64: #tl2LoiTai, #tl2LoiKho, #tl2LoiXem); chi tiết yêu cầu vòng quay khi mở/tải tệp, lỗi trong khối (R37: #copyDetailDone*); Xóa bản nháp bỏ chữ "này", đang xử lý, lỗi trong hộp (R45: #copyDraftDeleteBusy, #copyDraftDeleteErr); gửi bổ sung lỗi (R113: #copySuppGuiLoi); kéo để làm mới danh sách (R18: #copyListLamMoi); không tải được văn bản đã chọn (R55: #tl1VaVbLoi); rút yêu cầu đang tải danh mục / lỗi (R106, R107: #copyWithdrawDmTai, #copyWithdrawLoi); khối Ký số 3 trạng thái đang tải / lỗi + Thử lại / chờ xác nhận ký trên ứng dụng, cả cá nhân và 2 ô ký tổ chức (R76, R94: #tl4TdTai, #tl4TdLoi, #tl4KyCho, #tl4KyChoTc, #caseCopyTd*, #caseCopyKyCho*); Lưu nháp mọi lần bấm ở Trích lục và Sao chụp hiện "Đang lưu…" ~0,9 giây rồi mới chuyển, lỗi "Không lưu được nháp." ở lại bước (R78, R80, R100: #tl4LuuDang, #tl4LuuLoi, #caseCopyLuuDang, #caseCopyLuuLoi); gửi sao chụp lỗi (R99: #caseCopyGuiLoi). Không sửa R14.
- v725 (03-12-2026): Giao nộp tài liệu, chứng cứ – áp bản vá của phiên fork (de-xuat/ban-va/va-giao-nop-20261203.py) theo quyết định người dùng các case 1.2, 1.5–1.7, 1.11–1.16, 1.21, 1.23–1.29, 1.31, 1.34, 1.35: màn mới evidence1Chon, evidence1Loi, evidence1Tim, evidence1Tim2, evidence1Tai, evidence1LoiTai, evidence1Rong, evidence2Tai, evidence2Nhap, evidence2errDong, evidence2TepLoi, evidence3Tao, evidence3LoiTao, evidence3Qua, evidence3DaKy, evidence3Gui, evidence3GuiLoi, evidenceChan1, evidenceChan2 (2 màn chặn giao nộp); thẻ nháp đầu VA_GN5; TaiLieuCard tùy chọn p.gn; TLSheet có nút Xem; KySheet sửa hetPhien (áp chung); ChonTheGc thêm p.tim; Lưu nháp giao nộp → caseDetailDon.
- v726 (03-12-2026): Áp 7 mục sổ chờ áp dụng (de-xuat/cho-ap-dung/CHO-AP-DUNG.md): (1) G33-002 bỏ câu mô tả khối "Hình thức nhận kết quả"; (2) Trích lục bước 4 bỏ câu mô tả khối "Ký số" (kyMoTa bỏ qua khi không có mô tả); (3) G33-001 PA C dòng đếm "3 vụ án · 7 bản án, quyết định" + nút Mở rộng/Thu gọn tất cả .tl-dem-tx (bản vá fork va-tl-dem-pa-c-20261203.py); (4) G33-029 bỏ câu cam kết 08 giờ; (5) Chi tiết yêu cầu (TlyDetail) đầu màn kiểu Chi tiết hồ sơ KNTC hành chính PA B, nút Rút yêu cầu lên đầu màn (va-tl-chi-tiet-dau-man-20261203.py); (6) Nộp bổ sung bỏ câu dưới "Thông tin liên hệ mới"; (7) G33-045 hộp Từ chối cấp trong khối trắng (va-tl-tu-choi-cap-20261203.py). nerr 4.
- v736 (04-12-2026): Soạn đơn (Nộp đơn khởi kiện) chặn chuyển bước khi chưa nhập trường bắt buộc: bảng nhập đương sự (Bước 2, 3) bấm Xác nhận còn ô bắt buộc trống thì báo lỗi dưới ô, cuộn tới ô lỗi đầu, không đóng bảng; thẻ đương sự đã Xác nhận lỗi viền đỏ + "Còn thiếu thông tin bắt buộc"; Tiếp theo coi thẻ lỗi (kể cả thẻ thiếu dữ liệu tài khoản) là lỗi, không sang bước, cuộn tới thẻ. Bản vá de-xuat/ban-va/va-nd-chan-chuyen-buoc-20261204.py.
- v735 (04-12-2026): G04-027 Nộp đơn bước 2, hồ sơ tài khoản thiếu thông tin (PA A): màn Bước 2 thẻ Người khởi kiện viền đỏ + dòng "Tài khoản chưa có thông tin số nhà, đường"; chạm thẻ mở bảng nhập – hộp "Hồ sơ tài khoản của bạn còn thiếu thông tin bắt buộc…" + Cập nhật hồ sơ tài khoản hiện ngay ở đầu bảng, ô khóa còn trống báo lỗi ngay (ThieuB2, ThieuHop, ThieuNhap); hộp BannerThieu đặt trong khối trắng (va-nd-thieu-tk-2-20261204.py). nerr 4.
- v734 (04-12-2026): Áp mục 23 sổ chờ áp dụng – G33-043 Yêu cầu bản sao, nghĩa vụ tài chính: hộp "Thực hiện nghĩa vụ tài chính" và nút Thanh toán đặt vào khối trắng liền phần đầu (dt-pre), không còn trên nền xám (va-tl-nghia-vu-tc-20261204.py, PA A). nerr 4.
- v733 (04-12-2026): Áp mục 22 sổ chờ áp dụng – trang Giao dịch điện tử (GdScr: commit, commitOk, commitNone, commitRegs) các khối 100% chiều ngang như màn Cam kết lần đầu: thân màn SubS (.ph-steps), gd-card và .gd-lai-nut sát mép, không bo góc, không bóng (va-gddt-khoi-full-20261204.py). nerr 4.
- v732 (04-12-2026): Áp mục 21 và 20 sổ chờ áp dụng – G40-001 khối Cam kết lại trong trang Giao dịch điện tử dựng theo màn Cam kết lần đầu (commitFormNew): khối đầu trắng tiêu đề + mô tả (bỏ nhãn Quy định áp dụng), FCard Giao dịch điện tử với vai trò, FCard Điều khoản cam kết, ô Tôi đã đọc… với dòng đỏ "Vui lòng đọc hết nội dung điều khoản trước khi xác nhận.", nút Xác nhận lại trong khối trắng .gd-lai-nut (va-gddt-cam-ket-lai-chuan-20261204.py, PA B); Đăng ký tài khoản bước 4 Cam kết bỏ dòng "Cuộn hết nội dung điều khoản ở trên để tick xác nhận." (va-gddt-bo-goi-y-cuon-20261204.py). nerr 4.
- v731 (04-12-2026): Áp mục 18 sổ chờ áp dụng – prototype luôn demo trường hợp cam kết lại: Cá nhân → "Cam kết giao dịch điện tử" mở trang Giao dịch điện tử có khối Cam kết lại (commit) thay cho commitOk (va-gddt-luon-cam-ket-lai-20261204.py). nerr 4. Chưa push git.
- v730 (04-12-2026): Áp mục 17 sổ chờ áp dụng – G40 trang Giao dịch điện tử theo web develop /giao-dich-dien-tu: khối "Cam kết lại giao dịch điện tử" hiện thẳng trong trang (nhãn Quy định áp dụng, khung điều khoản cuộn hết, chọn vai trò, ô xác nhận, Xác nhận lại); xác nhận xong thông báo, khối ẩn, Lịch sử thêm dòng; Lịch sử thêm Thời gian xác nhận (va-gddt-cam-ket-lai-20261204.py). nerr 4. Chưa push git.
- v729 (03-12-2026): Áp mục 12–16 sổ chờ áp dụng – G33-021 khối "Loại văn bản" thẳng lề (.tl-lv-in); G33-023 tư cách người yêu cầu hiện thẳng dạng nút tròn, bỏ ô chọn (va-g33-le-tu-cach-20261203.py, PA A); G18-001 "Chỉ hiển thị hồ sơ…"; G18-006 hộp "Còn nghĩa vụ sao gửi…" bỏ lề đoạn chữ (va-g18-hop-sao-gui-20261203.py); Vụ án theo web develop 03-12 D1–D4: thẻ vụ án khóa dùng thẻ thường + dòng khóa, ghi chú lần thụ lý không tham gia, tab Bản án khối chưa có bản án, tab Tài liệu một danh sách + khối Quyền yêu cầu (va-vu-an-web-0312-20261203.py). nerr 4. Chưa push git.
- v728 (03-12-2026): Áp mục 9–11 sổ chờ áp dụng (chốt ở phiên phụ) – Trích lục bước 2: Tỉnh/Thành phố, Phường/Xã, Địa chỉ chi tiết gộp thành nhóm "Địa chỉ nhận" (AddrChon) (va-tl-dia-chi-nhan-20261203.py); G33-032 Rút yêu cầu: lý do rút thành danh sách nút tròn, bỏ đường gạch trên ô xác nhận (va-rut-ly-do-20261203.py); G33-044 khối "Kết quả đã cấp" làm lại PA B + QR (va-tl-ket-qua-cap-20261203.py); AddrChon thêm moSan để màn tl2Tinh vẫn mở sẵn bảng tỉnh. nerr 4. Chưa push git.
- v727 (03-12-2026): Áp mục 8 sổ chờ áp dụng – nhóm G33 áp tương tự thay đổi v726 cho màn cùng cấu trúc (de-xuat/ban-va/va-g33-tuong-tu-20261203.py): bỏ câu mô tả dưới khối ở bước 1 (Tl1), bước 2 tự khai, bước 3 (Tư cách người yêu cầu); hộp báo bổ sung quá hạn, đã lưu nháp, đã rút yêu cầu đặt trong khối trắng .tl-bao-w. nerr 4.
$L
$L
