/* ==========================================================================
   SYSQUANT — Swiss Engineering Monograph Press (Full VI/EN Data & State)
   Synced with Google Drive Master Manuscript (12/2026)
   ========================================================================== */

const CONTENT = {
  vi: {
    firewall: [
      { tier: 'TẦNG 1', title: 'Tri thức công khai (Sách, Bài báo, Giảng đường)', desc: 'Nguyên lý khoa học hệ thống, kiến trúc phần mềm chịu lỗi, kiểm định thống kê, vi cấu trúc thị trường Việt Nam và khung pháp lý.' },
      { tier: 'TẦNG 2', title: 'Hạ tầng mở & Mô hình sư phạm (GitHub)', desc: 'Bộ mô phỏng quy tắc bước giá/biên độ, khung OMS/Risk Engine/Kill Switch mẫu, thư viện CPCV/DSR và các chiến lược mẫu đã bão hòa.' },
      { tier: 'TẦNG 3', title: 'Lõi nghiên cứu độc quyền (Cách ly vật lý)', desc: 'Đặc trưng riêng, tín hiệu đang sinh lời, bộ tham số tối ưu và nhật ký tài khoản thực. Tuyệt đối không rò rỉ sang Tầng 1 và Tầng 2.' }
    ],
    pipeline: [
      { num: 'TRẠM 01', name: 'Dữ liệu & Tín hiệu', desc: 'Nhận giá theo bước giá 10/50/100đ, kiểm tra không nhìn lén tương lai (t_known ≤ t_decision).', ch: 'Chương 7, 8' },
      { num: 'TRẠM 02', name: 'Kiểm soát rủi ro (Fail-Closed)', desc: 'Chặn fat-finger, kiểm tra biên độ ±7%, lô chẵn 100 cp, sức mua thực và chặn lệnh đối ứng.', ch: 'Chương 4, 11' },
      { num: 'TRẠM 03', name: 'Gửi lệnh (OMS / EMS)', desc: 'Gắn mã định danh duy nhất (Idempotency Key), tuân thủ giới hạn tần suất API, xử lý trạng thái UNKNOWN.', ch: 'Chương 5, 6, 11' },
      { num: 'TRẠM 04', name: 'Khớp lệnh trên sàn', desc: 'Xếp hàng ưu tiên giá – thời gian tại phiên ATO / liên tục / ATC; sửa giá hoặc tăng khối lượng bị đẩy cuối hàng.', ch: 'Chương 10' },
      { num: 'TRẠM 05', name: 'Thanh toán & Đối soát', desc: 'Cổ phiếu và tiền về chậm nhất 13h00 ngày T+2 (phái sinh VN30F: T+0); đối soát sổ lệnh nội bộ với báo cáo CTCK.', ch: 'Chương 6, 10, 11' }
    ],
    experiment: [
      { label: 'Backtest nhìn trước dữ liệu', sub: 'Look-ahead Bias (random walk)', val: '+43,34% · SR +0,75', tone: 'is-bad' },
      { label: 'Dọn sạch độ trễ 1 kỳ (1-lag)', sub: 'Đúng trật tự thời gian', val: '−16,71% · SR −0,24', tone: 'is-warn' },
      { label: 'Ngưỡng Sharpe “may mắn”', sub: 'Khi thử nghiệm M = 200 biến thể', val: 'SR ≥ 1,62', tone: 'is-ok' }
    ],
    audienceFor: [
      { title: 'Kỹ sư phần mềm & Backend muốn bước sang giao dịch tự động', desc: 'Vững lập trình, API và hệ thống phân tán, nhưng cần làm chủ vi cấu trúc thị trường, dữ liệu song thời gian và chống lệch vị thế khi mạng chập chờn.' },
      { title: 'Người giao dịch định lượng & Trader tự học code', desc: 'Đã từng viết script hoặc chạy backtest, nhưng hay gặp cảnh mô phỏng đẹp còn chạy thật bị lệch trượt giá, quá khớp hoặc vỡ tài khoản vì lỗi thử lại lệnh.' },
      { title: 'Giảng viên, sinh viên CNTT – Tài chính & Trưởng nhóm kỹ thuật', desc: 'Cần khung chuẩn hóa, 50 sơ đồ rõ ràng và bộ 7 Cổng nghiệm thu để giảng dạy hoặc phản biện dự án.' }
    ],
    audienceNot: [
      'Người tìm kiếm phím mã cổ phiếu hoặc nhận định tăng/giảm hàng ngày.',
      'Người tìm chỉ báo thần kỳ hay lời hứa hẹn làm giàu nhanh.',
      'Người muốn học cú pháp lập trình Python/Rust từ con số 0.'
    ],
    outcomes: [
      { level: 'Thấp (Đọc hiểu nền tảng)', before: 'Viết bot script đơn lẻ, tin backtest đẹp.', after: 'Nhận diện lỗi nhìn trước, lỗi sống sót, bão thử lại, bước giá/T+2; biết dừng trước lỗi sơ đẳng.' },
      { level: 'Trung bình (Áp dụng thiết kế)', before: 'Mô phỏng lệch thực tế, mất kiểm soát khi rớt mạng.', after: 'Dựng khung 5 khối lõi, kiểm định CPCV/DSR, tính đủ trượt giá, dùng số nguyên cố định (Fixed-Point).' },
      { level: 'Cao (Vận hành chuyên nghiệp)', before: 'Hệ thống khó bảo trì, thiếu kỷ luật quản trị.', after: 'Vận hành 7 Cổng nghiệm thu, diễn tập sự cố hàng quý (Game Day), tách tường lửa Open-Core và kiểm soát rủi ro theo mức sụt giảm thực.' }
    ],
    fastTrack: [
      { tag: 'CHẶNG 1 · LUẬT CHƠI', title: 'Hiểu lỗi mất tiền thật', desc: 'Chương 1 → Chương 10 → Phụ lục C (7 Cổng nghiệm thu)' },
      { tag: 'CHẶNG 2 · DỮ LIỆU & KIỂM ĐỊNH', title: 'Tránh tự lừa mình', desc: 'Chương 7 → Chương 8 (Thí nghiệm đối chứng) → Chương 9' },
      { tag: 'CHẶNG 3 · CHỊU LỖI', title: 'Gia cố kiến trúc chạy thật', desc: 'Chương 2–6 → Chương 11 → Chương 12' }
    ],
    parts: [
      {
        title: 'Phần I: Nền tảng Khoa học Hệ thống',
        meta: '3 chương · 14 sơ đồ',
        chapters: [
          { num: 'Chương 1', title: 'Tư duy Hệ thống và 12 Điểm đòn bẩy', diag: '6 sơ đồ', desc: 'Kho dự trữ, Dòng chảy, Độ trễ, Vòng phản hồi âm/dương (CLD) và Thang đo 12 Điểm đòn bẩy của Donella Meadows.', link: 'chuong-1.html', linkText: 'Đọc thử Ebook Chương 1 →' },
          { num: 'Chương 2', title: 'Điều khiển học và Hệ thống Thích ứng Phức hợp (CAS)', diag: '4 sơ đồ', desc: 'Định lý Conant–Ashby, tính phản xạ thị trường (Reflexivity), điều khiển phân tầng và bảng chuyển trạng thái FSM.' },
          { num: 'Chương 3', title: 'Định luật Gall, Định luật Conway và Tiến hóa Kiến trúc', diag: '4 sơ đồ', desc: 'Inverse Conway Maneuver, mẫu Strangler Fig, Fitness Functions và kỷ luật tiến hóa hệ thống từ nhỏ đến lớn.' }
        ]
      },
      {
        title: 'Phần II: Kiến trúc Phần mềm Chịu lỗi và Hệ thống Phân tán',
        meta: '3 chương · 12 sơ đồ',
        chapters: [
          { num: 'Chương 4', title: 'PACELC, Modular Monolith và Kiến trúc Lục giác', diag: '4 sơ đồ', desc: 'Đánh đổi độ trễ/nhất quán, Modular Monolith vs. Microservices, Hexagonal Ports & Adapters và đồng nhất Research-to-Live.' },
          { num: 'Chương 5', title: 'Lỗi Siêu bền và Giải phẫu Thảm họa', diag: '4 sơ đồ', desc: 'Metastable Failure, bão thử lại (Retry Storm), Circuit Breaker FSM, cắt tải ưu tiên và giải phẫu sự cố Knight Capital 2012.' },
          { num: 'Chương 6', title: 'Kiến trúc Hướng sự kiện và Tính Tất định', diag: '4 sơ đồ', desc: 'Event Sourcing, Ring Buffer, số nguyên cố định (Fixed-Point int64/128) chống sai số dấu phẩy động IEEE 754 và khôi phục sạch.' }
        ]
      },
      {
        title: 'Phần III: Khoa học Dữ liệu Định lượng và Kiểm định Chống Overfitting',
        meta: '3 chương · 12 sơ đồ',
        chapters: [
          { num: 'Chương 7', title: 'Dữ liệu Song thời gian và Chống Sai lệch', diag: '4 sơ đồ', desc: 'Bitemporal (t_valid / t_known), triệt tiêu sai lệch nhìn trước & sống sót, Volume/Dollar Bars và vi phân phân số.' },
          { num: 'Chương 8', title: 'Kiểm định Chống Overfitting', diag: '4 sơ đồ', desc: 'Triple-Barrier, Purging & Embargo, CPCV, Deflated Sharpe Ratio (DSR), Trial Ledger, Holdout Vault và Thí nghiệm đối chứng.' },
          { num: 'Chương 9', title: 'Tác động Thị trường, Phân bổ Danh mục và Quản trị Rủi ro', diag: '4 sơ đồ', desc: 'Quy luật Căn bậc hai, Almgren–Chriss, Hierarchical Risk Parity (HRP) và Volatility Targeting.' }
        ]
      },
      {
        title: 'Phần IV: Vi cấu trúc Thị trường, Thiết kế Production và Quản trị Vận hành',
        meta: '3 chương · 12 sơ đồ',
        chapters: [
          { num: 'Chương 10', title: 'Mô hình hóa Vi cấu trúc Thị trường Chứng khoán Việt Nam', diag: '4 sơ đồ', desc: 'Bước giá 3 vùng HOSE (10/50/100đ), biên độ ±7%/±10%/±15%, lô chẵn 100 cp, ATO/ATC, sửa lệnh LO, MTL, chu kỳ T+2 (13h00) và VN30F (T+0).' },
          { num: 'Chương 11', title: 'Thiết kế 5 Khối Lõi Production trên API Việt Nam', diag: '4 sơ đồ', desc: 'Feed, Strategy, Pre-Trade Risk Hard Blocks, OMS Reconciliation Loop, EMS Rate Limiting và Hard Kill Switch độc lập.' },
          { num: 'Chương 12', title: 'Vận hành An toàn, Đạo đức Nghiên cứu và Pháp lý', diag: '4 sơ đồ', desc: '7 Cổng nghiệm thu Fail-Closed, tường lửa Open-Core, quy tắc 4 Không – 4 Có, diễn tập Game Day và khung pháp lý tháng 12/2026.' }
        ]
      }
    ],
    books: [
      {
        id: 'monograph-2027',
        tag: 'Ấn bản chính thức · 12 chương · 50 sơ đồ',
        title: 'Kiến trúc Hệ thống Giao dịch',
        desc: 'Từ Tư duy Hệ thống đến Xây dựng Chiến lược, Triển khai Tự động và Quản trị Rủi ro. Gồm 4 Phần, 12 Chương, 50 sơ đồ chuẩn Swiss Engineering Monograph, 12 hộp “Cái bẫy 3 dòng code” và 3 Phụ lục (B, C, D).',
        printPrice: 480000,
        ebookPrice: 240000,
        coverImage: 'assets/book-cover.webp',
        coverAlt: 'Bìa sách Kiến trúc Hệ thống Giao dịch — SYSQUANT',
        coverW: 960,
        coverH: 1280,
        previewUrl: 'chuong-1.html'
      },
      {
        id: 'tham-nho-100',
        tag: 'Ấn phẩm phụ · 100 truyện · Sách giấy & Ebook',
        title: '100 Truyện Thâm Nho',
        desc: 'Góc nhìn lạnh của người làm hệ thống trước những bài toán muôn thuở. 100 ngụ ngôn cổ kim cô đọng theo 3 lớp: Cốt truyện · Giải mã & Góc nhìn · Câu hỏi soi chiếu cho người đi làm, quản lý và các bậc làm cha mẹ.',
        coverImage: 'assets/book-tham-nho-cover.webp',
        coverAlt: 'Bìa sách 100 Truyện Thâm Nho — Phạm Phan Phương',
        coverW: 720,
        coverH: 1054,
        waitlistOnly: true,
        previewUrl: 'assets/100-truyen-tham-nho-doc-thu.pdf',
        previewLabel: 'Đọc thử 10 truyện (PDF)',
        waitlistLabel: 'Đăng ký nhận bản đầy đủ →',
        waitlistNote: 'Bản đọc thử miễn phí · Giá phát hành sẽ công bố sau'
      }
    ],
    papers: [
      {
        id: 'paper-knight',
        code: 'WP-2026-01',
        title: '45 Phút Bốc hơi 460 Triệu Đô: Hard-Block Risk Engine & Vòng lặp Vô hạn',
        summary: 'Phân tích sự cố triển khai tại Knight Capital Group và thiết kế lớp Risk Engine độc lập tuân thủ quy tắc SEC 15c3-5.',
        body: `
          <h4>1. Bối cảnh sự cố</h4>
          <p>Khi một đoạn mã cũ vô tình được kích hoạt lại trên 1 trong 8 máy chủ giao dịch do triển khai thiếu đồng bộ, hệ thống liên tục phát lệnh mua cao – bán thấp với tốc độ hàng nghìn lệnh mỗi giây.</p>
          <h4>2. Lỗ hổng kiến trúc</h4>
          <p>Theo góc nhìn Điều khiển học (Conant–Ashby), hệ thống thiếu hoàn toàn vòng phản hồi âm ở tầng rủi ro. Khi bộ định tuyến nhận thấy lệnh chưa khớp đủ mục tiêu do lỗi cờ hiệu, nó lặp vô hạn thay vì ngắt mạch (circuit breaker).</p>
          <h4>3. Quy tắc thiết kế bắt buộc</h4>
          <p>Đặt <strong>Pre-Trade Risk Engine</strong> làm cổng kiểm duyệt cứng (Fail-Closed) trước EMS: kiểm tra fat-finger, biên độ giá, vị thế ròng, lỗ tối đa trong ngày và rate limit chỉ từ một nguồn sự thật duy nhất là OMS.</p>
        `
      },
      {
        id: 'paper-vn-micro',
        code: 'WP-2026-02',
        title: 'Mô hình hóa Vi cấu trúc Thị trường Việt Nam: Bước giá, ATO/ATC & T+2',
        summary: 'Chuẩn hóa quy tắc 3 vùng bước giá HOSE (10/50/100đ), biên độ ±7%/±10%/±15%, lô chẵn 100 cp, thanh toán T+2 (13h00) và phái sinh VN30F (T+0).',
        body: `
          <h4>1. Vì sao mô phỏng sai giết chết chiến lược?</h4>
          <p>Bất kỳ bộ mô phỏng nào bỏ qua bước giá 3 vùng trên HOSE (10đ / 50đ / 100đ), quy tắc ưu tiên giá – thời gian tại phiên ATO/ATC hay việc sửa giá / tăng khối lượng làm đẩy lệnh xuống cuối hàng đợi đều tạo ra kết quả backtest lệch xa thực tế.</p>
          <h4>2. Khác biệt thanh toán cơ sở và phái sinh</h4>
          <p>Cổ phiếu cơ sở tuân thủ chu kỳ thanh toán <strong>T+2 (về tài khoản chậm nhất 13h00)</strong>, trong khi hợp đồng tương lai VN30F vận hành <strong>T+0 hai chiều</strong> kèm phí bù trừ riêng — đòi hỏi mô hình quản trị vốn và kiểm tra sức mua tách biệt.</p>
        `
      },
      {
        id: 'paper-determinism',
        code: 'WP-2026-03',
        title: 'Đơn luồng Tất định & Kiến trúc Lục giác (Ports & Adapters)',
        summary: 'Tại sao nhân lõi tất định đơn luồng giúp triệt tiêu sai lệch giữa Backtest và Live Execution.',
        body: `
          <h4>1. Đồng nhất Nghiên cứu – Thực thi (Research-to-Live Parity)</h4>
          <p>Nhờ mẫu thiết kế Ports &amp; Adapters (Hexagonal Architecture), nhân lõi không bao giờ biết mình đang nối với dữ liệu giả lập hay API thật. Khi chuyển môi trường, chỉ duy nhất lớp Adapter biên được thay thế.</p>
          <h4>2. Giá trị của tính tất định</h4>
          <p>Xử lý sự kiện tuần tự với dấu thời gian đơn điệu cho phép phát lại (replay) chính xác từng tick dữ liệu để tái hiện 100% trạng thái lỗi.</p>
        `
      },
      {
        id: 'paper-fixedpoint',
        code: 'WP-2026-04',
        title: 'Số nguyên Dấu phẩy Cố định (Fixed-Point) & Khôi phục Sạch',
        summary: 'Triệt tiêu sai số làm tròn IEEE 754 float và chiến lược dựng lại trạng thái sạch từ Event Store.',
        body: `
          <h4>1. Cái bẫy của float</h4>
          <p>Biểu diễn giá, khối lượng và tiền tệ bằng <code>float</code> gây sai số làm tròn tích lũy qua hàng nghìn lệnh khớp, dẫn tới lệnh bị từ chối vì lệch bước giá. Giải pháp chuẩn là dùng số nguyên cố định (int64/128).</p>
          <h4>2. Khôi phục từ Event Store</h4>
          <p>Khi phát hiện bất biến hệ thống bị vi phạm, tiến trình dừng chủ động (fail-fast) để khởi động lại sạch và dựng lại trạng thái chính xác từ nhật ký sự kiện bất biến.</p>
        `
      }
    ],
    appendices: {
      'appendix-c': {
        title: 'Phụ lục C: Checklist 7 Cổng Nghiệm thu Trước Tiền thật (Fail-Closed)',
        body: `
          <p>Một hệ thống giao dịch chỉ được phép giải ngân vốn thật thử nghiệm (Pilot Live Capital) khi vượt qua <strong>100% tiêu chí bắt buộc</strong> ở cả 7 cổng:</p>
          <ul>
            <li><strong>Cổng 1 — Giả thuyết &amp; Vi cấu trúc VN:</strong> Có cơ chế kinh tế giải thích được bằng lời; tương thích T+2 (13h00) / VN30F (T+0); định nghĩa rõ Failure Regime.</li>
            <li><strong>Cổng 2 — Dữ liệu Song thời gian:</strong> Tách bạch <code>t_valid</code> và <code>t_known</code>; báo cáo tài chính gốc as-reported; đủ mã hủy niêm yết (Zero Survivorship Bias).</li>
            <li><strong>Cổng 3 — Kiểm định Chống Overfitting:</strong> Trial Ledger đầy đủ (M), kiểm định CPCV + Embargo, Deflated Sharpe Ratio (DSR) và Holdout Vault mở đúng 1 lần.</li>
            <li><strong>Cổng 4 — Parity &amp; Stress-Test:</strong> Đồng nhất mã nguồn Backtest/Live; số nguyên Fixed-Point; vượt qua 2× Cost Stress Test và 1-Period Lag Check.</li>
            <li><strong>Cổng 5 — Phòng thủ OMS &amp; Chống Lỗi Siêu bền:</strong> OMS là Single Source of Truth; Pre-Trade Hard Blocks; Anti-Retry Storm; Reconciliation Loop &amp; Hard Kill Switch.</li>
            <li><strong>Cổng 6 — Chạy bóng &amp; Game Day:</strong> Paper Trading tối thiểu 3–6 tháng; diễn tập 4 sự cố (đứt WebSocket, hết hạn token, Kill Switch, Crash-Only Recovery).</li>
            <li><strong>Cổng 7 — Pháp lý &amp; OpSec:</strong> Chỉ dùng Open API chính thống; ghi log kiểm toán; tách biệt vật lý Tầng 2 và Tầng 3; mã hóa API key/secret.</li>
          </ul>
        `
      },
      'appendix-d': {
        title: 'Phụ lục D: Kho Mã nguồn Mở (Tầng 2) & Quy tắc “4 Không – 4 Có”',
        body: `
          <h4>Cấu trúc 7 thư mục kho mã nguồn mục tiêu (đang hoàn thiện theo đợt)</h4>
          <ul>
            <li><code>/01_system_models</code> — Mô phỏng vòng phản hồi và Lỗi Siêu bền.</li>
            <li><code>/02_architecture_core</code> — Modular Monolith, Ports &amp; Adapters, Event Store, Fixed-Point.</li>
            <li><code>/03_bitemporal_data</code> — Lược đồ dữ liệu Song thời gian, kiểm tra Look-ahead.</li>
            <li><code>/04_quant_validation</code> — Alternative Bars, Triple-Barrier, CPCV, DSR, HRP, Vol Targeting.</li>
            <li><code>/05_exchange_simulator</code> — Bộ mô phỏng bước giá 3 vùng, biên độ, ATO/ATC, T+2, VN30F.</li>
            <li><code>/06_production_skeleton</code> — Khung mẫu 5 khối lõi &amp; Hard Kill Switch trên Sandbox/Open API.</li>
            <li><code>/07_toy_strategies</code> — Chiến lược mẫu sư phạm đã bão hòa để kiểm thử lỗi hệ thống.</li>
          </ul>
          <h4>Kỷ luật 4 Không</h4>
          <ul>
            <li>Không khuyến nghị mua/bán/nắm giữ mã chứng khoán cụ thể.</li>
            <li>Không bán tín hiệu, copy-trade hay nhận ủy thác trái phép.</li>
            <li>Không hướng dẫn vượt OTP hay cào dữ liệu vi phạm điều khoản.</li>
            <li>Không cam kết tỷ suất sinh lời dưới mọi hình thức.</li>
          </ul>
          <h4>Kỷ luật 4 Có</h4>
          <ul>
            <li>Định vị giáo dục, nghiên cứu Khoa học Hệ thống &amp; Kỹ thuật Phần mềm.</li>
            <li>Minh bạch tuyên bố miễn trừ trách nhiệm.</li>
            <li>Chỉ minh họa Open API chính thống có Rate Limiting.</li>
            <li>Minh bạch mốc thời gian dữ liệu (tháng 12/2026).</li>
          </ul>
        `
      }
    },
    faq: [
      { q: 'Cuốn sách có cung cấp bot giao dịch kiếm tiền hay phím mã không?', a: 'Không. Dự án tuân thủ kỷ luật “4 Không – 4 Có”. Sách tập trung vào Tư duy Hệ thống, kiến trúc chịu lỗi, kiểm định thống kê và mô hình hóa vi cấu trúc thị trường — không chứa tín hiệu độc quyền hay khuyến nghị đầu tư.' },
      { q: 'Tôi không phải lập trình viên chuyên nghiệp có đọc được không?', a: 'Có. Mục “Lộ trình Đọc nhanh 15 phút” được thiết kế riêng cho người mới: bắt đầu từ Chương 1 → Chương 10 → Phụ lục C để nắm luật chơi và các lỗi mất tiền thật trước khi đi sâu vào kiến trúc phân tán.' },
      { q: 'Khi nào sách in và mã nguồn Tầng 2 phát hành?', a: 'Bản thảo 12 chương, 50 sơ đồ và 3 phụ lục (B, C, D) đã hoàn tất biên tập (tháng 12/2026). Đăng ký thông báo ở khung bên cạnh để nhận lịch in đợt đầu tiên và link tải Companion Kit.' }
    ],
    ui: {
      printLabel: 'Bìa cứng',
      ebookLabel: 'Ebook',
      buyBtn: 'Đặt trước',
      readPaperBtn: 'Đọc bài viết →',
      emptyCart: 'Giỏ sách đang trống. Chọn ấn phẩm từ danh mục để đặt trước.',
      removeBtn: 'Xóa',
      feedbackContactErr: 'Vui lòng nhập họ tên và Email hoặc SĐT hợp lệ.',
      feedbackNlOk: (name, contact) => `Đã ghi nhận đăng ký cho ${name} (${contact}). Cảm ơn bạn đã quan tâm — bản cập nhật sẽ sớm được gửi tới bạn (hỗ trợ: 0915 514 419).`,
      feedbackCartEmpty: 'Giỏ sách đang trống. Vui lòng chọn ít nhất 1 ấn phẩm.',
      feedbackOrderErr: 'Vui lòng nhập Email hoặc SĐT hợp lệ để xác nhận đơn đặt trước.',
      feedbackOrderOk: (code, total, contact) => `Đã tạo yêu cầu đặt trước #${code} (${total}) cho ${contact}. Liên hệ hỗ trợ: 0915 514 419.`
    }
  },
  en: {
    firewall: [
      { tier: 'TIER 1', title: 'Open Knowledge (Book, Papers, Classroom)', desc: 'Systems science principles, fault-tolerant architecture, statistical validation, Vietnamese market microstructure, and regulatory framework.' },
      { tier: 'TIER 2', title: 'Open Infrastructure & Pedagogy (GitHub)', desc: 'Tick-size/price-band simulators, OMS/Risk/Kill Switch skeletons, CPCV/DSR libraries, and saturated pedagogical toy models.' },
      { tier: 'TIER 3', title: 'Proprietary Research Core (Air-Gapped)', desc: 'Live features, active alpha signals, tuned parameters, and real trading logs. Strictly isolated from Tiers 1 and 2.' }
    ],
    pipeline: [
      { num: 'STAGE 01', name: 'Data & Signal', desc: 'Ingest quotes on 10/50/100 VND tick zones, enforcing strict point-in-time ordering (t_known ≤ t_decision).', ch: 'Ch. 7, 8' },
      { num: 'STAGE 02', name: 'Risk Guard (Fail-Closed)', desc: 'Fat-finger blocks, ±7% price band, 100-share round lot, real buying power, and self-match prevention.', ch: 'Ch. 4, 11' },
      { num: 'STAGE 03', name: 'Order Routing (OMS / EMS)', desc: 'Attach unique Idempotency Keys, enforce API rate limits, and handle UNKNOWN states via reconciliation.', ch: 'Ch. 5, 6, 11' },
      { num: 'STAGE 04', name: 'Exchange Matching', desc: 'Price-time queue priority across ATO / continuous / ATC; price edits or size increases reset queue position.', ch: 'Ch. 10' },
      { num: 'STAGE 05', name: 'Settlement & Reconciliation', desc: 'Equities settle by 13:00 on T+2 (VN30F futures: T+0); continuously reconcile internal OMS vs. broker reports.', ch: 'Ch. 6, 10, 11' }
    ],
    experiment: [
      { label: 'Look-ahead biased backtest', sub: 'Random walk (seed=42, MA5/MA20)', val: '+43.34% · SR +0.75', tone: 'is-bad' },
      { label: 'Clean 1-period lag check', sub: 'Proper temporal causality', val: '−16.71% · SR −0.24', tone: 'is-warn' },
      { label: '“Lucky” Sharpe threshold', sub: 'After M = 200 parameter trials', val: 'SR ≥ 1.62', tone: 'is-ok' }
    ],
    audienceFor: [
      { title: 'Software & Backend Engineers entering automated trading', desc: 'Strong in APIs and distributed systems, seeking mastery of market microstructure, bitemporal data, and resilient state recovery.' },
      { title: 'Quantitative Traders & self-taught coders', desc: 'Built scripts or backtests before, yet hit slippage divergence, overfitting, or retry-loop failures in live execution.' },
      { title: 'CS/Fintech Educators, Students & Tech Leads', desc: 'Looking for a structured framework, 50 monochrome-safe diagrams, and 7 Production Readiness Gates for teaching and reviews.' }
    ],
    audienceNot: [
      'Readers looking for daily stock tips or directional market calls.',
      'Anyone seeking magic indicators or guaranteed quick-profit formulas.',
      'Complete beginners looking to learn Python/Rust syntax from scratch.'
    ],
    outcomes: [
      { level: 'Foundational', before: 'Single-script bots, blind trust in pretty backtests.', after: 'Spot look-ahead bias, survivorship bias, retry storms, tick/T+2 traps before risking capital.' },
      { level: 'Architectural', before: 'Sim/live mismatch, loss of control on disconnects.', after: 'Design 5-block core, validate with CPCV/DSR, model slippage properly, use Fixed-Point integers.' },
      { level: 'Production-Grade', before: 'Brittle code, no formal operational discipline.', after: 'Run 7 fail-closed gates, quarterly Game Day drills, Open-Core firewall, and drawdown-aware sizing.' }
    ],
    fastTrack: [
      { tag: 'LEG 1 · MARKET RULES', title: 'Avoid costly beginner traps', desc: 'Ch. 1 → Ch. 10 → Appendix C (7 Gates)' },
      { tag: 'LEG 2 · DATA & VALIDATION', title: 'Stop fooling yourself', desc: 'Ch. 7 → Ch. 8 (Control Experiment) → Ch. 9' },
      { tag: 'LEG 3 · RESILIENCE', title: 'Harden for production', desc: 'Ch. 2–6 → Ch. 11 → Ch. 12' }
    ],
    parts: [
      {
        title: 'Part I: Systems Science Foundations',
        meta: '3 chapters · 14 diagrams',
        chapters: [
          { num: 'Chapter 1', title: 'Systems Thinking and the 12 Leverage Points', diag: '6 diagrams', desc: 'Stocks, flows, delays, causal loop diagrams (CLD), and Donella Meadows’ 12 Leverage Points.', link: 'chuong-1.html', linkText: 'Read Chapter 1 Preview →' },
          { num: 'Chapter 2', title: 'Cybernetics and Complex Adaptive Systems (CAS)', diag: '4 diagrams', desc: 'Conant–Ashby Good Regulator Theorem, market reflexivity, hierarchical control, and FSM tables.' },
          { num: 'Chapter 3', title: 'Gall’s Law, Conway’s Law, and Architectural Evolution', diag: '4 diagrams', desc: 'Inverse Conway Maneuver, Strangler Fig pattern, fitness functions, and safe evolutionary growth.' }
        ]
      },
      {
        title: 'Part II: Fault-Tolerant Software & Distributed Systems',
        meta: '3 chapters · 12 diagrams',
        chapters: [
          { num: 'Chapter 4', title: 'PACELC, Modular Monolith, and Hexagonal Architecture', diag: '4 diagrams', desc: 'Latency/consistency trade-offs, Modular Monolith vs. Microservices, Ports & Adapters, and Research-to-Live parity.' },
          { num: 'Chapter 5', title: 'Metastable Failures and Disaster Autopsies', diag: '4 diagrams', desc: 'Hidden capacity, retry storms, circuit breaker FSM, load shedding, and the 2012 Knight Capital autopsy.' },
          { num: 'Chapter 6', title: 'Event-Driven Architecture and Determinism', diag: '4 diagrams', desc: 'Event sourcing, ring buffers, int64/128 Fixed-Point arithmetic vs. IEEE 754 float, and crash-only recovery.' }
        ]
      },
      {
        title: 'Part III: Quantitative Data Science & Anti-Overfitting Validation',
        meta: '3 chapters · 12 diagrams',
        chapters: [
          { num: 'Chapter 7', title: 'Bitemporal Data and Bias Elimination', diag: '4 diagrams', desc: 'Valid vs. knowledge time, eliminating look-ahead & survivorship bias, dollar bars, and fractional differentiation.' },
          { num: 'Chapter 8', title: 'Anti-Overfitting Validation', diag: '4 diagrams', desc: 'Triple-barrier labeling, purging & embargo, CPCV, Deflated Sharpe Ratio (DSR), Trial Ledger, and holdout vault.' },
          { num: 'Chapter 9', title: 'Market Impact, Portfolio Allocation, and Risk Management', diag: '4 diagrams', desc: 'Square-root impact law, Almgren–Chriss, Hierarchical Risk Parity (HRP), and volatility targeting.' }
        ]
      },
      {
        title: 'Part IV: Market Microstructure, Production Design & Governance',
        meta: '3 chapters · 12 diagrams',
        chapters: [
          { num: 'Chapter 10', title: 'Modeling Vietnam Equity & Derivatives Microstructure', diag: '4 diagrams', desc: 'HOSE 10/50/100 VND tick zones, ±7%/10%/15% limits, 100-share lots, ATO/ATC, LO modify rules, T+2 (13:00), and VN30F (T+0).' },
          { num: 'Chapter 11', title: 'Designing the 5 Production Core Blocks on Vietnam APIs', diag: '4 diagrams', desc: 'Feed, Strategy, Pre-Trade Hard Blocks, OMS Reconciliation Loop, EMS rate limiting, and independent Kill Switch.' },
          { num: 'Chapter 12', title: 'Safe Operations, Research Ethics, and Compliance', diag: '4 diagrams', desc: '7 Fail-Closed Gates, Open-Core firewall, 4-No / 4-Yes compliance code, Game Day drills, and Dec 2026 legal landscape.' }
        ]
      }
    ],
    books: [
      {
        id: 'monograph-2027',
        tag: 'Flagship Edition · 12 chapters · 50 diagrams',
        title: 'Trading Systems Architecture',
        desc: 'Strategy Design, Automated Execution, and Risk Management. 4 Parts, 12 Chapters, 50 Swiss Engineering Monograph diagrams, 12 “3-Line Code Trap” callouts, and 3 Appendices (B, C, D).',
        printPrice: 480000,
        ebookPrice: 240000,
        coverImage: 'assets/book-cover.webp',
        coverAlt: 'Trading Systems Architecture cover — SYSQUANT',
        coverW: 960,
        coverH: 1280,
        previewUrl: 'chuong-1.html'
      },
      {
        id: 'tham-nho-100',
        tag: 'Companion Book · 100 fables · Print & Ebook',
        title: '100 Truyện Thâm Nho',
        desc: 'A systems builder’s cool lens on timeless human traps. 100 concise fables structured in three layers: Story · Analysis & Perspective · Reflective Question for professionals, leaders, and parents.',
        coverImage: 'assets/book-tham-nho-cover.webp',
        coverAlt: '100 Truyện Thâm Nho book cover — Pham Phan Phuong',
        coverW: 720,
        coverH: 1054,
        waitlistOnly: true,
        previewUrl: 'assets/100-truyen-tham-nho-doc-thu.pdf',
        previewLabel: 'Read 10-story sample (PDF)',
        waitlistLabel: 'Notify me on launch →',
        waitlistNote: 'Free sample · Launch price TBA'
      }
    ],
    papers: [
      {
        id: 'paper-knight',
        code: 'WP-2026-01',
        title: '45 Minutes, $460M Lost: Hard-Block Risk Engines & Infinite Loops',
        summary: 'Case study of Knight Capital’s deployment failure and independent pre-trade risk checks under SEC 15c3-5.',
        body: '<p>Full technical breakdown of the runaway deployment loop and why independent Pre-Trade Hard Blocks read exclusively from OMS state.</p>'
      },
      {
        id: 'paper-vn-micro',
        code: 'WP-2026-02',
        title: 'Vietnam Market Microstructure: Tick Zones, ATO/ATC & T+2',
        summary: 'Formalizing HOSE 3-tier tick sizes, price limits, 100-share lots, T+2 settlement (13:00), and VN30F (T+0).',
        body: '<p>Accurate simulation requires exact tick rounding, queue priority resets on LO price/size edits, and distinct cash/margin accounting between equities (T+2) and index futures (T+0).</p>'
      },
      {
        id: 'paper-determinism',
        code: 'WP-2026-03',
        title: 'Single-Threaded Determinism & Hexagonal Architecture',
        summary: 'Eliminating backtest-to-live drift using strict Ports & Adapters isolation.',
        body: '<p>With Hexagonal Architecture, the core engine remains identical between simulation and production; only boundary adapters swap.</p>'
      },
      {
        id: 'paper-fixedpoint',
        code: 'WP-2026-04',
        title: 'Fixed-Point Integers & Clean Event-Store Recovery',
        summary: 'Avoiding IEEE 754 rounding drift and rebuilding clean state after fail-fast restarts.',
        body: '<p>Always encode prices, lots, and notional cash as fixed-point integers (int64/128) and reconstruct state deterministically from immutable event logs.</p>'
      }
    ],
    appendices: {
      'appendix-c': {
        title: 'Appendix C: 7 Production Readiness Gates (Fail-Closed)',
        body: `
          <p>No system moves to pilot live capital until it passes <strong>100% of mandatory checks</strong> across all 7 gates:</p>
          <ul>
            <li><strong>Gate 1 — Hypothesis &amp; Microstructure:</strong> Economic rationale, T+2 (13:00) / VN30F (T+0) fit, explicit failure regime.</li>
            <li><strong>Gate 2 — Bitemporal Data:</strong> Separate <code>t_valid</code> / <code>t_known</code>, as-reported financials, zero survivorship bias.</li>
            <li><strong>Gate 3 — Anti-Overfitting:</strong> Full Trial Ledger (M), CPCV + Embargo, DSR threshold, single-use Holdout Vault.</li>
            <li><strong>Gate 4 — Parity &amp; Stress-Test:</strong> Shared core, Fixed-Point math, 2× cost stress test, 1-period lag check.</li>
            <li><strong>Gate 5 — OMS Defense:</strong> Single Source of Truth, Pre-Trade Hard Blocks, Anti-Retry Storm, Reconciliation &amp; Kill Switch.</li>
            <li><strong>Gate 6 — Shadow Mode &amp; Game Day:</strong> 3–6 months paper trading + 4 fault-injection drills.</li>
            <li><strong>Gate 7 — Compliance &amp; OpSec:</strong> Official Open APIs only, audit logging, Tier 2/3 air-gap, encrypted credentials.</li>
          </ul>
        `
      },
      'appendix-d': {
        title: 'Appendix D: Open-Source Tier 2 Repo & 4-No / 4-Yes Code',
        body: `
          <p>The companion Tier-2 repository spans 7 target folders (system models, hexagonal core, bitemporal schema, quant validation, exchange simulator, 5-block production skeleton, and saturated toy strategies). Source drops will be published progressively at sysquant.io.vn.</p>
          <p><strong>4 No’s:</strong> No stock tips · No paid signals/copy-trade · No OTP bypass/illegal scraping · No return guarantees.</p>
          <p><strong>4 Yes’s:</strong> Educational positioning · Explicit disclaimer · Official rate-limited APIs · Transparent Dec 2026 data anchor.</p>
        `
      }
    },
    faq: [
      { q: 'Does the book provide profitable bots or stock picks?', a: 'No. Following the 4-No / 4-Yes compliance code, the monograph teaches systems architecture, statistical validation, and risk engineering — never investment advice.' },
      { q: 'Can non-senior programmers follow along?', a: 'Yes. The 15-minute Fast-Track routes newcomers through Chapter 1 → Chapter 10 → Appendix C first, focusing on real-world rules and costly mistakes before distributed-systems depth.' },
      { q: 'When do print editions and Tier-2 code launch?', a: 'All 12 chapters, 50 diagrams, and 3 appendices are complete in manuscript (Dec 2026). Subscribe for first-print notifications and Companion Kit releases.' }
    ],
    ui: {
      printLabel: 'Hardcover',
      ebookLabel: 'Ebook',
      buyBtn: 'Pre-order',
      readPaperBtn: 'Read note →',
      emptyCart: 'Your cart is empty. Select an edition above to pre-order.',
      removeBtn: 'Remove',
      feedbackContactErr: 'Please enter your name and a valid email or phone number.',
      feedbackNlOk: (name, contact) => `Registered for ${name} (${contact}). Updates will be sent ahead of the first print run (support: +84 915 514 419).`,
      feedbackCartEmpty: 'Your cart is empty. Please select at least one edition.',
      feedbackOrderErr: 'Please enter a valid email or phone number to confirm your pre-order.',
      feedbackOrderOk: (code, total, contact) => `Pre-order request #${code} (${total}) created for ${contact}. Support: +84 915 514 419.`
    }
  }
};

