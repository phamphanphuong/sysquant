/* ==========================================================================
   SYSQUANT — AI Knowledge Assistant Widget (Mobile-First)
   ========================================================================== */

(() => {
  // Điền URL Cloudflare Worker của bạn sau khi triển khai (xem worker/README_CHAT.md)
  const WORKER_URL = 'https://sysquant-chatbot.oscarpham656.workers.dev/';

  let knowledgeBase = [];
  const chatHistory = [];

  const FALLBACK_KB = [
    {
      title: 'Giới thiệu SYSQUANT & Sách Kiến trúc Hệ thống Giao dịch',
      url: 'index.html#author',
      keywords: ['sysquant', 'tác giả', 'phạm phan phương', 'là gì', 'giới thiệu', 'kiến trúc hệ thống giao dịch'],
      content: 'Kiến trúc Hệ thống Giao dịch (tác giả Phạm Phan Phương, thương hiệu SYSQUANT) gồm 4 Phần, 12 Chương, 50 sơ đồ kỹ thuật chuẩn Swiss Engineering Monograph và 3 Phụ lục (B, C, D), mốc dữ liệu tháng 12/2026.'
    },
    {
      title: 'Tủ sách Chuyên khảo & Ấn phẩm đồng hành',
      url: 'index.html#editions',
      keywords: ['sách', 'mua sách', 'giá', 'bìa cứng', 'ebook', 'đặt mua', 'thâm nho', '100 truyện'],
      content: 'Ấn bản chính thức Kiến trúc Hệ thống Giao dịch (12 chương, 50 sơ đồ): Bìa cứng 480.000₫, Ebook 240.000₫. Ấn phẩm phụ: 100 Truyện Thâm Nho (100 ngụ ngôn triết lý 3 lớp, góc nhìn người làm hệ thống — đăng ký nhận bản đọc thử 10 truyện tại trang chủ).'
    },
    {
      title: 'Chương 1: Tư duy Hệ thống và 12 Điểm đòn bẩy',
      url: 'chuong-1.html',
      keywords: ['chương 1', '12 điểm đòn bẩy', 'meadows', 'kho dự trữ', 'dòng chảy', 'độ trễ', 'cld'],
      content: 'Chương 1 trình bày Động lực học Hệ thống (Kho–Dòng–Độ trễ), Vòng phản hồi âm/dương (CLD) và Thang đo 12 Điểm đòn bẩy của Donella Meadows.'
    },
    {
      title: 'Hành trình 1 lệnh mua 100 cổ phiếu HOSE & 7 Cổng nghiệm thu',
      url: 'index.html#pipeline',
      keywords: ['kiến trúc', 'oms', 'ems', 'risk', 'kill switch', 'hose', 't+2', '7 cổng'],
      content: 'Lệnh đi qua 5 trạm: Dữ liệu & Tín hiệu → Kiểm soát rủi ro (Fail-Closed) → OMS/EMS → Khớp lệnh trên sàn (bước giá 10/50/100đ, biên độ ±7%, lô chẵn 100 cp) → Thanh toán T+2 (chậm nhất 13h00, phái sinh VN30F T+0) & Đối soát.'
    }
  ];

  async function loadKnowledge() {
    if (knowledgeBase.length > 0) return knowledgeBase;
    try {
      const res = await fetch('assets/knowledge.json');
      if (res.ok) knowledgeBase = await res.json();
    } catch (_) {
      knowledgeBase = FALLBACK_KB;
    }
    if (knowledgeBase.length === 0) knowledgeBase = FALLBACK_KB;
    return knowledgeBase;
  }

  function retrieveContext(query, items) {
    const q = query.toLowerCase();
    const tokens = q.split(/\s+/).filter((w) => w.length > 1);
    const scored = items.map((item) => {
      const hay = `${item.title} ${item.keywords.join(' ')} ${item.content}`.toLowerCase();
      let score = 0;
      for (const kw of item.keywords) {
        if (q.includes(kw.toLowerCase())) score += 4;
      }
      for (const t of tokens) {
        if (hay.includes(t)) score += 1;
      }
      return { item, score };
    });
    scored.sort((a, b) => b.score - a.score);
    const top = scored.filter((s) => s.score > 0).slice(0, 3).map((s) => s.item);
    return top.length > 0 ? top : items.slice(0, 2);
  }

  function buildWidget() {
    const wrapper = document.createElement('div');
    wrapper.className = 'sq-chat-root';
    wrapper.innerHTML = `
        <div class="sq-peek" id="sq-peek" hidden>
        <span>Hỏi AI về nội dung sách</span>
        <button type="button" class="sq-peek-close" id="sq-peek-close" aria-label="Ẩn gợi ý">×</button>
      </div>

      <button type="button" class="sq-chat-launcher" id="sq-chat-toggle" aria-expanded="false" aria-controls="sq-chat-panel" aria-label="Mở Trợ lý AI SYSQUANT" title="Hỏi đáp AI về SYSQUANT">
        <svg class="sq-launcher-icon sq-icon-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 2v2" />
          <circle cx="12" cy="2" r="0.6" fill="currentColor" />
          <path d="M5 13v-2a7 7 0 0 1 14 0v2" />
          <rect x="3" y="11" width="2.5" height="5" rx="1" />
          <rect x="18.5" y="11" width="2.5" height="5" rx="1" />
          <rect x="6.5" y="7" width="11" height="10" rx="2.5" />
          <circle cx="9.8" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="14.2" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
          <path d="M10 14.5h4" />
          <path d="M19.5 16v1.5a2.5 2.5 0 0 1-2.5 2.5h-3" />
        </svg>
        <svg class="sq-launcher-icon sq-icon-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" hidden>
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>

      <section class="sq-chat-panel" id="sq-chat-panel" role="dialog" aria-label="Trợ lý Tri thức SYSQUANT" hidden>
        <header class="sq-chat-header">
          <div>
            <strong>Trợ lý Tri thức SYSQUANT</strong>
            <span>Hỏi đáp về sách, Chương 1 &amp; kiến trúc</span>
          </div>
          <button type="button" class="sq-chat-close" id="sq-chat-close" aria-label="Đóng cửa sổ chat">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div class="sq-chat-messages" id="sq-chat-messages" aria-live="polite">
          <div class="sq-msg sq-msg-bot">
            <p>Xin chào. Tôi hỗ trợ tra cứu nội dung sách <strong>Kiến trúc Hệ thống Giao dịch</strong> (12 chương, 50 sơ đồ), 7 Cổng nghiệm thu và các chuyên đề kỹ thuật. Bạn muốn tìm hiểu phần nào?</p>
            <div class="sq-quick-prompts">
              <button type="button" class="sq-prompt-chip" data-sq-prompt="1 lệnh mua 100 cổ phiếu HOSE đi qua 5 trạm nào?">5 trạm lệnh HOSE</button>
              <button type="button" class="sq-prompt-chip" data-sq-prompt="7 Cổng nghiệm thu trước khi chạy tiền thật là gì?">7 Cổng nghiệm thu</button>
              <button type="button" class="sq-prompt-chip" data-sq-prompt="Sách Kiến trúc Hệ thống Giao dịch có giá bao nhiêu?">Giá sách</button>
            </div>
          </div>
        </div>

        <form class="sq-chat-form" id="sq-chat-form">
          <label class="sr-only" for="sq-chat-input">Nhập câu hỏi của bạn</label>
          <input id="sq-chat-input" class="sq-chat-input" type="text" placeholder="Đặt câu hỏi về sách, KRX, OMS/EMS..." maxlength="500" autocomplete="off" required />
          <button type="submit" class="sq-chat-send" id="sq-chat-send" aria-label="Gửi câu hỏi">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>
      </section>
    `;
    document.body.appendChild(wrapper);
  }

  function appendMessage(role, html) {
    const list = document.getElementById('sq-chat-messages');
    const div = document.createElement('div');
    div.className = `sq-msg ${role === 'user' ? 'sq-msg-user' : 'sq-msg-bot'}`;
    div.innerHTML = html;
    list.appendChild(div);
    list.scrollTop = list.scrollHeight;
    return div;
  }

  function formatReplyText(text) {
    const escaped = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      // Tách heading Markdown nếu AI viết dính liền sau dấu câu
      .replace(/([^\n])\s*(#{1,4}\s+)/g, '$1\n$2');

    const lines = escaped.split(/\r?\n/);
    const html = [];
    let inList = false;

    const inlineFmt = (s) =>
      s
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*([^*\n]+?)\*/g, '<em>$1</em>')
        .replace(/`([^`\n]+?)`/g, '<code>$1</code>');

    for (const raw of lines) {
      const line = raw.trim();
      if (!line) {
        if (inList) {
          html.push('</ul>');
          inList = false;
        }
        continue;
      }

      const hMatch = line.match(/^#{1,4}\s+(.+)$/);
      if (hMatch) {
        if (inList) {
          html.push('</ul>');
          inList = false;
        }
        html.push(`<h4>${inlineFmt(hMatch[1])}</h4>`);
        continue;
      }

      const liMatch = line.match(/^[-*•]\s+(.+)$/);
      if (liMatch) {
        if (!inList) {
          html.push('<ul>');
          inList = true;
        }
        html.push(`<li>${inlineFmt(liMatch[1])}</li>`);
        continue;
      }

      if (inList) {
        html.push('</ul>');
        inList = false;
      }
      html.push(`<p>${inlineFmt(line)}</p>`);
    }

    if (inList) html.push('</ul>');
    return html.join('');
  }

  async function handleAsk(question) {
    const input = document.getElementById('sq-chat-input');
    const sendBtn = document.getElementById('sq-chat-send');
    const q = question.trim();
    if (!q) return;

    appendMessage('user', `<p>${formatReplyText(q)}</p>`);
    input.value = '';
    sendBtn.disabled = true;

    const loadingEl = appendMessage(
      'bot',
      `<div class="sq-typing-wrap" role="status" aria-label="Đang trả lời">
        <span class="sq-typing-dots" aria-hidden="true"><span></span><span></span><span></span></span>
      </div>`
    );

    const kb = await loadKnowledge();
    const matched = retrieveContext(q, kb);
    const contextText = matched.map((m) => `[${m.title} | ${m.url}]\n${m.content}`).join('\n\n');

    if (!WORKER_URL) {
      const best = matched[0];
      loadingEl.innerHTML = best
        ? `<p><strong>${best.title}:</strong> ${best.content}</p><p style="margin-top:8px;font-size:0.8rem;"><a href="${best.url}" style="color:var(--cobalt);font-weight:600;">Xem chi tiết tại đây →</a></p>`
        : '<p>Tôi chưa tìm thấy nội dung khớp trực tiếp với câu hỏi này. Bạn có thể đọc <a href="chuong-1.html" style="color:var(--cobalt);font-weight:600;">Chương 1</a>, xem <a href="index.html#editions" style="color:var(--cobalt);font-weight:600;">Ấn phẩm</a> hoặc liên hệ số điện thoại <code>0915514419</code> để được hỗ trợ.</p>';
      sendBtn.disabled = false;
      return;
    }

    try {
      const res = await fetch(WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(22000),
        body: JSON.stringify({ message: q, context: contextText, history: chatHistory })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'AI_UNAVAILABLE');

      chatHistory.push({ role: 'user', text: q }, { role: 'model', text: data.reply });
      if (chatHistory.length > 8) chatHistory.splice(0, 2);

      const linksHtml = matched
        .slice(0, 2)
        .map((m) => `<a href="${m.url}" style="color:var(--cobalt);font-weight:600;">${m.title}</a>`)
        .join(' · ');

      loadingEl.innerHTML = `${formatReplyText(data.reply)}<p class="sq-msg-sources">Nguồn: ${linksHtml}</p>`;
    } catch (err) {
      loadingEl.innerHTML = `
        <div class="sq-ai-offline" role="status" aria-label="Không kết nối được AI">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 2v2" />
            <rect x="5" y="7" width="14" height="11" rx="2" />
            <path d="M9 12l2 2m0-2l-2 2M15 12h.01" />
            <path d="M2 2l20 20" />
          </svg>
          <span>Không gọi được AI lúc này. Vui lòng thử lại sau.</span>
        </div>
      `;
    } finally {
      sendBtn.disabled = false;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildWidget();
    const toggle = document.getElementById('sq-chat-toggle');
    const panel = document.getElementById('sq-chat-panel');
    const closeBtn = document.getElementById('sq-chat-close');
    const form = document.getElementById('sq-chat-form');
    const peek = document.getElementById('sq-peek');
    const peekClose = document.getElementById('sq-peek-close');

    function setOpen(open) {
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.querySelector('.sq-icon-open').hidden = open;
      toggle.querySelector('.sq-icon-close').hidden = !open;
      if (open && peek) peek.hidden = true;
      if (open) document.getElementById('sq-chat-input').focus();
    }

    if (peek && !sessionStorage.getItem('sq_peek_dismissed')) {
      setTimeout(() => {
        if (panel.hidden) peek.hidden = false;
      }, 3500);
    }

    if (peekClose) {
      peekClose.addEventListener('click', (e) => {
        e.stopPropagation();
        peek.hidden = true;
        sessionStorage.setItem('sq_peek_dismissed', '1');
      });
    }

    if (peek) {
      peek.addEventListener('click', () => setOpen(true));
    }

    toggle.addEventListener('click', () => setOpen(panel.hidden));
    closeBtn.addEventListener('click', () => setOpen(false));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      handleAsk(document.getElementById('sq-chat-input').value);
    });

    panel.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-sq-prompt]');
      if (chip) handleAsk(chip.dataset.sqPrompt);
    });
  });
})();
