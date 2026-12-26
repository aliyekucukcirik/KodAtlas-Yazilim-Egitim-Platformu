# KodAtlas — Full-Stack (REST API + SQLite) Yazılım Eğitim Platformu

Bilgisayarın temel donanım çalışma prensiplerinden ileri seviye yazılım mimarisi, bulut bilişim, mobil geliştirme, yapay zekâ ve siber güvenliğe kadar **69 kavramı** kapsayan, **Node.js + Express REST API + SQLite** tabanlı interaktif eğitim platformu.

## Mimari & Teknoloji Yığını

- **Backend REST API (`server/index.mjs`):** Node.js + Express + CORS
- **Veritabanı (`server/db.mjs` & `server/kodatlas.db`):** SQLite (`node:sqlite`) — İlişkisel tablolar (`categories`, `concepts`, `learning_paths`, `user_progress`), Foreign Key ve indeksler.
- **Frontend (`src/`):** React 19 + TypeScript + Vite + Tailwind CSS + Lucide Icons
- **İnteraktif Özellikler:** 10 canlı görsel simülasyon, canlı JavaScript kod çalıştırıcı, interaktif SVG Kavram İlişki Haritası, sunucu tarafı Quiz doğrulama, `Ctrl+K` canlı API arama ve Dinamik CRUD Kavram Yönetimi.

## REST API Uç Noktaları (Endpoints)

| Metot | Endpoint | Açıklama |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Sunucu ve SQLite veritabanı sağlık durumu |
| `GET` | `/api/docs` | Tarayıcıdan açılabilen API dokümantasyon sayfası |
| `GET` | `/api/categories` | 9 kategori ve canlı kavram sayıları (`COUNT(*)`) |
| `GET` | `/api/concepts?q=&category=&level=&sort=order\|az` | Dinamik arama, filtreleme ve alfabetik sıralama |
| `GET` | `/api/concepts/:id` | Tek kavram detayı, ilişkili kavramlar ve önceki/sonraki ders |
| `POST` | `/api/concepts` | Veritabanına yeni kavram ekleme (CRUD) |
| `PUT` | `/api/concepts/:id` | Mevcut kavramı güncelleme |
| `DELETE` | `/api/concepts/:id` | Kavram silme |
| `GET` | `/api/paths` | Başlangıç, Orta ve İleri öğrenme yolları |
| `GET` | `/api/graph` | Kavram ilişki haritası düğüm ve bağlantıları |
| `GET` | `/api/progress/:userId` | Kullanıcının tamamladığı kavramlar |
| `POST` | `/api/progress/:userId/toggle` | Öğrenme ilerlemesini SQLite veritabanında güncelleme |
| `POST` | `/api/quiz/check` | Quiz cevabını sunucuda doğrulama |

## Nasıl Çalıştırılır?

### 1. Tek Tıkla Başlatma (Önerilen)
Klasördeki **`BASLAT.bat`** dosyasına çift tıklayın:
- Uygulama: `http://localhost:3001`
- API Dokümantasyonu: `http://localhost:3001/api/docs`

### 2. Geliştirme Modu (Backend + Vite HMR)
```bash
npm install
npm run dev
```
- Frontend (Vite): `http://localhost:5173` (tüm `/api` istekleri otomatik `3001`'e yönlendirilir)
- Backend API: `http://localhost:3001`
