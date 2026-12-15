/* ==========================================================================
   SYSQUANT — Institutional Research & Publishing Press Logic
   ========================================================================== */

const THEORIES = {
  meadows: {
    title: 'Động lực học Hệ thống & 12 Điểm Đòn bẩy (Donella Meadows)',
    image: 'assets/chapters/ch01_system_dynamics.webp',
    caption: 'Minh họa Chương 01 — Kho dự trữ (Stocks), Dòng chảy (Flows) và Vòng phản hồi có độ trễ τ.',
    summary:
      'Mọi hệ thống phức tạp đều vận hành qua Kho dự trữ (Stocks), Dòng chảy (Flows), Độ trễ (Delays) và các vòng phản hồi âm/dương. Can thiệp vào tham số bề mặt (#12) gần như không tạo ra thay đổi bền vững nếu bỏ qua cấu trúc luồng thông tin (#6) và luật chơi cứng (#5).',
    failure:
      'Dạng thất bại điển hình: Sa đà chỉnh tham số (#12), thiếu luồng thông tin phản hồi (#6) và để vòng phản hồi dương mất kiểm soát (#7).',
    software:
      'Hàng đợi tràn kích hoạt bão thử lại (retry storm), thiếu giám sát observability, liên tục tinh chỉnh thông số cấu hình thay vì sửa cấu trúc kiến trúc.',
    trading:
      'Tối ưu hóa quá mức tham số chỉ báo kỹ thuật (overfitting), thiếu cảnh báo trạng thái khớp lệnh và thiếu chốt chặn rủi ro cứng (hard-blocks).'
  },
  ashby: {
    title: 'Điều khiển học & Định lý Bộ điều tiết Tốt (Conant–Ashby)',
    image: 'assets/chapters/ch02_cybernetics_conant_ashby.webp',
    caption: 'Minh họa Chương 02 — Tính đồng cấu (Isomorphism) giữa Bộ điều tiết nội tại và Thị trường.',
    summary:
      'Năm 1970, Roger Conant và W. Ross Ashby chứng minh toán học rằng: mọi bộ điều tiết tối ưu của một hệ thống phải chứa một mô hình đồng cấu (isomorphic model) với chính hệ thống bị điều tiết.',
    failure:
      'Dạng thất bại điển hình: Mô hình nội tại thiếu biến trạng thái quan trọng hoặc giả định tĩnh trước một môi trường đang biến đổi liên tục.',
    software:
      'Cơ chế autoscaling bỏ qua độ trễ khởi động máy ảo (3–5 phút), dẫn tới cấp phát dư tài nguyên hoặc sập hệ thống trước khi nút mới kịp sẵn sàng.',
    trading:
      'Backtester viết trước 05/05/2025 bỏ qua 6 thay đổi vi cấu trúc KRX, trượt giá, chu kỳ thanh toán T+2 hoặc ngầm giả định thị trường là chuỗi dừng.'
  },
  holland: {
    title: 'Hệ thống Thích nghi Phức hợp (CAS — John Holland)',
    image: 'assets/chapters/ch03_complex_adaptive_systems.webp',
    caption: 'Minh họa Chương 03 — Tác nhân tự chủ, tương tác phi tuyến và sóng thanh khoản quanh sổ lệnh.',
    summary:
      'Thị trường chứng khoán không phải cỗ máy cơ khí tĩnh mà là Hệ thống Thích nghi Phức hợp với 4 đặc tính (kết tập, phi tuyến, dòng chảy, đa dạng) và 3 cơ chế (nhãn, mô hình nội tại, khối xây dựng).',
    failure:
      'Dạng thất bại điển hình: Giả định cân bằng tĩnh, bỏ qua sự đồng tiến hóa (co-evolution) giữa các tác nhân và phản ứng phi tuyến khi thanh khoản rút cạn.',
    software:
      'Kiến trúc cứng nhắc khó tái tổ hợp mô-đun; lỗi dây chuyền lan truyền giữa các dịch vụ phụ thuộc chéo khi lưu lượng tăng đột biến.',
    trading:
      'Chiến lược Alpha suy giảm nhanh khi đối thủ cùng khai thác một tín hiệu; thanh khoản biến mất phi tuyến khi thị trường gặp cú sốc.'
  },
  gall: {
    title: 'Quy luật Kỹ thuật–Xã hội: Định luật Gall & Định luật Conway',
    image: 'assets/chapters/ch05_08_ports_adapters_oms_ems.webp',
    caption: 'Minh họa Chương 05–08 — Tiến hóa từ nhân xác định đơn luồng đến kiến trúc Ports & Adapters.',
    summary:
      'Một hệ thống phức tạp vận hành tốt luôn tiến hóa từ một hệ thống đơn giản từng chạy ổn (Gall). Đồng thời, kiến trúc phần mềm luôn phản ánh cấu trúc giao tiếp của tổ chức tạo ra nó (Conway).',
    failure:
      'Dạng thất bại điển hình: Thiết kế phức tạp quá mức ngay từ ngày đầu; tách biệt đội ngũ nghiên cứu chiến lược và đội ngũ kỹ sư vận hành.',
    software:
      'Tách microservices quá sớm tạo thành "distributed monolith" vừa chậm vừa khó gỡ lỗi và sai lệch đồng bộ.',
    trading:
      'Xây hạ tầng độ trễ cực thấp trước khi có chiến lược sinh lời ổn định; tách đôi mã nguồn nghiên cứu (Python) và mã chạy thật (C++/Rust).'
  }
};

