Lịch tháng (ghép phương án B và C): nút chuyển Tháng / Tuần / Danh sách.

- Thẻ trắng; đầu thẻ: nút tháng trước – tên tháng 16 700 căn giữa – nút tháng sau, hai nút tròn 36px viền mảnh sát hai lề (v779). `mode="month"`: lưới 7 cột, ô 42px; `mode="week"`: dải 7 ô 52px nền `surface-sunken`; `mode="list"`: chỉ đầu thẻ và nút chuyển, danh sách `EventCard` đặt bên dưới.
- Ngày chọn: tròn đặc `brand-800` (tuần: cả ô đỏ, chấm vàng); hôm nay: viền 1.5px `brand-800`; ngày có lịch: chấm 5px `brand-800`; Chủ nhật chữ `brand-text`. Chân thẻ: chú thích chấm và liên kết "Hôm nay".
- Bên dùng cung cấp: `monthLabel`, `mode`, `onModeChange`, `offset` (số ô trống đầu tháng), `days`, `week` (7 ngày), `selected`, `today`, `eventDays`, `onSelect`, `onPrev`, `onNext`, `onToday`; `modes={false}` để ẩn nút chuyển (Lịch cá nhân).
- Thuộc tính thêm: `onTitle` – tên tháng thành nút có mũi tên xuống, chạm để chọn tháng/năm (v780; prototype chỉ báo, app dùng bộ chọn của hệ điều hành – v782); `foot={false}` ẩn chân thẻ chú thích + "Hôm nay" (v783); `modeList` – giới hạn các nút chế độ xem, ví dụ `['month','list']`.
