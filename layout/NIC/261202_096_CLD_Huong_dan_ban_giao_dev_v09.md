---
title: "Hướng dẫn bàn giao dev — Template website THiHUB v21 (Việt – Anh)"
workspace_id: THIHUB_Org
document_type: handoff_note
task_id: T0019
version: v09
status: working
created_by: claude_code
created_at: 2026-12-02
supersedes: 261202_087_CLD_Huong_dan_ban_giao_dev_v08.md
base_version: "Core v12 — 03_Dau_ra/261126_Core_Template_THiHUB_PA2_v12/2026-09-22_028_CLD_Template_website_PA2_v12.html (Chủ tịch duyệt 22/09/2026, TB015)"
method_source: "Template THVC v12 — 30_Su_vu_va_nhiem_vu_duoc_giao/260916_T0020_Website_THVC/03_Dau_ra/261117_Template_THVC_Sub_pages_v12/"
---

# Template website THiHUB v21: hướng dẫn bàn giao dev

## 0G. Thay đổi v21 so với v20: SEO và chủ đề tin (Human giao 02/12/2026) — ưu tiên hơn mọi mục bên dưới nếu khác

**Mục đích:** công cụ tìm kiếm và công cụ AI đọc đúng trang, đúng loại nội dung. Không dùng thẻ `<meta name="keywords">` (công cụ tìm kiếm lớn đã bỏ qua).

| Hạng mục | Cách làm trong template | Dev làm khi dựng thật |
|---|---|---|
| Thẻ `<head>` mỗi trang | `canonical`, Open Graph (`og:*`), `twitter:card`, `article:published_time` và `article:tag` cho tin; `noindex` cho `style-guide`, `404` | Đổi tên miền: biến `SITE_URL` trong tệp dựng (mặc định `https://dmst.vn/`); thay `og:image` bằng ảnh chia sẻ 1200×630 (hiện tạm là logo) |
| Dữ liệu có cấu trúc JSON-LD | Trang chủ: Organization + WebSite. Tin: NewsArticle. Sản phẩm: SoftwareApplication. Dịch vụ: Service. Trang chủ đề: CollectionPage. Mọi trang con có BreadcrumbList | Sinh tự động từ trường có sẵn của CMS; thông tin tổ chức (tên, địa chỉ, điện thoại) phải khớp chân trang |
| Hai ngôn ngữ | `hreflang` vi, en, x-default ở mọi cặp trang có cả hai bản; nội dung JSON-LD bản Anh đã dịch | Giữ cặp địa chỉ tương ứng khi chuyển lên CMS |
| `sitemap.xml` | 163 địa chỉ, kèm cặp ngôn ngữ; ngày sửa lấy theo ngày bài | CMS tự sinh khi có bài mới |
| `robots.txt` | Cho phép mọi trình thu thập, kể cả của công cụ AI; chặn `style-guide` | Đổi dòng `Sitemap:` theo tên miền thật |
| `llms.txt` | Mô tả ngắn site và danh sách trang chính (dịch vụ, sản phẩm, tin mới, liên hệ) cho công cụ AI | Cập nhật khi đổi cấu trúc menu |
| Chủ đề tin (tag hiển thị) | Mỗi bài gắn 1–3 chủ đề từ danh sách cố định (10 chủ đề). Cuối bài hiện hàng “Chủ đề”; bấm vào ra trang `chu-de-<tên>.html` liệt kê các bài. Trang “Tất cả tin tức” có hàng chủ đề phía trên | CMS: trường “Chủ đề” chọn từ danh sách, không gõ tự do; trang chủ đề tự lấy bài |
| Mô tả SEO riêng | Ô tùy chọn (140–160 ký tự); để trống thì lấy phần tóm tắt của bài | Trường “Mô tả SEO” trong bài |

**Nguồn sửa được:** `02_Xu_ly/261202_094_*` (danh sách chủ đề, chủ đề từng bài, mô tả SEO). Phân loại 13 bài hiện tại là CLD đề xuất, Marketing chốt. Từ điển Việt – Anh v03 là `261202_095_*`. Bản Anh có 3 trang chủ đề (chỉ chủ đề có bài tiếng Anh).

**Trang chủ, Hero (hai cột):** cột trái là khối “Tin mới nhất”, cột phải là sơ đồ hệ sinh thái; hai cột cao bằng nhau; khối tin rộng 88% cột trái (thu hẹp 12% để thoáng với sơ đồ, chỉnh ở `.hero-nlist{width}`). Khối tin lấy 5 tin mới nhất, mỗi tin gồm thumb, tiêu đề (tối đa 2 dòng), tóm tắt (1 dòng trên máy tính, 2 dòng trên điện thoại), chuyên mục và ngày; có liên kết “Xem tất cả tin tức”. Đã bỏ khối chữ đầu Hero (nhãn, tiêu đề lớn, câu dẫn, bốn vai) và hai nút “Gửi bài toán”, “Khám phá dịch vụ”; tiêu đề h1 vẫn còn nhưng ẩn (tìm kiếm, trình đọc màn hình). Đường vào Gửi bài toán còn ở nút “Kết nối với THiHUB” trên thanh menu và ở dải kêu gọi cuối trang. Khoảng trống dưới thanh menu thu còn 20px.