const BOOKS = [
  {
    id: 'monograph-2027',
    featured: true,
    category: 'monograph',
    tag: 'Sách Chuyên khảo · Ấn bản 2027',
    year: 'Phạm Phan Phương · 12 Chương',
    title: 'SYSQUANT: Tư duy Hệ thống và Ứng dụng Định lượng trong Thị trường Tài chính Hiện đại',
    desc: 'Công trình nền tảng kết nối Động lực học Hệ thống, Điều khiển học, Vi cấu trúc Thị trường hậu KRX (05/05/2025) & FTSE Russell (21/09/2026) với Kiến trúc OMS/EMS xác định đơn luồng.',
    printPrice: 480000,
    ebookPrice: 240000,
    coverImage: 'assets/book-cover.webp',
    coverAlt: 'Bìa sách SYSQUANT — Tư duy Hệ thống và Ứng dụng Định lượng trong Thị trường Tài chính Hiện đại',
    toc: [
      'Chương 01: Tư duy Hệ thống & 12 Điểm Đòn bẩy (Đã phát hành đọc thử)',
      'Chương 02: Điều khiển học, Định lý Conant–Ashby & Tính đồng cấu',
      'Chương 03: Hệ thống Thích nghi Phức hợp (CAS) & Hiện tượng suy giảm Alpha',
      'Chương 04: Vi cấu trúc Thị trường Việt Nam hậu KRX & Nâng hạng FTSE Russell',
      'Chương 05–08: Kiến trúc Ports & Adapters, Risk Hard-Blocks, OMS & EMS',
      'Phụ lục B, C & D: Ký hiệu Toán học, 7 Cổng Nghiệm thu & Open-Core Firewall'
    ],
    excerpt:
      'Hệ thống giao dịch chứng khoán là một hệ thống điều khiển hồi tiếp phức hợp chạy trên hạ tầng phần mềm phân tán. Về mặt toán học, trạng thái Kho dự trữ S(t) tại bước thời gian Δt tuân theo S[t] = S[t−1] + (Flow_in[t] − Flow_out[t]) × Δt — nơi mọi bộ đệm không giới hạn đều che giấu sự cố trước khi gây đổ vỡ dây chuyền.'
  },
  {
    id: 'knight-45min',
    featured: false,
    category: 'ebook',
    tag: 'Ebook Tinh gọn',
    year: '2026 · 180 trang',
    title: 'Giải phẫu Sự sụp đổ: 45 Phút Bốc hơi 460 Triệu Đô & Risk Hard-Blocks',
    desc: 'Phân tích kỹ thuật chuyên sâu thảm họa Knight Capital (2012), lỗi triển khai cờ hiệu cũ và thiết kế tầng kiểm soát rủi ro tiền giao dịch theo chuẩn SEC 15c3-5.',
    printPrice: 290000,
    ebookPrice: 150000,
    coverImage: 'assets/book-knight-cover.webp',
    coverAlt: 'Bìa sách Giải phẫu Sự sụp đổ: 45 Phút Bốc hơi 460 Triệu Đô & Risk Hard-Blocks',
    toc: [
      'Chương 01: Diễn biến 45 phút định mệnh tại sàn NYSE (01/08/2012)',
      'Chương 02: Cơ chế tái sử dụng cờ hiệu Power Peg và lỗi triển khai thủ công',
      'Chương 03: Tại sao vòng phản hồi dương biến lỗi phần mềm thành thảm họa vốn',
      'Chương 04: Giải phẫu Quy tắc SEC 15c3-5 & Chốt chặn Rủi ro Tiền giao dịch',
      'Chương 05: Thiết kế Kill Switch độc lập & Giới hạn Fat-Finger trong OMS'
    ],
    excerpt:
      'Trong vòng 45 phút đầu phiên giao dịch, hệ thống đã phát đi hàng triệu lệnh sai lệch không có điểm dừng. Nguyên nhân gốc rễ không nằm ở thuật toán giao dịch, mà ở việc thiếu vắng hoàn toàn một chốt chặn rủi ro cứng (hard-block) độc lập nằm phía trước cổng gửi lệnh ra sàn.'
  },
  {
    id: 'krx-t1-handbook',
    featured: false,
    category: 'handbook',
    tag: 'Tài liệu Kỹ thuật',
    year: '2027 · 290 trang',
    title: 'Kiến trúc Giao dịch Xác định cho Thị trường KRX & Kỷ nguyên T+1',
    desc: 'Sổ tay kỹ thuật xây dựng Event Store bất biến, Time-Travel Debugging, đối soát tự động (Reconciliation Loop) và thích ứng chu kỳ thanh toán rút ngắn.',
    printPrice: 360000,
    ebookPrice: 190000,
    coverImage: 'assets/book-krx-cover.webp',
    coverAlt: 'Bìa sách Kiến trúc Giao dịch Xác định cho Thị trường KRX & Kỷ nguyên T+1',
    toc: [
      'Chương 01: Tác động của chu kỳ T+1 toàn cầu (SEC 15c6-1) tới hạ tầng đối soát',
      'Chương 02: Push WebSocket vs Polling REST & Phát hiện hụt gói tin (Gap Detection)',
      'Chương 03: Máy trạng thái hữu hạn (FSM) cho vòng đời lệnh trong OMS',
      'Chương 04: Event Store bất biến & Kỹ thuật Gỡ lỗi Du hành Thời gian',
      'Chương 05: Vòng đối soát tự động giữa sổ vị thế nội bộ và Broker API'
    ],
    excerpt:
      'Xử lý sự kiện tuần tự trên một luồng đơn theo dấu thời gian cấp nano-giây giúp đổi một phần thông lượng cực đoan trên từng nút lấy tính đúng đắn tuyệt đối và khả năng phát lại nguyên vẹn sự cố sản xuất ngay trên máy nghiên cứu.'
  }
];

