# Website Điêu khắc Trần Sâm

Website giới thiệu xưởng, làm bằng [Astro](https://astro.build) (trang tĩnh, tải nhanh, tốt cho Google) và có trang quản trị [Decap CMS](https://decapcms.org) để tự đăng tin và thêm tác phẩm mà không cần sửa code.

## Những việc cần làm trước khi đưa lên mạng

1. **Thông tin liên hệ** (đã điền: công ty S-Decor, 2 số điện thoại, email, địa chỉ). Sửa ở `src/data/site.json` hoặc `/admin` → *Thông tin xưởng*:
   - `zalo`: số Zalo. Để trống thì nút Zalo bị ẩn.
   - `hours`: giờ làm việc, **cần kiểm tra lại** (đang là giờ mẫu).
   - `mapQuery`: địa chỉ dùng cho bản đồ và nút *Chỉ đường*. Nếu ghim lệch, dán link nhúng vào `mapEmbed`.
   - `stats`: số năm làm nghề, số công trình… Để trống giá trị thì số liệu đó không hiện. Website không tự bịa số.
2. **Logo**: ảnh gốc ở `_raw/brand/s-decor-logo.webp` (không đưa lên Git). Đổi logo thì thay file này rồi chạy `node scripts/make-logo.mjs` để tạo lại biểu tượng và favicon.
3. **Đổi tên miền** trong `astro.config.mjs` (`site`) và `public/admin/config.yml` (`site_url`, `display_url`).
4. Repo GitHub: `khangtran02092003-spec/dieu-khac-tran-sam` (đã cấu hình trong `public/admin/config.yml`).
5. Tìm toàn bộ chỗ còn thiếu:
   ```bash
   grep -rn "CẦN ĐIỀN" src public
   ```

## Chạy trên máy

```bash
npm install
```
```bash
npm run dev
```
Mở http://localhost:4321. Muốn sửa nội dung trên máy qua giao diện quản trị, chạy thêm `npx decap-server` ở cửa sổ khác rồi mở http://localhost:4321/admin/.

## Đưa lên mạng

Địa chỉ chính: **https://dieu-khac-tran-sam.com**, chạy trên **Hostinger**, tự build lại mỗi khi nhánh `main` trên GitHub có commit mới (khoảng 1 phút).

1. **Hostinger** nối với repo GitHub này, lệnh build `npm run build`, thư mục `dist`.
2. **Netlify** (`dieu-khac-tran-sam.netlify.app`) chỉ còn chuyển hướng 301 sang `.com` (xem `netlify.toml`). Có thể xóa dự án Netlify nếu không cần địa chỉ cũ.
3. **Form báo giá:** gửi qua [FormSubmit](https://formsubmit.co) về email trong `src/data/site.json`. Lần gửi đầu tiên (hoặc sau khi đổi email), FormSubmit gửi thư kích hoạt tới email đó: bấm kích hoạt một lần.
4. **Trang quản trị `/admin`:** chủ web đăng nhập bằng email hoặc Google qua DecapBridge. Cách cài và cách dùng: xem [HUONG-DAN-QUAN-TRI.md](HUONG-DAN-QUAN-TRI.md). CMS login URL trong DecapBridge phải là `https://dieu-khac-tran-sam.com/admin/index.html`.

## Đăng bài và thêm tác phẩm

Vào `https://<tên-miền>/admin/`:
- **Tin tức:** tiêu đề, ngày, chủ đề, tóm tắt, ảnh bìa và nội dung. Đánh dấu *Bản nháp* nếu chưa muốn đăng. Đặt *Ngày giờ đăng* trong tương lai để hẹn giờ: bài bị ẩn tới lúc đó (`src/lib/posts.ts`), và workflow `.github/workflows/hen-gio-dang-bai.yml` đẩy một commit rỗng khi có bài tới giờ để Hostinger build lại.
- **Tác phẩm:** chọn dòng tác phẩm, tải ảnh lên (ảnh đầu là ảnh đại diện). Bật *Hiện ở trang chủ* để đưa lên mục Tác phẩm tiêu biểu.
- **Ảnh trang** (trong *Thông tin xưởng*): đổi ảnh lớn trang chủ, ảnh 10 dòng tác phẩm, ảnh 9 bước quy trình, ảnh trang Về xưởng và khối báo giá. Dữ liệu ở `src/data/page-images.json`.

Mỗi lần lưu, Hostinger tự build lại và website cập nhật sau khoảng 1–2 phút.

**Ảnh tải qua `/admin`** được tự nén thành WebP nhiều cỡ mỗi lần build (`scripts/optimize-uploads.mjs`), nên tải ảnh điện thoại lên thẳng cũng được.

## Ảnh có sẵn

Ảnh trong website lấy từ thư mục Google Drive của xưởng (198 ảnh). Đã loại ra:
- 1 ảnh giấy tờ cá nhân (tờ khai cư trú) bị lẫn trong thư mục *đầu tượng chân dung*. **Nên xóa ảnh này khỏi Drive** vì thư mục đang để công khai.
- 2 ảnh mặt nạ nhân vật hoạt hình có bản quyền.

Chú thích tác phẩm không ghi tên thương hiệu khách hàng (bia, mỹ phẩm, văn phòng). Nếu được khách đồng ý, có thể thêm vào trường *Công trình / địa điểm* của tác phẩm.

Muốn thêm hàng loạt ảnh mới qua code (không qua /admin):
1. Bỏ ảnh vào `_raw/<nhóm>/<nhóm>-NN.jpg`.
2. Khai báo tác phẩm trong `scripts/works-def.mjs`.
3. Chạy `npm run images` để tạo ảnh WebP nhiều kích thước, rồi `node scripts/seed-works.mjs` để tạo file tác phẩm mới. Script không ghi đè file đã có.

## Cấu trúc

```
src/
  pages/            các trang (trang chủ, tac-pham, dich-vu, quy-trinh, tin-tuc, gioi-thieu, lien-he)
  content/tac-pham/ mỗi tác phẩm là một file .md (sửa qua /admin)
  content/tin-tuc/  mỗi bài viết là một file .md (sửa qua /admin)
  data/site.json    thông tin liên hệ (sửa qua /admin)
  data/categories.ts  mười dòng tác phẩm, quy trình, chất liệu, câu hỏi thường gặp
  components/       RakingHero (hero đèn xiên), QuoteForm, Gallery…
public/images/      ảnh đã tối ưu (WebP)
public/admin/       trang quản trị Decap CMS
DESIGN.md           ý tưởng thiết kế, bảng màu, chữ
```