**Trang chủ, tiêu đề các khối:** bỏ tiêu đề lớn của 4 khối (Hoạt động mới nhất, Tìm hiểu THiHUB, Sản phẩm tiêu biểu, Đối tác và mạng lưới); chỉ còn nhãn nhỏ và liên kết “xem tất cả”. Thẻ h2 vẫn còn trong mã nhưng ẩn (lớp `sr`) để công cụ tìm kiếm và trình đọc màn hình giữ cấu trúc. Khoảng đệm trên và dưới mỗi khối giảm từ 88px xuống 44px; trang chủ ngắn đi khoảng 250–400px tùy độ rộng.

**Hero, số tin (Human 02/12: Chủ tịch thích thông thoáng):** khối tin lấy 4 tin mới nhất (biến `HERO_NEWS`, chỉnh 3–5), khoảng cách giữa tin tăng, khối co theo nội dung và đặt giữa theo chiều dọc so với sơ đồ; không còn cuộn trong khung ở máy tính. Từ 640px trở xuống hiện 3 tin.

**Hero khi ít hơn 5 tin (hiện bản Anh có 3 tin):** khối tin co theo nội dung, không kéo giãn hết chiều cao cột và không có dải mờ ở chân; đặt giữa theo chiều dọc so với sơ đồ (lớp `hn-few`, tự gắn khi dưới 5 tin). Đủ 5 tin thì khối kéo giãn như bản Việt.

**Hero vừa một màn hình máy tính (Human 02/12):** từ 961px trở lên, sơ đồ hệ sinh thái co theo chiều cao khung nhìn (rộng tối đa 580px, tối thiểu 460px; công thức `min(100%, max(460px, (100vh − 270px) × 1.1))`), để chữ “Hệ sinh thái khởi nghiệp – Đổi mới sáng tạo” ở trên và câu mục tiêu ở dưới đều nằm trong màn hình đầu tiên. Đã kiểm ở 1898×770, 1920×1080, 1440×900, 1366×768, 1280×720, 1280×650, 1100×700: thanh menu, nhãn đầu sơ đồ và câu mục tiêu đều nằm trong khung nhìn.

**Quy tắc chữ đậm (rà soát 02/12/2026):** thang độ đậm thống nhất cho toàn website.

| Độ đậm | Dùng cho |
|---|---|
| 800 | Tiêu đề trang (h1) và tiêu đề khối (h2) |
| 700 | Tiêu đề thẻ, tiêu đề mục nhỏ (h3, h4), nhãn, nút, số liệu chính, mục đang chọn ở menu bên |
| 600 | Điều khiển (mục menu, nút lọc), đoạn trích nổi bật (blockquote), tiêu đề cột bảng |
| 500 | Câu dẫn, mục menu bên chưa chọn |
| 400 | Thân bài, liên kết trong bài (phân biệt bằng màu và gạch chân, không in đậm) |

Trong thân bài chỉ in đậm: (1) tiêu đề phụ đứng riêng một dòng, ngắn; (2) nhãn đầu dòng kết thúc bằng dấu hai chấm (“Kết quả đầu ra:”, “XCAD:”). Không in đậm cả câu hay cả đoạn, tên cơ quan, trích dẫn, số liệu giữa câu. Đã sửa trong tin tức: bỏ 13 chỗ đậm tùy tiện (tin 11, 12, 13); đổi `.pcard h3`, `.doc b`, `.st-pill`, `.form legend` từ 800 xuống 700; liên kết trong bài từ 600 xuống kế thừa; mục menu bên từ 600 xuống 500. Tên tệp tin tức mới: `02_Xu_ly/261202_100_*` (v02).

**Hero trên điện thoại và máy tính bảng (dưới 960px):** một cột, tin xếp trên, sơ đồ xếp dưới; khối tin không cuộn trong khung. Từ 640px trở xuống chỉ hiện 3 tin để sơ đồ không bị đẩy quá xa. Từ 961px đến khoảng 1100px (màn hẹp) danh sách 5 tin có thể cuộn trong khung. Thumb tin hiện là ảnh minh họa; CMS cần ô “ảnh đại diện” cho từng tin.