const PAPERS = [
  {
    id: 'paper-knight',
    category: 'risk',
    code: 'WP-2026-01',
    catLabel: 'Quản trị Rủi ro',
    date: '18 phút đọc',
    title: '45 Phút Bốc hơi 460 Triệu Đô: Bài học về Hard-Block Risk Engine & Vòng lặp Vô hạn',
    summary:
      'Nghiên cứu tình huống kinh điển về sự cố triển khai phần mềm tại Knight Capital Group và cách thiết kế lớp Risk Engine độc lập tuân thủ quy tắc SEC 15c3-5.',
    body: `
      <h4>1. Bối cảnh Sự cố</h4>
      <p>Khi một đoạn mã cũ (Power Peg) vô tình được kích hoạt lại trên một máy chủ trong cụm 8 máy chủ giao dịch do triển khai thiếu đồng bộ, hệ thống đã liên tục phát lệnh mua cao – bán thấp với tốc độ hàng nghìn lệnh mỗi giây.</p>
      <h4>2. Lỗ hổng Kiến trúc Hệ thống</h4>
      <p>Theo góc nhìn Điều khiển học (Conant–Ashby), hệ thống thiếu hoàn toàn cơ chế phản hồi âm ở tầng rủi ro. Khi bộ định tuyến lệnh nhận thấy lệnh chưa khớp đủ khối lượng mục tiêu do lỗi cờ hiệu, nó tiếp tục lặp lại vô hạn thay vì kích hoạt ngắt mạch (circuit breaker).</p>
      <h4>3. Quy tắc Thiết kế Bắt buộc</h4>
      <p>Mọi hệ thống giao dịch chuẩn sản xuất phải đặt <strong>Pre-Trade Risk Engine</strong> làm cổng kiểm duyệt cứng trước EMS: kiểm tra giá trị tối đa/lệnh (fat-finger), biên độ giá, giới hạn vị thế ròng, ngưỡng lỗ tối đa trong ngày và tần suất gửi lệnh (rate limit) chỉ từ một nguồn sự thật duy nhất là OMS.</p>
    `
  },
  {
    id: 'paper-krx',
    category: 'microstructure',
    code: 'WP-2026-02',
    catLabel: 'Vi cấu trúc Thị trường',
    date: '14 phút đọc',
    title: 'Hạ tầng KRX & Nâng hạng FTSE Russell: Khoảng trống Nghiên cứu Vi cấu trúc tại Việt Nam',
    summary:
      'Đánh giá 6 thay đổi vi cấu trúc cốt lõi từ ngày 05/05/2025, cột mốc FTSE Russell 21/09/2026 và yêu cầu chuẩn hóa mô hình hóa thanh khoản.',
    body: `
      <h4>1. Cột mốc Hạ tầng & Dòng vốn</h4>
      <p>Việc hệ thống KRX đi vào vận hành chính thức từ 05/05/2025 cùng cột mốc FTSE Russell nâng hạng Việt Nam lên Thị trường Mới nổi Thứ cấp (21/09/2026) mở ra nhu cầu cấp thiết về tài liệu chuyên sâu kết nối tư duy hệ thống với vi cấu trúc thị trường.</p>
      <h4>2. Tác động tới Kiến trúc Giao dịch</h4>
      <p>Cả 6 thay đổi của KRX (ưu tiên ATO/ATC, hiển thị 3 mức giá còn lại, sửa giá HOẶC khối lượng LO, lệnh MTL thay MP, trừ room ngoại tức thời, phí bù trừ VN30F) khiến mọi bộ mô phỏng viết trước tháng 5/2025 mất tính đồng cấu.</p>
      <h4>3. Khuyến nghị cho Nghiên cứu Sinh & Kỹ sư</h4>
      <p>Cần loại bỏ các giả định backtest ngây thơ bằng các mô hình mô phỏng sàn (SimulatedExchange) gắn chung giao diện Adapter với môi trường chạy thật.</p>
    `
  },
  {
    id: 'paper-determinism',
    category: 'architecture',
    code: 'WP-2026-03',
    catLabel: 'Kiến trúc Chịu lỗi',
    date: '16 phút đọc',
    title: 'Đơn luồng Xác định & Time-Travel Debugging trong Kiến trúc Ports & Adapters',
    summary:
      'Tại sao kiến trúc LMAX Disruptor và nhân xác định đơn luồng giúp triệt tiêu lỗi tranh chấp dữ liệu (race condition) giữa backtest và vận hành thực tế.',
    body: `
      <h4>1. Bất biến Mã nguồn Giữa Kiểm thử và Sản xuất</h4>
      <p>Bằng cách áp dụng mẫu thiết kế Ports &amp; Adapters (Hexagonal Architecture), toàn bộ nhân lõi (DataEngine, Strategy, Risk, OMS) không bao giờ biết mình đang nối với dữ liệu giả lập hay sàn thật. Khi chuyển môi trường, chỉ duy nhất lớp Adapter biên được thay thế.</p>
      <h4>2. Giá trị của Đơn luồng Xác định</h4>
      <p>Xử lý sự kiện tuần tự trên một luồng đơn theo dấu thời gian cấp nano-giây cho phép ghi lại toàn bộ dòng sự kiện đầu vào vào Event Store. Khi có bất kỳ sự cố nào xảy ra trên môi trường thật, kỹ sư có thể phát lại (replay) chính xác từng tick dữ liệu để tái hiện 100% trạng thái lỗi.</p>
    `
  },
  {
    id: 'paper-fixedpoint',
    category: 'architecture',
    code: 'WP-2026-04',
    catLabel: 'Kiến trúc Chịu lỗi',
    date: '12 phút đọc',
    title: 'Số nguyên Dấu phẩy Cố định (Fixed-Point) & Thiết kế Chỉ-Sập (Crash-Only Design)',
    summary:
      'Triệt tiêu sai số làm tròn tích lũy của số thực dấu phẩy động và chiến lược dừng chủ động để phục hồi trạng thái sạch từ nhật ký sự kiện.',
    body: `
      <h4>1. Rủi ro của Dấu phẩy Động (IEEE 754)</h4>
      <p>Biểu diễn giá, khối lượng và tiền tệ bằng kiểu <code>float</code> thông thường gây ra sai số làm tròn tích lũy qua hàng nghìn lệnh khớp, dẫn tới lệch sổ đối soát. Giải pháp chuẩn là biểu diễn toàn bộ bằng số nguyên dấu phẩy cố định (fixed-point 64-bit hoặc 128-bit).</p>
      <h4>2. Crash-Only Design</h4>
      <p>Khi phát hiện một bất biến hệ thống bị vi phạm (ví dụ vị thế ròng giữa OMS và sàn bị lệch không thể giải thích), tiến trình không nên cố gắng "vá lỗi" và tiếp tục phát lệnh trong trạng thái hỏng. Thay vào đó, hệ thống chủ động dừng ngay lập tức (fail-fast) để bộ giám sát bên ngoài khởi động lại sạch và dựng lại trạng thái từ Event Store.</p>
    `
  }
];

