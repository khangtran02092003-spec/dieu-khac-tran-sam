# Hướng dẫn quản trị website Điêu khắc Trần Sâm

Trang quản trị nằm ở **`https://<tên-miền>/admin/`**. Ở chân mọi trang cũng có dòng chữ nhỏ **Đăng nhập quản trị**.

Mọi thay đổi bấm **Công bố** sẽ lên website sau khoảng **1–2 phút** (website tự build lại).

---

## Phần A. Dùng hằng ngày (dành cho chủ web)

### Đăng nhập
1. Mở `https://<tên-miền>/admin/`.
2. Bấm **Đăng nhập với Google** (nếu email của bạn là Gmail) hoặc nhập **email + mật khẩu**.
3. Quên mật khẩu: bấm *Quên mật khẩu* ở màn hình đăng nhập, làm theo email gửi về.

### Đăng một bài tin tức
1. Cột bên trái chọn **Tin tức** → bấm nút **tạo mới** ở đầu danh sách.
2. Điền: *Tiêu đề*, *Ngày giờ đăng*, *Chủ đề*, *Tóm tắt* (1–2 câu), *Ảnh bìa*, *Nội dung*.
3. Chưa muốn đăng, còn viết tiếp: bật **Bản nháp**.
4. Bấm **Công bố** (nút xanh trên cùng) → **Công bố ngay**. Khoảng 1–2 phút sau bài hiện trên web.

### Hẹn giờ đăng bài
1. Viết bài như trên, ở ô **Ngày giờ đăng** chọn ngày giờ **trong tương lai** (ví dụ 8:00 sáng thứ Hai tuần sau).
2. Để tắt *Bản nháp*, bấm **Công bố** như bình thường.
3. Bài được lưu nhưng **ẩn khỏi web cho tới giờ hẹn**, rồi tự hiện. Thường đúng giờ, nhưng đôi khi trễ vài tiếng vì lịch chạy của GitHub không đều. Bài cần lên đúng giờ thì tới giờ hãy kiểm tra lại web.
4. Muốn đổi giờ hay huỷ hẹn: mở lại bài, sửa ngày giờ hoặc bật *Bản nháp*, rồi **Công bố**.

### Thêm một tác phẩm
1. Chọn **Tác phẩm** → bấm nút **tạo mới**.
2. Chọn *Dòng tác phẩm*, điền tên, chất liệu, kích thước…
3. Mục **Ảnh**: bấm *Thêm ảnh*, chọn ảnh từ máy. **Ảnh đầu tiên là ảnh đại diện.** Kéo thả để đổi thứ tự.
4. Muốn tác phẩm hiện ở mục *Tác phẩm tiêu biểu* trên trang chủ: bật **Hiện ở trang chủ**. Mỗi dòng chỉ hiện 1 tác phẩm, là cái có *Thứ tự* nhỏ nhất trong số đã bật.
5. **Công bố**.

### Đổi ảnh trên các trang (ảnh lớn trang chủ, ảnh quy trình, trang Về xưởng…)
1. Chọn **Thông tin xưởng** → **Ảnh trang**.
2. Bấm vào mục cần đổi để mở ra, ví dụ *Trang chủ: ảnh lớn đầu trang*.
3. Bấm nút chọn ảnh dưới ảnh hiện tại → tải ảnh mới từ máy hoặc chọn ảnh đã có.
4. Nên điền **Mô tả ảnh** (vài chữ tả nội dung ảnh, giúp Google tìm thấy).
5. **Công bố**.

| Mục | Ảnh đó nằm ở đâu trên website |
|---|---|
| Trang chủ: ảnh lớn đầu trang | Ảnh nền tối có ngọn đèn soi, ngay khi mở website |
| Trang chủ: ảnh khối Công trình bảo tàng | Khối nền tối "Kể lịch sử bằng khối và bóng" |
| Ảnh đại diện 10 dòng tác phẩm | Ảnh vuông nhỏ ở mục "Xưởng làm những gì", trang Dịch vụ |
| Ảnh 9 bước quy trình | Mục Quy trình ở trang chủ và trang Quy trình |
| Trang Về xưởng | Hai ảnh đầu trang và ba cụm ảnh "Ba giá trị cốt lõi" |
| Khối báo giá cuối trang | Ảnh trong khung vòm cạnh nút "Gửi yêu cầu báo giá" |