const I18N_EN = {
  nav_thesis: 'Thesis',
  nav_pipeline: 'Inside the Book',
  nav_curriculum: 'Outline',
  nav_editions: 'Editions',
  nav_author: 'Author',
  nav_research: 'Technical Notes',
  cart_btn: 'Cart',
  hero_title: 'Trading Systems Architecture',
  hero_subtitle: 'From Systems Thinking to Strategy Design, Automated Execution, and Risk Management.',
  hero_lead:
    'Many trading systems look flawless in backtests yet collapse rapidly on live capital. This monograph helps you build a rigorous technical framework you can audit, reproduce, and operate safely.',
  cta_read_ch1: 'Read Chapter 1',
  cta_curriculum: 'View 12-Chapter Outline',
  spec_author_label: 'Author',
  spec_scope_label: 'Scope',
  spec_scope_val: '4 Parts · 12 Chapters · 50 Diagrams',
  spec_anchor_label: 'Data Anchor',
  spec_anchor_val: 'Dec 2026',
  manifesto_quote:
    '“Most real-world failures do not stem from lacking a cleverer forecast, but from tweaking surface parameters while neglecting information flows, negative feedback loops, and architectural resilience.”',
  confession_copy:
    'I once believed a single smart indicator could beat the market — until real capital paid for floating-point tick rounding bugs, idempotency-free retry loops duplicating orders, and seductive backtests leaking future data.',
  confession_sign: '— Author’s brief confession, from the Preface',
  fw_heading: 'Open-Core Knowledge Firewall',
  fw_lead: 'Three strict layers separating public academic rigor from proprietary research.',
  sec_pipeline: 'Inside the Book: How does a 100-share HOSE buy order travel through 5 stations?',
  sec_pipeline_desc: 'Every chapter bridges systems theory directly to real-world execution mechanics in Vietnam.',
  exp_title: 'Control Experiment (Ch. 8): Why pretty backtests are often illusions',
  exp_desc:
    'A pedagogical random-walk simulation (<code>seed=42</code>, 750 sessions, MA5/MA20) demonstrates how a single look-ahead leak turns a losing rule into a smooth equity curve.',
  exp_cta: 'Read Chapter 1 →',
  sec_audience: 'Who is this book for?',
  sec_audience_desc: 'Straightforward positioning so you know immediately whether this monograph fits your goals.',
  anti_title: 'Who should NOT buy this',
  compliance_short: 'Strict <strong>4-No / 4-Yes</strong> compliance: no stock tips, no signal sales or copy-trade, no OTP bypass, no return promises.',
  outcomes_title: 'Before & After Outcomes (3 Expectation Tiers)',
  col_level: 'Tier',
  col_before: 'Before Reading',
  col_after: 'After Applying',
  sec_curriculum: 'Complete Outline: 4 Parts · 12 Chapters · 50 Technical Diagrams',
  sec_curriculum_desc: 'All 12 chapters and 3 appendices (B, C, D) are finalized with 12 “3-Line Code Trap” callouts and monochrome-safe Swiss diagrams.',
  sec_editions: 'Editions & Companion Kit',
  sec_editions_desc: 'Preview Chapter 1 online now or reserve the flagship edition alongside companion titles.',
  kit_title: 'Free Companion Reference Kit',
  kit_desc: 'Inspect two core appendices directly from the latest manuscript: the 7 Production Readiness Gates and Tier-2 Open-Core guidelines.',
  btn_view_7gates: 'View 7 Gates Checklist',
  btn_view_rules: 'View Open-Core & 4-No/4-Yes',
  sec_research: 'Selected Technical Notes',
  sec_research_desc: 'Foundational case studies and engineering invariants supporting the 12 chapters.',
  sec_author: 'Author Pham Phan Phuong',
  author_p1:
    'Written from the perspective of a practitioner who learned market rules firsthand and built systems from scratch. The goal is never to predict tomorrow’s price, but to build an auditable, reproducible, fail-safe machine.',
  author_p2:
    'SYSQUANT stands at the intersection of Donella Meadows (Systems Thinking), Martin Kleppmann (DDIA), Michael Nygard (Release It!), Marcos López de Prado (AFML), and Robert Carver (Systematic Trading).',
  faq_heading: 'Frequently Asked Questions',
  nl_title: 'Get notified for the first print run',
  nl_desc: 'Receive release updates, the 1-page 7-Gate Checklist PDF, and the Tier-2 open-source rollout schedule.',
  nl_name_label: 'Full name / Organization',
  nl_name_ph: 'e.g. Alex Nguyen',
  nl_contact_label: 'Email or Phone / Zalo',
  nl_contact_ph: 'email@domain.com or +84 9xx xxx xxx',
  nl_submit: 'Subscribe for updates',
  footer_desc: 'An independent publishing and research platform for systems thinking, fault-tolerant architecture, and quantitative finance.',
  footer_cat: 'Contents',
  footer_contact: 'Contact',
  footer_legal: 'Published strictly for education, technical training, and academic research. Not financial investment advice.',
  cart_title: 'SYSQUANT Book Cart',
  cart_total_label: 'Total',
  order_contact_label: 'Email or Phone / Zalo for pre-order confirmation',
  order_submit: 'Confirm Pre-order'
};

