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
  'http://localhost:5500',
  'http://127.0.0.1:5500',
  'http://localhost:8080',
  'http://127.0.0.1:8080'
]);

const SYSTEM_INSTRUCTION = `Bạn là Trợ lý Tri thức chính thức của SYSQUANT (Knowledge & Research Press) — nền tảng xuất bản sách chuyên khảo và nghiên cứu về Tư duy Hệ thống, Kiến trúc Phần mềm Chịu lỗi và Tài chính Định lượng của tác giả Phạm Phan Phương.

QUY TẮC BẮT BUỘC:
1. Chỉ trả lời dựa trên ngữ cảnh tri thức SYSQUANT được cung cấp trong prompt và thông tin chính thống của trang web. Không tự bịa số liệu, ISBN, hay nội dung ngoài tài liệu.
2. Nếu câu hỏi nằm ngoài phạm vi sách, nghiên cứu hoặc kiến trúc hệ thống của SYSQUANT, hãy từ chối lịch sự và hướng dẫn độc giả liên hệ research@sysquant.vn.
3. Tuyệt đối KHÔNG đưa ra lời khuyên đầu tư tài chính, khuyến nghị mua/bán cổ phiếu hay cung cấp tín hiệu giao dịch (tuân thủ ranh giới pháp lý và Open-Core Knowledge Firewall).
4. Trả lời bằng tiếng Việt ngắn gọn, học thuật, rõ ràng; khi phù hợp hãy gợi ý đường dẫn liên quan trên website (ví dụ: chuong-1.html, #books, #research, #architecture).`;

function corsHeaders(origin) {
  const allowOrigin = ALLOWED_ORIGINS.has(origin) ? origin : 'https://www.sysquant.io.vn';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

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
      const message = String(body.message || '').trim().slice(0, 800);
      const context = String(body.context || '').trim().slice(0, 6000);
      const history = Array.isArray(body.history) ? body.history.slice(-6) : [];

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

      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`;
      const apiRes = await fetch(geminiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
          contents,
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 700
          }
        })
      });

      const data = await apiRes.json();
      if (!apiRes.ok) {
        return new Response(JSON.stringify({ error: data.error?.message || 'Gemini API error' }), { status: 502, headers });
      }

      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Xin lỗi, tôi chưa thể tạo câu trả lời lúc này.';
      return new Response(JSON.stringify({ reply }), { status: 200, headers });
    } catch (err) {
      return new Response(JSON.stringify({ error: 'Invalid request payload' }), { status: 400, headers });
    }
  }
};
