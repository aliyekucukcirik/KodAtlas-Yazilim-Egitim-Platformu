import { DatabaseSync } from 'node:sqlite';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'kodatlas.db');
const SEED_PATH = path.join(__dirname, 'seedData.json');

export const db = new DatabaseSync(DB_PATH);

// Enable foreign keys
db.exec('PRAGMA foreign_keys = ON;');

// Initialize normalized schema
db.exec(`
  CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    shortName TEXT NOT NULL,
    description TEXT NOT NULL,
    color TEXT NOT NULL,
    bgClass TEXT NOT NULL,
    textClass TEXT NOT NULL,
    borderClass TEXT NOT NULL,
    iconName TEXT NOT NULL,
    sortOrder INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS concepts (
    id TEXT PRIMARY KEY,
    sortOrder INTEGER NOT NULL,
    title TEXT NOT NULL,
    shortTitle TEXT NOT NULL,
    englishTerm TEXT,
    category TEXT NOT NULL,
    level TEXT NOT NULL,
    readTimeMinutes INTEGER NOT NULL DEFAULT 5,
    summary TEXT NOT NULL,
    whatIsIt TEXT NOT NULL,
    whyUsed TEXT NOT NULL,
    howItWorks TEXT NOT NULL,
    whereUsedJson TEXT NOT NULL DEFAULT '[]',
    realLifeAnalogy TEXT NOT NULL,
    projectExample TEXT NOT NULL,
    processStepsJson TEXT NOT NULL DEFAULT '[]',
    keyTakeawaysJson TEXT NOT NULL DEFAULT '[]',
    relatedIdsJson TEXT NOT NULL DEFAULT '[]',
    codeExampleJson TEXT,
    simulationId TEXT,
    quizJson TEXT NOT NULL,
    tagsJson TEXT NOT NULL DEFAULT '[]',
    isCustom INTEGER NOT NULL DEFAULT 0,
    createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category) REFERENCES categories(id)
  );

  CREATE INDEX IF NOT EXISTS idx_concepts_category ON concepts(category);
  CREATE INDEX IF NOT EXISTS idx_concepts_level ON concepts(level);
  CREATE INDEX IF NOT EXISTS idx_concepts_order ON concepts(sortOrder);

  CREATE TABLE IF NOT EXISTS learning_paths (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    subtitle TEXT NOT NULL,
    description TEXT NOT NULL,
    estimatedHours TEXT NOT NULL,
    badgeColor TEXT NOT NULL,
    conceptIdsJson TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS user_progress (
    userId TEXT NOT NULL,
    conceptId TEXT NOT NULL,
    completedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (userId, conceptId),
    FOREIGN KEY (conceptId) REFERENCES concepts(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS user_bookmarks (
    userId TEXT NOT NULL,
    conceptId TEXT NOT NULL,
    createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (userId, conceptId),
    FOREIGN KEY (conceptId) REFERENCES concepts(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS user_notes (
    userId TEXT NOT NULL,
    conceptId TEXT NOT NULL,
    content TEXT NOT NULL DEFAULT '',
    updatedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (userId, conceptId),
    FOREIGN KEY (conceptId) REFERENCES concepts(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    fullName TEXT NOT NULL,
    passwordHash TEXT NOT NULL,
    avatarColor TEXT NOT NULL DEFAULT '#4f46e5',
    bio TEXT NOT NULL DEFAULT 'Yazılım dünyasını keşfediyorum!',
    bonusXp INTEGER NOT NULL DEFAULT 0,
    createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS game_scores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId TEXT NOT NULL,
    gameType TEXT NOT NULL,
    score INTEGER NOT NULL,
    xpEarned INTEGER NOT NULL,
    playedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

function hashPassword(password) {
  const salt = 'kodatlas_salt_v1';
  return crypto.scryptSync(password, salt, 32).toString('hex');
}

function seedDefaultUsers() {
  const cnt = db.prepare('SELECT COUNT(*) as c FROM users').get().c;
  if (cnt > 0) return;
  const insertUser = db.prepare(`
    INSERT OR IGNORE INTO users (id, username, fullName, passwordHash, avatarColor, bio, bonusXp)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  insertUser.run('default', 'ogrenci', 'KodAtlas Öğrencisi', hashPassword('123456'), '#4f46e5', 'Full-Stack & Mobil Geliştirici Adayı', 150);
  insertUser.run('demo-elif', 'elif_dev', 'Elif Yılmaz', hashPassword('123456'), '#0ea5e9', 'Backend & Cloud meraklısı', 1450);
  insertUser.run('demo-mert', 'mert_ai', 'Mert Kaya', hashPassword('123456'), '#10b981', 'Yapay Zekâ ve Python tutkunu', 1120);
  insertUser.run('demo-zeynep', 'zeynep_ui', 'Zeynep Demir', hashPassword('123456'), '#ec4899', 'Flutter & React arayüz tasarımcısı', 890);
}
seedDefaultUsers();

function parseConceptRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    order: row.sortOrder,
    title: row.title,
    shortTitle: row.shortTitle,
    englishTerm: row.englishTerm || undefined,
    category: row.category,
    level: row.level,
    readTimeMinutes: row.readTimeMinutes,
    summary: row.summary,
    whatIsIt: row.whatIsIt,
    whyUsed: row.whyUsed,
    howItWorks: row.howItWorks,
    whereUsed: JSON.parse(row.whereUsedJson || '[]'),
    realLifeAnalogy: row.realLifeAnalogy,
    projectExample: row.projectExample,
    processSteps: JSON.parse(row.processStepsJson || '[]'),
    keyTakeaways: JSON.parse(row.keyTakeawaysJson || '[]'),
    relatedIds: JSON.parse(row.relatedIdsJson || '[]'),
    codeExample: row.codeExampleJson ? JSON.parse(row.codeExampleJson) : undefined,
    simulationId: row.simulationId || undefined,
    quiz: JSON.parse(row.quizJson),
    tags: JSON.parse(row.tagsJson || '[]'),
    isCustom: Boolean(row.isCustom),
  };
}

export function seedIfEmpty() {
  const countRow = db.prepare('SELECT COUNT(*) as cnt FROM concepts').get();
  if (countRow && countRow.cnt > 0) return;

  if (!fs.existsSync(SEED_PATH)) {
    throw new Error('server/seedData.json bulunamadı!');
  }

  const seed = JSON.parse(fs.readFileSync(SEED_PATH, 'utf8'));

  const insertCat = db.prepare(`
    INSERT OR IGNORE INTO categories
      (id, name, shortName, description, color, bgClass, textClass, borderClass, iconName, sortOrder)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  seed.categories.forEach((cat, idx) => {
    insertCat.run(
      cat.id,
      cat.name,
      cat.shortName,
      cat.description,
      cat.color,
      cat.bgClass,
      cat.textClass,
      cat.borderClass,
      cat.iconName,
      idx + 1
    );
  });

  const insertConcept = db.prepare(`
    INSERT OR IGNORE INTO concepts (
      id, sortOrder, title, shortTitle, englishTerm, category, level, readTimeMinutes,
      summary, whatIsIt, whyUsed, howItWorks, whereUsedJson, realLifeAnalogy, projectExample,
      processStepsJson, keyTakeawaysJson, relatedIdsJson, codeExampleJson, simulationId, quizJson, tagsJson, isCustom
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
  `);

  for (const c of seed.concepts) {
    insertConcept.run(
      c.id,
      c.order,
      c.title,
      c.shortTitle,
      c.englishTerm || null,
      c.category,
      c.level,
      c.readTimeMinutes || 5,
      c.summary,
      c.whatIsIt,
      c.whyUsed,
      c.howItWorks,
      JSON.stringify(c.whereUsed || []),
      c.realLifeAnalogy,
      c.projectExample,
      JSON.stringify(c.processSteps || []),
      JSON.stringify(c.keyTakeaways || []),
      JSON.stringify(c.relatedIds || []),
      c.codeExample ? JSON.stringify(c.codeExample) : null,
      c.simulationId || null,
      JSON.stringify(c.quiz),
      JSON.stringify(c.tags || [])
    );
  }

  const insertPath = db.prepare(`
    INSERT OR IGNORE INTO learning_paths
      (id, title, subtitle, description, estimatedHours, badgeColor, conceptIdsJson)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  for (const p of seed.learningPaths) {
    insertPath.run(
      p.id,
      p.title,
      p.subtitle,
      p.description,
      p.estimatedHours,
      p.badgeColor,
      JSON.stringify(p.conceptIds || [])
    );
  }

  console.log(`[SQLite] Veritabanı oluşturuldu ve ${seed.concepts.length} kavram yüklendi (${DB_PATH}).`);
}

export function getAllCategories() {
  const rows = db
    .prepare(`
      SELECT c.*, COUNT(k.id) as conceptCount
      FROM categories c
      LEFT JOIN concepts k ON k.category = c.id
      GROUP BY c.id
      ORDER BY c.sortOrder ASC
    `)
    .all();
  return rows;
}

export function getConcepts({ q = '', category = '', level = '', sort = 'order' } = {}) {
  const conditions = [];
  const params = [];

  if (category && category !== 'all') {
    conditions.push('category = ?');
    params.push(category);
  }
  if (level && level !== 'all') {
    conditions.push('level = ?');
    params.push(level);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const rows = db
    .prepare(`SELECT * FROM concepts ${whereClause} ORDER BY sortOrder ASC`)
    .all(...params);

  let list = rows.map(parseConceptRow);

  if (q && q.trim()) {
    const query = q.trim().toLocaleLowerCase('tr-TR');
    list = list.filter((c) => {
      const hay = `${c.title} ${c.shortTitle} ${c.englishTerm || ''} ${c.summary} ${c.tags.join(' ')}`.toLocaleLowerCase('tr-TR');
      return hay.includes(query);
    });
  }

  if (sort === 'az') {
    list.sort((a, b) => a.title.localeCompare(b.title, 'tr-TR'));
  }

  return list;
}

export function getConceptDetail(id) {
  const row = db.prepare('SELECT * FROM concepts WHERE id = ?').get(id);
  if (!row) return null;

  const concept = parseConceptRow(row);
  const allOrdered = db.prepare('SELECT id, shortTitle, sortOrder FROM concepts ORDER BY sortOrder ASC').all();
  const idx = allOrdered.findIndex((x) => x.id === id);

  const prevConcept = idx > 0 ? allOrdered[idx - 1] : null;
  const nextConcept = idx >= 0 && idx < allOrdered.length - 1 ? allOrdered[idx + 1] : null;

  const relatedConcepts = [];
  for (const relId of concept.relatedIds) {
    const relRow = db.prepare('SELECT * FROM concepts WHERE id = ?').get(relId);
    if (relRow) relatedConcepts.push(parseConceptRow(relRow));
  }

  return {
    concept,
    relatedConcepts,
    prevConcept,
    nextConcept,
    totalConcepts: allOrdered.length,
  };
}

export function createConcept(payload) {
  const maxOrderRow = db.prepare('SELECT COALESCE(MAX(sortOrder), 0) as maxOrder FROM concepts').get();
  const nextOrder = (maxOrderRow?.maxOrder || 0) + 1;

  const slug =
    payload.id ||
    payload.title
      .toLocaleLowerCase('tr-TR')
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') +
      '-' +
      Date.now().toString().slice(-4);

  const stmt = db.prepare(`
    INSERT INTO concepts (
      id, sortOrder, title, shortTitle, englishTerm, category, level, readTimeMinutes,
      summary, whatIsIt, whyUsed, howItWorks, whereUsedJson, realLifeAnalogy, projectExample,
      processStepsJson, keyTakeawaysJson, relatedIdsJson, codeExampleJson, simulationId, quizJson, tagsJson, isCustom
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
  `);

  stmt.run(
    slug,
    nextOrder,
    payload.title,
    payload.shortTitle || payload.title.slice(0, 32),
    payload.englishTerm || null,
    payload.category,
    payload.level || 'baslangic',
    Number(payload.readTimeMinutes) || 5,
    payload.summary,
    payload.whatIsIt,
    payload.whyUsed,
    payload.howItWorks,
    JSON.stringify(payload.whereUsed || ['Genel yazılım geliştirme projeleri']),
    payload.realLifeAnalogy || 'Gerçek hayattan bir benzetme örneği.',
    payload.projectExample || 'Gerçek yazılım projelerinde aktif olarak kullanılır.',
    JSON.stringify(
      payload.processSteps && payload.processSteps.length > 0
        ? payload.processSteps
        : [
            { title: '1. Tanım', detail: 'Kavramın temel amacı ve kapsamı belirlenir.' },
            { title: '2. Uygulama', detail: 'Projede uygun mimariyle entegre edilir.' },
          ]
    ),
    JSON.stringify(payload.keyTakeaways || [payload.summary]),
    JSON.stringify(payload.relatedIds || []),
    payload.codeExample ? JSON.stringify(payload.codeExample) : null,
    payload.simulationId || null,
    JSON.stringify(
      payload.quiz || {
        question: `${payload.shortTitle || payload.title} kavramının temel amacı nedir?`,
        options: [payload.summary, 'Yalnızca donanım soğutma', 'Sadece görsel renklendirme', 'Hiçbiri'],
        correctIndex: 0,
        explanation: payload.whatIsIt,
      }
    ),
    JSON.stringify(payload.tags || [payload.category]),
  );

  return getConceptDetail(slug)?.concept;
}

export function updateConcept(id, payload) {
  const existing = db.prepare('SELECT * FROM concepts WHERE id = ?').get(id);
  if (!existing) return null;

  db.prepare(`
    UPDATE concepts
    SET title = ?, shortTitle = ?, englishTerm = ?, category = ?, level = ?,
        summary = ?, whatIsIt = ?, whyUsed = ?, howItWorks = ?,
        realLifeAnalogy = ?, projectExample = ?
    WHERE id = ?
  `).run(
    payload.title ?? existing.title,
    payload.shortTitle ?? existing.shortTitle,
    payload.englishTerm ?? existing.englishTerm,
    payload.category ?? existing.category,
    payload.level ?? existing.level,
    payload.summary ?? existing.summary,
    payload.whatIsIt ?? existing.whatIsIt,
    payload.whyUsed ?? existing.whyUsed,
    payload.howItWorks ?? existing.howItWorks,
    payload.realLifeAnalogy ?? existing.realLifeAnalogy,
    payload.projectExample ?? existing.projectExample,
    id
  );

  return getConceptDetail(id)?.concept;
}

export function deleteConcept(id) {
  const res = db.prepare('DELETE FROM concepts WHERE id = ?').run(id);
  return res.changes > 0;
}

export function getLearningPaths() {
  const rows = db.prepare('SELECT * FROM learning_paths').all();
  const order = { baslangic: 1, orta: 2, ileri: 3 };
  return rows
    .map((r) => ({
      id: r.id,
      title: r.title,
      subtitle: r.subtitle,
      description: r.description,
      estimatedHours: r.estimatedHours,
      badgeColor: r.badgeColor,
      conceptIds: JSON.parse(r.conceptIdsJson || '[]'),
    }))
    .sort((a, b) => (order[a.id] || 99) - (order[b.id] || 99));
}

export function getKnowledgeGraph() {
  const categories = getAllCategories();
  const concepts = getConcepts();
  const catColorMap = Object.fromEntries(categories.map((c) => [c.id, { color: c.color, shortName: c.shortName }]));
  const idSet = new Set(concepts.map((c) => c.id));

  const nodes = concepts.map((c) => ({
    id: c.id,
    title: c.title,
    shortTitle: c.shortTitle,
    summary: c.summary,
    category: c.category,
    level: c.level,
    simulationId: c.simulationId,
    color: catColorMap[c.category]?.color || '#6366f1',
    categoryName: catColorMap[c.category]?.shortName || c.category,
  }));

  const edges = [];
  const seen = new Set();
  for (const c of concepts) {
    for (const relId of c.relatedIds) {
      if (!idSet.has(relId)) continue;
      const key = [c.id, relId].sort().join('--');
      if (!seen.has(key)) {
        seen.add(key);
        edges.push({ from: c.id, to: relId });
      }
    }
  }

  return { nodes, edges };
}

export function getUserProgress(userId = 'default') {
  const rows = db
    .prepare('SELECT conceptId FROM user_progress WHERE userId = ? ORDER BY completedAt ASC')
    .all(userId);
  return rows.map((r) => r.conceptId);
}

export function toggleUserProgress(userId = 'default', conceptId) {
  const existing = db
    .prepare('SELECT 1 FROM user_progress WHERE userId = ? AND conceptId = ?')
    .get(userId, conceptId);

  if (existing) {
    db.prepare('DELETE FROM user_progress WHERE userId = ? AND conceptId = ?').run(userId, conceptId);
  } else {
    db.prepare('INSERT OR IGNORE INTO user_progress (userId, conceptId) VALUES (?, ?)').run(userId, conceptId);
  }
  return getUserProgress(userId);
}

export function checkQuizAnswer(conceptId, selectedIndex, userId = 'default') {
  const detail = getConceptDetail(conceptId);
  if (!detail) return null;
  const { quiz } = detail.concept;
  const isCorrect = Number(selectedIndex) === quiz.correctIndex;
  if (isCorrect) {
    db.prepare('INSERT OR IGNORE INTO user_progress (userId, conceptId) VALUES (?, ?)').run(userId, conceptId);
  }
  return {
    isCorrect,
    correctIndex: quiz.correctIndex,
    explanation: quiz.explanation,
    completedIds: getUserProgress(userId),
  };
}

export function getUserBookmarks(userId = 'default') {
  const rows = db
    .prepare('SELECT conceptId FROM user_bookmarks WHERE userId = ? ORDER BY createdAt DESC')
    .all(userId);
  return rows.map((r) => r.conceptId);
}

export function toggleUserBookmark(userId = 'default', conceptId) {
  const existing = db
    .prepare('SELECT 1 FROM user_bookmarks WHERE userId = ? AND conceptId = ?')
    .get(userId, conceptId);
  if (existing) {
    db.prepare('DELETE FROM user_bookmarks WHERE userId = ? AND conceptId = ?').run(userId, conceptId);
  } else {
    db.prepare('INSERT OR IGNORE INTO user_bookmarks (userId, conceptId) VALUES (?, ?)').run(userId, conceptId);
  }
  return getUserBookmarks(userId);
}

export function getUserNote(userId = 'default', conceptId) {
  const row = db
    .prepare('SELECT content, updatedAt FROM user_notes WHERE userId = ? AND conceptId = ?')
    .get(userId, conceptId);
  return row ? { content: row.content, updatedAt: row.updatedAt } : { content: '', updatedAt: null };
}

export function saveUserNote(userId = 'default', conceptId, content = '') {
  db.prepare(`
    INSERT INTO user_notes (userId, conceptId, content, updatedAt)
    VALUES (?, ?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(userId, conceptId) DO UPDATE SET content = excluded.content, updatedAt = CURRENT_TIMESTAMP
  `).run(userId, conceptId, content);
  return getUserNote(userId, conceptId);
}

export function getRandomQuizQuestions({ count = 10, category = 'all' } = {}) {
  const pool = getConcepts({ category });
  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(Number(count) || 10, pool.length));
  return shuffled.map((c) => ({
    conceptId: c.id,
    conceptTitle: c.shortTitle,
    category: c.category,
    level: c.level,
    question: c.quiz.question,
    options: c.quiz.options,
    correctIndex: c.quiz.correctIndex,
    explanation: c.quiz.explanation,
  }));
}

export function registerUser({ username, fullName, password, avatarColor = '#4f46e5' }) {
  const cleanUser = String(username || '').trim().toLowerCase();
  if (!cleanUser || cleanUser.length < 3) {
    throw new Error('Kullanıcı adı en az 3 karakter olmalıdır.');
  }
  if (!password || String(password).length < 4) {
    throw new Error('Şifre en az 4 karakter olmalıdır.');
  }
  const existing = db.prepare('SELECT id FROM users WHERE username = ?').get(cleanUser);
  if (existing) {
    throw new Error('Bu kullanıcı adı zaten alınmış.');
  }
  const id = 'usr_' + crypto.randomBytes(6).toString('hex');
  db.prepare(`
    INSERT INTO users (id, username, fullName, passwordHash, avatarColor, bio, bonusXp)
    VALUES (?, ?, ?, ?, ?, ?, 100)
  `).run(id, cleanUser, String(fullName || cleanUser).trim(), hashPassword(String(password)), avatarColor, 'KodAtlas ile yazılım öğreniyorum!');

  return getUserProfile(id);
}

export function loginUser({ username, password }) {
  const cleanUser = String(username || '').trim().toLowerCase();
  const row = db.prepare('SELECT * FROM users WHERE username = ?').get(cleanUser);
  if (!row || row.passwordHash !== hashPassword(String(password || ''))) {
    throw new Error('Kullanıcı adı veya şifre hatalı.');
  }
  return getUserProfile(row.id);
}

export function getUserProfile(userId = 'default') {
  let row = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
  if (!row) {
    row = db.prepare('SELECT * FROM users WHERE id = ?').get('default');
  }
  const completedIds = getUserProgress(row.id);
  const bookmarkedIds = getUserBookmarks(row.id);
  const totalConcepts = db.prepare('SELECT COUNT(*) as c FROM concepts').get().c;
  const recentScores = db
    .prepare('SELECT gameType, score, xpEarned, playedAt FROM game_scores WHERE userId = ? ORDER BY id DESC LIMIT 8')
    .all(row.id);

  const totalXp = completedIds.length * 100 + (row.bonusXp || 0);
  const rank =
    totalXp >= 4000
      ? 'Baş Mimar'
      : totalXp >= 2000
      ? 'Kıdemli Geliştirici'
      : totalXp >= 800
      ? 'Geliştirici'
      : 'Çırak';

  const badges = [];
  if (completedIds.length >= 1) badges.push({ id: 'first-step', title: 'İlk Adım', desc: 'İlk kavramını tamamladın', icon: '🚀' });
  if (completedIds.length >= 10) badges.push({ id: 'learner-10', title: 'Bilgi Avcısı', desc: '10+ kavram tamamladın', icon: '📚' });
  if (bookmarkedIds.length >= 3) badges.push({ id: 'curator', title: 'Koleksiyoncu', desc: '3+ kavram favoriledin', icon: '⭐' });
  if (recentScores.length >= 1) badges.push({ id: 'gamer', title: 'Oyun Ustası', desc: 'İlk öğrenme oyununu oynadın', icon: '🎮' });
  if (totalXp >= 1000) badges.push({ id: 'xp-1000', title: '1000 XP Kulübü', desc: '1000 XP barajını aştın', icon: '🏆' });

  return {
    id: row.id,
    username: row.username,
    fullName: row.fullName,
    avatarColor: row.avatarColor,
    bio: row.bio,
    createdAt: row.createdAt,
    xp: totalXp,
    rank,
    completedCount: completedIds.length,
    totalConcepts,
    bookmarksCount: bookmarkedIds.length,
    badges,
    recentScores,
  };
}

export function updateUserProfile(userId, { fullName, bio, avatarColor }) {
  const existing = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
  if (!existing) return null;
  db.prepare('UPDATE users SET fullName = ?, bio = ?, avatarColor = ? WHERE id = ?').run(
    fullName ?? existing.fullName,
    bio ?? existing.bio,
    avatarColor ?? existing.avatarColor,
    userId
  );
  return getUserProfile(userId);
}

export function recordGameScore({ userId = 'default', gameType, score = 0, xpEarned = 0 }) {
  db.prepare('INSERT INTO game_scores (userId, gameType, score, xpEarned) VALUES (?, ?, ?, ?)').run(
    userId,
    String(gameType || 'quiz'),
    Number(score) || 0,
    Number(xpEarned) || 0
  );
  db.prepare('UPDATE users SET bonusXp = bonusXp + ? WHERE id = ?').run(Number(xpEarned) || 0, userId);
  return getUserProfile(userId);
}

export function getLeaderboard() {
  const users = db.prepare('SELECT id, username, fullName, avatarColor, bonusXp FROM users').all();
  return users
    .map((u) => {
      const done = db.prepare('SELECT COUNT(*) as c FROM user_progress WHERE userId = ?').get(u.id).c;
      const xp = done * 100 + (u.bonusXp || 0);
      return {
        id: u.id,
        username: u.username,
        fullName: u.fullName,
        avatarColor: u.avatarColor,
        completedCount: done,
        xp,
      };
    })
    .sort((a, b) => b.xp - a.xp)
    .slice(0, 10);
}

export function getMatchGamePairs(count = 6) {
  const all = getConcepts();
  const picked = [...all].sort(() => Math.random() - 0.5).slice(0, Math.min(Number(count) || 6, all.length));
  return picked.map((c) => ({
    id: c.id,
    term: c.shortTitle,
    definition: c.summary,
    category: c.category,
  }));
}

export function getTrueFalseQuestions(count = 12) {
  const all = getConcepts();
  const shuffled = [...all].sort(() => Math.random() - 0.5);
  const picked = shuffled.slice(0, Math.min(Number(count) || 12, all.length));

  return picked.map((c, idx) => {
    const isTrue = idx % 2 === 0;
    if (isTrue) {
      return {
        conceptId: c.id,
        term: c.shortTitle,
        statement: c.summary,
        isTrue: true,
        explanation: `Doğru! ${c.shortTitle}: ${c.summary}`,
      };
    }
    // Pick a different concept's summary to create a plausible false statement
    const other = shuffled[(idx + 5) % shuffled.length];
    return {
      conceptId: c.id,
      term: c.shortTitle,
      statement: other.summary,
      isTrue: false,
      explanation: `Yanlış! Bu tanım aslında "${other.shortTitle}" kavramına aittir. ${c.shortTitle}: ${c.summary}`,
    };
  }).sort(() => Math.random() - 0.5);
}

export function getStats() {
  const totalConcepts = db.prepare('SELECT COUNT(*) as c FROM concepts').get().c;
  const totalCategories = db.prepare('SELECT COUNT(*) as c FROM categories').get().c;
  const customConcepts = db.prepare('SELECT COUNT(*) as c FROM concepts WHERE isCustom = 1').get().c;
  const withSimulations = db.prepare('SELECT COUNT(*) as c FROM concepts WHERE simulationId IS NOT NULL').get().c;
  return {
    totalConcepts,
    totalCategories,
    customConcepts,
    withSimulations,
    database: 'SQLite (node:sqlite)',
  };
}
