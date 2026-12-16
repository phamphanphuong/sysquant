/* ==========================================================================
   SYSQUANT — Minimalist Author & Publishing Press Logic
   ========================================================================== */

const BOOKS = [
  {
    id: 'monograph-2027',
    tag: 'Ấn bản Trọng tâm · 2027',
    title: 'SYSQUANT: Tư duy Hệ thống và Ứng dụng Định lượng trong Thị trường Tài chính Hiện đại',
    desc: 'Bộ sách 12 chương kết nối Động lực học Hệ thống, Điều khiển học, Vi cấu trúc Thị trường hậu KRX & FTSE Russell với Kiến trúc OMS/EMS xác định.',
    printPrice: 480000,
    ebookPrice: 240000,
    coverImage: 'assets/book-cover.webp',
    coverAlt: 'Bìa sách SYSQUANT — Tư duy Hệ thống và Ứng dụng Định lượng trong Thị trường Tài chính Hiện đại',
    coverW: 140,
    coverH: 210,
    previewUrl: 'chuong-1.html'
  },
  {
    id: 'knight-45min',
    tag: 'Chuyên đề Rủi ro · 180 trang',
    title: 'Giải phẫu Sự sụp đổ: 45 Phút Bốc hơi 460 Triệu Đô & Risk Hard-Blocks',
    desc: 'Phân tích sự cố Knight Capital (2012) và thiết kế tầng kiểm soát rủi ro tiền giao dịch theo chuẩn SEC 15c3-5.',
    printPrice: 290000,
    ebookPrice: 150000,
    coverImage: 'assets/book-knight-cover.webp',
    coverAlt: 'Bìa sách Giải phẫu Sự sụp đổ: 45 Phút Bốc hơi 460 Triệu Đô',
    coverW: 140,
    coverH: 187
  },
  {
    id: 'krx-t1-handbook',
    tag: 'Sổ tay Kỹ thuật · 290 trang',
    title: 'Kiến trúc Giao dịch Xác định cho Thị trường KRX & Kỷ nguyên T+1',
    desc: 'Xây dựng Event Store bất biến, Time-Travel Debugging và vòng đối soát tự động (Reconciliation Loop).',
    printPrice: 360000,
    ebookPrice: 190000,
    coverImage: 'assets/book-krx-cover.webp',
    coverAlt: 'Bìa sách Kiến trúc Giao dịch Xác định cho Thị trường KRX & Kỷ nguyên T+1',
    coverW: 140,
    coverH: 187
  }
];

