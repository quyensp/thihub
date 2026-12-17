---
title: "Website THiHUB — Cấu trúc nội dung và đăng bài"
workspace_id: THIHUB_Org
document_type: content_guide
task_id: T0019
version: v03
status: draft
created_by: claude_code
created_at: 2026-12-02
---

# Website THiHUB: cấu trúc nội dung và đăng bài

Dành cho nhân viên Marketing (mục A) và đội phát triển (mục B). Giao diện mẫu: template v19, tiếng Việt ở thư mục gốc, tiếng Anh ở `en/`.

Giả định: hệ quản trị nội dung (CMS) đã có **hai ngôn ngữ** và **phân quyền**. Đội phát triển xác nhận lại giả định này.

## A. Dành cho Marketing

### A1. Nguyên tắc

- Chỉ điền ô; bố cục, vị trí hiển thị và cắt dòng do website tự làm.
- Đăng một lần: bài tự lên Trang chủ, trang Tin tức, trang Tất cả tin, trang chi tiết và mục Tin liên quan.
- Một bài có hai thẻ **VI** và **EN**. Thẻ VI bắt buộc. Thẻ EN chỉ điền cho tin chọn lọc muốn giới thiệu ra ngoài.
- Marketing tự soạn, dịch, soát và đăng cả hai ngôn ngữ.

### A2. Đăng một tin bài

| Ô | Bắt buộc | Cách điền |
|---|---|---|
| Chuyên mục | Có | Tin THiHUB · Sự kiện · Thông cáo báo chí |
| Tiêu đề | Có | Khoảng 90 ký tự; viết hoa chữ đầu và tên riêng, không viết in hoa cả câu; không dấu chấm cuối |
| Tóm tắt | Có | 1–2 câu. Thẻ tin chỉ hiện tối đa 3 dòng (khoảng 150 ký tự) |
| Ảnh đại diện | Có | Ngang, tỷ lệ 16:9, tối thiểu 1200×675, dưới 400KB; được phép sử dụng |
| Nội dung | Có | Soạn như văn bản: tiêu đề phụ, đoạn văn, danh sách, bảng, trích dẫn, ảnh |
| Ngày đăng | Có | Tin mới nhất tự lên đầu |
| Nổi bật | Không | Tick tối đa 2 bài; không tick thì website lấy 2 bài mới nhất |
| Tệp đính kèm | Không | PDF (thông cáo báo chí) |

### A2b. Đăng một sản phẩm (nền tảng hoặc phần mềm)

| Ô | Bắt buộc | Cách điền |
|---|---|---|
| Loại | Có | Nền tảng · Phần mềm |
| Số thứ tự và tên | Có | Theo danh mục sản phẩm |
| Nhóm lĩnh vực | Phần mềm | Một trong 9 nhóm |
| Mô tả | Có | 2–3 câu: làm gì, giúp được gì |
| Đối tượng phục vụ (nền tảng) hoặc Người sử dụng (phần mềm) | Có | Liệt kê |
| Chức năng chính (phần mềm) hoặc Ứng dụng thành phần (nền tảng) | Có | Danh sách ngắn |
| Nền tảng tích hợp (phần mềm) | Nếu có | Chọn một hoặc nhiều nền tảng |
| Website riêng | Nếu có | Dán địa chỉ; trang sản phẩm hiện nút dẫn ra |

Chữ của 72 sản phẩm hiện nằm trong tệp `261202_081_*` (trích từ hồ sơ năng lực); nhân viên sửa ở đó hoặc trên CMS.

### A2c. Chủ đề và mô tả SEO của bài

| Ô | Bắt buộc | Cách điền |
|---|---|---|
| Chủ đề | Có | Chọn 1–3 chủ đề từ danh sách (Chuyển đổi số · Đổi mới sáng tạo · Khởi nghiệp và ươm tạo · Kết nối đầu tư · Hợp tác, ký kết · Đào tạo · Chuyển giao công nghệ · Sản phẩm, phần mềm · Không gian đổi mới sáng tạo · Hội thảo, diễn đàn). Không gõ chủ đề mới; cần thêm thì báo người quản trị. |
| Mô tả SEO | Nên có | 140–160 ký tự, nêu bài nói về gì và có tên đơn vị, địa danh nếu có; không lặp nguyên tiêu đề. Để trống thì website lấy phần tóm tắt. |

Chủ đề hiện ra cuối bài và dẫn tới trang liệt kê các bài cùng chủ đề; công cụ tìm kiếm và AI cũng đọc chủ đề này. Chữ nằm trong tệp `261202_094_*`.

### A2d. Chữ đậm trong bài

Chỉ in đậm: tiêu đề phụ đứng riêng một dòng (ngắn), và nhãn đầu dòng có dấu hai chấm (ví dụ “Kết quả đầu ra:”). Không in đậm cả câu, cả đoạn, tên cơ quan, câu trích dẫn hay số liệu giữa câu; muốn nhấn thì viết lại câu cho rõ ý. Liên kết không cần in đậm, website tự đổi màu và gạch chân.

### A3. Bản tiếng Anh