**Trang chủ, khối “Sản phẩm tiêu biểu”:** 6 thẻ; 4 phần mềm có logo (XVP, XCAD, DNSO, DTNS, theo tờ giới thiệu sản phẩm) đứng đầu, sau đó 2 nền tảng số. Bản Anh cùng thứ tự, thẻ phần mềm dẫn sang trang tiếng Việt. CMS: ô “tiêu biểu” trên sản phẩm, admin chọn tối đa 6 và sắp thứ tự.

**Thanh trên cố định (Logo và menu):** thanh đứng yên khi cuộn trang ở mọi trang, mọi độ rộng. Nguyên nhân lỗi cũ: `overflow-x:hidden` trên khối `.site` làm `position:sticky` của thanh trên mất tác dụng; đã đổi sang `overflow-x:clip`. Dev không đặt lại `overflow:hidden` hoặc `overflow:auto` cho bất kỳ khối bao ngoài thanh trên. Thêm `scroll-padding-top` để bấm liên kết neo không bị thanh che.

**Chưa làm:** ảnh chia sẻ riêng cho từng bài (đang dùng logo); dữ liệu có cấu trúc cho sự kiện (Event) và tuyển dụng (JobPosting), vì dữ liệu hiện là mẫu; kiểm tra bằng công cụ của Google (Rich Results Test) sau khi lên tên miền thật.

## 0F. Thay đổi v20 so với v19 (Human chốt 02/12/2026) — ưu tiên hơn mọi mục bên dưới nếu khác

**Menu chính (6 mục + nút):** Về THiHUB · **Dịch vụ** · **Sản phẩm** · Hệ sinh thái · Hoạt động · Liên hệ. Nút “Kết nối với THiHUB” dẫn tới Gửi bài toán. Năng lực và Bài toán gộp thành Dịch vụ; Dịch vụ đứng trước Sản phẩm.

| Mục | Mục con |
|---|---|
| Dịch vụ (2 cột) | **Dịch vụ:** Bốn trục cốt lõi · Tư vấn dự án, đề án, chính sách · Nghiên cứu, phát triển và chuyển giao công nghệ · Ươm tạo và hỗ trợ khởi nghiệp · Chuyển đổi số và dịch vụ CNTT · Đào tạo, cố vấn. **Giải quyết bài toán:** Từ bài toán đến giải pháp · Gửi bài toán |
| Sản phẩm | Nền tảng số · Phần mềm ứng dụng · Giải pháp theo yêu cầu |

**Chuyển hướng 301 cho dev:** `nang-luc` → `truc-cot-loi` (Bốn trục cốt lõi). `bai-toan` và `gui-bai-toan` giữ đường dẫn, chỉ đổi nhóm menu.

**Trang mới:** 5 trang dịch vụ (`truc-cot-loi`, `tu-van`, `nghien-cuu-chuyen-giao`, `chuyen-doi-so`, `dao-tao-co-van`; `uom-tao` đổi nội dung); 3 trang Sản phẩm (`nen-tang-so`, `phan-mem-ung-dung`, `giai-phap-theo-yeu-cau`); 10 trang nền tảng `nt-01…10` và 62 trang phần mềm `pm-01…62`. Template có **117 trang tiếng Việt, 32 trang tiếng Anh**.

**Catalog sản phẩm (khuôn K6):**
- Nền tảng số: 10 thẻ. Phần mềm ứng dụng: 62 thẻ, lọc theo 9 nhóm lĩnh vực và theo nền tảng, có ô tìm kiếm.
- Trang chi tiết: mô tả, đối tượng hoặc người sử dụng, nhóm lĩnh vực, nền tảng tích hợp, chức năng chính, sản phẩm liên quan, nút “Yêu cầu tư vấn / demo” mở `lien-he.html?sp=Tên sản phẩm` và điền sẵn nội dung.
- **Quan hệ dữ liệu:** nền tảng chứa nhiều ứng dụng; một ứng dụng thuộc nhiều nền tảng (ô `nen_tang`, cách nhau dấu `;`). CMS cần liên kết hai chiều.
- Ô `website` (tùy chọn) cho sản phẩm có website riêng: hiện nút “Truy cập website sản phẩm ↗” (mô hình trung tâm – vệ tinh).
- Trang chủ có khối “Sản phẩm tiêu biểu” (6 nền tảng đầu), bật/tắt được.