const ARCH_DETAILS = {
  adapters: {
    title: '01 · Lớp Biên (Venue & Broker Adapters)',
    responsibility:
      'Chuyển đổi giao thức giữa nhân lõi xác định và SimulatedExchange (khi backtest) hoặc WebSocket/REST API của công ty chứng khoán/sàn giao dịch (khi chạy thật).',
    rule:
      'Giữ giao diện chuẩn hóa (Ports & Adapters) để mã nguồn phía trong nhân hoàn toàn bất biến giữa môi trường kiểm thử và vận hành thực tế.'
  },
  data: {
    title: '02 · Market Data Feed Handler & DataEngine',
    responsibility:
      'Tiếp nhận dữ liệu đẩy (push qua WebSocket) thay cho polling REST để giảm độ trễ và chịu tải đột biến (burst traffic); chuẩn hóa và định tuyến sự kiện thị trường.',
    rule:
      'Phát hiện hụt gói tin theo số thứ tự (gap detection), kích hoạt bù đắp dữ liệu kịp thời và gán dấu thời gian thống nhất cho toàn hệ thống.'
  },
  strategy: {
    title: '03 · Strategy Engine',
    responsibility:
      'Lắng nghe sự kiện thị trường và khớp lệnh (on_quote, on_bar, on_order_filled) để tính toán và phát ra ý định giao dịch (Order Intent).',
    rule:
      'Hoàn toàn tách biệt khỏi kết nối mạng; tuyệt đối không tự nắm quyền gửi lệnh thẳng ra sàn hoặc tự ý ghi đè sổ vị thế.'
  },
  risk: {
    title: '04 · Risk Engine (Chốt chặn Tiền giao dịch)',
    responsibility:
      'Kiểm duyệt cứng mọi lệnh trước khi xuất xưởng: giá trị tối đa/lệnh (fat-finger), biên độ giá, hạn mức vị thế, ngưỡng lỗ tối đa trong ngày và rate limit.',
    rule:
      'Thiết kế theo nguyên tắc hard blocks (bài học Knight Capital & Quy tắc SEC 15c3-5); chỉ đọc số dư vị thế từ nguồn duy nhất là OMS.'
  },
  oms: {
    title: '05 · Order Management System (OMS)',
    responsibility:
      'Hệ thống ghi nhận chính thức (system of record) cho toàn bộ vòng đời lệnh và vị thế ròng; vận hành máy trạng thái hữu hạn (FSM) cho từng lệnh.',
    rule:
      'Không bao giờ để hai phân hệ cùng theo dõi vị thế độc lập. Phân biệt rõ Pending Cancel với Canceled; kiểm tra sequence number để thông điệp trễ không ghi đè trạng thái mới hơn.'
  },
  ems: {
    title: '06 · Execution Management System (EMS)',
    responsibility:
      'Chia nhỏ lệnh lớn (child orders như TWAP/VWAP/Iceberg), định tuyến lệnh thông minh, điều tiết tần suất API và tổng hợp báo cáo khớp lệnh trả về OMS.',
    rule:
      'Xử lý từ chối lệnh có kiểm soát, tuyệt đối không retry vô hạn để tránh bão thử lại (retry storm) và lỗi bán bền.'
  },
  safety: {
    title: '07 · Event Store, Reconciliation & Kill Switch',
    responsibility:
      'Ghi nhật ký mọi sự kiện bất biến để phát lại (Time-Travel Debugging); định kỳ đối chiếu vị thế OMS với dữ liệu broker; cung cấp công tắc ngắt khẩn cấp độc lập.',
    rule:
      'Luôn chạy song song và độc lập với luồng chiến lược. Khi phát hiện sai lệch bất biến không thể phục hồi, kích hoạt Crash-Only hoặc Kill Switch ngay lập tức.'
  }
};