const PAPERS = [
  {
    id: 'paper-knight',
    code: 'WP-2026-01',
    title: '45 Phút Bốc hơi 460 Triệu Đô: Bài học về Hard-Block Risk Engine & Vòng lặp Vô hạn',
    summary:
      'Nghiên cứu tình huống sự cố triển khai tại Knight Capital Group và thiết kế lớp Risk Engine độc lập tuân thủ quy tắc SEC 15c3-5.',
    body: `
      <h4>1. Bối cảnh Sự cố</h4>
      <p>Khi một đoạn mã cũ (Power Peg) vô tình được kích hoạt lại trên một máy chủ trong cụm 8 máy chủ giao dịch do triển khai thiếu đồng bộ, hệ thống đã liên tục phát lệnh mua cao – bán thấp với tốc độ hàng nghìn lệnh mỗi giây.</p>
      <h4>2. Lỗ hổng Kiến trúc Hệ thống</h4>
      <p>Theo góc nhìn Điều khiển học (Conant–Ashby), hệ thống thiếu hoàn toàn cơ chế phản hồi âm ở tầng rủi ro. Khi bộ định tuyến lệnh nhận thấy lệnh chưa khớp đủ khối lượng mục tiêu do lỗi cờ hiệu, nó tiếp tục lặp lại vô hạn thay vì kích hoạt ngắt mạch (circuit breaker).</p>
      <h4>3. Quy tắc Thiết kế Bắt buộc</h4>
      <p>Mọi hệ thống giao dịch chuẩn sản xuất phải đặt <strong>Pre-Trade Risk Engine</strong> làm cổng kiểm duyệt cứng trước EMS: kiểm tra giá trị tối đa/lệnh (fat-finger), biên độ giá, giới hạn vị thế ròng, ngưỡng lỗ tối đa trong ngày và rate limit chỉ từ một nguồn sự thật duy nhất là OMS.</p>
    `
  },
  {
    id: 'paper-krx',
    code: 'WP-2026-02',
    title: 'Hạ tầng KRX & Nâng hạng FTSE Russell: Khoảng trống Nghiên cứu Vi cấu trúc tại Việt Nam',
    summary:
      'Đánh giá 6 thay đổi vi cấu trúc cốt lõi từ ngày 05/05/2025, cột mốc FTSE Russell 21/09/2026 và yêu cầu chuẩn hóa mô hình hóa thanh khoản.',
    body: `
      <h4>1. Cột mốc Hạ tầng & Dòng vốn</h4>
      <p>Việc hệ thống KRX đi vào vận hành chính thức từ 05/05/2025 cùng cột mốc FTSE Russell nâng hạng Việt Nam lên Thị trường Mới nổi Thứ cấp (21/09/2026) mở ra nhu cầu cấp thiết về tài liệu chuyên sâu kết nối tư duy hệ thống với vi cấu trúc thị trường.</p>
      <h4>2. Tác động tới Kiến trúc Giao dịch</h4>
      <p>Cả 6 thay đổi của KRX (ưu tiên ATO/ATC, hiển thị 3 mức giá còn lại, sửa giá HOẶC khối lượng LO, lệnh MTL thay MP, trừ room ngoại tức thời, phí bù trừ VN30F) khiến mọi bộ mô phỏng viết trước tháng 5/2025 mất tính đồng cấu.</p>
    `
  },
  {
    id: 'paper-determinism',
    code: 'WP-2026-03',
    title: 'Đơn luồng Xác định & Time-Travel Debugging trong Kiến trúc Ports & Adapters',
    summary:
      'Tại sao nhân xác định đơn luồng giúp triệt tiêu lỗi tranh chấp dữ liệu giữa backtest và vận hành thực tế.',
    body: `
      <h4>1. Bất biến Mã nguồn Giữa Kiểm thử và Sản xuất</h4>
      <p>Bằng cách áp dụng mẫu thiết kế Ports &amp; Adapters (Hexagonal Architecture), toàn bộ nhân lõi không bao giờ biết mình đang nối với dữ liệu giả lập hay sàn thật. Khi chuyển môi trường, chỉ duy nhất lớp Adapter biên được thay thế.</p>
      <h4>2. Giá trị của Đơn luồng Xác định</h4>
      <p>Xử lý sự kiện tuần tự trên một luồng đơn theo dấu thời gian cấp nano-giây cho phép phát lại (replay) chính xác từng tick dữ liệu để tái hiện 100% trạng thái lỗi.</p>
    `
  },
  {
    id: 'paper-fixedpoint',
    code: 'WP-2026-04',
    title: 'Số nguyên Dấu phẩy Cố định (Fixed-Point) & Thiết kế Chỉ-Sập (Crash-Only Design)',
    summary:
      'Triệt tiêu sai số làm tròn tích lũy và chiến lược dừng chủ động để phục hồi trạng thái sạch từ nhật ký sự kiện.',
    body: `
      <h4>1. Rủi ro của Dấu phẩy Động (IEEE 754)</h4>
      <p>Biểu diễn giá, khối lượng và tiền tệ bằng kiểu <code>float</code> gây ra sai số làm tròn tích lũy qua hàng nghìn lệnh khớp. Giải pháp chuẩn là dùng số nguyên dấu phẩy cố định (fixed-point 64-bit hoặc 128-bit).</p>
      <h4>2. Crash-Only Design</h4>
      <p>Khi phát hiện một bất biến hệ thống bị vi phạm, tiến trình chủ động dừng ngay lập tức (fail-fast) để bộ giám sát bên ngoài khởi động lại sạch và dựng lại trạng thái từ Event Store.</p>
    `
  }
];

const I18N_EN = {
  nav_philosophy: 'Philosophy',
  nav_books: 'Books',
  nav_research: 'Research',
  nav_author: 'Author',
  cart_btn: 'Cart',
  hero_author: 'Pham Phan Phuong · 2027 Monograph Edition',
  hero_title: 'Systems Thinking & Quantitative Applications in Modern Financial Markets.',
  hero_lead:
    'Bridging System Dynamics, Cybernetics, and fault-tolerant software engineering for quantitative trading in the KRX and T+1 settlement era.',
  cta_read_ch1: 'Read Chapter 1 Ebook',
  cta_books: 'Books & Outline',
  manifesto_quote:
    '“Great software architecture does not create alpha by itself, yet weak architecture will inevitably destroy even the strongest strategy in live execution.”',
  fw_open_title: 'Open-Core Knowledge Layer',
  fw_open_desc:
    'Full public disclosure of systems science (Meadows, Conant–Ashby, Holland), KRX & FTSE Russell market microstructure, and fault-tolerant OMS/EMS engineering.',
  fw_alpha_title: 'Protected Alpha Layer',
  fw_alpha_desc:
    'Strict isolation of live trading signals and proprietary execution parameters to prevent alpha decay and uphold publishing compliance.',
  sec_books: 'Book Structure & Editions',
  sec_books_desc: 'Chapter 1 is available as an interactive flipbook preview. Read online now or reserve hardcover and ebook editions.',
  sec_research: 'Selected Research Papers',
  sec_research_desc: 'Foundational case studies and engineering notes supporting the monograph.',
  sec_author: 'Author Pham Phan Phuong',
  author_p1:
    'SYSQUANT bridges the interdisciplinary gap in Vietnam between Systems Thinking, Fault-Tolerant Software Engineering, and Quantitative Finance.',
  author_p2:
    'Publications follow rigorous academic standards for Fintech education, trading systems engineering, and applied quantitative R&D.',
  nl_title: 'Get notified on new chapters',
  nl_desc: 'Leave your name and phone/Zalo number to receive updates as new chapters are released.',
  nl_name_label: 'Full name / Organization',
  nl_phone_label: 'Phone / Zalo number',
  nl_submit: 'Subscribe for updates',
  footer_desc:
    'A publishing and research platform dedicated to systems thinking, software architecture, and quantitative finance.',
  footer_cat: 'Contents',
  footer_contact: 'Contact',
  footer_legal:
    'Published for academic research, technical education, and book publishing. Not financial investment advice.'
};