**Thumb sản phẩm (bổ sung 02/12):** mỗi thẻ và mỗi trang sản phẩm có ảnh đại diện. Sản phẩm có logo dùng ô `logo` (tệp trong `assets/img/`, vuông 256px); các sản phẩm còn lại dùng thumb tự dựng theo nhóm lĩnh vực (biểu tượng + màu + số thứ tự). Khi có logo hoặc ảnh thật của sản phẩm nào thì điền ô `logo` để thay thumb tạm. Nhóm mới “Phần mềm THiHUB phát triển” (XVP, XCAD, DNSO, DTNS; logo lấy từ tờ giới thiệu `Gioi_thieu_san_pham_THiHUB_A4_logo_DTNS.pdf` của T0061; website `xvp.dmst.vn`, `xcad.vn`, `dnso.vn`) nên catalog có 66 phần mềm, 10 nhóm. “Sản phẩm liên quan” ở cột phải hiện kèm thumb.

**Nguồn dữ liệu:** trích từ hồ sơ năng lực `THiHUB_Profile_V06-03.docx` ra hai tệp sửa được: `02_Xu_ly/261202_080_*` (nội dung Dịch vụ) và `261202_081_*` (10 nền tảng, 62 phần mềm). Mục vốn điều lệ, tỷ lệ vốn của hồ sơ **không** lấy. Nhân viên sửa chữ trong hai tệp này; CLD dựng lại.

**Bản tiếng Anh:** 6 trang dịch vụ đã dịch (tệp `261202_086_*`, CLD dịch, **Marketing cần soát**; tên “Thanh Hoa Venture Capital Fund Joint Stock Company” là CLD tự dịch, chưa có tên tiếng Anh chính thức). Sản phẩm: chỉ có một trang tổng quan `en/products.html` kèm liên kết sang danh mục tiếng Việt; chưa dịch 72 sản phẩm.

**Chưa đổi (chờ Human):** danh sách “Lĩnh vực” trong biểu mẫu Gửi bài toán vẫn là các nhóm cũ, chưa theo 5 nhóm dịch vụ mới.

**Sửa lỗi nhỏ từ v13:** khoảng cách trên tiêu đề phụ (`.subh`) bị mất; nhãn “Chờ bổ sung” ở bản tiếng Anh thành “To be added”.

## 0E. Thay đổi v19 so với v18 (Human chốt 01/12/2026) — ưu tiên hơn mọi mục bên dưới nếu khác

- **Bản tiếng Anh** trong `en/`: 27 trang (22 trang cố định, 2 trang mẫu chi tiết sự kiện và tuyển dụng, 3 bài tin). Dùng chung `assets/`; JS tiếng Anh là `assets/js/main.en.js`; khối dùng chung ở `en/partials/`. Style guide chỉ có bản Việt.
- **Nút VI/EN** là liên kết tới trang cùng tên ở ngôn ngữ kia. Trang không có cặp khai báo `<body data-alt>` (bài tin chưa có bản Anh → `en/tin-tuc.html`).
- Chữ tiếng Anh: phần đang có trên `dmst.vn/en` và phần CLD dịch, tách thành hai phần trong từ điển `02_Xu_ly/261201_074_*.tsv`. **Phần 2 cần Marketing soát trước khi phát hành.**
- Tên doanh nghiệp thành viên và tên pháp nhân ở bảng thông tin giữ tiếng Việt.
- Mốc thu đệm menu 1280–1360px cho cả hai ngôn ngữ.
- Cấu trúc nội dung và đăng bài: xem `261201_075_CLD_Cau_truc_noi_dung_va_dang_bai_v01.md`.

## 0D. Thay đổi v18 so với v17 (Human góp ý 01/12/2026) — ưu tiên hơn mọi mục bên dưới nếu khác

- **Trang Tin tức** (`tin-tuc.html`): đường dẫn → 2 thẻ tin nổi bật + cột “Tin mới nhất” (cuộn) → “Xem tất cả tin tức →”. Giống khối “Hoạt động mới nhất” ở Trang chủ.
- **Trang Tất cả tin** (`tin-tuc-tat-ca.html`, mới): lưới 3 cột, bộ lọc, tìm kiếm, phân trang. Mọi liên kết “Xem tất cả tin tức” và đường dẫn chuyên mục ở bài chi tiết trỏ về đây.
- **Thẻ nổi bật** (Trang chủ và Tin tức): tiêu đề, tóm tắt tối đa 3 dòng; hai thẻ cao bằng nhau; từ 1041px cột tin mới nhất cao đúng bằng thẻ.
- Admin: tick “nổi bật” cho 2 tin (chưa tick thì lấy 2 tin mới nhất). Template có **38 trang**.

## 0C. Thay đổi v17 so với v16 (Human góp ý 01/12/2026) — ưu tiên hơn mọi mục bên dưới nếu khác