const I18N_VI = {};

const state = {
  lang: 'vi',
  bookEditions: {
    'monograph-2027': 'print'
  },
  cart: []
};

const formatVND = (amount) => `${amount.toLocaleString('vi-VN')}₫`;

function activeData() {
  return CONTENT[state.lang] || CONTENT.vi;
}

function renderAllDynamic() {
  const data = activeData();

  // Firewall
  const fwEl = document.getElementById('firewall-list');
  if (fwEl) {
    fwEl.innerHTML = data.firewall.map((f) => `
      <li class="firewall-item">
        <span class="fw-tier">${f.tier}</span>
        <strong>${f.title}</strong>
        <p>${f.desc}</p>
      </li>
    `).join('');
  }

  // 5-Station Pipeline
  const pipeEl = document.getElementById('pipeline-list');
  if (pipeEl) {
    pipeEl.innerHTML = data.pipeline.map((p) => `
      <li class="pipeline-step">
        <span class="pipe-num">${p.num}</span>
        <span class="pipe-name">${p.name}</span>
        <p class="pipe-desc">${p.desc}</p>
        <span class="pipe-ch">${p.ch}</span>
      </li>
    `).join('');
  }

  // Control Experiment Ch.8
  const expEl = document.getElementById('experiment-metrics');
  if (expEl) {
    expEl.innerHTML = data.experiment.map((m) => `
      <div class="exp-row">
        <div>
          <span class="exp-label">${m.label}</span>
          <span class="exp-sub">${m.sub}</span>
        </div>
        <span class="exp-val tabular ${m.tone}">${m.val}</span>
      </div>
    `).join('');
  }

  // Audience
  const audFor = document.getElementById('audience-for');
  if (audFor) {
    audFor.innerHTML = data.audienceFor.map((a) => `
      <div class="audience-item">
        <h3>${a.title}</h3>
        <p>${a.desc}</p>
      </div>
    `).join('');
  }

  const audNot = document.getElementById('audience-not');
  if (audNot) {
    audNot.innerHTML = data.audienceNot.map((t) => `<li>${t}</li>`).join('');
  }

  // Outcomes table
  const outBody = document.getElementById('outcomes-tbody');
  if (outBody) {
    outBody.innerHTML = data.outcomes.map((o) => `
      <tr>
        <td>${o.level}</td>
        <td>${o.before}</td>
        <td>${o.after}</td>
      </tr>
    `).join('');
  }

  // Fast-track
  const ftEl = document.getElementById('fasttrack-bar');
  if (ftEl) {
    ftEl.innerHTML = data.fastTrack.map((s) => `
      <div class="ft-step">
        <span class="ft-tag">${s.tag}</span>
        <strong>${s.title}</strong>
        <span>${s.desc}</span>
      </div>
    `).join('');
  }

  // 12-Chapter Curriculum
  const currEl = document.getElementById('curriculum-list');
  if (currEl) {
    currEl.innerHTML = data.parts.map((part, pIdx) => `
      <div class="part-block">
        <div class="part-header">
          <h3 class="part-title">${part.title}</h3>
          <span class="part-meta">${part.meta}</span>
        </div>
        ${part.chapters.map((ch, cIdx) => `
          <details class="chapter-details" ${pIdx === 0 && cIdx === 0 ? 'open' : ''}>
            <summary>
              <span class="ch-num">${ch.num}</span>
              <span class="ch-title">${ch.title}</span>
              <span class="ch-diag">${ch.diag}</span>
            </summary>
            <div class="ch-body">
              <p style="margin:0;">${ch.desc}</p>
              ${ch.link ? `<a href="${ch.link}">${ch.linkText}</a>` : ''}
            </div>
          </details>
        `).join('')}
      </div>
    `).join('');
  }

  // Books
  renderBooks();

  // Research Notes
  const resEl = document.getElementById('research-grid');
  if (resEl) {
    resEl.innerHTML = data.papers.map((paper) => `
      <article class="paper-row">
        <span class="paper-code">${paper.code}</span>
        <div class="paper-main">
          <h3>${paper.title}</h3>
          <p>${paper.summary}</p>
        </div>
        <button type="button" class="btn-text" data-read-paper="${paper.id}">${data.ui.readPaperBtn}</button>
      </article>
    `).join('');
  }

  // FAQ
  const faqEl = document.getElementById('faq-list');
  if (faqEl) {
    faqEl.innerHTML = data.faq.map((item) => `
      <details class="faq-item">
        <summary>${item.q}</summary>
        <p>${item.a}</p>
      </details>
    `).join('');
  }

  renderCart();
}