const state = {
  selectedTheory: 'meadows',
  bookFilter: 'all',
  paperFilter: 'all',
  selectedArch: 'adapters',
  bookEditions: {
    'monograph-2027': 'print',
    'knight-45min': 'ebook',
    'krx-t1-handbook': 'print'
  },
  cart: []
};

const formatVND = (amount) => `${amount.toLocaleString('vi-VN')}₫`;

function getTheoryDiagram(key) {
  const diagrams = {
    meadows: `
      <svg viewBox="0 0 640 130" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ Kho dự trữ, Dòng chảy và Độ trễ">
        <rect x="8" y="36" width="120" height="44" rx="2" fill="#FAF9F5" stroke="#0F4C81" stroke-width="1.5" />
        <text x="68" y="55" text-anchor="middle" fill="#0F4C81" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">FLOW IN</text>
        <text x="68" y="70" text-anchor="middle" fill="#273244" font-family="Plus Jakarta Sans, sans-serif" font-size="11">Lệnh / Yêu cầu</text>
        <path d="M132 58H198" stroke="#0B1220" stroke-width="1.8" />
        <polygon points="196,53 206,58 196,63" fill="#0B1220" />
        <rect x="210" y="24" width="190" height="68" rx="2" fill="#0B1220" />
        <text x="305" y="48" text-anchor="middle" fill="#93C5FD" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">STOCK · S(t)</text>
        <text x="305" y="67" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">Kho dự trữ / Sổ lệnh</text>
        <text x="305" y="83" text-anchor="middle" fill="#CBD5E1" font-family="JetBrains Mono, monospace" font-size="9">S[t] = S[t-1] + (In - Out)Δt</text>
        <path d="M404 58H470" stroke="#0B1220" stroke-width="1.8" />
        <polygon points="468,53 478,58 468,63" fill="#0B1220" />
        <rect x="482" y="36" width="150" height="44" rx="2" fill="#FAF9F5" stroke="#9A5B13" stroke-width="1.5" />
        <text x="557" y="55" text-anchor="middle" fill="#9A5B13" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">FLOW OUT · DELAY τ</text>
        <text x="557" y="70" text-anchor="middle" fill="#273244" font-family="Plus Jakarta Sans, sans-serif" font-size="11">Khớp lệnh / T+2</text>
        <path d="M305 96V116H68V86" stroke="#9A5B13" stroke-width="1.4" stroke-dasharray="4 3" />
        <text x="186" y="112" text-anchor="middle" fill="#9A5B13" font-family="JetBrains Mono, monospace" font-size="9">Vòng phản hồi (Feedback Loop + Độ trễ τ)</text>
      </svg>
    `,
    ashby: `
      <svg viewBox="0 0 640 120" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ Định lý Bộ điều tiết Tốt Conant-Ashby">
        <rect x="16" y="28" width="180" height="64" rx="2" fill="#FAF9F5" stroke="#0F4C81" stroke-width="1.5" />
        <text x="106" y="52" text-anchor="middle" fill="#0F4C81" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">REGULATOR (OMS/BACKTEST)</text>
        <text x="106" y="72" text-anchor="middle" fill="#0B1220" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">Mô hình Nội tại</text>
        <path d="M204 60H276" stroke="#0B1220" stroke-width="1.8" />
        <polygon points="274,55 284,60 274,65" fill="#0B1220" />
        <rect x="290" y="34" width="60" height="52" rx="2" fill="#0B1220" />
        <text x="320" y="64" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">≅</text>
        <path d="M358 60H430" stroke="#0B1220" stroke-width="1.8" />
        <polygon points="428,55 438,60 428,65" fill="#0B1220" />
        <rect x="444" y="28" width="180" height="64" rx="2" fill="#FAF9F5" stroke="#9A5B13" stroke-width="1.5" />
        <text x="534" y="52" text-anchor="middle" fill="#9A5B13" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">SYSTEM (KRX MARKET)</text>
        <text x="534" y="72" text-anchor="middle" fill="#0B1220" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">Thị trường Thực tế</text>
      </svg>
    `,
    holland: `
      <svg viewBox="0 0 640 120" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ Hệ thống Thích nghi Phức hợp">
        <circle cx="110" cy="60" r="34" fill="#FAF9F5" stroke="#0F4C81" stroke-width="1.5" />
        <text x="110" y="64" text-anchor="middle" fill="#0B1220" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">AGENT A</text>
        <circle cx="320" cy="60" r="40" fill="#0B1220" />
        <text x="320" y="57" text-anchor="middle" fill="#93C5FD" font-family="JetBrains Mono, monospace" font-size="9">NON-LINEAR</text>
        <text x="320" y="72" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600">Sổ lệnh KRX</text>
        <circle cx="530" cy="60" r="34" fill="#FAF9F5" stroke="#9A5B13" stroke-width="1.5" />
        <text x="530" y="64" text-anchor="middle" fill="#0B1220" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">AGENT B</text>
        <path d="M150 50H274" stroke="#0F4C81" stroke-width="1.5" />
        <path d="M490 70H366" stroke="#9A5B13" stroke-width="1.5" />
      </svg>
    `,
    gall: `
      <svg viewBox="0 0 640 120" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ Tiến hóa Hệ thống theo Định luật Gall">
        <rect x="20" y="34" width="150" height="52" rx="2" fill="#FAF9F5" stroke="#0F4C81" stroke-width="1.5" />
        <text x="95" y="57" text-anchor="middle" fill="#0F4C81" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">STAGE 1</text>
        <text x="95" y="73" text-anchor="middle" fill="#0B1220" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600">Lõi đơn giản chạy ổn</text>
        <path d="M178 60H236" stroke="#0B1220" stroke-width="1.8" />
        <polygon points="234,55 244,60 234,65" fill="#0B1220" />
        <rect x="248" y="34" width="150" height="52" rx="2" fill="#FAF9F5" stroke="#0B1220" stroke-width="1.5" />
        <text x="323" y="57" text-anchor="middle" fill="#526075" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">STAGE 2</text>
        <text x="323" y="73" text-anchor="middle" fill="#0B1220" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600">Ports &amp; Adapters</text>
        <path d="M406 60H464" stroke="#0B1220" stroke-width="1.8" />
        <polygon points="462,55 472,60 462,65" fill="#0B1220" />
        <rect x="476" y="34" width="144" height="52" rx="2" fill="#0B1220" />
        <text x="548" y="57" text-anchor="middle" fill="#FBBF24" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">PRODUCTION</text>
        <text x="548" y="73" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600">Hệ thống Phân tán</text>
      </svg>
    `
  };
  return diagrams[key] || '';
}