- **Cơ cấu tổ chức còn 4 phòng** (theo danh mục phòng ban cập nhật 09/10/2026): Hành chính - Tổng hợp · Kế hoạch - Tài chính · Nghiên cứu, Phát triển và Đổi mới sáng tạo · Công nghệ và Chuyển đổi số. Chức năng truyền thông ghi ở phòng Nghiên cứu, Phát triển và Đổi mới sáng tạo.
- **Footer gọn:** hàng trên gồm logo · tên công ty và ngay dưới là địa chỉ, mã số doanh nghiệp, điện thoại, thư điện tử (`.addr`) · 2 mã QR 96px bên phải. Dòng cuối: bản quyền · Chính sách bảo mật · Điều khoản sử dụng · khẩu hiệu.
- **Bỏ 3 cột liên kết** (Về THiHUB, Hoạt động, Liên hệ); điều hướng dùng menu đầu trang.
- Khoảng hở trên footer còn 24px (trước 64px). Hẹp hơn khoảng 1200px thì 2 mã QR xuống dưới khối tên. Điện thoại chừa 72px cuối trang cho nút lên đầu trang.

## 0B. Thay đổi v16 so với v15 (Human góp ý 01/12/2026) — ưu tiên hơn mọi mục bên dưới nếu khác

- **Đầu trang mọi trang menu con** (20 trang, gồm Tin tức, Lịch sự kiện, Thông cáo báo chí, chính sách, điều khoản, style guide): chỉ còn **dòng đường dẫn** (class `ph ph-crumb`). Bỏ nhãn nhóm, tiêu đề lớn, lời dẫn. Tiêu đề `h1` vẫn có trong mã, ẩn bằng class `sr`; dev giữ nguyên.
- Bốn trang giữ một câu ngắn dưới đường dẫn (`p.intro`): Sáu nhóm hoạt động, Gửi bài toán, Không gian đổi mới sáng tạo, Tuyển dụng.
- 15 trang bài chi tiết giữ đường dẫn và tiêu đề bài như v15.

## 0A. Thay đổi v15 so với v14 (Human góp ý 30/11/2026) — ưu tiên hơn mọi mục bên dưới nếu khác

1. **Tiêu đề trang bài chi tiết** (tin, sự kiện, vị trí tuyển dụng): `clamp(22px, 2.3vw, 32px)`, giãn dòng 1,35 (class `ph ph-art`). Tiêu đề tin không đặt dấu chấm cuối.
2. **Đường dẫn trang chi tiết dừng ở mục cha**, không lặp tên bài: `Trang chủ › Tin tức › Tin THiHUB`. Bỏ nhãn chuyên mục phía trên tiêu đề.
3. **Đầu trang Tin tức, Lịch sự kiện, Thông cáo báo chí** chỉ còn tiêu đề 26px (class `ph ph-list`); không đường dẫn, không lời dẫn (lời dẫn giữ ở thẻ meta).
4. **Trang Tin tức:** tiêu đề → bộ lọc → lưới 3 cột, tin mới nhất trước. Bỏ khối “2 thẻ nổi bật + cột Tin mới nhất” ở trang này (khối đó chỉ còn ở Trang chủ). Thẻ tin: ảnh 16:9, tiêu đề tối đa 2 dòng, tóm tắt tối đa 3 dòng.
5. **Nội dung tin:** 13 bài, chữ lấy từ `dmst.vn` ngày 30/11/2026, mỗi bài một trang `tin-01.html` … `tin-13.html` (thay `tin-tuc-chi-tiet.html`). Ảnh vẫn là ảnh minh họa. Template có **37 trang**.

## 0. Thay đổi v14 so với v13 (Human yêu cầu 30/11/2026)

- **Footer:** thêm 2 ô mã QR bên phải, cùng hàng với logo và tên công ty (từ khổ 900px trở lên; hẹp hơn thì 2 ô xuống dưới khối tên, vẫn đứng cạnh nhau).

| Ô | Liên kết | Ảnh |
|---|---|---|
| Facebook Fanpage | https://www.facebook.com/thihubthanhhoa | `assets/img/qr-facebook.svg` |
| Zalo OA | https://zalo.me/0981997066 | `assets/img/qr-zalo.svg` |

- Mã QR nền trắng ở cả Ngày/Đêm; bấm vào mở liên kết trong thẻ mới. Đổi liên kết thì phải tạo lại ảnh QR (khai báo `SOCIAL` trong script `036`).
- Liên kết Zalo dùng số điện thoại của Trung tâm; khi mở thử 30/11, trang hiển thị tên "Trung Tâm Đổi Mới Sáng Tạo Thanh Hoá" nhưng giao diện giống tài khoản Zalo thường hơn trang Official Account. Nếu có liên kết Official Account riêng thì thay.
- Các nội dung khác của 25 trang giữ như v13.

## 1. Đây là gì

