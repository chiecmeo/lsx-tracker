module.exports = async (req, res) => {
  const TARGET_API = 'https://eventista-platform-api.1vote.vn/v2/tenants/nIm2rm/candidates';

  try {
    const response = await fetch(TARGET_API, {
      method: 'GET',
      headers: {
        'accept': 'application/json',
        'x-accept-language': 'vi',
        'referer': 'https://lansongxanh.1vote.vn/',
        'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: 'Không thể lấy dữ liệu từ 1Vote' });
    }

    const data = await response.json();

    // Cache 15 giây trên máy chủ Vercel để nhiều người xem cùng lúc không bị chặn
    res.setHeader('Cache-Control', 's-maxage=15, stale-while-revalidate=30');
    res.setHeader('Access-Control-Allow-Origin', '*');
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