1. Mở bài đã đăng, chọn thẻ **EN**.
2. Điền tiêu đề, tóm tắt, nội dung tiếng Anh. Ảnh và ngày dùng chung.
3. Dùng đúng thuật ngữ trong từ điển Việt – Anh (`261201_074`): ví dụ *Thanh Hoa Innovation Hub*, *Submit a challenge*, chính tả Anh–Anh (*centre*, *organisation*).
4. Tên pháp nhân của doanh nghiệp giữ nguyên tiếng Việt khi chưa có tên tiếng Anh chính thức.
5. Không đăng bản dịch máy khi chưa đọc soát.

Bài chưa có bản tiếng Anh không hiện ở trang tiếng Anh; nút VI/EN trên bài đó dẫn về trang tin tiếng Anh.

### A4. Soát trước khi đăng

- Tên người, chức danh, tên đơn vị, số liệu, ngày tháng đã đối chiếu.
- Ảnh có người: đã được đồng ý sử dụng.
- Xem thử trên điện thoại.

## B. Dành cho đội phát triển

### B1. Loại nội dung

Cột “2 ngữ” đánh dấu ô cần nhập riêng cho VI và EN.

| Loại | Ô dữ liệu | 2 ngữ | Website tự làm |
|---|---|---|---|
| Tin bài | chuyên mục, tiêu đề, tóm tắt, nội dung, ảnh, ngày, nổi bật, tệp | tiêu đề, tóm tắt, nội dung | sắp mới nhất trước; cắt 3 dòng; tin liên quan cùng chuyên mục |
| Sự kiện | tên, ngày giờ bắt đầu và kết thúc, địa điểm, hạn đăng ký, chương trình, tin tường thuật | tên, địa điểm, chương trình | chuyển Sắp diễn ra → Đã diễn ra theo ngày; đóng đăng ký khi hết hạn |
| Văn bản | nhóm, cơ quan, số hiệu, ngày, tóm ý, tệp | cơ quan, tóm ý | lọc, tìm kiếm |
| Tuyển dụng | vị trí, bộ phận, hình thức, nơi làm việc, lương, hạn nộp, mô tả | vị trí, bộ phận, mô tả | ẩn khi hết hạn |
| Sản phẩm (nền tảng, phần mềm) | loại, số, tên, nhóm lĩnh vực, mô tả, đối tượng hoặc người dùng, chức năng, nền tảng tích hợp, website riêng | tên, mô tả, chức năng | thẻ catalog, lọc theo nhóm và nền tảng, tìm kiếm, nút “Yêu cầu tư vấn”; liên kết hai chiều nền tảng ↔ ứng dụng |
| Trang nội dung | tiêu đề, ảnh đầu bài, nội dung | tiêu đề, nội dung | khuôn K1, cột “Trong mục này” |
| Phòng ban, đối tác, chuyên gia, khu không gian | tên, mô tả, ảnh hoặc logo, thứ tự | tên, mô tả | dàn lưới |
| Cấu hình chung | menu, địa chỉ, điện thoại, thư, mạng xã hội, mã QR, số liệu Trang chủ, bật/tắt khối | nhãn menu, địa chỉ, nhãn số liệu | sửa một chỗ, đổi toàn site |
| Hồ sơ gửi về | gửi bài toán, lời nhắn, ứng tuyển | — | mã tiếp nhận, thư xác nhận, phân người xử lý |

### B2. Hai ngôn ngữ

- Đường dẫn: tiếng Việt ở gốc, tiếng Anh dưới `/en/` (như `dmst.vn` đang dùng).
- Một bản ghi chứa cả hai thẻ; hai bản liên kết với nhau để nút VI/EN chuyển đúng trang. Không có bản đích thì về trang danh sách của ngôn ngữ đích.
- Gán `lang`, `hreflang`; mỗi ngôn ngữ có tiêu đề và mô tả meta riêng.
- Chữ cố định của giao diện (nhãn nút, thông báo biểu mẫu) đặt trong tệp ngôn ngữ; lấy từ từ điển `261201_074`.

### B3. Phân quyền và duyệt

| Cấu hình | Luồng đăng |
|---|---|
| Tắt bước duyệt | Marketing soạn → công khai |
| Bật bước duyệt (theo biên bản BB004 ngày 16/09/2026) | Marketing soạn → Phòng Nghiên cứu, Phát triển và Đổi mới sáng tạo kiểm duyệt → Chủ tịch phê duyệt → công khai |

Hai cấu hình đều cần dùng được, bật hoặc tắt theo chuyên mục. Lãnh đạo quyết cấu hình áp dụng. Giữ lịch sử người sửa, người duyệt, thời điểm đăng; cho gỡ bài và khôi phục.

### B4. Ràng buộc nhập liệu

- Cảnh báo khi tiêu đề dài hơn khoảng 90 ký tự, viết in hoa toàn bộ hoặc kết thúc bằng dấu chấm.
- Tự nén và tạo các cỡ ảnh; chặn ảnh rộng dưới 800px.
- Không cho đăng bản EN thiếu tiêu đề hoặc tóm tắt.