Bộ **template giao diện nhiều trang** (HTML, CSS, JavaScript thuần, không thư viện, không bước build) cho website Trung tâm Đổi mới sáng tạo tỉnh Thanh Hóa, nâng cấp từ bản một trang v12 (đang chạy tại `dmst.vn`). Mỗi mục menu con là một trang riêng; Trang chủ chỉ giữ Hero và các khối dẫn vào trang con. Dev dùng bộ này làm chuẩn giao diện rồi dựng vào hệ thống đang chạy.

**Giữ nguyên từ v12:** màu, phông Be Vietnam Pro, chế độ Ngày/Đêm, lockup tên tổ chức, Hero và sơ đồ hệ sinh thái, toàn bộ CSS đã duyệt (`assets/css/base.css` nguyên văn).

**Không gồm:** CMS, gửi biểu mẫu thật, cơ sở dữ liệu, bản tiếng Anh. Chỗ có nhãn `Mẫu`, `Ảnh minh họa`, nút viền đứt, hoặc khung viền đứt **“Chờ bổ sung”** là dữ liệu chờ; thay trước khi phát hành.

**Xem thử:** mở `index.html` bằng trình duyệt. Cần internet để tải phông.

## 2. Menu và danh sách trang

| Top menu (nút, chỉ mở sub menu) | Trang con |
|---|---|
| Về THiHUB | Giới thiệu `gioi-thieu.html` · Cơ sở hình thành `co-so-hinh-thanh.html` · Nguồn lực sáng lập `nguon-luc-sang-lap.html` · Cơ cấu tổ chức `co-cau-to-chuc.html` |
| Năng lực | Sáu nhóm hoạt động `nang-luc.html` · Ươm tạo và tăng tốc `uom-tao.html` |
| Bài toán | Từ bài toán đến giải pháp `bai-toan.html` · Gửi bài toán `gui-bai-toan.html` |
| Hệ sinh thái | Mô hình liên kết `mo-hinh-lien-ket.html` · Không gian đổi mới sáng tạo `khong-gian.html` · Mạng lưới chuyên gia `chuyen-gia.html` · Đối tác và hợp tác quốc tế `doi-tac.html` |
| Hoạt động | Tin tức `tin-tuc.html` · Lịch sự kiện `su-kien.html` · Thông cáo báo chí `thong-cao-bao-chi.html` |
| Liên hệ | Thông tin liên hệ `lien-he.html` · Tuyển dụng `tuyen-dung.html` |
| Nút “Kết nối với THiHUB” | `gui-bai-toan.html` |

Ngoài menu: `index.html` (qua logo), `tin-tuc-chi-tiet.html`, `su-kien-chi-tiet.html`, `tuyen-dung-chi-tiet.html`, `chinh-sach-bao-mat.html`, `dieu-khoan-su-dung.html`, `404.html`, `style-guide.html`.

- Máy tính: rê chuột hoặc bấm mục cha để mở sub menu; Esc hoặc bấm ra ngoài để đóng.
- **Dưới 1280px dùng menu hamburger** (v12 là 1120px; dời mốc vì menu có mũi tên, và v12 đã tràn header 126px ở 1121px). Trong menu điện thoại có nút “Gửi bài toán”.
- Trang đang xem: `aria-current="page"` cho liên kết, `is-active` cho mục cha. Template tự gán bằng JS theo tên tệp; trang chi tiết khai báo trang cha qua `<body data-nav="tin-tuc.html">`. **Dev gán phía máy chủ theo URL.**

**Đối chiếu đường dẫn đang chạy trên `dmst.vn`** (dev đặt chuyển hướng 301 khi đổi):

| Hiện tại | Trang mới |
|---|---|
| `/gioi-thieu` (một trang dài có neo) | tách thành 4 trang Về THiHUB |
| `/nang-luc` | `nang-luc` + `uom-tao` + `bai-toan` |
| `/#he-sinh-thai`, `/#doi-tac` (neo trên Trang chủ) | 4 trang Hệ sinh thái |
| `/tin-tuc/su-kien` (chuyên mục tin) | giữ là chuyên mục tin; **Lịch sự kiện** là trang mới cho sự kiện sắp tổ chức |
| `/gui-bai-toan`, `/lien-he`, `/tuyen-dung`, `/tin-tuc/...`, chính sách, điều khoản | giữ đường dẫn |

## 3. Cấu trúc thư mục

```
*.html                    25 trang xem thử
assets/css/base.css       CSS v12 NGUYÊN VĂN (chỉ đổi đường dẫn ảnh). Không sửa.
assets/css/components.css Thành phần mới của bản nhiều trang; chỉ dùng biến màu của base.css
assets/js/main.js         Ngày/Đêm, menu, nút lên đầu trang, sơ đồ Hero, bộ lọc, biểu mẫu demo
assets/img/               2 logo THiHUB (nền sáng/tối), logo Tiến Nông, 4 ảnh minh họa tách từ v12, 2 mã QR
partials/                 BẢN GỐC khối dùng chung: icons, header, footer, to-top
```

