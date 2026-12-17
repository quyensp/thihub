# Design Language A — NIC

## Triết lý
Trình bày tin cậy, giàu thông tin và có nhịp biên tập. Dẫn người đọc qua nội dung theo thứ tự ưu tiên; hình khối mềm chỉ nhấn vào trang trọng và kết nối.

## Kiến trúc bố cục
- Dùng vùng nội dung rộng khoảng 1260 px, lưới chính–phụ bất đối xứng.
- Mở trang bằng dải tiêu đề xanh có đường cong đáy và điểm gợi liên tưởng quỹ đạo của sơ đồ hero NIC.
- Trang tin: một tin chủ lực lớn; bên cạnh là danh sách tin mới, sau đó các chủ đề theo từng dải biên tập. Sidebar giữ thông tin phụ.
- Trên mobile xếp tuyến tính: tiêu điểm, tin mới, chủ đề, nội dung phụ; tránh nhốt cả danh sách trong khung cuộn.

## Phân cấp thị giác và thông tin
Một tiêu đề chính lớn, ngày/loại tin phụ trợ, ảnh chủ lực, rồi các nhóm chủ đề có mô tả và lối xem thêm. Dùng tương phản kích cỡ và vị trí thay vì biến mọi mục thành thẻ ngang hàng.

## Typography
Be Vietnam Pro; tiêu đề đậm, nén nhẹ, dòng ngắn; thân bài khoảng 16 px, line-height rộng; metadata nhỏ nhưng tương phản đủ. Tiêu đề dài được giới hạn chiều rộng để dễ quét.

## Màu sắc
Nền xanh rất nhạt `#f4f8fb`; navy mực `#12233f`; navy sâu `#0b1a30`; teal `#0e7c87`; cyan `#3fc7de`; đường kẻ `#dbe5ee`. Teal dùng cho điều hướng và dấu nhấn, cyan dành cho chi tiết trên nền tối.

## Nhịp khoảng cách
Thang cơ sở 8 px: 8/16/24/32/48/64. Mật độ vừa, danh sách tin phân cách bằng đường mảnh và khoảng đệm, thẻ chỉ dùng khi nội dung thực sự thành nhóm.

## Mẫu thành phần
- Thanh chuyên mục dạng tab biên tập có gạch chỉ vị trí, cuộn ngang ở màn hẹp.
- Tin chủ lực không đóng trong card nặng; ảnh có một góc cong rộng gợi đáy hero.
- Tin mới dạng dòng ảnh nhỏ + tiêu đề; nhóm chủ đề dùng tiêu đề, mô tả và liên kết.
- Sidebar nền trắng, cạnh trên teal, cho liên kết hoặc nội dung bổ trợ.

## Tương tác và responsive
Hover đổi màu/gạch chân, không phụ thuộc hover để lộ nội dung. Giữ focus nhìn thấy và trạng thái active. Từ 900 px chuyển thành một cột; từ 560 px giảm lề và ảnh. Tôn trọng reduced-motion.

## Nguyên tắc bố cục trang
Ưu tiên câu chuyện chính trước rồi mới tới danh mục. Dùng chiều rộng và thứ tự để nói “điều gì đáng đọc trước”; tránh lưới dày đặc.

## Lý do lựa chọn
Trang NIC kết hợp hero lớn có đáy cong, đồ họa quỹ đạo và các vùng nội dung rộng. Ngôn ngữ này hợp trang cơ quan/hệ sinh thái vì giữ cảm giác chính thống nhưng vẫn gợi đổi mới; trên trang tin nó tạo thứ bậc rõ thay vì làm bản sao của sơ đồ hero.