function renderBooks() {
  const container = document.getElementById('books-catalog');
  if (!container) return;
  const data = activeData();
  container.innerHTML = data.books.map((book) => {
    if (book.waitlistOnly) {
      const sampleBtn = book.previewUrl
        ? `<a href="${book.previewUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${book.previewLabel}</a>`
        : '';
      return `
        <article class="edition-item">
          <img class="edition-cover" src="${book.coverImage}" alt="${book.coverAlt}" width="${book.coverW}" height="${book.coverH}" loading="lazy" />
          <div class="edition-info">
            <div class="edition-meta">${book.tag}</div>
            <h3>${book.title}</h3>
            <p>${book.desc}</p>
            <div class="edition-controls">
              ${sampleBtn}
              <a href="#author" class="btn-text">${book.waitlistLabel}</a>
            </div>
            <p style="font-size: 0.8rem; color: var(--ink-muted); margin: 10px 0 0;">${book.waitlistNote}</p>
          </div>
        </article>
      `;
    }
    const ed = state.bookEditions[book.id] || 'print';
    const previewLink = book.previewUrl
      ? `<a href="${book.previewUrl}" class="btn-text">${state.lang === 'en' ? 'Read Ch. 1 →' : 'Đọc thử Chương 1 →'}</a>`
      : '';
    return `
      <article class="edition-item">
        <img class="edition-cover" src="${book.coverImage}" alt="${book.coverAlt}" width="${book.coverW}" height="${book.coverH}" loading="lazy" />
        <div class="edition-info">
          <div class="edition-meta">${book.tag}</div>
          <h3>${book.title}</h3>
          <p>${book.desc}</p>
          <div class="edition-controls">
            <div class="edition-selector" role="group" aria-label="${book.title}">
              <button type="button" class="ed-choice ${ed === 'print' ? 'is-selected' : ''}" data-book-ed="${book.id}:print">
                ${data.ui.printLabel} · <span class="tabular">${formatVND(book.printPrice)}</span>
              </button>
              <button type="button" class="ed-choice ${ed === 'ebook' ? 'is-selected' : ''}" data-book-ed="${book.id}:ebook">
                ${data.ui.ebookLabel} · <span class="tabular">${formatVND(book.ebookPrice)}</span>
              </button>
            </div>
            <button type="button" class="btn btn-primary" data-add-book="${book.id}">${data.ui.buyBtn}</button>
            ${previewLink}
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderCart() {
  const countEl = document.getElementById('cart-count');
  const itemsEl = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  const data = activeData();

  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  countEl.textContent = totalQty;
  totalEl.textContent = formatVND(totalPrice);

  if (state.cart.length === 0) {
    itemsEl.innerHTML = `<p style="color: var(--ink-muted); text-align: center; padding: 36px 12px;">${data.ui.emptyCart}</p>`;
    return;
  }

  itemsEl.innerHTML = state.cart.map((item, idx) => `
    <div class="cart-item">
      <div>
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-sub">${item.editionLabel} · ${formatVND(item.price)}</div>
        <div class="cart-qty">
          <button type="button" class="qty-btn" data-qty-dec="${idx}" aria-label="Decrease quantity">−</button>
          <span class="tabular">${item.qty}</span>
          <button type="button" class="qty-btn" data-qty-inc="${idx}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div style="text-align: right;">
        <div class="tabular" style="font-weight: 600; color: var(--ink);">${formatVND(item.price * item.qty)}</div>
        <button type="button" class="btn-text" style="font-size: 0.78rem; margin-top: 6px; color: var(--danger);" data-remove-cart="${idx}">${data.ui.removeBtn}</button>
      </div>
    </div>
  `).join('');
}

function addToCart(bookId) {
  const data = activeData();
  const book = data.books.find((b) => b.id === bookId);
  if (!book) return;
  const edition = state.bookEditions[bookId] || 'print';
  const price = edition === 'print' ? book.printPrice : book.ebookPrice;
  const editionLabel = edition === 'print' ? data.ui.printLabel : `${data.ui.ebookLabel} PDF/EPUB`;

  const existing = state.cart.find((c) => c.id === bookId && c.edition === edition);
  if (existing) existing.qty += 1;
  else state.cart.push({ id: bookId, title: book.title, edition, editionLabel, price, qty: 1 });

  renderCart();
  openCart();
}

function openModal(title, htmlContent) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = `<div class="reader-article">${htmlContent}</div>`;
  document.getElementById('modal-backdrop').hidden = false;
  document.getElementById('modal-close-btn').focus();
}

function closeModal() {
  document.getElementById('modal-backdrop').hidden = true;
}

function openCart() {
  document.getElementById('cart-backdrop').hidden = false;
  document.getElementById('cart-close-btn').focus();
}

function closeCart() {
  document.getElementById('cart-backdrop').hidden = true;
}

function applyTheme(dark) {
  document.body.classList.toggle('theme-dark', dark);
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.querySelector('.theme-icon-moon').hidden = dark;
    btn.querySelector('.theme-icon-sun').hidden = !dark;
    btn.setAttribute('aria-pressed', String(dark));
  }
  localStorage.setItem('sq_theme', dark ? 'dark' : 'light');
}

function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) langBtn.textContent = lang === 'en' ? 'VI' : 'EN';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (!(key in I18N_VI)) I18N_VI[key] = el.innerHTML;
    if (lang === 'en' && I18N_EN[key]) el.innerHTML = I18N_EN[key];
    else if (lang === 'vi' && I18N_VI[key]) el.innerHTML = I18N_VI[key];
  });

  document.querySelectorAll('[data-placeholder-i18n]').forEach((el) => {
    const key = el.dataset.placeholderI18n;
    if (!(key in I18N_VI)) I18N_VI[key] = el.getAttribute('placeholder') || '';
    if (lang === 'en' && I18N_EN[key]) el.setAttribute('placeholder', I18N_EN[key]);
    else if (lang === 'vi' && I18N_VI[key]) el.setAttribute('placeholder', I18N_VI[key]);
  });

  renderAllDynamic();
  localStorage.setItem('sq_lang', lang);
}

function isValidContact(val) {
  const clean = val.trim();
  if (clean.includes('@')) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
  return clean.replace(/\D/g, '').length >= 9;
}

const LEAD_ENDPOINT = 'https://sysquant-chatbot.oscarpham656.workers.dev/';

async function submitLead(payload) {
  const entry = { ...payload, createdAt: new Date().toISOString() };
  try {
    const saved = JSON.parse(localStorage.getItem('sq_leads') || '[]');
    saved.push(entry);
    localStorage.setItem('sq_leads', JSON.stringify(saved.slice(-20)));
  } catch (_) {
    // Ignore storage quota errors
  }
  try {
    const res = await fetch(LEAD_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({ type: 'lead', ...entry })
    });
    if (res.ok) return await res.json();
  } catch (_) {
    // Offline or worker not yet redeployed with /lead handler
  }
  return { ok: false, refId: `SQ-${Math.floor(100000 + Math.random() * 900000)}` };
}

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(localStorage.getItem('sq_theme') === 'dark');
  const savedLang = localStorage.getItem('sq_lang') === 'en' ? 'en' : 'vi';
  applyLanguage(savedLang);

  document.getElementById('theme-toggle').addEventListener('click', () => {
    applyTheme(!document.body.classList.contains('theme-dark'));
  });

  document.getElementById('lang-toggle').addEventListener('click', () => {
    applyLanguage(state.lang === 'en' ? 'vi' : 'en');
  });

  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  menuBtn.addEventListener('click', () => {
    const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('is-open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Active nav highlight on scroll
  const sections = ['thesis', 'pipeline', 'curriculum', 'editions', 'author']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.querySelectorAll('a').forEach((a) => {
            a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
  }

  document.body.addEventListener('click', (e) => {
    const edBtn = e.target.closest('[data-book-ed]');
    if (edBtn) {
      const [id, ed] = edBtn.dataset.bookEd.split(':');
      state.bookEditions[id] = ed;
      renderBooks();
      return;
    }

    const addBtn = e.target.closest('[data-add-book]');
    if (addBtn) {
      addToCart(addBtn.dataset.addBook);
      return;
    }

    const appBtn = e.target.closest('[data-open-appendix]');
    if (appBtn) {
      const app = activeData().appendices[appBtn.dataset.openAppendix];
      if (app) openModal(app.title, app.body);
      return;
    }

    const paperBtn = e.target.closest('[data-read-paper]');
    if (paperBtn) {
      const paper = activeData().papers.find((p) => p.id === paperBtn.dataset.readPaper);
      if (paper) openModal(paper.title, `<p style="font-family:var(--font-mono);font-size:0.78rem;color:var(--ink-muted);">${paper.code}</p>${paper.body}`);
      return;
    }

    const decBtn = e.target.closest('[data-qty-dec]');
    if (decBtn) {
      const idx = Number(decBtn.dataset.qtyDec);
      if (state.cart[idx].qty > 1) state.cart[idx].qty -= 1;
      else state.cart.splice(idx, 1);
      renderCart();
      return;
    }

    const incBtn = e.target.closest('[data-qty-inc]');
    if (incBtn) {
      state.cart[Number(incBtn.dataset.qtyInc)].qty += 1;
      renderCart();
      return;
    }

    const remBtn = e.target.closest('[data-remove-cart]');
    if (remBtn) {
      state.cart.splice(Number(remBtn.dataset.removeCart), 1);
      renderCart();
    }
  });

  document.getElementById('modal-close-btn').addEventListener('click', closeModal);
  document.getElementById('modal-backdrop').addEventListener('click', (e) => {
    if (e.target.id === 'modal-backdrop') closeModal();
  });

  document.getElementById('open-cart-btn').addEventListener('click', openCart);
  document.getElementById('cart-close-btn').addEventListener('click', closeCart);
  document.getElementById('cart-backdrop').addEventListener('click', (e) => {
    if (e.target.id === 'cart-backdrop') closeCart();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeCart();
    }
  });

  // Mobile chat launcher reveal after hero scroll
  window.addEventListener(
    'scroll',
    () => {
      const launcher = document.getElementById('sq-chat-toggle');
      if (!launcher) return;
      launcher.classList.toggle('is-visible', window.scrollY > 360);
    },
    { passive: true }
  );

  document.getElementById('newsletter-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const ui = activeData().ui;
    const name = document.getElementById('nl-name').value.trim();
    const contact = document.getElementById('nl-contact').value.trim();
    const fb = document.getElementById('nl-feedback');
    const btn = e.target.querySelector('button[type="submit"]');

    if (!name || !isValidContact(contact)) {
      fb.textContent = ui.feedbackContactErr;
      fb.className = 'form-feedback is-error';
      return;
    }

    btn.disabled = true;
    await submitLead({ kind: 'newsletter', name, contact });
    btn.disabled = false;

    fb.textContent = ui.feedbackNlOk(name, contact);
    fb.className = 'form-feedback is-success';
    e.target.reset();
  });

  document.getElementById('checkout-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const ui = activeData().ui;
    const fb = document.getElementById('checkout-feedback');
    const contact = document.getElementById('order-phone').value.trim();
    const btn = e.target.querySelector('button[type="submit"]');

    if (state.cart.length === 0) {
      fb.textContent = ui.feedbackCartEmpty;
      fb.className = 'form-feedback is-error';
      return;
    }

    if (!isValidContact(contact)) {
      fb.textContent = ui.feedbackOrderErr;
      fb.className = 'form-feedback is-error';
      return;
    }

    const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const items = state.cart.map((i) => ({ id: i.id, title: i.title, edition: i.edition, qty: i.qty, price: i.price }));
    btn.disabled = true;
    const result = await submitLead({ kind: 'order', contact, items, total });
    btn.disabled = false;

    const code = result.refId || `SQ-${Math.floor(100000 + Math.random() * 900000)}`;
    fb.textContent = ui.feedbackOrderOk(code, formatVND(total), contact);
    fb.className = 'form-feedback is-success';
    state.cart = [];
    renderCart();
  });
});