## 4. Khối dùng chung

- Mỗi trang có 4 khối nằm giữa `<!-- ▼ DÙNG CHUNG: TÊN … -->` và `<!-- ▲ HẾT DÙNG CHUNG: TÊN -->`. Nội dung giữa hai chú thích là **bản chép** để mở xem được ngay; bản gốc ở `partials/`. **Dev tạo layout dùng chung và include, không chép tay vào từng trang.**
- Bên thiết kế sửa khối dùng chung: sửa `partials/*.html`, rồi chạy
  `python 02_Xu_ly/261126_031_CLD_Dong_bo_partials_v01.py <thư_mục_v20> sync` (dùng `check` để soát).
- Kênh liên hệ (điện thoại `0981.997.066`, thư `thihub@dmst.vn`, địa chỉ, mã số doanh nghiệp) xuất hiện ở footer, Giới thiệu, Liên hệ, Thông cáo báo chí: nên đưa vào **một nguồn cấu hình**.
- Ngày/Đêm: lưu ở `localStorage` khóa `thihub-pa2-mode` (giữ khóa của v12). Một dòng script ngay sau `<div class="site">` đặt chế độ trước khi vẽ để không nháy màu.

## 5. Trang chủ: 6 khối, mỗi khối bật/tắt độc lập

| # | Khối | Mặc định | Admin cập nhật |
|---|---|---|---|
| 1 | Hero + sơ đồ hệ sinh thái | Bật, không tắt | Câu dẫn, bốn vai; danh sách trong panel sơ đồ ở `main.js` mục 4 |
| 2 | Dải số liệu (mục tiêu của tỉnh đến 2030) | Bật | 4 ô: nhãn, số, chú thích |
| 3 | Hoạt động mới nhất | Bật | Tick “nổi bật” cho 2 tin; cột phải tự lấy 8–10 tin mới nhất |
| 4 | Lối vào các mảng (4 thẻ) | Bật | Câu tóm tắt mỗi thẻ |
| 5 | Đối tác và mạng lưới (dải chạy) | Bật | Cùng dữ liệu trang Đối tác |
| 6 | Dải kêu gọi “Có bài toán cần lời giải?” | Bật | Tiêu đề, câu dẫn |

Các khối của v12 chuyển hẳn sang trang con, không còn ở Trang chủ: Định vị → Giới thiệu; Sáu nhóm hoạt động → Năng lực; Quy trình 8 bước → Bài toán; Cơ sở hình thành, Nguồn lực sáng lập, Cơ cấu tổ chức → trang cùng tên; Không gian → Không gian đổi mới sáng tạo.

## 6. Mỗi trang con một khối, theo 5 khuôn

Mỗi trang con = Header + Đầu trang con (đường dẫn, nhãn, tiêu đề, lời dẫn) + **một khối nội dung** + Footer. Mỗi khối có chú thích `▼ THÀNH PHẦN: … · ADMIN cập nhật: …`.

| Khuôn | Trang | Admin cập nhật |
|---|---|---|
| **K1 · Trang nội dung**: bài viết + cột phụ (“Trong mục này”, ô “Có bài toán cần lời giải?”), thẻ “Tiếp theo” | Giới thiệu, Ươm tạo, Từ bài toán đến giải pháp, Mô hình liên kết, Mạng lưới chuyên gia, Chính sách bảo mật, Điều khoản | Soạn bằng trình soạn thảo: ảnh đầu bài, `p.lead`, h2/h3, đoạn văn, `ul`, **`ol` tự hiện thành các bước đánh số**, bảng (bảng từ 3 cột thêm class `wide`), trích dẫn |
| **K2 · Danh sách văn bản / mục dữ liệu**, có lọc, tìm kiếm | Cơ sở hình thành, Thông cáo báo chí, Tuyển dụng | Từng mục: nhóm, cơ quan · ngày, tên, tóm ý, tệp |
| **K3 · Tin tức, lịch sự kiện** | Tin tức, Lịch sự kiện | Từng tin / sự kiện; tick “nổi bật” |
| **K4 · Bài chi tiết** (bố cục K1) | Chi tiết tin, sự kiện, vị trí tuyển dụng | Nội dung bài |
| **K5 · Danh bạ, biểu mẫu, liên hệ** | Năng lực, Nguồn lực sáng lập, Cơ cấu tổ chức, Không gian, Đối tác, Gửi bài toán, Liên hệ | Danh sách đơn vị / khu / phòng; câu hỏi biểu mẫu |

Bộ lọc và tìm kiếm chạy bằng JS trên dữ liệu có sẵn trong trang (`data-cat`). Khi dữ liệu nhiều, dev chuyển sang lọc và phân trang phía máy chủ, giữ giao diện.