function renderTheory() {
  const t = THEORIES[state.selectedTheory];
  document.getElementById('theory-panel').innerHTML = `
    <h3>${t.title}</h3>
    <p class="theory-summary">${t.summary}</p>
    <figure class="theory-plate">
      <img src="${t.image}" alt="${t.caption}" loading="lazy" />
      <figcaption>${t.caption}</figcaption>
    </figure>
    <div class="diagram-card" style="padding: 12px; margin-bottom: 18px;">
      ${getTheoryDiagram(state.selectedTheory)}
    </div>
    <div class="theory-comparison">
      <div class="comp-block">
        <h4>Biểu hiện trong Kiến trúc Phần mềm</h4>
        <p>${t.software}</p>
      </div>
      <div class="comp-block">
        <h4>Biểu hiện trong Hệ thống Giao dịch</h4>
        <p>${t.trading}</p>
      </div>
    </div>
    <div class="theory-risk-note">${t.failure}</div>
  `;
}

const CHAPTER_PLATES = [
  {
    code: 'CHƯƠNG 01',
    title: 'Động lực học Hệ thống & 12 Điểm Đòn bẩy',
    image: 'assets/chapters/ch01_system_dynamics.webp',
    desc: 'Mô hình Kho dự trữ (Stocks), Dòng chảy (Flows) và Vòng phản hồi có độ trễ τ trong hệ thống phần mềm và sổ lệnh.'
  },
  {
    code: 'CHƯƠNG 02',
    title: 'Điều khiển học & Định lý Conant–Ashby',
    image: 'assets/chapters/ch02_cybernetics_conant_ashby.webp',
    desc: 'Yêu cầu đồng cấu (isomorphism) giữa bộ mô phỏng backtest/OMS và cơ chế khớp lệnh thực tế trên sàn.'
  },
  {
    code: 'CHƯƠNG 03',
    title: 'Hệ thống Thích nghi Phức hợp (CAS)',
    image: 'assets/chapters/ch03_complex_adaptive_systems.webp',
    desc: 'Tương tác phi tuyến giữa các tác nhân tự chủ và hiện tượng rút cạn thanh khoản đột ngột.'
  },
  {
    code: 'CHƯƠNG 04',
    title: 'Vi cấu trúc Thị trường KRX & Kỷ nguyên T+1',
    image: 'assets/chapters/ch04_krx_microstructure_t1.webp',
    desc: 'Chuẩn hóa độ sâu sổ lệnh giới hạn (Limit Order Book) và quy trình đối soát tự động theo chu kỳ thanh toán rút ngắn.'
  }
];

function renderChapterPlates() {
  const el = document.getElementById('chapter-plates-grid');
  if (!el) return;
  el.innerHTML = CHAPTER_PLATES.map(
    (p, idx) => `
    <button type="button" class="plate-thumb" data-open-plate="${idx}">
      <img src="${p.image}" alt="${p.code}: ${p.title}" loading="lazy" />
      <div class="plate-thumb-meta">
        <strong>${p.code}</strong>
        <span>${p.title}</span>
      </div>
    </button>
  `
  ).join('');
}

function renderEditionSelector(book) {
  const ed = state.bookEditions[book.id] || 'print';
  return `
    <div class="edition-selector" role="group" aria-label="Chọn phiên bản ${book.title}">
      <button type="button" class="ed-choice ${ed === 'print' ? 'is-selected' : ''}" data-book-ed="${book.id}:print">
        Bìa cứng · <span class="tabular">${formatVND(book.printPrice)}</span>
      </button>
      <button type="button" class="ed-choice ${ed === 'ebook' ? 'is-selected' : ''}" data-book-ed="${book.id}:ebook">
        Ebook · <span class="tabular">${formatVND(book.ebookPrice)}</span>
      </button>
    </div>
  `;
}

