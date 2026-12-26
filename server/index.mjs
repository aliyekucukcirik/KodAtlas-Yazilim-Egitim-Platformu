import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  seedIfEmpty,
  getAllCategories,
  getConcepts,
  getConceptDetail,
  createConcept,
  updateConcept,
  deleteConcept,
  getLearningPaths,
  getKnowledgeGraph,
  getUserProgress,
  toggleUserProgress,
  getUserBookmarks,
  toggleUserBookmark,
  getUserNote,
  saveUserNote,
  getRandomQuizQuestions,
  checkQuizAnswer,
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  recordGameScore,
  getLeaderboard,
  getMatchGamePairs,
  getTrueFalseQuestions,
  getStats,
} from './db.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3001;

// Initialize and seed SQLite database
seedIfEmpty();

const app = express();
app.use(cors());
app.use(express.json({ limit: '2mb' }));

// Request logger middleware
app.use((req, _res, next) => {
  if (req.path.startsWith('/api')) {
    console.log(`[API] ${req.method} ${req.originalUrl}`);
  }
  next();
});

// 1. Health & Stats
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), ...getStats() });
});

app.get('/api/stats', (_req, res) => {
  res.json(getStats());
});

// 2. Categories
app.get('/api/categories', (_req, res) => {
  res.json({ data: getAllCategories() });
});

// 3. Concepts (List + Search + Filter + Sort)
app.get('/api/concepts', (req, res) => {
  const { q = '', category = '', level = '', sort = 'order' } = req.query;
  const data = getConcepts({
    q: String(q),
    category: String(category),
    level: String(level),
    sort: String(sort),
  });
  res.json({ total: data.length, data });
});

// 4. Single Concept Detail + Related + Prev/Next
app.get('/api/concepts/:id', (req, res) => {
  const detail = getConceptDetail(req.params.id);
  if (!detail) {
    return res.status(404).json({ error: 'Kavram bulunamadı.' });
  }
  res.json(detail);
});

// 5. Create New Concept (POST)
app.post('/api/concepts', (req, res) => {
  const { title, category, summary, whatIsIt, whyUsed, howItWorks } = req.body || {};
  if (!title || !category || !summary || !whatIsIt || !whyUsed || !howItWorks) {
    return res.status(400).json({
      error: 'Zorunlu alanlar eksik: title, category, summary, whatIsIt, whyUsed, howItWorks gereklidir.',
    });
  }
  try {
    const created = createConcept(req.body);
    res.status(201).json({ message: 'Kavram veritabanına eklendi.', data: created });
  } catch (err) {
    res.status(500).json({ error: 'Kavram eklenirken hata oluştu.', detail: String(err) });
  }
});

// 6. Update Concept (PUT)
app.put('/api/concepts/:id', (req, res) => {
  const updated = updateConcept(req.params.id, req.body || {});
  if (!updated) {
    return res.status(404).json({ error: 'Güncellenecek kavram bulunamadı.' });
  }
  res.json({ message: 'Kavram güncellendi.', data: updated });
});

// 7. Delete Concept (DELETE)
app.delete('/api/concepts/:id', (req, res) => {
  const ok = deleteConcept(req.params.id);
  if (!ok) {
    return res.status(404).json({ error: 'Silinecek kavram bulunamadı.' });
  }
  res.json({ message: 'Kavram veritabanından silindi.', id: req.params.id });
});

// 8. Learning Paths
app.get('/api/paths', (_req, res) => {
  res.json({ data: getLearningPaths() });
});

// 9. Knowledge Graph
app.get('/api/graph', (_req, res) => {
  res.json(getKnowledgeGraph());
});

// 10. User Progress (Persistent in SQLite)
app.get('/api/progress/:userId', (req, res) => {
  const completedIds = getUserProgress(req.params.userId);
  res.json({ userId: req.params.userId, completedIds });
});

app.post('/api/progress/:userId/toggle', (req, res) => {
  const { conceptId } = req.body || {};
  if (!conceptId) {
    return res.status(400).json({ error: 'conceptId gereklidir.' });
  }
  const completedIds = toggleUserProgress(req.params.userId, conceptId);
  res.json({ userId: req.params.userId, completedIds });
});

// 11. Bookmarks (Favoriler)
app.get('/api/bookmarks/:userId', (req, res) => {
  res.json({ userId: req.params.userId, bookmarkedIds: getUserBookmarks(req.params.userId) });
});

app.post('/api/bookmarks/:userId/toggle', (req, res) => {
  const { conceptId } = req.body || {};
  if (!conceptId) return res.status(400).json({ error: 'conceptId gereklidir.' });
  res.json({ userId: req.params.userId, bookmarkedIds: toggleUserBookmark(req.params.userId, conceptId) });
});

// 12. Personal Study Notes (Kişisel Ders Notları)
app.get('/api/notes/:userId/:conceptId', (req, res) => {
  res.json(getUserNote(req.params.userId, req.params.conceptId));
});

app.put('/api/notes/:userId/:conceptId', (req, res) => {
  const { content = '' } = req.body || {};
  res.json(saveUserNote(req.params.userId, req.params.conceptId, String(content)));
});

// 13. Quiz Arena (Random Questions) + Server-Side Validation
app.get('/api/quiz/random', (req, res) => {
  const { count = 10, category = 'all' } = req.query;
  const questions = getRandomQuizQuestions({ count: Number(count) || 10, category: String(category) });
  res.json({ total: questions.length, data: questions });
});

