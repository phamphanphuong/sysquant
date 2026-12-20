/**
 * SYSQUANT AI Assistant — Cloudflare Worker (Gemini API Proxy)
 * Deploy on Cloudflare Workers (Free tier: 100,000 requests/day)
 * Environment Secret required: GEMINI_API_KEY
 */

const ALLOWED_ORIGINS = new Set([
  'https://www.sysquant.io.vn',
  'https://sysquant.io.vn',
  'http://www.sysquant.io.vn',
  'http://sysquant.io.vn',
  'https://phamphanphuong.github.io'
]);

function corsHeaders(origin) {
  const isLocal = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  const allowOrigin = (ALLOWED_ORIGINS.has(origin) || isLocal) ? origin : 'https://www.sysquant.io.vn';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

const SYSTEM_INSTRUCTION = `Bạn là Trợ lý Học thuật & Tri thức của SYSQUANT — nền tảng xuất bản sách chuyên khảo "Kiến trúc Hệ thống Giao dịch" (12 chương, 50 sơ đồ, 3 phụ lục B/C/D, mốc dữ liệu tháng 12/2026) của tác giả Phạm Phan Phương.

NGUYÊN TẮC TRẢ LỜI:
1. Ưu tiên khai thác sâu NGỮ CẢNH TRI THỨC SYSQUANT được cung cấp để giải thích thấu đáo, có cấu trúc (khái niệm, cơ chế và ví dụ trong sách).
2. Với các câu hỏi về khoa học hệ thống, kỹ thuật phần mềm (Ports & Adapters, OMS/EMS, Event Store, Fixed-Point, Circuit Breaker) hoặc vi cấu trúc thị trường Việt Nam (bước giá 3 vùng HOSE 10/50/100đ, biên độ ±7%/±10%/±15%, lô chẵn 100 cp, thanh toán T+2 chậm nhất 13h00, phái sinh VN30F T+0), hãy giải thích dễ hiểu và nhất quán với bản thảo mới nhất.
3. Không tự bịa thông tin riêng tư của tác giả, mã ISBN chưa công bố, hoặc số liệu ngoài ngữ cảnh. Nếu câu hỏi hoàn toàn ngoài lĩnh vực hệ thống, phần mềm và tài chính định lượng, hãy từ chối lịch sự và gợi ý liên hệ 0915 514 419.
4. Tuân thủ nghiêm ngặt kỷ luật "4 Không – 4 Có": tuyệt đối KHÔNG khuyến nghị mua/bán mã chứng khoán, KHÔNG bán tín hiệu/copy-trade, KHÔNG hướng dẫn vượt OTP, KHÔNG cam kết lợi nhuận.
5. Trả lời bằng tiếng Việt mạch lạc, tự nhiên, đi thẳng vào trọng tâm.`;

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const headers = { ...corsHeaders(origin), 'Content-Type': 'application/json; charset=utf-8' };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers });
    }

    if (!env.GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: 'Server missing GEMINI_API_KEY secret' }), { status: 500, headers });
    }

    try {
      const body = await request.json();

      // Lead / pre-order capture endpoint (optional LEAD_WEBHOOK_URL secret -> Google Sheets / Slack / Telegram)
      if (body.type === 'lead') {
        const refId = `SQ-${Date.now().toString(36).toUpperCase()}`;
        const leadPayload = {
          refId,
          kind: String(body.kind || 'newsletter').slice(0, 32),
          name: String(body.name || '').trim().slice(0, 120),
          contact: String(body.contact || '').trim().slice(0, 120),
          items: Array.isArray(body.items) ? body.items.slice(0, 10) : [],
          total: Number(body.total || 0),
          createdAt: new Date().toISOString()
        };
        if (!leadPayload.contact) {
          return new Response(JSON.stringify({ ok: false, error: 'Missing contact' }), { status: 400, headers });
        }
        let forwarded = false;
        if (env.LEAD_WEBHOOK_URL) {
          try {
            const whRes = await fetch(env.LEAD_WEBHOOK_URL, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              signal: AbortSignal.timeout(5000),
              body: JSON.stringify(leadPayload)
            });
            forwarded = whRes.ok;
          } catch (_) {
            forwarded = false;
          }
        }
        return new Response(JSON.stringify({ ok: true, refId, forwarded }), { status: 200, headers });
      }

      const message = String(body.message || '').trim().slice(0, 800);
      const context = String(body.context || '').trim().slice(0, 12000);
      const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

      if (!message) {
        return new Response(JSON.stringify({ error: 'Empty message' }), { status: 400, headers });
      }

      const contents = [];
      for (const turn of history) {
        if (turn && (turn.role === 'user' || turn.role === 'model') && typeof turn.text === 'string') {
          contents.push({ role: turn.role, parts: [{ text: turn.text.slice(0, 800) }] });
        }
      }

      const userPrompt = context
        ? `NGỮ CẢNH TRI THỨC SYSQUANT:\n${context}\n\nCÂU HỎI CỦA ĐỘC GIẢ:\n${message}`
        : message;

      contents.push({ role: 'user', parts: [{ text: userPrompt }] });

      const models = [
        'gemini-3.5-flash-lite',
        'gemini-3.1-flash-lite-preview',
        'gemma-4-31b-it',
        'gemma-4-26b-it',
        'gemini-3.8-flash'
      ];
      let data = null;
      let ok = false;
      let usedModel = '';

      for (const model of models) {
        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`;
        const isGemma = model.startsWith('gemma-');
        const payloadContents = isGemma
          ? [
              {
                role: 'user',
                parts: [{ text: `${SYSTEM_INSTRUCTION}\n\n---\n${userPrompt}` }]
              }
            ]
          : contents;

        const requestBody = {
          contents: payloadContents,
          generationConfig: {
            temperature: 0.45,
            maxOutputTokens: 1100
          }
        };
        if (!isGemma) {
          requestBody.system_instruction = { parts: [{ text: SYSTEM_INSTRUCTION }] };
        }

        try {
          const apiRes = await fetch(geminiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: AbortSignal.timeout(5000),
            body: JSON.stringify(requestBody)
          });

          data = await apiRes.json();
          if (apiRes.ok) {
            ok = true;
            usedModel = model;
            break;
          }
          if (![429, 503, 404, 400].includes(apiRes.status)) {
            break;
          }
        } catch (_) {
          // Timeout 5s -> chuyển nhanh sang model tiếp theo
          continue;
        }
      }

      if (!ok) {
        return new Response(JSON.stringify({ error: 'AI_UNAVAILABLE', detail: data?.error?.message || 'All models unavailable' }), { status: 503, headers });
      }

      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Xin lỗi, tôi chưa thể tạo câu trả lời lúc này.';
      return new Response(JSON.stringify({ reply, model: usedModel }), { status: 200, headers });
    } catch (err) {
      return new Response(JSON.stringify({ error: 'Invalid request payload' }), { status: 400, headers });
    }
  }
};
