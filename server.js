import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// GET /api/announcements?pageIndex=1&pageUnit=20
app.get('/api/announcements', async (req, res) => {
  const pageIndex = Math.max(1, parseInt(req.query.pageIndex) || 1);
  const pageUnit  = Math.min(100, Math.max(1, parseInt(req.query.pageUnit) || 20));
  const apiKey    = process.env.BIZINFO_API_KEY;

  if (!apiKey) return res.status(500).json({ message: '기업마당 API 호출 실패' });

  const url = `https://www.bizinfo.go.kr/uss/rss/bizinfoApi.do`
    + `?crtfcKey=${apiKey}&dataType=json&pageUnit=${pageUnit}&pageIndex=${pageIndex}`;

  try {
    const upstream = await fetch(url);
    if (!upstream.ok) throw new Error(`HTTP ${upstream.status}`);
    const json  = await upstream.json();
    // 기업마당 API는 인증 실패 시 HTTP 200 + { reqErr: "..." } 로 응답함
    if (json.reqErr) throw new Error(`API 인증 오류: ${json.reqErr}`);
    // 실제 응답: { "jsonArray": [...] }  — 스펙 명세와 달리 배열이 직접 들어옴
    const raw   = json?.jsonArray;
    const items = Array.isArray(raw) ? raw : (Array.isArray(raw?.item) ? raw.item : []);
    const totalCount = items.length > 0 ? (parseInt(items[0].totCnt) || 0) : 0;
    res.json({ totalCount, pageIndex, pageUnit, items });
  } catch (err) {
    console.error('[기업마당 공고 조회 오류]', err.message);
    res.status(500).json({ message: '기업마당 API 호출 실패' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
