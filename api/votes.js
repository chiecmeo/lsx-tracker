module.exports = async (req, res) => {
  const TARGET_API = 'https://eventista-platform-api.1vote.vn/v2/tenants/nIm2rm/candidates';
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(TARGET_API, {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'accept': 'application/json',
        'x-accept-language': 'vi',
        'referer': 'https://lansongxanh.1vote.vn/',
        'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (!response.ok) {
      res.setHeader('Cache-Control', 'no-store');
      return res.status(response.status).json({ error: 'Không thể lấy dữ liệu từ 1Vote' });
    }

    const data = await response.json();

    // Trình duyệt cache 20s (giảm tải khi bấm F5 liên tục)
    // CDN Vercel cache 45s, dùng tạm bản cũ 60s khi làm mới ngầm và 120s nếu nguồn lỗi
    res.setHeader('Cache-Control', 'public, max-age=20');
    res.setHeader('Vercel-CDN-Cache-Control', 'public, s-maxage=45, stale-while-revalidate=60, stale-if-error=120');
    return res.status(200).json(data);
  } catch (error) {
    res.setHeader('Cache-Control', 'no-store');
    const msg = error.name === 'AbortError' ? 'Hết thời gian chờ phản hồi từ 1Vote' : error.message;
    return res.status(502).json({ error: msg });
  } finally {
    clearTimeout(timeoutId);
  }
};
