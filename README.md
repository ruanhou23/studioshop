# Ken Studio — Trang giới thiệu & tải ứng dụng

Trang web tĩnh giới thiệu và tự động cập nhật bộ cài mới nhất cho **Ken Canvas** và **Muse AI Batch Studio** (Windows & Linux), triển khai miễn phí trên **GitHub Pages** tại `https://ruanhou23.github.io/studioshop/`.

## 1. Cơ chế tự động đồng bộ bản phát hành mới

Trang web tự đọc danh sách Releases công khai từ `ruanhou23/studioshop`:
- **Ken Canvas**: tag dạng `kencanvas-v{version}` (ví dụ `kencanvas-v2.0.5`) gồm `.exe` (Windows) và `.deb` (Linux Ubuntu 24.04 / 22.04).
- **Muse AI Batch Studio**: tag dạng `musebatch-v{version}` (ví dụ `musebatch-v1.0.0`) gồm `.zip` (Windows) và `.deb` (Linux).

Mỗi khi 2 repo nguồn chạy workflow build và đẩy file sang Releases của `studioshop`, trang web tự động cập nhật số phiên bản, ngày phát hành, dung lượng file và link tải — không cần sửa tay HTML hay `downloads.json`.

## 2. Thiết lập Secret để 2 repo Private tự đẩy file cài sang `studioshop`

1. Vào **GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Chọn **Only select repositories → `ruanhou23/studioshop`**.
3. Ở **Repository permissions**, cấp **`Contents: Read and write`** (chỉ cần đúng 1 quyền này).
4. Sao chép token vừa tạo và thêm vào **Settings → Secrets and variables → Actions → New repository secret** của cả 2 repo gốc (`canvas-tuyben` và `tool-my-Private`) với tên:
   - **`STUDIOSHOP_RELEASE_TOKEN`**

Sau khi thêm secret, mỗi lần chạy workflow build Windows/Linux bên 2 repo gốc (mặc định bật `publishStudioshop: true`), file cài đặt sẽ tự động xuất hiện trên Releases của `studioshop` và hiển thị ngay trên trang web.

## 3. Xem trước trên máy local

```bash
python3 -m http.server 8080
```

Mở trình duyệt tại `http://127.0.0.1:8080`.
