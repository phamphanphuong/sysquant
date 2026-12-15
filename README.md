# SYSQUANT — Knowledge & Research Press

Website xuất bản tri thức, sách chuyên khảo và nghiên cứu liên ngành về Tư duy Hệ thống, Kiến trúc Phần mềm Chịu lỗi và Tài chính Định lượng của tác giả **Phạm Phan Phương**.

- **Tên miền chính thức:** https://www.sysquant.io.vn/
- **Repository:** https://github.com/phamphanphuong/sysquant

## Cấu trúc thư mục
- `index.html` — Trang chủ nền tảng SYSQUANT (semantic HTML5, SEO, Open Graph & Schema.org JSON-LD).
- `styles.css` — Hệ thống giao diện Mobile-First Archival Press.
- `app.js` — Tủ sách tương tác, bộ lọc nghiên cứu, trình đọc bài viết, sơ đồ kiến trúc End-to-End và giỏ sách.
- `assets/` — Ảnh bìa sách chính thức và minh họa kỹ thuật.
- `CNAME` — Cấu hình tên miền riêng `www.sysquant.io.vn` cho GitHub Pages.
- `robots.txt`, `sitemap.xml`, `llms.txt` — Tối ưu hóa lập chỉ mục cho Google/Bing và các bộ máy tìm kiếm AI.

## Đưa lên GitHub Pages (`phamphanphuong/sysquant`)
```powershell
cd "D:\2027 Trading System\sysquant-web"
git init
git add .
git commit -m "Deploy SYSQUANT Knowledge & Research Press"
git branch -M main
git remote add origin https://github.com/phamphanphuong/sysquant.git
git push -u origin main
```
Sau đó vào **GitHub Repository → Settings → Pages**:
1. **Source:** chọn **Deploy from a branch** → nhánh `main`, thư mục `/ (root)` → **Save**.
2. **Custom domain:** GitHub sẽ tự đọc file `CNAME` (`www.sysquant.io.vn`) và cấp chứng chỉ HTTPS.