function renderBooks() {
  const container = document.getElementById('books-catalog');
  const filtered =
    state.bookFilter === 'all'
      ? BOOKS
      : BOOKS.filter((b) => b.category === state.bookFilter);

  const featured = filtered.find((b) => b.featured);
  const others = filtered.filter((b) => !b.featured);

  let html = '';

  if (featured) {
    html += `
      <article class="featured-edition">
        <div class="featured-edition-cover">
          <img src="${featured.coverImage}" alt="${featured.coverAlt}" loading="lazy" />
        </div>
        <div class="featured-edition-body">
          <div class="edition-meta-line">${featured.tag} · ${featured.year}</div>
          <h3>${featured.title}</h3>
          <p>${featured.desc}</p>
          ${renderEditionSelector(featured)}
          <div class="book-row-actions">
            <button type="button" class="btn btn-primary" data-add-book="${featured.id}">Thêm vào giỏ sách</button>
            <a href="chuong-1.html" class="btn btn-outline">Đọc trọn vẹn Chương 1</a>
          </div>
        </div>
      </article>
    `;
  }

  if (others.length > 0) {
    html += `<div class="secondary-books-grid">`;
    html += others
      .map(
        (book) => `
        <article class="book-row-card">
          <img class="book-row-cover" src="${book.coverImage}" alt="${book.coverAlt}" loading="lazy" />
          <div class="book-row-body">
            <div class="edition-meta-line">${book.tag} · ${book.year}</div>
            <h3>${book.title}</h3>
            <p>${book.desc}</p>
            ${renderEditionSelector(book)}
            <div class="book-row-actions">
              <button type="button" class="btn btn-primary" data-add-book="${book.id}">Đặt mua</button>
              <button type="button" class="btn-text" data-preview-book="${book.id}">Đọc thử Mục lục →</button>
            </div>
          </div>
        </article>
      `
      )
      .join('');
    html += `</div>`;
  }

  container.innerHTML = html;
}

function getPaperIcon(cat) {
  if (cat === 'risk') {
    return `<svg class="inline-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M12 8v4M12 16h.01" /></svg>`;
  }
  if (cat === 'microstructure') {
    return `<svg class="inline-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 3v18h18" /><path d="M18 17V9M13 17V5M8 17v-3" /></svg>`;
  }
  return `<svg class="inline-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" /></svg>`;
}

function renderPapers() {
  const grid = document.getElementById('research-grid');
  const filtered =
    state.paperFilter === 'all'
      ? PAPERS
      : PAPERS.filter((p) => p.category === state.paperFilter);

  grid.innerHTML = filtered
    .map(
      (paper) => `
      <article class="paper-row">
        <div class="paper-id-col">
          <strong style="display: inline-flex; align-items: center; gap: 6px;">${getPaperIcon(paper.category)} ${paper.code}</strong>
          <span>${paper.catLabel}</span>
          <div class="tabular" style="margin-top: 4px;">${paper.date}</div>
        </div>
        <div class="paper-main-col">
          <h3>${paper.title}</h3>
          <p>${paper.summary}</p>
        </div>
        <div>
          <button type="button" class="btn-text" data-read-paper="${paper.id}">Đọc nghiên cứu →</button>
        </div>
      </article>
    `
    )
    .join('');
}

function renderArchInspector() {
  const info = ARCH_DETAILS[state.selectedArch];
  document.getElementById('arch-inspector').innerHTML = `
    <h3>${info.title}</h3>
    <div class="arch-spec-group">
      <h4>Trách nhiệm Cốt lõi</h4>
      <p>${info.responsibility}</p>
    </div>
    <div class="arch-spec-group">
      <h4>Nguyên tắc Hệ thống &amp; Quy tắc Bất di bất dịch</h4>
      <p>${info.rule}</p>
    </div>
  `;
}

