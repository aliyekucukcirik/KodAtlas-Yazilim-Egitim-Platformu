import { Concept } from '../../types';

export const VERITABANI_CONCEPTS: Concept[] = [
  {
    id: 'veritabani-nedir',
    order: 24,
    title: 'Veritabanı nedir?',
    shortTitle: 'Veritabanı',
    englishTerm: 'Database (DB & DBMS)',
    category: 'veritabani',
    level: 'baslangic',
    readTimeMinutes: 5,
    summary: 'Büyük miktardaki veriyi düzenli, güvenli, kalıcı ve hızlı sorgulanabilir şekilde saklayan sistem.',
    whatIsIt:
      'Veritabanı (Database), yapılandırılmış veya yarı yapılandırılmış verilerin düzenli olarak depolandığı dijital koleksiyondur. Bu verileri yöneten, eşzamanlı erişimi ve güvenliği sağlayan yazılıma ise VTYS (DBMS — Veritabanı Yönetim Sistemi) denir.',
    whyUsed:
      'Metin veya Excel dosyaları binlerce kullanıcı aynı anda okuma-yazma yaptığında bozulur ve yavaşlar. Veritabanları aynı anda binlerce işlemi güvenli, tutarlı ve milisaniyeler içinde yürütür.',
    howItWorks:
      'Uygulama sunucusu veritabanına sorgu (Query) gönderir. VTYS bu sorguyu analiz eder, indeksleri kullanarak diskten veya bellekten ilgili kayıtları bulur ve sonucu döner. ACID prensipleriyle veri bütünlüğünü korur.',
    whereUsed: [
      'Kullanıcı hesapları, şifre özetleri ve oturum bilgileri',
      'E-ticaret ürün katalogları, stok ve sipariş geçmişi',
      'Bankacılık hesap hareketleri ve hastane hasta kayıtları',
    ],
    realLifeAnalogy:
      'Verileri rastgele kutulara atmak yerine, her kitabın raf numarası ve katalog kartı olan modern bir kütüphane sistemi kurmak gibidir.',
    projectExample:
      'Bir banka havalesinde gönderenin bakiyesinden düşülüp alıcının bakiyesine eklenmesi tek bir "Transaction" (işlem) içinde yapılır; yarıda elektrik kesilse bile para kaybolmaz.',
    processSteps: [
      { title: 'Create (Ekle)', detail: 'Yeni kayıt oluşturma.' },
      { title: 'Read (Oku)', detail: 'Filtreleme, sıralama ve arama sorguları.' },
      { title: 'Update (Güncelle)', detail: 'Mevcut veriyi güvenli biçimde değiştirme.' },
      { title: 'Delete (Sil)', detail: 'Gereksiz veya silinen kayıtları kaldırma.' },
    ],
    keyTakeaways: [
      'Veritabanı, verilerin kalıcı, tutarlı ve eşzamanlı yönetilmesini sağlar.',
      'CRUD (Create, Read, Update, Delete) temel veritabanı işlemleridir.',
      'ACID (Atomicity, Consistency, Isolation, Durability) veri güvenilirliğinin garantisidir.',
    ],
    relatedIds: ['hdd-ssd', 'sql-nosql', 'tablo-kayit-iliski-indeks', 'orm-nedir'],
    quiz: {
      question: 'Veritabanlarındaki 4 temel veri işlemini (Ekle, Oku, Güncelle, Sil) özetleyen kısaltma nedir?',
      options: ['CRUD', 'HTML', 'DNS', 'BIOS'],
      correctIndex: 0,
      explanation: 'CRUD; Create (Oluştur), Read (Oku), Update (Güncelle) ve Delete (Sil) işlemlerinin baş harfleridir.',
    },
    tags: ['veritabanı', 'database', 'dbms', 'crud', 'acid'],
  },
  {
    id: 'sql-nosql',
    order: 25,
    title: 'SQL ve NoSQL nedir?',
    shortTitle: 'SQL vs NoSQL',
    englishTerm: 'Relational (SQL) vs Non-Relational (NoSQL)',
    category: 'veritabani',
    level: 'orta',
    readTimeMinutes: 6,
    summary: 'İlişkisel tablolarla çalışan SQL ile esnek şemalı (belge, anahtar-değer, graf) NoSQL veritabanlarının karşılaştırması.',
    whatIsIt:
      'SQL (Structured Query Language) tabanlı ilişkisel veritabanları verileri belirli şemalara sahip satır-sütun tablolarında tutar ve tabloları birbirine bağlar. NoSQL ("Not Only SQL") ise katı tablo şeması gerektirmeyen; JSON belge (Document), anahtar-değer (Key-Value), sütun veya graf tabanlı esnek veritabanlarıdır.',
    whyUsed:
      'Finans ve sipariş gibi katı tutarlılık ve karmaşık ilişkiler gerektiren yerlerde SQL; çok hızlı değişen veri yapıları, dev trafik ve yatay ölçekleme gerektiren yerlerde NoSQL avantaj sağlar.',
    howItWorks:
      'SQL veritabanları veriyi normalleştirerek farklı tablolara böler ve `JOIN` ile birleştirir. NoSQL (örn. MongoDB) ise ilişkili veriyi tek bir JSON belgesi içinde gömülü saklayarak tek okumada hızlı erişim sunar.',
    whereUsed: [
      'SQL: Bankacılık, muhasebe, e-ticaret siparişleri, ERP (PostgreSQL, MySQL, MSSQL)',
      'NoSQL Belge: İçerik yönetim sistemleri, ürün katalogları, oyun profilleri (MongoDB)',
      'NoSQL Anahtar-Değer: Önbellekleme ve oturum yönetimi (Redis)',
    ],
    realLifeAnalogy:
      'SQL, her sütunu önceden tanımlanmış düzenli bir muhasebe defteridir. NoSQL ise içine farklı formatlarda notlar, fotoğraflar ve JSON dosyaları koyabildiğiniz akıllı klasörlerdir.',
    projectExample:
      'Büyük bir e-ticaret sitesi ikisini birlikte kullanır: Sipariş ve faturaları PostgreSQL’de (SQL), sepet ve önbelleği Redis’te (NoSQL), ürün yorumlarını MongoDB’de (NoSQL) tutar.',
    processSteps: [
      { title: 'SQL (İlişkisel)', detail: 'Sabit şema, güçlü ACID tutarlılığı, JOIN ile karmaşık sorgular.' },
      { title: 'NoSQL (Esnek)', detail: 'Dinamik şema, kolay yatay ölçekleme (Sharding), yüksek yazma hızı.' },
      { title: 'Doğru Seçim', detail: 'Veri ilişkisi ve tutarlılık kritikse SQL; esneklik ve hız kritikse NoSQL.' },
    ],
    keyTakeaways: [
      'SQL ve NoSQL birbirinin rakibi değil, farklı problemlere çözüm sunan tamamlayıcı araçlardır.',
      'SQL sabit şema ve güçlü ilişkisel bütünlük; NoSQL esnek şema ve yatay ölçekleme sunar.',
      'Modern sistemlerde çoğu zaman "Polyglot Persistence" (ikisinin bir arada kullanımı) uygulanır.',
    ],
    relatedIds: ['veritabani-nedir', 'mysql-postgresql-mongodb', 'tablo-kayit-iliski-indeks', 'cache-onbellekleme'],
    codeExample: {
      title: 'Aynı Sorgunun SQL ve MongoDB (NoSQL) Karşılığı',
      language: 'sql',
      code: `-- SQL (PostgreSQL / MySQL)
SELECT ad, email
FROM kullanicilar
WHERE aktif = true AND yas >= 18
ORDER BY ad ASC;

/* NoSQL (MongoDB) Karşılığı:
db.kullanicilar.find(
  { aktif: true, yas: { $gte: 18 } },
  { ad: 1, email: 1 }
).sort({ ad: 1 });
*/`,
      explanation: 'SQL bildirimsel tablo sorgusu kullanırken, MongoDB JSON benzeri filtre nesneleriyle belgeleri sorgular.',
    },
    quiz: {
      question: 'Katı tablo şeması olmadan JSON benzeri belgelerle çalışan veritabanı yaklaşımı hangisidir?',
      options: ['NoSQL (Belge Tabanlı)', 'İlişkisel SQL', 'DNS', 'FTP'],
      correctIndex: 0,
      explanation: 'Belge tabanlı NoSQL veritabanları (örn. MongoDB) verileri esnek şemalı JSON/BSON belgeleri olarak saklar.',
    },
    tags: ['sql', 'nosql', 'ilişkisel', 'document db', 'key-value'],
  },
  {
    id: 'mysql-postgresql-mongodb',
    order: 26,
    title: 'MySQL, PostgreSQL, MongoDB nedir?',
    shortTitle: 'MySQL, PostgreSQL & MongoDB',
    englishTerm: 'Popular Database Engines',
    category: 'veritabani',
    level: 'orta',
    readTimeMinutes: 5,
    summary: 'Dünyada en çok tercih edilen üç veritabanı motorunun karakteristik özellikleri ve kullanım alanları.',
    whatIsIt:
      'MySQL dünyanın en yaygın açık kaynaklı ilişkisel (SQL) veritabanlarından biridir. PostgreSQL gelişmiş SQL standartları, JSONB desteği ve veri bütünlüğüyle öne çıkan en güçlü açık kaynaklı ilişkisel veritabanıdır. MongoDB ise verileri JSON benzeri BSON belgelerinde tutan lider NoSQL veritabanıdır.',
    whyUsed:
      'Projelerin veri modeline, okuma/yazma karakterine ve ekip tecrübesine göre en verimli motoru seçmek performans ve maliyet açısından büyük fark yaratır.',
    howItWorks:
      'MySQL basit ve hızlı web okuma sorgularında parlar; PostgreSQL karmaşık analitik sorgular, coğrafi veriler (PostGIS) ve vektör aramada (pgvector — AI) çok güçlüdür; MongoDB ise hızla değişen şemalarda ve dağıtık büyük veride esneklik sunar.',
    whereUsed: [
      'MySQL: WordPress, web içerik siteleri, klasik PHP/Laravel/Java projeleri',
      'PostgreSQL: FinTech, SaaS platformları, Supabase, yapay zekâ vektör aramaları',
      'MongoDB: Gerçek zamanlı kataloglar, IoT sensör verileri, Node.js (MERN) uygulamaları',
    ],
    realLifeAnalogy:
      'MySQL güvenilir bir şehir otomobili, PostgreSQL her araziye ve ağır yüke uygun 4x4 mühendislik aracı, MongoDB ise içi anında yeniden düzenlenebilen modüler bir kargo aracıdır.',
    projectExample:
      'Yapay zekâ destekli bir SaaS uygulamasında hem kullanıcı tablolarını hem de doküman vektörlerini tek yerde tutmak için PostgreSQL + `pgvector` eklentisi sıkça tercih edilir.',
    processSteps: [
      { title: 'MySQL', detail: 'Kolay kurulum, yaygın barındırma desteği, yüksek okuma hızı.' },
      { title: 'PostgreSQL', detail: 'Tam SQL uyumu, JSONB, PostGIS, pgvector, yüksek eşzamanlılık.' },
      { title: 'MongoDB', detail: 'Şemasız JSON belgeleri, kolay ölçekleme, hızlı prototipleme.' },
    ],
    keyTakeaways: [
      'PostgreSQL günümüzde yeni başlanan kurumsal ve modern projelerde en çok önerilen SQL motorudur.',
      'MySQL geniş ekosistemi ve sadeliğiyle hâlâ web’in büyük bir kısmını çalıştırır.',
      'MongoDB veri yapısının sık değiştiği belge odaklı projelerde geliştirme hızı kazandırır.',
    ],
    relatedIds: ['sql-nosql', 'veritabani-nedir', 'orm-nedir', 'veritabani-yedekleme-optimizasyon'],
    quiz: {
      question: 'Verileri satır-sütun tabloları yerine JSON benzeri BSON belgeleri olarak saklayan veritabanı hangisidir?',
      options: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQLite'],
      correctIndex: 0,
      explanation: 'MongoDB, belge (document) tabanlı bir NoSQL veritabanı motorudur.',
    },
    tags: ['mysql', 'postgresql', 'mongodb', 'veritabanı motorları'],
  },
  {
    id: 'tablo-kayit-iliski-indeks',
    order: 27,
    title: 'Tablo, kayıt, ilişki ve indeks nedir?',
    shortTitle: 'Tablo, İlişki & İndeks',
    englishTerm: 'Table, Row, Relation & Index (B-Tree)',
    category: 'veritabani',
    level: 'orta',
    readTimeMinutes: 7,
    summary: 'İlişkisel veritabanının yapı taşları: Primary/Foreign Key bağlantıları ve sorguları 100 kat hızlandıran indeksler.',
    whatIsIt:
      'Tablo (Table) belirli bir varlığı (örn. `Kullanicilar`), Sütun (Column) özellikleri (`ad`, `email`), Kayıt/Satır (Row) ise tek bir örneği temsil eder. İlişki (Relation), tabloların Primary Key (Birincil Anahtar) ve Foreign Key (Yabancı Anahtar) ile bağlanmasıdır. İndeks (Index) ise aranan kayda tüm tabloyu taramadan ulaşmayı sağlayan veri yapısıdır (genellikle B-Tree).',
    whyUsed:
      'Veri tekrarını önlemek (Normalizasyon), veri tutarlılığını sağlamak ve milyonlarca satır içinde aranan veriyi saniyeler yerine milisaniyelerde bulmak için kullanılır.',
    howItWorks:
      'İndeks olmadan bir sorgu tablodaki 1 milyon satırı tek tek okur (Full Table Scan). İndeks eklendiğinde veritabanı B-Tree ağacında birkaç sıçrayışla kaydın disk adresini doğrudan bulur.',
    whereUsed: [
      '1-N İlişki: Bir kullanıcının birden fazla siparişi olması',
      'N-N İlişki: Öğrenciler ve dersler (ara tablo üzerinden)',
      'İndeksleme: E-posta ile giriş, ürün SKU araması, tarih aralığı filtreleri',
    ],
    realLifeAnalogy:
      'İndeks, kalın bir ansiklopedinin sonundaki alfabetik "Dizin" sayfasıdır. "CPU" konusunu bulmak için 1000 sayfayı tek tek çevirmek yerine dizinden sayfa 248’e doğrudan gidersiniz.',
    projectExample:
      '`Siparisler` tablosunda `kullanici_id` sütununa Foreign Key ve Index eklemek, hem var olmayan kullanıcıya sipariş açılmasını engeller hem de "Siparişlerim" sayfasını anında açar.',
    processSteps: [
      { title: 'Primary Key (PK)', detail: 'Her satırı benzersiz kılan kimlik (örn. `id`).' },
      { title: 'Foreign Key (FK)', detail: 'Başka tablodaki Primary Key’e referans veren ilişki sütunu.' },
      { title: 'JOIN İşlemi', detail: 'İlişkili tabloları tek sorguda birleştirir.' },
      { title: 'B-Tree İndeks', detail: 'Aramayı O(n)’den O(log n)’e düşürür; ancak yazma maliyetini hafifçe artırır.' },
    ],
    keyTakeaways: [
      'İndeksler okuma (SELECT) sorgularını dramatik şekilde hızlandırır ama gereksiz çok indeks yazmayı (INSERT/UPDATE) yavaşlatır.',
      'Primary Key benzersiz ve boş bırakılamaz (NOT NULL) olmalıdır.',
      'Foreign Key ilişkisel veri bütünlüğünü veritabanı seviyesinde garanti eder.',
    ],
    relatedIds: ['sql-nosql', 'veri-yapilari-algoritmalar', 'veritabani-yedekleme-optimizasyon', 'orm-nedir'],
    codeExample: {
      title: 'Tablo, Foreign Key İlişkisi ve İndeks Oluşturma',
      language: 'sql',
      code: `CREATE TABLE kullanicilar (
  id SERIAL PRIMARY KEY,
  ad VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL
);

CREATE TABLE siparisler (
  id SERIAL PRIMARY KEY,
  kullanici_id INT REFERENCES kullanicilar(id),
  tutar DECIMAL(10, 2) NOT NULL
);

-- Siparişleri kullanıcıya göre hızlı çekmek için indeks
CREATE INDEX idx_siparisler_kullanici ON siparisler(kullanici_id);`,
      explanation: '`REFERENCES` iki tablo arasında güvenli ilişki kurar, `CREATE INDEX` ise filtreleme sorgularını hızlandırır.',
    },
    simulationId: 'sql-index',
    quiz: {
      question: 'Milyonlarca satırlık bir tabloda `WHERE email = ...` sorgusunu hızlandırmak için hangi yapı kullanılır?',
      options: ['İndeks (Index)', 'Yorum Satırı', 'CSS Flexbox', 'DNS Kaydı'],
      correctIndex: 0,
      explanation: 'İndeks (genellikle B-Tree), veritabanının tüm tabloyu taramadan ilgili satıra doğrudan ulaşmasını sağlar.',
    },
    tags: ['tablo', 'primary key', 'foreign key', 'index', 'b-tree', 'join'],
  },
  {
    id: 'orm-nedir',
    order: 28,
    title: 'ORM nedir?',
    shortTitle: 'ORM',
    englishTerm: 'Object-Relational Mapping',
    category: 'veritabani',
    level: 'orta',
    readTimeMinutes: 5,
    summary: 'Veritabanı tablolarını programlama dilindeki sınıflara ve nesnelere eşleyen köprü katmanı.',
    whatIsIt:
      'ORM (Object-Relational Mapping), ilişkisel veritabanındaki tabloları ve satırları, kullandığınız programlama dilindeki (C#, TypeScript, Python, Java) sınıflar ve nesneler üzerinden yönetmenizi sağlayan araçtır. Örnekler: Prisma, Entity Framework Core, TypeORM, Hibernate, SQLAlchemy.',
    whyUsed:
      'Tekrarlayan ham SQL sorguları yazma yükünü azaltır, tip güvenliği (Type Safety) sağlar, veritabanı şema değişikliklerini (Migration) yönetir ve SQL Injection’a karşı yerleşik koruma sunar.',
    howItWorks:
      'Siz kodunuzda `prisma.user.findMany({ where: { aktif: true } })` gibi nesne tabanlı bir metot çağırırsınız; ORM bunu arka planda parametreli güvenli bir SQL sorgusuna çevirir ve dönen satırları tekrar program nesnelerine dönüştürür.',
    whereUsed: [
      'Node.js / TypeScript: Prisma, Drizzle ORM, TypeORM',
      'C# / .NET: Entity Framework Core',
      'Java: Hibernate / Spring Data JPA, Python: SQLAlchemy / Django ORM',
    ],
    realLifeAnalogy:
      'ORM, iki farklı dil (OOP Nesneleri ve SQL Tabloları) konuşan mühendisler arasındaki uzman tercümandır.',
    projectExample:
      'Bir e-ticaret backend’inde Prisma Schema’ya yeni bir `indirimOrani` alanı eklediğinizde `prisma migrate` komutu hem SQL tablosunu günceller hem de TypeScript tiplerini otomatik yeniler.',
    processSteps: [
      { title: '1. Model Tanımı', detail: 'Veritabanı tablosu kod içinde sınıf/şema olarak tanımlanır.' },
      { title: '2. Migration', detail: 'Şema değişiklikleri sürüm kontrollü olarak veritabanına uygulanır.' },
      { title: '3. Güvenli Sorgu', detail: 'ORM otomatik parametreli SQL üretir ve nesne döner.' },
    ],
    keyTakeaways: [
      'ORM geliştirme hızını ve tip güvenliğini büyük ölçüde artırır.',
      'ORM kullansanız bile arka planda üretilen SQL’i anlamak (özellikle N+1 problemini önlemek için) çok önemlidir.',
      'Çok karmaşık raporlama sorgularında ham SQL yazmak hâlâ en iyi seçenek olabilir.',
    ],
    relatedIds: ['oop-nesne-yonelimli', 'sql-nosql', 'sql-injection-xss', 'aspnet-nodejs-backend'],
    codeExample: {
      title: 'Prisma ORM ile Tip Güvenli Veri Çekme',
      language: 'typescript',
      code: `// Ham SQL yazmadan güvenli ve tip korumalı sorgu
const aktifKullanicilar = await prisma.kullanici.findMany({
  where: { aktif: true },
  include: { siparisler: true }, // JOIN işlemini otomatik yapar
  orderBy: { olusturmaTarihi: "desc" },
  take: 20,
});`,
      explanation: 'ORM bu nesne sorgusunu arka planda parametreli SQL `SELECT ... JOIN ... LIMIT 20` sorgusuna dönüştürür.',
    },
    quiz: {
      question: 'ORM araçlarının yazılımcılara sağladığı temel avantajlardan biri aşağıdakilerden hangisidir?',
      options: [
        'Veritabanı tablolarını programlama dilindeki nesnelerle tip güvenli yönetmek',
        'İnternet hızını iki katına çıkarmak',
        'Ekran kartı sürücülerini güncellemek',
        'HTML sayfalarını renklendirmek',
      ],
      correctIndex: 0,
      explanation: 'ORM, veritabanı tabloları ile OOP nesneleri arasında otomatik dönüşüm ve güvenli sorgu üretimi sağlar.',
    },
    tags: ['orm', 'prisma', 'entity framework', 'hibernate', 'migration'],
  },
  {
    id: 'veritabani-yedekleme-optimizasyon',
    order: 29,
    title: 'Veritabanı yedekleme ve optimizasyon',
    shortTitle: 'DB Yedekleme & Optimizasyon',
    englishTerm: 'Database Backup, Recovery & Query Optimization',
    category: 'veritabani',
    level: 'ileri',
    readTimeMinutes: 6,
    summary: 'Veri kaybını önleyen yedekleme stratejileri (3-2-1 kuralı, PITR) ve yavaş sorguları hızlandırma teknikleri.',
    whatIsIt:
      'Veritabanı yedekleme (Backup), donanım arızası, insan hatası veya siber saldırı durumunda verileri geri döndürebilmek için düzenli kopyalar alınmasıdır. Optimizasyon ise sorguların daha az CPU, RAM ve disk I/O tüketerek hızlı çalışmasını sağlamaktır.',
    whyUsed:
      'Kod yeniden yazılabilir ama müşteri verisi kaybolursa bir şirket batabilir. Yavaş çalışan veritabanı sorguları ise tüm uygulamanın kilitlenmesine neden olur.',
    howItWorks:
      'Yedeklemede Tam (Full), Artımlı (Incremental) ve Belirli An’a Dönüş (Point-in-Time Recovery) yöntemleri kullanılır. Optimizasyonda `EXPLAIN ANALYZE` ile sorgu planı incelenir, eksik indeksler eklenir, `SELECT *` yerine gerekli sütunlar çekilir ve Connection Pooling uygulanır.',
    whereUsed: [
      'Otomatik gece yedekleri ve farklı coğrafi bölgelere kopyalama (AWS RDS / S3)',
      'Yüksek trafikli e-ticaret sistemlerinde Read Replica (Okuma Kopyası) kullanımı',
      'Yavaş sorgu (Slow Query Log) analizi ve indeks iyileştirme',
    ],
    realLifeAnalogy:
      'Yedekleme, evinizin tapusunun hem kasada hem bankada kopyasını tutmaktır; optimizasyon ise trafik tıkandığında alternatif şerit (indeks) ve kavşak (cache) açmaktır.',
    projectExample:
      'Bir rapor sayfası 8 saniyede açılıyorsa `EXPLAIN ANALYZE` ile tam tablo taraması tespit edilir; bileşik (composite) indeks eklenip sayfalama (pagination) yapıldığında süre 15 milisaniyeye düşer.',
    processSteps: [
      { title: '3-2-1 Yedek Kuralı', detail: '3 kopya, 2 farklı ortam, 1’i dış konumda (off-site).' },
      { title: 'Geri Yükleme Testi', detail: 'Test edilmemiş yedek, yedek değildir; düzenli restore tatbikatı yapılır.' },
      { title: 'EXPLAIN ANALYZE', detail: 'Sorgunun indeks kullanıp kullanmadığı ölçülür.' },
      { title: 'Pagination & Pooling', detail: 'Tek seferde 100 bin satır değil, sayfalı (LIMIT/OFFSET) veri çekilir.' },
    ],
    keyTakeaways: [
      'Geri yükleme (Restore) testi yapılmamış hiçbir yedekleme sistemine güvenilmez.',
      '`SELECT *` yerine sadece ihtiyaç duyulan sütunları seçin ve her zaman sayfalama kullanın.',
      'N+1 sorgu problemi ve eksik indeksler veritabanı yavaşlığının en yaygın iki sebebidir.',
    ],
    relatedIds: ['tablo-kayit-iliski-indeks', 'cache-onbellekleme', 'loglama-izleme-monitoring', 'hdd-ssd'],
    codeExample: {
      title: 'Sorgu Planını İnceleme (EXPLAIN ANALYZE)',
      language: 'sql',
      code: `-- Kötü: Tüm sütunları ve tüm satırları çeker
-- SELECT * FROM siparisler WHERE durum = 'TAMAMLANDI';

-- İyi: Sadece gereken sütunlar, indeksli alan ve sayfalama
EXPLAIN ANALYZE
SELECT id, tutar, olusturma_tarihi
FROM siparisler
WHERE durum = 'TAMAMLANDI'
ORDER BY olusturma_tarihi DESC
LIMIT 20 OFFSET 0;`,
      explanation: '`EXPLAIN ANALYZE`, veritabanının sorguyu hangi adımlarla ve kaç milisaniyede çalıştırdığını gösterir.',
    },
    simulationId: 'sql-index',
    quiz: {
      question: 'Veritabanı yedeklemede yaygın olarak kullanılan "3-2-1 Kuralı" neyi ifade eder?',
      options: [
        '3 kopya, 2 farklı depolama ortamı, 1’i fiziksel olarak uzak konumda',
        '3 sunucu, 2 şifre, 1 tablo',
        '3 saatte bir sistemi kapatmak',
        '3 farklı programlama dili kullanmak',
      ],
      correctIndex: 0,
      explanation: '3-2-1 kuralı, felaket anında dahi en az bir sağlam yedeğe ulaşılabilmesini garanti eden endüstri standardıdır.',
    },
    tags: ['backup', 'yedekleme', 'optimizasyon', 'explain', 'pitr', 'slow query'],
  },
];
