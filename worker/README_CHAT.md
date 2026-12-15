# Hướng dẫn Kích hoạt Trợ lý AI SYSQUANT (Cloudflare Workers + Gemini API)

Website đã được tích hợp sẵn **Chat Widget** và kho tri thức `assets/knowledge.json`. Khi chưa gắn `WORKER_URL`, khung chat tự động tra cứu trực tiếp trong `knowledge.json`. Để bật chế độ trả lời thông minh bằng **Gemini 3.5 Flash Lite**, bạn làm theo 3 bước sau (miễn phí):

## Bước 1: Lấy Gemini API Key
1. Truy cập Google AI Studio (`https://aistudio.google.com/apikey`).
2. Nhấn **Create API Key** và sao chép key lại.

## Bước 2: Tạo Cloudflare Worker
1. Đăng nhập Cloudflare Dashboard (`https://dash.cloudflare.com/`) → chọn **Workers & Pages** → **Create** → **Create Worker**.
2. Đặt tên (ví dụ `sysquant-ai-chat`) → nhấn **Deploy**.
3. Chọn **Edit code**, xóa code mẫu và dán toàn bộ nội dung tệp `worker/worker.js` vào → nhấn **Deploy**.
4. Vào tab **Settings** của Worker → mục **Variables and Secrets** → nhấn **Add**:
   - **Type:** `Secret`
   - **Name:** `GEMINI_API_KEY`
   - **Value:** dán API key vừa lấy ở Bước 1 → **Save**.

## Bước 3: Gắn URL Worker vào Website
1. Sao chép URL Worker (dạng `https://sysquant-ai-chat.<subdomain>.workers.dev`).
2. Mở tệp `chat-widget.js` ở thư mục gốc `sysquant-web/`, điền URL đó vào dòng:
   ```js
   const WORKER_URL = 'https://sysquant-ai-chat.<subdomain>.workers.dev';
   ```
3. Đẩy thay đổi lên GitHub (`git push`) là hoàn tất.