function renderCart() {
  const countEl = document.getElementById('cart-count');
  const itemsEl = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');

  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  countEl.textContent = totalQty;
  totalEl.textContent = formatVND(totalPrice);

  if (state.cart.length === 0) {
    itemsEl.innerHTML = `
      <p style="color: var(--ink-muted); text-align: center; padding: 36px 12px;">
        Giỏ sách đang trống. Chọn ấn phẩm từ Tủ sách Chuyên khảo để đặt mua.
      </p>
    `;
    return;
  }

  itemsEl.innerHTML = state.cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <div>
          <div class="cart-item-title">${item.title}</div>
          <div class="cart-item-sub">${item.editionLabel} · ${formatVND(item.price)}</div>
          <div class="cart-qty">
            <button type="button" class="qty-btn" data-qty-dec="${idx}" aria-label="Giảm số lượng">−</button>
            <span class="tabular">${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-inc="${idx}" aria-label="Tăng số lượng">+</button>
          </div>
        </div>
        <div style="text-align: right;">
          <div class="tabular" style="font-weight: 600; color: var(--ink);">${formatVND(item.price * item.qty)}</div>
          <button type="button" class="btn-text" style="font-size: 0.78rem; margin-top: 6px; color: var(--danger);" data-remove-cart="${idx}">Xóa</button>
        </div>
      </div>
    `
    )
    .join('');
}

function addToCart(bookId, forcedEdition = null) {
  const book = BOOKS.find((b) => b.id === bookId);
  if (!book) return;
  const edition = forcedEdition || state.bookEditions[bookId] || 'print';
  const price = edition === 'print' ? book.printPrice : book.ebookPrice;
  const editionLabel = edition === 'print' ? 'Bản in Bìa cứng' : 'Ebook PDF/EPUB';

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

function previewBook(bookId) {
  const book = BOOKS.find((b) => b.id === bookId);
  if (!book) return;
  const tocHtml = book.toc.map((c) => `<li style="margin-bottom: 6px;">${c}</li>`).join('');
  openModal(
    book.title,
    `
      <p style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--ochre);">${book.tag} · ${book.year}</p>
      <h4>Trích đoạn Mở đầu</h4>
      <blockquote style="margin: 12px 0 20px; padding: 16px 20px; background: var(--paper); border: 1px solid var(--rule); font-family: var(--font-serif); font-size: 1.05rem; color: var(--ink);">
        "${book.excerpt}"
      </blockquote>
      <h4>Cấu trúc &amp; Mục lục</h4>
      <ul style="padding-left: 20px; margin-bottom: 24px;">${tocHtml}</ul>
      <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        <button type="button" class="btn btn-primary" onclick="window.__sysquantAdd('${book.id}', 'print')">Đặt Bản in · ${formatVND(book.printPrice)}</button>
        <button type="button" class="btn btn-outline" onclick="window.__sysquantAdd('${book.id}', 'ebook')">Đặt Ebook · ${formatVND(book.ebookPrice)}</button>
      </div>
    `
  );
}

function readPaper(paperId) {
  const paper = PAPERS.find((p) => p.id === paperId);
  if (!paper) return;
  openModal(
    paper.title,
    `
      <p style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--ink-muted);">${paper.code} · ${paper.catLabel} · ${paper.date}</p>
      ${paper.body}
    `
  );
}

window.__sysquantAdd = (id, ed) => {
  closeModal();
  addToCart(id, ed);
};

document.addEventListener('DOMContentLoaded', () => {
  renderTheory();
  renderBooks();
  renderChapterPlates();
  renderPapers();
  renderArchInspector();
  renderCart();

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

  document.querySelectorAll('[data-theory]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-theory]').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      state.selectedTheory = btn.dataset.theory;
      renderTheory();
    });
  });

  document.querySelectorAll('[data-book-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-book-filter]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.bookFilter = btn.dataset.bookFilter;
      renderBooks();
    });
  });

  document.querySelectorAll('[data-paper-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-paper-filter]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.paperFilter = btn.dataset.paperFilter;
      renderPapers();
    });
  });

  document.querySelectorAll('[data-arch]').forEach((node) => {
    node.addEventListener('click', () => {
      document.querySelectorAll('[data-arch]').forEach((n) => n.classList.remove('is-active'));
      node.classList.add('is-active');
      state.selectedArch = node.dataset.arch;
      renderArchInspector();
    });
  });

  document.body.addEventListener('click', (e) => {
    const edBtn = e.target.closest('[data-book-ed]');
    if (edBtn) {
      const [id, ed] = edBtn.dataset.bookEd.split(':');
      state.bookEditions[id] = ed;
      renderBooks();
      return;
    }

    const previewBtn = e.target.closest('[data-preview-book]');
    if (previewBtn) {
      previewBook(previewBtn.dataset.previewBook);
      return;
    }

    const addBtn = e.target.closest('[data-add-book]');
    if (addBtn) {
      addToCart(addBtn.dataset.addBook);
      return;
    }

    const paperBtn = e.target.closest('[data-read-paper]');
    if (paperBtn) {
      readPaper(paperBtn.dataset.readPaper);
      return;
    }

    const plateBtn = e.target.closest('[data-open-plate]');
    if (plateBtn) {
      const p = CHAPTER_PLATES[Number(plateBtn.dataset.openPlate)];
      if (p) {
        openModal(
          `${p.code} — ${p.title}`,
          `<img src="${p.image}" alt="${p.title}" style="width: 100%; border: 1px solid var(--rule); margin-bottom: 16px;" />
           <p>${p.desc}</p>`
        );
      }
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
      const idx = Number(incBtn.dataset.qtyInc);
      state.cart[idx].qty += 1;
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

  document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('nl-name').value.trim();
    const phone = document.getElementById('nl-phone').value.replace(/\s+/g, '');
    const fb = document.getElementById('nl-feedback');

    if (!name || phone.length < 9) {
      fb.textContent = 'Vui lòng nhập đầy đủ họ tên và số điện thoại hợp lệ.';
      fb.className = 'form-feedback is-error';
      return;
    }

    fb.textContent = `Đã ghi nhận đăng ký cho ${name}. Chương mẫu sẽ được gửi qua Zalo/SĐT ${phone} (hoặc liên hệ 0915 514 419).`;
    fb.className = 'form-feedback is-success';
    e.target.reset();
  });

  document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fb = document.getElementById('checkout-feedback');
    const phone = document.getElementById('order-phone').value.replace(/\s+/g, '');

    if (state.cart.length === 0) {
      fb.textContent = 'Giỏ sách đang trống. Vui lòng chọn ít nhất 1 ấn phẩm.';
      fb.className = 'form-feedback is-error';
      return;
    }

    if (phone.length < 9) {
      fb.textContent = 'Vui lòng nhập số điện thoại hợp lệ để xác nhận đơn hàng.';
      fb.className = 'form-feedback is-error';
      return;
    }

    const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const code = 'SQ-' + Math.floor(100000 + Math.random() * 900000);
    fb.textContent = `Đã tạo yêu cầu đặt sách #${code} (${formatVND(total)}) cho SĐT ${phone}. Liên hệ hỗ trợ: 0915 514 419.`;
    fb.className = 'form-feedback is-success';
    state.cart = [];
    renderCart();
  });
});