### Sửa số điện thoại, địa chỉ, email
**Thông tin xưởng** → **Liên hệ và số liệu** → sửa → **Công bố**. Số Zalo để trống thì nút Zalo tự ẩn.

### Khi bấm Công bố mà báo lỗi, không lưu được
Thường do **mã truy cập GitHub của DecapBridge đã hết hạn** (mã hiện tại hết hạn **13/03/2027**).
- Bài, ảnh, tác phẩm đã đăng **không mất**, website vẫn chạy bình thường cho khách xem.
- Cách sửa (người làm kỹ thuật, khoảng 2 phút): tạo mã mới như bước 1 phần B, rồi vào decapbridge.com → site *dieu-khac-tran-sam* → cài đặt site → dán mã mới → lưu.

### Mẹo về ảnh
- Chụp bằng điện thoại và tải lên thẳng là được: **website tự nén ảnh** cho nhẹ, không cần chỉnh cỡ trước.
- Ảnh ngang hợp với ảnh đầu trang, ảnh bìa tin tức. Ảnh đứng hợp với khung vòm.
- Đặt tên file ảnh không dấu càng tốt (ví dụ `phu-dieu-sen.jpg`).

---

## Phần B. Cài đặt một lần (người làm kỹ thuật làm, khoảng 15 phút)

Đăng nhập bằng email/Google dùng dịch vụ **DecapBridge** (bên thứ ba, tương thích Decap CMS). Cần làm **sau khi website đã lên mạng** (hiện tại: Hostinger, địa chỉ https://dieu-khac-tran-sam.com), vì phải khai báo đường dẫn trang quản trị.

1. **Tạo token GitHub** cho DecapBridge ghi nội dung vào kho mã:
   GitHub → *Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token*
   - *Repository access*: chỉ chọn `dieu-khac-tran-sam`.
   - *Permissions*: **Contents: Read and write** (thêm *Pull requests: Read and write* nếu sau này bật quy trình duyệt bài).
   - Lưu token lại để dán ở bước 3. Không gửi token cho ai khác.
2. Vào **decapbridge.com**, tạo tài khoản chủ site.
3. Trong dashboard: **Add a site** → Git provider *GitHub* → repo `khangtran02092003-spec/dieu-khac-tran-sam` → dán token → *CMS login URL*: `https://<tên-miền>/admin/index.html` → **Create site**.
   - Muốn có nút **Đăng nhập với Google/Microsoft**: chọn kiểu đăng nhập *PKCE*. Chỉ cần email + mật khẩu: chọn *Classic*.
4. Dashboard sinh ra một đoạn cấu hình. Mở `public/admin/config.yml`, **thay khối `backend:`** bằng đoạn đó, giữ lại phần `commit_messages:`. Commit và push.
5. Trong DecapBridge, tab **Manage collaborators** → nhập email chủ web → gửi lời mời. Chủ web mở email, đặt mật khẩu (hoặc chọn đăng nhập Google) là dùng được.
6. Kiểm tra giá và giới hạn gói miễn phí của DecapBridge trên trang của họ trước khi dùng lâu dài.
7. **Hẹn giờ đăng bài** không cần cài thêm: tác vụ GitHub Actions *Hẹn giờ đăng bài* chạy khi có bài được lưu và theo lịch, chờ sẵn nếu có bài sắp tới giờ trong 5,5 tiếng, tới giờ thì đẩy một commit rỗng để Hostinger build lại. Thử: tab *Actions* → *Hẹn giờ đăng bài* → **Run workflow**, tích ô build lại → Hostinger cập nhật sau khoảng 1 phút.
8. **Form báo giá** gửi về email xưởng qua FormSubmit. Lần đầu có khách gửi (hoặc sau khi đổi email trong *Liên hệ và số liệu*), Gmail nhận thư "Action Required" từ FormSubmit: bấm **Activate Form** một lần.

Trong lúc chưa làm phần B, trang quản trị vẫn đăng nhập được bằng **tài khoản GitHub** có quyền ghi vào kho mã (cách cũ, xem README.md).

### Sửa nội dung ngay trên máy (cho người làm kỹ thuật)
```bash
npx decap-server
```
Chạy song song với `npm run dev`, rồi mở `http://localhost:4321/admin/index.html`. Không cần đăng nhập.