**Tin tức và Lịch sự kiện** (học từ THVC): Tin tức = đã xảy ra, mới nhất trước, chuyên mục Tin THiHUB · Sự kiện · Thông cáo báo chí (giữ như `dmst.vn`). Lịch sự kiện = hướng về phía trước: mặc định chỉ hiện **Sắp diễn ra**, khối ngày lớn, giờ, địa điểm, trạng thái, nút “Đăng ký tham dự”; thẻ **Đã diễn ra** làm mờ, nút “Xem lại” và “Tin tường thuật”. Sự kiện tự chuyển trạng thái theo ngày tổ chức.

## 7. Biểu mẫu (DEMO, không gửi)

| Biểu mẫu | Trang | Trường (giữ như `dmst.vn`) |
|---|---|---|
| Gửi bài toán | `gui-bai-toan.html` | Họ tên*, chức vụ, đơn vị*, loại đơn vị*, thư điện tử*, điện thoại*, lĩnh vực (6 lựa chọn), tiêu đề*, mô tả*, kết quả mong muốn, thời gian mong muốn, tệp (≤3 tệp, ≤10MB), đồng ý chính sách* |
| Gửi lời nhắn | `lien-he.html` | Họ tên*, đơn vị, thư điện tử*, điện thoại, nội dung*, đồng ý* |
| Nộp hồ sơ | `tuyen-dung-chi-tiet.html` | Họ tên*, thư điện tử*, điện thoại*, LinkedIn, thư giới thiệu, CV* (PDF/Word ≤5MB), đồng ý* |

Template chỉ kiểm tra dữ liệu và hiện thông báo lỗi / thành công (`form[data-demo]`). Ô ẩn `website` (class `.hp`) là bẫy chống spam như bản đang chạy. Dev nối phần gửi, mã tiếp nhận, thư xác nhận, lưu tệp.

## 8. Dữ liệu cần Trung tâm cung cấp trước khi phát hành

1. **Tệp văn bản** (PDF) cho 6 văn bản ở Cơ sở hình thành; đối chiếu số, ngày Nghị quyết 86/NQ-CP với bản gốc.
2. **Logo chính thức** Minh Lộ, G8 và các đối tác, kèm sự đồng ý xuất hiện với tư cách đối tác.
3. **Ban lãnh đạo** (chỉ khi có quyết định bổ nhiệm và phiếu đồng ý dùng hình ảnh).
4. **Ươm tạo:** tiêu chí tham gia, thời gian các đợt, cách đăng ký.
5. **Không gian:** địa điểm, giờ mở cửa, cách đăng ký sử dụng, ảnh thật.
6. **Chuyên gia:** chỉ người đã có thỏa thuận hoặc đồng ý bằng văn bản.
7. **Lịch sự kiện:** sự kiện sắp tổ chức; ngày tổ chức thật của 3 sự kiện đã qua (template đang ghi ngày đăng tin).
8. **Ảnh thật** thay 4 ảnh minh họa; ảnh riêng cho từng tin.
9. **Thông cáo báo chí:** tệp PDF; bộ nhận diện tải về cho báo chí (nếu cho phép).

## 9. Việc dev làm thêm khi dựng thật

- Layout dùng chung; gán trang đang xem phía máy chủ; chuyển hướng 301 theo bảng mục 2.
- Nối CMS theo mục 5, 6; nối biểu mẫu mục 7; thêm đăng ký sự kiện.
- Nút ngôn ngữ: template chỉ đổi nhãn VI/EN; dev trỏ sang trang `/en` tương ứng.
- Cập nhật `sitemap.xml` theo danh sách trang mới; tối ưu ảnh (WebP, nhiều kích thước).

## 10. Kiểm tra đã làm

**v21 (02/12/2026, Chromium):**
- 166 trang (131 Việt + 35 Anh): đều có đúng một khối JSON-LD hợp lệ và một `canonical`; bản Anh không còn chữ Việt trong tên, mô tả, từ khóa JSON-LD (trừ tên pháp nhân, địa chỉ).
- 163 địa chỉ trong `sitemap.xml` đều mở được.
- Trang tin, trang chủ đề, trang sản phẩm ở 360 và 1280px: không tràn ngang, hàng chủ đề hiện đúng; khối dùng chung khớp `partials/` ở cả hai ngôn ngữ.
- Từ v20 giữ nguyên: bộ đo 438 lượt bản Việt và 96 lượt bản Anh (chưa chạy lại toàn bộ sau thay đổi v21).

**Chưa kiểm:** Rich Results Test, Search Console (cần tên miền thật); người đọc soát tiếng Anh; Safari/iOS, Chrome/Android trên thiết bị thật; trình đọc màn hình; Firefox.
