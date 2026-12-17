# Design Language B — SIHUB

## Triết lý
Một điểm gặp của hệ sinh thái: thông tin phải dễ khám phá, dễ so sánh và tạo được lối đi tiếp theo. Giao diện thân thiện, có chiều sâu nhưng vẫn gọn như một hub dịch vụ.

## Kiến trúc bố cục
- Khổ nội dung khoảng 1216 px.
- Header tham chiếu là khối trắng bo góc phủ lên hero ảnh; với trang con, chuyển tinh thần ấy thành hero tối có lớp phủ ảnh/ánh sáng và khoảng đệm phía trên cho header nổi.
- Trang tin tổ chức thành khu vực khám phá: cụm tiêu điểm và tin mới, sau đó các chủ đề dưới dạng nhóm thẻ có thể quét nhanh.
- Sidebar gắn với nội dung khám phá hoặc lời mời kết nối; ở màn nhỏ đưa xuống dưới.

## Phân cấp thị giác và thông tin
Dùng chủ đề như lối vào chính. Tách tiêu điểm khỏi mạng lưới tin liên quan nhưng giữ chúng trong cùng nhịp; nút xem chủ đề đóng vai trò hành động rõ ràng.

## Typography
Be Vietnam Pro; tiêu đề lớn, đậm, có thể xuống hai dòng; tiêu đề thẻ ngắn và tương phản; mô tả/meta dùng cỡ nhỏ hơn và màu dịu. Hạn chế đoạn văn dài trong thẻ.

## Màu sắc
Navy sâu `#0b1a30`, navy `#193b69`, teal `#0e7c87`, cyan `#3fc7de`, nền xanh lạnh `#f1f6f8`, trắng và đường kẻ `#d9e4eb`. Dùng gradient/ánh sáng trong hero; phần đọc giữ nền sáng.

## Nhịp khoảng cách
Lưới khoảng 8 px, khoảng cách giữa nhóm 24–48 px. Nhịp dày hơn NIC; bo góc trung bình/lớn và lưới thẻ tạo cảm giác nhiều điểm kết nối.

## Mẫu thành phần
- Toolbar chuyên mục có nền trắng, chip bo tròn, trạng thái chọn có màu teal.
- Tin chủ lực là card ảnh và nội dung; tin nhanh có thể nằm trong panel.
- Chủ đề đóng thành panel trắng, bên trong lưới 2–3 cột; thẻ có ảnh, metadata và lối đọc tiếp.
- Sidebar là panel có thể chứa liên kết chủ đề hoặc lời mời đóng góp.

## Tương tác và responsive
Hover tăng nhẹ bóng/độ nổi; chip phản hồi bằng màu và trạng thái ARIA. Từ 900 px sidebar xếp xuống, lưới giảm cột; từ 560 px về một cột. Chuyển động ngắn và tắt khi reduced-motion.

## Nguyên tắc bố cục trang
Giúp người đọc lựa chọn bước tiếp theo: khám phá chủ đề, mở một nội dung, hoặc kết nối với trung tâm. Card chỉ nhóm nội dung có quan hệ; không biến toàn bộ trang thành các khối đồng dạng.

## Lý do lựa chọn
Trang SIHUB đặt header trắng nổi trên ảnh, dùng hệ card và các dải tin để thể hiện một điểm kết nối năng động. Trang tin kế thừa cơ chế khám phá đó, vì người đọc thường đến để chọn chủ đề hoặc tìm bài liên quan chứ không chỉ đọc một bài duy nhất.