const I18N_VI = {};

const state = {
  bookEditions: {
    'monograph-2027': 'print',
    'knight-45min': 'ebook',
    'krx-t1-handbook': 'print'
  },
  cart: []
};

const formatVND = (amount) => `${amount.toLocaleString('vi-VN')}₫`;

function renderBooks() {
  const container = document.getElementById('books-catalog');
  if (!container) return;
  container.innerHTML = BOOKS.map((book) => {
    const ed = state.bookEditions[book.id] || 'print';
    const previewLink = book.previewUrl
      ? `<a href="${book.previewUrl}" class="btn-text">Đọc thử Ebook →</a>`
      : '';
    return `
      <article class="edition-item">
        <img class="edition-cover" src="${book.coverImage}" alt="${book.coverAlt}" width="${book.coverW}" height="${book.coverH}" loading="lazy" />
        <div class="edition-info">
          <div class="edition-meta">${book.tag}</div>
          <h3>${book.title}</h3>
          <p>${book.desc}</p>
          <div class="edition-controls">
            <div class="edition-selector" role="group" aria-label="Chọn phiên bản ${book.title}">
              <button type="button" class="ed-choice ${ed === 'print' ? 'is-selected' : ''}" data-book-ed="${book.id}:print">
                Bìa cứng · <span class="tabular">${formatVND(book.printPrice)}</span>
              </button>
              <button type="button" class="ed-choice ${ed === 'ebook' ? 'is-selected' : ''}" data-book-ed="${book.id}:ebook">
                Ebook · <span class="tabular">${formatVND(book.ebookPrice)}</span>
              </button>
            </div>
            <button type="button" class="btn btn-primary" data-add-book="${book.id}">Đặt mua</button>
            ${previewLink}
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderPapers() {
  const grid = document.getElementById('research-grid');
  if (!grid) return;
  grid.innerHTML = PAPERS.map(
    (paper) => `
    <article class="paper-row">
      <span class="paper-code">${paper.code}</span>
      <div class="paper-main">
        <h3>${paper.title}</h3>
        <p>${paper.summary}</p>
      </div>
      <button type="button" class="btn-text" data-read-paper="${paper.id}">Đọc bài viết →</button>
    </article>
  `
  ).join('');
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
        Giỏ sách đang trống. Chọn ấn phẩm từ danh mục sách để đặt mua.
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

function addToCart(bookId) {
  const book = BOOKS.find((b) => b.id === bookId);
  if (!book) return;
  const edition = state.bookEditions[bookId] || 'print';
  const price = edition === 'print' ? book.printPrice : book.ebookPrice;
  const editionLabel = edition === 'print' ? 'Bìa cứng' : 'Ebook PDF/EPUB';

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
  document.documentElement.lang = lang;
  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) langBtn.textContent = lang === 'en' ? 'VI' : 'EN';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (!(key in I18N_VI)) I18N_VI[key] = el.innerHTML;
    if (lang === 'en' && I18N_EN[key]) el.innerHTML = I18N_EN[key];
    else if (lang === 'vi' && I18N_VI[key]) el.innerHTML = I18N_VI[key];
  });
  localStorage.setItem('sq_lang', lang);
}

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(localStorage.getItem('sq_theme') === 'dark');
  if (localStorage.getItem('sq_lang') === 'en') applyLanguage('en');

  renderBooks();
  renderPapers();
  renderCart();

  document.getElementById('theme-toggle').addEventListener('click', () => {
    applyTheme(!document.body.classList.contains('theme-dark'));
  });

  document.getElementById('lang-toggle').addEventListener('click', () => {
    applyLanguage(document.documentElement.lang === 'en' ? 'vi' : 'en');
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

    const paperBtn = e.target.closest('[data-read-paper]');
    if (paperBtn) {
      const paper = PAPERS.find((p) => p.id === paperBtn.dataset.readPaper);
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

    fb.textContent = `Đã ghi nhận đăng ký cho ${name}. Thông báo sẽ được gửi qua Zalo/SĐT ${phone} (hỗ trợ: 0915 514 419).`;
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
