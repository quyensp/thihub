# Design Language C — VDC Ninh Bình

## Triết lý
Trình diễn rõ ràng, sắc nét và hướng hành động. Dùng ảnh, tỷ lệ và tiêu đề để tạo ấn tượng; cấu trúc thẳng, các vùng có ranh giới rõ để nội dung dài vẫn dễ định vị.

## Kiến trúc bố cục
- Khổ nội dung khoảng 1296 px.
- Trang bắt đầu bằng một dải hero navy cao, có lớp phủ ảnh/tối và chi tiết cyan dạng quỹ đạo; nội dung chính đặt trên một bề mặt sáng gọn.
- Trang tin dùng featured story lớn, danh sách tin nhanh, dải chủ đề và sidebar. Mỗi chủ đề có bố cục phù hợp: nhóm nổi bật bất đối xứng, nhóm thường theo lưới.
- Trên tablet thu sidebar xuống dưới; trên mobile xếp một cột, giữ ảnh và tiêu đề chính đầu tiên.

## Phân cấp thị giác và thông tin
Tách bạch hero, điều hướng chủ đề, tiêu điểm và kho tin bằng đường kẻ/đổi nền. Một tiêu đề lớn cho vùng; tiêu đề nhóm vừa; metadata và chú thích lùi xuống. Ảnh là điểm neo nhưng không che thông tin.

## Typography
Be Vietnam Pro; tiêu đề lớn, đậm, tương phản cao, tracking hơi âm; tiêu đề card ngắn, thân 15–16 px, metadata nhỏ. Dùng độ đậm và quy tắc lưới nhất quán thay cho trang trí chữ.

## Màu sắc
Navy sâu `#09172b`, navy `#193b69`, cyan `#14a9c5`, nền xám xanh `#f5f8fa`, trắng, chữ `#14233a`, đường kẻ `#dbe4ed`. Cyan cho điểm nhấn và hành động; nền sáng cho vùng đọc.

## Nhịp khoảng cách
Lưới 8 px nhưng mật độ thông tin cao hơn NIC; khoảng giữa nhóm 24–36 px. Thẻ ít bo hơn và có đường viền rõ; tránh panel bo quá lớn để giữ cảm giác gọn, mạnh.

## Mẫu thành phần
- Thanh chuyên mục liền một hàng, active bằng nền nhạt và gạch dưới.
- Tin chính là khối ảnh ngang và phần nội dung riêng, tương phản với tin mới dạng danh sách.
- Chủ đề nổi bật xếp lead lớn cạnh các tin hỗ trợ; chủ đề thường dùng lưới nhiều cột.
- Sidebar nền xanh xám nhạt, cạnh trên navy, dành cho liên kết/hành động phụ.

## Tương tác và responsive
Hover nâng thẻ nhẹ và tăng bóng; đường dẫn có trạng thái rõ. Từ 1000 px chuyển sidebar xuống; từ 760 px hero thu gọn và tin xếp dọc; từ 520 px lưới một cột. Giữ điều hướng bàn phím và reduced-motion.

## Nguyên tắc bố cục trang
Thiết kế như một showcase biên tập: mỗi phần có vai trò riêng, tin nổi bật được trình bày lớn, kho nội dung theo chủ đề vẫn có thể quét nhanh. Tránh dùng cùng một card cho mọi cấp độ.

## Lý do lựa chọn
Trang chủ VDC dùng hero ảnh rất cao với nội dung sát đáy, các cạnh hình khối rõ và nhịp trình bày sản phẩm. Bản tin con chuyển tinh thần showcase sang phân cấp ảnh/tiêu đề và lưới có ranh giới, không sao chép nguyên chiều cao hero trang chủ.