app.post('/api/quiz/check', (req, res) => {
  const { conceptId, selectedIndex, userId = 'default' } = req.body || {};
  if (!conceptId || selectedIndex === undefined) {
    return res.status(400).json({ error: 'conceptId ve selectedIndex gereklidir.' });
  }
  const result = checkQuizAnswer(conceptId, selectedIndex, userId);
  if (!result) {
    return res.status(404).json({ error: 'Kavram bulunamadı.' });
  }
  res.json(result);
});

// 14. Auth (Register & Login) + User Profile + Leaderboard
app.post('/api/auth/register', (req, res) => {
  try {
    const profile = registerUser(req.body || {});
    res.status(201).json({ message: 'Kayıt başarılı!', user: profile });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : 'Kayıt başarısız.' });
  }
});

app.post('/api/auth/login', (req, res) => {
  try {
    const profile = loginUser(req.body || {});
    res.json({ message: 'Giriş başarılı!', user: profile });
  } catch (err) {
    res.status(401).json({ error: err instanceof Error ? err.message : 'Giriş başarısız.' });
  }
});

app.get('/api/profile/:userId', (req, res) => {
  res.json(getUserProfile(req.params.userId));
});

app.put('/api/profile/:userId', (req, res) => {
  const updated = updateUserProfile(req.params.userId, req.body || {});
  if (!updated) return res.status(404).json({ error: 'Kullanıcı bulunamadı.' });
  res.json(updated);
});

app.get('/api/leaderboard', (_req, res) => {
  res.json({ data: getLeaderboard() });
});

// 15. Learning Games Endpoints (Match, True/False, Score)
app.get('/api/games/match', (req, res) => {
  const count = Number(req.query.count) || 6;
  res.json({ data: getMatchGamePairs(count) });
});

app.get('/api/games/truefalse', (req, res) => {
  const count = Number(req.query.count) || 12;
  res.json({ data: getTrueFalseQuestions(count) });
});

app.post('/api/games/score', (req, res) => {
  const { userId = 'default', gameType, score, xpEarned } = req.body || {};
  const profile = recordGameScore({ userId, gameType, score, xpEarned });
  res.status(201).json({ message: 'Skor ve XP kaydedildi!', user: profile });
});

// 12. Interactive API Docs Endpoint
app.get('/api/docs', (_req, res) => {
  const stats = getStats();
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!doctype html>
  <html lang="tr">
  <head>
    <meta charset="utf-8" />
    <title>KodAtlas REST API Dokümantasyonu</title>
    <style>
      body { font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0; max-width: 900px; margin: 40px auto; padding: 0 20px; line-height: 1.6; }
      h1 { color: #818cf8; }
      .badge { display: inline-block; padding: 2px 8px; border-radius: 6px; font-weight: 700; font-size: 12px; margin-right: 8px; font-family: monospace; }
      .GET { background: #065f46; color: #6ee7b7; }
      .POST { background: #1e40af; color: #93c5fd; }
      .PUT { background: #92400e; color: #fcd34d; }
      .DELETE { background: #991b1b; color: #fca5a5; }
      .card { background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 14px 18px; margin-bottom: 12px; }
      a { color: #38bdf8; }
      code { font-family: monospace; color: #f8fafc; }
    </style>
  </head>
  <body>
    <h1>KodAtlas REST API v1.0</h1>
    <p>Veritabanı: <strong>${stats.database}</strong> • Toplam Kavram: <strong>${stats.totalConcepts}</strong> • Kategori: <strong>${stats.totalCategories}</strong></p>
    <div class="card"><span class="badge GET">GET</span> <a href="/api/health"><code>/api/health</code></a> — Sunucu ve SQLite sağlık durumu</div>
    <div class="card"><span class="badge GET">GET</span> <a href="/api/categories"><code>/api/categories</code></a> — 9 kategori ve canlı kavram sayıları</div>
    <div class="card"><span class="badge GET">GET</span> <a href="/api/concepts?sort=az"><code>/api/concepts?q=&category=&level=&sort=order|az</code></a> — Dinamik arama, filtreleme ve sıralama</div>
    <div class="card"><span class="badge GET">GET</span> <a href="/api/concepts/api-rest-api"><code>/api/concepts/:id</code></a> — Tek kavram detayı, ilişkili kavramlar ve önceki/sonraki navigasyon</div>
    <div class="card"><span class="badge POST">POST</span> <code>/api/concepts</code> — Veritabanına yeni kavram ekleme</div>
    <div class="card"><span class="badge PUT">PUT</span> <code>/api/concepts/:id</code> — Mevcut kavramı güncelleme</div>
    <div class="card"><span class="badge DELETE">DELETE</span> <code>/api/concepts/:id</code> — Kavram silme</div>
    <div class="card"><span class="badge GET">GET</span> <a href="/api/paths"><code>/api/paths</code></a> — Başlangıç / Orta / İleri öğrenme yolları</div>
    <div class="card"><span class="badge GET">GET</span> <a href="/api/graph"><code>/api/graph</code></a> — İnteraktif kavram ilişki haritası (nodes & edges)</div>
    <div class="card"><span class="badge GET">GET</span> <a href="/api/progress/default"><code>/api/progress/:userId</code></a> — Kullanıcının tamamladığı kavramlar</div>
    <div class="card"><span class="badge POST">POST</span> <code>/api/progress/:userId/toggle</code> — Kavram ilerleme durumunu SQLite'ta güncelle</div>
    <div class="card"><span class="badge POST">POST</span> <code>/api/quiz/check</code> — Mini quiz cevabını sunucu tarafında doğrula</div>
  </body>
  </html>`);
});

// Serve built frontend in production (npm start)
const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`\n🚀 KodAtlas REST API & SQLite Sunucusu çalışıyor: http://localhost:${PORT}`);
  console.log(`📘 API Dokümantasyonu: http://localhost:${PORT}/api/docs\n`);
});
