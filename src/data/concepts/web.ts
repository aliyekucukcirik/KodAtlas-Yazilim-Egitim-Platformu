import { Concept } from '../../types';

export const WEB_CONCEPTS: Concept[] = [
  {
    id: 'web-sitesi-uygulamasi',
    order: 15,
    title: 'Web sitesi ve web uygulaması nedir?',
    shortTitle: 'Web Sitesi vs Web Uygulaması',
    englishTerm: 'Website vs Web Application',
    category: 'web',
    level: 'baslangic',
    readTimeMinutes: 5,
    summary: 'Bilgi sunan statik web siteleri ile kullanıcıyla çift yönlü etkileşime giren dinamik web uygulamaları arasındaki farklar.',
    whatIsIt:
      'Web sitesi çoğunlukla bilgilendirme amaçlı, içeriği herkes için benzer olan (kurumsal tanıtım, blog, haber sitesi) sayfalardır. Web uygulaması (Web App) ise tarayıcı içinde çalışan, kullanıcı girişi, veri işleme, gerçek zamanlı etkileşim ve iş akışları barındıran (Gmail, Figma, Notion, e-ticaret) tam teşekküllü yazılımlardır.',
    whyUsed:
      'Kullanıcıların hiçbir kurulum yapmadan telefon, tablet veya bilgisayardaki tarayıcıdan anında erişebilmesi ve güncellemelerin tüm kullanıcılara tek seferde ulaşması için tercih edilir.',
    howItWorks:
      'Tarayıcı URL’ye istek atar; web sitesi genellikle hazır HTML/CSS dosyalarını gösterir. Web uygulaması ise API’ler üzerinden sunucu ve veritabanıyla sürekli konuşur, kullanıcıya özel dinamik arayüzler üretir.',
    whereUsed: [
      'Web Sitesi: Şirket tanıtım sayfaları, portfolyolar, dokümantasyonlar',
      'Web Uygulaması: İnternet bankacılığı, Trello, Google Docs, Spotify Web',
      'PWA (Progressive Web App): Çevrimdışı da çalışabilen uygulama benzeri web siteleri',
    ],
    realLifeAnalogy:
      'Web sitesi bir mağaza broşürüdür (okursunuz); web uygulaması ise mağazanın kendisidir (sepete ekler, ödeme yapar, siparişinizi takip edersiniz).',
    projectExample:
      'Şu an kullandığınız KodAtlas platformu bir Web Uygulamasıdır: Arama yapar, simülasyonları çalıştırır, kod yürütür ve öğrenme ilerlemenizi kaydeder.',
    processSteps: [
      { title: 'Statik Web Sitesi', detail: 'Önceden hazırlanmış HTML/CSS, düşük etkileşim, çok hızlı.' },
      { title: 'Dinamik Web Uygulaması', detail: 'Kullanıcı oturumu, veritabanı, API ve zengin etkileşim.' },
      { title: 'SPA (Single Page App)', detail: 'Sayfa yenilenmeden anlık geçiş yapan modern web uygulamaları.' },
    ],
    keyTakeaways: [
      'Web sitesi bilgi tüketimine, web uygulaması görev tamamlamaya ve etkileşime odaklanır.',
      'Web uygulamaları kurulum gerektirmez ve her işletim sisteminde tarayıcıdan çalışır.',
      'Modern web uygulamaları SPA, SSR ve PWA teknikleriyle masaüstü hızına ulaşır.',
    ],
    relatedIds: ['internet-http-https', 'html-css-javascript', 'frontend-backend', 'web-uygulamasi-gelistirme'],
    quiz: {
      question: 'Aşağıdakilerden hangisi bir "Web Uygulaması" (Web App) örneğidir?',
      options: [
        'Kullanıcıların ortak belge düzenlediği Google Docs',
        'Sadece iletişim bilgisi içeren tek sayfalık tanıtım sitesi',
        'PDF formatındaki ders notu',
        'Bilgisayarın BIOS ekranı',
      ],
      correctIndex: 0,
      explanation: 'Google Docs; oturum yönetimi, gerçek zamanlı düzenleme ve bulut kaydı içeren etkileşimli bir web uygulamasıdır.',
    },
    tags: ['web sitesi', 'web uygulaması', 'spa', 'pwa', 'tarayıcı'],
  },
  {
    id: 'internet-http-https',
    order: 16,
    title: 'İnternet ve HTTP/HTTPS nasıl çalışır?',
    shortTitle: 'İnternet & HTTP/HTTPS',
    englishTerm: 'Internet, HTTP & HTTPS (TLS)',
    category: 'web',
    level: 'baslangic',
    readTimeMinutes: 6,
    summary: 'İstemci ile sunucu arasındaki istek-yanıt protokolü, HTTP durum kodları ve HTTPS şifrelemesi.',
    whatIsIt:
      'İnternet, dünya çapındaki bilgisayarları TCP/IP protokolleriyle birbirine bağlayan dev ağdır. HTTP (HyperText Transfer Protocol) tarayıcı ile sunucunun konuştuğu dildir. HTTPS ise bu iletişimi TLS/SSL sertifikası ile şifreleyerek güvenli hale getirir.',
    whyUsed:
      'Standart bir protokol olmadan farklı cihaz ve tarayıcılar birbirini anlayamaz. HTTPS olmadan gönderilen şifreler ve kredi kartı bilgileri ağ üzerinde dinlenebilir (Man-in-the-Middle saldırısı).',
    howItWorks:
      'Tarayıcıya adres yazdığınızda önce DNS ile IP bulunur, TCP bağlantısı kurulur (HTTPS’te ek olarak TLS el sıkışması yapılır). İstemci bir HTTP İsteği (GET, POST vb.) gönderir; sunucu bir Durum Kodu (200 OK, 404 Not Found, 500 Server Error) ve içerik (HTML/JSON) ile yanıt döner.',
    whereUsed: [
      'Tüm web siteleri ve web uygulamaları',
      'Mobil uygulamaların sunucuyla haberleşmesi (HTTPS REST/GraphQL)',
      'Mikroservisler arası API iletişimi',
    ],
    realLifeAnalogy:
      'HTTP, şeffaf bir zarfla gönderilen mektuptur (postacı içini okuyabilir). HTTPS ise yalnızca alıcının anahtarıyla açılabilen kilitli çelik kasadır.',
    projectExample:
      'Bir giriş formunda kullanıcı e-posta ve şifresini `POST /api/login` adresine HTTPS üzerinden gönderir; sunucu şifreli trafiği çözer ve `200 OK` veya `401 Unauthorized` döner.',
    processSteps: [
      { title: '1. DNS Çözümleme', detail: 'Alan adı (kodatlas.dev) sunucunun IP adresine çevrilir.' },
      { title: '2. TCP & TLS El Sıkışması', detail: 'Güvenli ve şifreli iletişim kanalı (HTTPS) açılır.' },
      { title: '3. HTTP İsteği (Request)', detail: 'Metot (GET/POST), başlıklar (Headers) ve gövde (Body) gönderilir.' },
      { title: '4. HTTP Yanıtı (Response)', detail: 'Durum kodu (200, 404, 500) ve veri tarayıcıya ulaşır.' },
    ],
    keyTakeaways: [
      'HTTP durumsuz (stateless) bir istek-yanıt protokolüdür.',
      '2xx başarılı, 3xx yönlendirme, 4xx istemci hatası, 5xx sunucu hatası demektir.',
      'HTTPS (TLS), verinin yolda okunmasını ve değiştirilmesini engeller.',
    ],
    relatedIds: ['dns-ip-domain', 'api-rest-api', 'sunucu-nedir', 'hashleme-sifreleme', 'siber-guvenlik-nedir'],
    codeExample: {
      title: 'HTTP İstek Yapısı ve JavaScript Fetch',
      language: 'javascript',
      code: `// Bir HTTP GET isteği örneği
const httpIstegi = {
  method: "GET",
  url: "https://api.ornek.com/v1/dersler",
  headers: {
    "Accept": "application/json",
    "Authorization": "Bearer eyJhbGciOi..."
  }
};

// Durum Kodu Yorumlayıcı
function durumAcikla(kod) {
  if (kod >= 200 && kod < 300) return "Başarılı (2xx)";
  if (kod === 401) return "Yetkisiz Erişim (401)";
  if (kod === 404) return "Kaynak Bulunamadı (404)";
  if (kod >= 500) return "Sunucu Hatası (5xx)";
  return "Diğer Durum";
}
console.log(200, "->", durumAcikla(200));`,
      explanation: 'Her HTTP isteği bir metot, hedef URL ve üstbilgilerden (headers) oluşur; yanıt ise mutlaka bir HTTP durum kodu taşır.',
      runnableJs: `const kodlar = [200, 201, 401, 404, 500];
const aciklamalar = {
  200: "OK — İstek başarılı",
  201: "Created — Yeni kayıt oluşturuldu",
  401: "Unauthorized — Giriş gerekli",
  404: "Not Found — Kaynak bulunamadı",
  500: "Internal Server Error — Sunucu hatası"
};
kodlar.forEach(k => console.log(\`HTTP \${k}: \${aciklamalar[k]}\`));`,
    },
    simulationId: 'http-api',
    quiz: {
      question: 'İstenen kaynağın sunucuda bulunamadığını belirten HTTP durum kodu hangisidir?',
      options: ['404', '200', '201', '503'],
      correctIndex: 0,
      explanation: '404 Not Found, istemcinin talep ettiği URL veya kaynağın sunucuda mevcut olmadığını bildirir.',
    },
    tags: ['http', 'https', 'internet', 'tls', 'ssl', 'status code', 'request'],
  },
  {
    id: 'html-css-javascript',
    order: 17,
    title: 'HTML, CSS ve JavaScript nedir?',
    shortTitle: 'HTML, CSS & JS',
    englishTerm: 'Core Web Trio',
    category: 'web',
    level: 'baslangic',
    readTimeMinutes: 6,
    summary: 'Web’in üç temel taşı: İskelet (HTML), tasarım/stil (CSS) ve etkileşim/mantık (JavaScript).',
    whatIsIt:
      'HTML (HyperText Markup Language) sayfanın yapısını ve içeriğini oluşturur. CSS (Cascading Style Sheets) renkler, yazı tipleri, düzen (Flexbox/Grid) ve animasyonlarla görünümü tasarlar. JavaScript (JS) ise buton tıklama, veri çekme ve dinamik güncellemelerle sayfaya hayat verir.',
    whyUsed:
      'İçerik, görünüm ve davranışın ayrılması (Separation of Concerns) sayesinde web sayfaları düzenli, erişilebilir ve her cihaz ekranına uyumlu (Responsive) hale gelir.',
    howItWorks:
      'Tarayıcı HTML’i okuyup DOM (Document Object Model) ağacını, CSS’i okuyup CSSOM ağacını oluşturur ve ekrana çizer. JavaScript motoru (örn. Chrome V8) kullanıcı etkileşimlerinde DOM’u dinamik olarak değiştirir.',
    whereUsed: [
      'Dünyadaki tüm web sitelerinin ve web uygulamalarının tarayıcı katmanı',
      'React, Angular ve Vue gibi frameworklerin temel çıktısı',
      'Electron ile masaüstü (VS Code, Discord) ve hibrit mobil uygulamalar',
    ],
    realLifeAnalogy:
      'Bir insan vücudu gibi düşünün: HTML iskelettir, CSS giysiler ve dış görünümdür, JavaScript ise hareket etmeyi ve düşünmeyi sağlayan kas ve sinir sistemidir.',
    projectExample:
      'Bir alışveriş kartında ürün başlığı ve resmi HTML, kartın gölgesi ve ızgara düzeni CSS, "Sepete Ekle"ye basınca sayacın artması ise JavaScript ile yapılır.',
    processSteps: [
      { title: 'HTML (Yapı)', detail: 'Başlıklar, paragraflar, formlar, bağlantılar ve semantik etiketler.' },
      { title: 'CSS (Stil)', detail: 'Renkler, boşluklar, Flexbox/Grid, karanlık mod ve animasyonlar.' },
      { title: 'JavaScript (Davranış)', detail: 'Olay dinleme (click/input), API çağrısı ve DOM güncelleme.' },
    ],
    keyTakeaways: [
      'HTML bir programlama dili değil, işaretleme dilidir; CSS stil dilidir; JavaScript programlama dilidir.',
      'Semantik HTML (`<header>`, `<main>`, `<article>`) hem SEO hem erişilebilirlik için kritiktir.',
      'Modern tüm frontend kütüphaneleri nihayetinde tarayıcıda HTML, CSS ve JS’e dönüşür.',
    ],
    relatedIds: ['web-sitesi-uygulamasi', 'frontend-backend', 'react-angular-vue'],
    codeExample: {
      title: 'HTML + CSS + JS Etkileşim Özeti',
      language: 'html',
      code: `<!-- HTML: İskelet -->
<button id="begenBtn" class="btn">Beğen (0)</button>

<style>
  /* CSS: Görünüm */
  .btn { background: #4f46e5; color: #fff; padding: 10px 18px; border-radius: 8px; }
</style>

<script>
  // JavaScript: Davranış
  let sayac = 0;
  document.getElementById("begenBtn").addEventListener("click", (e) => {
    sayac++;
    e.target.textContent = \`Beğen (\${sayac})\`;
  });
</script>`,
      explanation: 'HTML butonu oluşturur, CSS stilini verir, JavaScript ise tıklama olayını dinleyerek sayacı günceller.',
      runnableJs: `let sayac = 0;
function tikla() {
  sayac++;
  console.log(\`Buton metni güncellendi -> "Beğen (\${sayac})"\`);
}
tikla();
tikla();
tikla();`,
    },
    quiz: {
      question: 'Web sayfalarının renk, yerleşim düzeni ve görsel tasarımından sorumlu teknoloji hangisidir?',
      options: ['CSS', 'SQL', 'DNS', 'TCP'],
      correctIndex: 0,
      explanation: 'CSS (Cascading Style Sheets), HTML elemanlarının görsel stilini ve ekran yerleşimini tanımlar.',
    },
    tags: ['html', 'css', 'javascript', 'dom', 'frontend', 'web'],
  },
  {
    id: 'frontend-backend',
    order: 18,
    title: 'Frontend ve Backend nedir?',
    shortTitle: 'Frontend & Backend',
    englishTerm: 'Frontend (Client) vs Backend (Server)',
    category: 'web',
    level: 'baslangic',
    readTimeMinutes: 5,
    summary: 'Kullanıcının gördüğü ön yüz (Frontend) ile iş mantığı ve veritabanını yöneten arka yüz (Backend) ayrımı.',
    whatIsIt:
      'Frontend (İstemci / Ön Yüz), kullanıcının tarayıcıda veya mobil cihazda görüp etkileşime girdiği arayüz katmanıdır. Backend (Sunucu / Arka Yüz) ise kullanıcının görmediği; kimlik doğrulama, iş kuralları, veritabanı işlemleri ve güvenliği yürüten sunucu katmanıdır.',
    whyUsed:
      'Güvenlik (veritabanı şifreleri tarayıcıda tutulamaz), ölçeklenebilirlik ve tek bir backend’in hem web hem mobil uygulamalara hizmet verebilmesi için bu ayrım yapılır.',
    howItWorks:
      'Frontend kullanıcıdan bir eylem alır (örn. "Sipariş Ver"), bunu JSON formatında HTTPS üzerinden Backend API’sine gönderir. Backend yetkiyi ve stoku kontrol eder, veritabanına yazar ve sonucu Frontend’e geri bildirir.',
    whereUsed: [
      'Frontend: React, Vue, Angular, Next.js, Tailwind CSS, Flutter',
      'Backend: Node.js, ASP.NET Core, Java Spring Boot, Python Django/FastAPI, Go',
      'Full-Stack Geliştirici: Her iki katmanda da geliştirme yapabilen mühendis',
    ],
    realLifeAnalogy:
      'Bir restoranda müşterilerin oturduğu şık salon ve menü "Frontend", yemeklerin piştiği mutfak "Backend", siparişi mutfağa taşıyan garson ise "API"dir.',
    projectExample:
      'Bir bankacılık uygulamasında bakiye ekranı Frontend’dir; EFT sırasında "hesapta yeterli para var mı?" kontrolünü yapıp transferi kaydeden kısım Backend’dir.',
    processSteps: [
      { title: 'Frontend (İstemci)', detail: 'UI/UX tasarımı, erişilebilirlik, durum yönetimi ve hızlı etkileşim.' },
      { title: 'API Köprüsü', detail: 'Frontend ve Backend arasında JSON/HTTP sözleşmesi.' },
      { title: 'Backend (Sunucu)', detail: 'İş kuralları, güvenlik, veritabanı ve dış servis entegrasyonları.' },
    ],
    keyTakeaways: [
      'Frontend kullanıcı deneyimine, Backend veri güvenliği ve iş mantığına odaklanır.',
      'Asla yalnızca Frontend tarafında güvenlik kontrolü yapılmaz; kritik kontroller mutlaka Backend’de olmalıdır.',
      'Aynı Backend API, hem web sitesine hem iOS/Android uygulamasına hizmet verebilir.',
    ],
    relatedIds: ['html-css-javascript', 'api-rest-api', 'react-angular-vue', 'aspnet-nodejs-backend'],
    quiz: {
      question: 'Veritabanı sorgularının çalıştırıldığı, şifre doğrulama ve iş kurallarının yürütüldüğü katman hangisidir?',
      options: ['Backend (Arka Yüz)', 'CSS Katmanı', 'Frontend (Ön Yüz)', 'Tarayıcı Sekmesi'],
      correctIndex: 0,
      explanation: 'Backend, sunucu tarafında çalışarak veritabanı erişimini, güvenliği ve iş mantığını yürütür.',
    },
    tags: ['frontend', 'backend', 'full-stack', 'client', 'server'],
  },
  {
    id: 'api-rest-api',
    order: 19,
    title: 'API ve REST API nedir?',
    shortTitle: 'API & REST API',
    englishTerm: 'Application Programming Interface & REST',
    category: 'web',
    level: 'orta',
    readTimeMinutes: 7,
    summary: 'Farklı yazılımların birbirleriyle standart kurallar üzerinden konuşmasını sağlayan arayüz ve REST mimarisi.',
    whatIsIt:
      'API (Application Programming Interface), iki yazılım bileşeninin belirli kurallar ve veri formatları üzerinden iletişim kurmasını sağlayan arayüzdür. REST API ise HTTP protokolünü (GET, POST, PUT, DELETE), kaynak tabanlı URL’leri (`/api/urunler/42`) ve genellikle JSON formatını kullanan en yaygın web API yaklaşımıdır.',
    whyUsed:
      'Uygulamanızın hem kendi veritabanıyla hem de harita (Google Maps), ödeme (iyzico/Stripe) veya yapay zekâ (Gemini/OpenAI) servisleriyle standart ve güvenli biçimde haberleşmesini sağlar.',
    howItWorks:
      'REST’te her veri bir "kaynak" (resource) olarak temsil edilir. `GET /users` listeler, `POST /users` yeni kayıt ekler, `PUT /users/5` günceller, `DELETE /users/5` siler. Sunucu yanıtı JSON formatında ve anlamlı HTTP durum koduyla döner.',
    whereUsed: [
      'Web ve mobil uygulamaların kendi backend sunucularına bağlanması',
      'Ödeme sistemleri, kargo takibi, e-Devlet ve hava durumu entegrasyonları',
      'Mikroservislerin birbirleriyle haberleşmesi',
    ],
    realLifeAnalogy:
      'API, restorandaki garsondur. Müşteri (Frontend) doğrudan mutfağa (Veritabanı) girmez; siparişini garsona (API) verir, garson mutfaktan yemeği (JSON veri) getirir.',
    projectExample:
      'Bir e-ticaret uygulamasında `GET /api/products?category=laptop` isteği atıldığında sunucu JSON dizisi döner; ödeme ekranında ise iyzico REST API’sine `POST` isteği atılır.',
    processSteps: [
      { title: 'GET (Oku)', detail: 'Sunucudan veri çeker (örn. GET /api/kitaplar).' },
      { title: 'POST (Oluştur)', detail: 'Yeni kaynak ekler (örn. POST /api/siparisler).' },
      { title: 'PUT / PATCH (Güncelle)', detail: 'Mevcut kaydı tamamen veya kısmen günceller.' },
      { title: 'DELETE (Sil)', detail: 'Belirtilen kaynağı kaldırır.' },
    ],
    keyTakeaways: [
      'API yazılımlar arası sözleşmedir; REST en popüler web API mimarisidir.',
      'REST durumsuzdur (Stateless): Her istek kendi kimlik/yetki bilgisini (örn. JWT) taşır.',
      'Veri alışverişi çoğunlukla hafif ve okunabilir olan JSON formatında yapılır.',
    ],
    relatedIds: ['internet-http-https', 'frontend-backend', 'jwt-auth', 'mobil-api-kullanimi', 'aspnet-nodejs-backend'],
    codeExample: {
      title: 'REST API JSON Yanıtı ve CRUD İşlemleri',
      language: 'javascript',
      code: `// Örnek REST API Endpoint Tasarımı
const endpoints = [
  { method: "GET",    path: "/api/v1/kurslar",    islem: "Tüm kursları listele" },
  { method: "POST",   path: "/api/v1/kurslar",    islem: "Yeni kurs oluştur" },
  { method: "PUT",    path: "/api/v1/kurslar/12", islem: "12 nolu kursu güncelle" },
  { method: "DELETE", path: "/api/v1/kurslar/12", islem: "12 nolu kursu sil" },
];

const ornekJsonYanit = {
  status: 200,
  data: { id: 12, baslik: "REST API Tasarımı", aktif: true }
};
console.log(JSON.stringify(ornekJsonYanit, null, 2));`,
      explanation: 'REST prensiplerinde URL kaynağı (isim), HTTP metodu ise yapılacak eylemi (fiil) temsil eder.',
      runnableJs: `const endpoints = [
  { method: "GET",    path: "/api/v1/kurslar",    islem: "Listele (200 OK)" },
  { method: "POST",   path: "/api/v1/kurslar",    islem: "Oluştur (201 Created)" },
  { method: "PATCH",  path: "/api/v1/kurslar/12", islem: "Güncelle (200 OK)" },
  { method: "DELETE", path: "/api/v1/kurslar/12", islem: "Sil (204 No Content)" },
];
endpoints.forEach(e => console.log(\`\${e.method.padEnd(6)} \${e.path.padEnd(20)} -> \${e.islem}\`));`,
    },
    simulationId: 'http-api',
    quiz: {
      question: 'REST API standartlarında sunucuda yeni bir kayıt oluşturmak için hangi HTTP metodu kullanılır?',
      options: ['POST', 'GET', 'DELETE', 'HEAD'],
      correctIndex: 0,
      explanation: 'POST metodu, istek gövdesindeki (body) verilerle sunucuda yeni bir kaynak oluşturmak için kullanılır.',
    },
    tags: ['api', 'rest', 'json', 'http', 'crud', 'endpoint'],
  },
  {
    id: 'react-angular-vue',
    order: 20,
    title: 'React, Angular, Vue nedir?',
    shortTitle: 'React, Angular & Vue',
    englishTerm: 'Modern Frontend Frameworks',
    category: 'web',
    level: 'orta',
    readTimeMinutes: 6,
    summary: 'Bileşen (Component) tabanlı modern web arayüzleri geliştirmeyi sağlayan lider JavaScript kütüphane ve çatıları.',
    whatIsIt:
      'React (Meta), Angular (Google) ve Vue.js, karmaşık web uygulamalarını yeniden kullanılabilir küçük parçalara (Component) bölerek geliştirmeyi sağlayan modern frontend teknolojileridir. Veri (State) değiştiğinde ekranı otomatik ve verimli şekilde güncellerler.',
    whyUsed:
      'Saf JavaScript ile yüzlerce ekrandan oluşan dinamik bir uygulamada DOM’u elle güncellemek çok karmaşık ve hataya açıktır. Bu araçlar bileşen mimarisi, durum yönetimi ve yönlendirme ile geliştirme hızını katlar.',
    howItWorks:
      'React ve Vue, sanal bir DOM (Virtual DOM) veya reaktif sinyaller kullanarak yalnızca değişen ekran parçalarını günceller. Angular ise TypeScript tabanlı, içinde yönlendirme, form ve Dependency Injection barındıran kapsamlı bir kurumsal çatı sunar.',
    whereUsed: [
      'React: Facebook, Instagram, Airbnb, Netflix, Notion, KodAtlas',
      'Angular: Bankacılık portalları, kurumsal ERP ve büyük ölçekli yönetim panelleri',
      'Vue.js: Alibaba, GitLab, hızlı ve hafif modern web uygulamaları',
    ],
    realLifeAnalogy:
      'Lego parçaları gibidir: Bir kez "Buton", "Kart" ve "Menü" parçalarını üretirsiniz, sonra bunları birleştirerek dilediğiniz kadar farklı sayfa inşa edersiniz.',
    projectExample:
      'Bir e-ticaret sitesinde `ProductCard` bileşeni bir kez yazılır ve ana sayfada, arama sonuçlarında ve favorilerde farklı ürün verileriyle (props) yüzlerce kez yeniden kullanılır.',
    processSteps: [
      { title: 'Bileşen (Component)', detail: 'HTML + CSS + JS mantığını kapsayan bağımsız UI parçası.' },
      { title: 'State & Props', detail: 'Bileşenin kendi durumu (State) ve dışarıdan aldığı veriler (Props).' },
      { title: 'Reaktif Güncelleme', detail: 'State değiştiğinde yalnızca ilgili UI bölgesi yeniden çizilir.' },
    ],
    keyTakeaways: [
      'React esnek kütüphane ve devasa ekosistem; Vue öğrenmesi kolay ve zarif; Angular tam donanımlı kurumsal çatıdır.',
      'Üçü de bileşen (Component) tabanlı ve bildirimsel (Declarative) UI yaklaşımını benimser.',
      'Temel JavaScript ve HTML/CSS bilgisi sağlam olan biri bu araçları hızla kavrar.',
    ],
    relatedIds: ['html-css-javascript', 'frontend-backend', 'react-native-nedir', 'web-uygulamasi-gelistirme'],
    codeExample: {
      title: 'React Bileşen (Component) ve State Mantığı',
      language: 'tsx',
      code: `import { useState } from "react";

export function SepetSayaci() {
  const [adet, setAdet] = useState(1);

  return (
    <div className="flex items-center gap-3">
      <button onClick={() => setAdet(a => Math.max(1, a - 1))}>-</button>
      <span>Sepetteki Adet: {adet}</span>
      <button onClick={() => setAdet(a => a + 1)}>+</button>
    </div>
  );
}`,
      explanation: '`setAdet` çağrıldığında React yalnızca değişen sayıyı ekranda günceller; geliştiricinin elle DOM manipülasyonu yapmasına gerek kalmaz.',
    },
    quiz: {
      question: 'React, Angular ve Vue gibi modern frontend araçlarının ortak temel yapı taşı nedir?',
      options: ['Bileşen (Component) tabanlı mimari', 'SQL tabloları', 'BIOS yazılımı', 'SMTP e-posta protokolü'],
      correctIndex: 0,
      explanation: 'Modern frontend frameworkleri arayüzü küçük, tekrar kullanılabilir ve bağımsız bileşenlere (Components) bölerek yönetir.',
    },
    tags: ['react', 'angular', 'vue', 'component', 'frontend', 'spa'],
  },
  {
    id: 'aspnet-nodejs-backend',
    order: 21,
    title: 'ASP.NET, Node.js ve diğer backend teknolojileri',
    shortTitle: 'Backend Teknolojileri',
    englishTerm: 'ASP.NET Core, Node.js, Spring Boot, FastAPI',
    category: 'web',
    level: 'orta',
    readTimeMinutes: 6,
    summary: 'Sunucu tarafında API, iş mantığı ve veritabanı yönetimi için kullanılan lider backend ekosistemleri.',
    whatIsIt:
      'Backend teknolojileri, sunucuda çalışarak HTTP isteklerini karşılayan, veritabanıyla konuşan ve güvenli API’ler sunan çalışma zamanı (runtime) ve çatılardır. En yaygınları ASP.NET Core (C#), Node.js (JavaScript/TypeScript), Spring Boot (Java), Django/FastAPI (Python) ve Go’dur.',
    whyUsed:
      'Her dil ve çatı farklı güçlü yönler sunar: Node.js yüksek I/O ve tek dilde full-stack hızı, ASP.NET Core yüksek performans ve kurumsal tip güvenliği, Python FastAPI ise yapay zekâ entegrasyon kolaylığı sağlar.',
    howItWorks:
      'Sunucu belirli bir portta (örn. 3000 veya 5000) dinleme yapar. İstek geldiğinde Routing (yönlendirme) -> Middleware (yetki/log) -> Controller/Service (iş mantığı) -> Repository (veritabanı) hattından geçip yanıt üretir.',
    whereUsed: [
      'ASP.NET Core: Finans, kurumsal yazılım, yüksek performanslı REST/gRPC API’ler',
      'Node.js (Express/NestJS): Gerçek zamanlı sohbet, BFF (Backend for Frontend), girişimler',
      'Python (FastAPI/Django): Yapay zekâ servisleri ve hızlı ürün geliştirme',
      'Java Spring Boot & Go: Büyük ölçekli mikroservis ve bulut altyapıları',
    ],
    realLifeAnalogy:
      'Farklı uzmanlıktaki fabrika hatları gibidir: Hepsi aynı ürünü (REST API) üretebilir, ancak kimisi hızda, kimisi ağır kurumsal yüklerde, kimisi yapay zekâ entegrasyonunda öne çıkar.',
    projectExample:
      'Bir startup hem frontend hem backend’de TypeScript kullanarak (React + NestJS/Node.js) tek ekiple hızla ürün çıkarabilir; banka ise C# ASP.NET Core veya Java Spring Boot tercih edebilir.',
    processSteps: [
      { title: 'Router', detail: 'Gelen URL ve HTTP metodunu doğru fonksiyona yönlendirir.' },
      { title: 'Middleware', detail: 'Kimlik doğrulama, CORS, hız sınırlama ve loglama uygular.' },
      { title: 'Service (İş Mantığı)', detail: 'Kuralları işletir, hesaplamaları yapar.' },
      { title: 'Veri Katmanı', detail: 'ORM veya SQL sürücüsüyle veritabanına bağlanır.' },
    ],
    keyTakeaways: [
      'ASP.NET Core (C#) çapraz platformdur ve performans benchmarklarında zirvededir.',
      'Node.js olay güdümlü (event-driven) non-blocking I/O yapısıyla eşzamanlı bağlantılarda çok etkilidir.',
      'Backend mimarisi (Routing, Middleware, Auth, DB) dilden bağımsız olarak çok benzerdir.',
    ],
    relatedIds: ['frontend-backend', 'api-rest-api', 'middleware-nedir', 'orm-nedir', 'clean-architecture'],
    codeExample: {
      title: 'Basit Bir Node.js (Express) REST Endpoint Örneği',
      language: 'javascript',
      code: `import express from "express";
const app = express();
app.use(express.json());

const dersler = [{ id: 1, ad: "Algoritmalar" }, { id: 2, ad: "Veritabanı" }];

app.get("/api/dersler", (req, res) => {
  res.status(200).json({ basarili: true, veriler: dersler });
});

app.post("/api/dersler", (req, res) => {
  const yeni = { id: dersler.length + 1, ad: req.body.ad };
  dersler.push(yeni);
  res.status(201).json(yeni);
});`,
      explanation: 'Yalnızca birkaç satırla GET ve POST isteklerini karşılayan bir REST servisi tanımlanabilir.',
    },
    quiz: {
      question: 'JavaScript/TypeScript dilini tarayıcı dışında sunucu tarafında çalıştırmayı sağlayan ortam hangisidir?',
      options: ['Node.js', 'CSS Grid', 'MySQL', 'HTML5'],
      correctIndex: 0,
      explanation: 'Node.js, Chrome V8 motoru üzerine kurulu olup JavaScript kodunun sunucu tarafında çalışmasını sağlar.',
    },
    tags: ['node.js', 'asp.net', 'spring boot', 'fastapi', 'backend', 'express'],
  },
  {
    id: 'web-uygulamasi-gelistirme',
    order: 22,
    title: 'Bir web uygulaması sıfırdan nasıl geliştirilir?',
    shortTitle: 'Sıfırdan Web Uygulaması',
    englishTerm: 'End-to-End Web Development Lifecycle',
    category: 'web',
    level: 'orta',
    readTimeMinutes: 7,
    summary: 'Fikir aşamasından tasarım, veritabanı modelleme, API, arayüz, test ve canlı yayına kadar uçtan uca yol haritası.',
    whatIsIt:
      'Sıfırdan bir web uygulaması geliştirmek yalnızca kod yazmak değil; problem tanımı, kullanıcı akışları (UI/UX), veri tabanı şeması, backend API, frontend arayüz, güvenlik testleri ve yayına alma (deployment) aşamalarının disiplinli biçimde yürütülmesidir.',
    whyUsed:
      'Planlama yapmadan doğrudan koda dalmak, projenin yarısında mimari tıkanmalara ve çöpe giden emeklere yol açar. Uçtan uca süreç takibi kaliteli ve sürdürülebilir ürün çıkarır.',
    howItWorks:
      'Önce MVP (Minimum Viable Product — En Yalın Çalışan Ürün) kapsamı belirlenir. Git ile sürüm kontrolü açılır. Veritabanı ve API sözleşmesi hazırlanır, arayüz bileşenleri bağlanır, otomatik testler yazılır ve CI/CD ile canlı ortama alınır.',
    whereUsed: [
      'Üniversite bitirme ve dönem projeleri',
      'Startup MVP ürün geliştirme süreçleri',
      'Kurumsal yazılım departmanları (Agile / Scrum sprintleri)',
    ],
    realLifeAnalogy:
      'Bir bina inşa etmek gibidir: Önce mimari proje (UI/UX & Veritabanı) çizilir, sonra temel atılır (Backend & DB), ardından katlar ve iç tasarım (Frontend) yapılır, son olarak tesisat kontrol edilip (Test) oturuma açılır (Deploy).',
    projectExample:
      'Bir "Online Randevu Sistemi" için: 1) Figma’da ekranlar, 2) PostgreSQL’de Kullanıcı/Randevu tabloları, 3) REST API + JWT Auth, 4) React arayüzü, 5) Docker + Bulut yayını.',
    processSteps: [
      { title: '1. Planlama & UI/UX', detail: 'Kullanıcı hikâyeleri, wireframe ve Figma ekran tasarımları.' },
      { title: '2. Veri & API Tasarımı', detail: 'Veritabanı şeması ve REST endpoint sözleşmelerinin belirlenmesi.' },
      { title: '3. Kodlama (Git ile)', detail: 'Backend ve Frontend’in paralel, modüler geliştirilmesi.' },
      { title: '4. Test & Yayına Alma', detail: 'Güvenlik, performans testleri ve canlı sunucuya deploy.' },
    ],
    keyTakeaways: [
      'Her zaman küçük ama tam çalışan bir MVP ile başlayıp adım adım büyütün.',
      'Git ve GitHub kullanarak kodunuzun her sürümünü güvende tutun.',
      'Veritabanı şemasını ve API sözleşmesini kodlamadan önce netleştirmek zaman kazandırır.',
    ],
    relatedIds: ['frontend-backend', 'api-rest-api', 'uygulama-yayina-alma', 'yazilim-testi-nedir', 'cicd-devops'],
    quiz: {
      question: 'Bir yazılım projesinde temel değeri doğrulamak için en temel özelliklerle çıkarılan ilk sürüme ne ad verilir?',
      options: ['MVP (Minimum Viable Product)', 'DNS', 'BIOS', 'SQL'],
      correctIndex: 0,
      explanation: 'MVP (En Yalın Çalışan Ürün), temel problemi çözen en sade sürümdür ve hızlı geri bildirim almayı sağlar.',
    },
    tags: ['web geliştirme', 'mvp', 'git', 'ui/ux', 'yaşam döngüsü', 'sdlc'],
  },
  {
    id: 'uygulama-yayina-alma',
    order: 23,
    title: 'Bir uygulama nasıl yayına alınır?',
    shortTitle: 'Yayına Alma (Deploy)',
    englishTerm: 'Deployment & Going Live',
    category: 'web',
    level: 'orta',
    readTimeMinutes: 6,
    summary: 'Yerel bilgisayarda (localhost) çalışan bir projenin domain, HTTPS, sunucu ve CI/CD ile tüm dünyaya açılması.',
    whatIsIt:
      'Yayına alma (Deployment), geliştiricinin bilgisayarında (localhost) çalışan yazılımın derlenip (build), internet üzerinden 7/24 erişilebilen bir sunucuya veya bulut platformuna aktarılması, alan adı (domain) ve SSL sertifikasıyla kullanıcılara sunulması sürecidir.',
    whyUsed:
      'Localhost yalnızca sizin bilgisayarınızda çalışır. Gerçek kullanıcıların uygulamaya her yerden hızlı, kesintisiz ve güvenli (HTTPS) erişebilmesi için profesyonel deployment gerekir.',
    howItWorks:
      'Önce üretim derlemesi (`npm run build` / `dotnet publish`) alınır. Gizli anahtarlar (API key, DB şifresi) kodun içine değil Ortam Değişkenlerine (`.env` / Environment Variables) konur. Frontend Vercel/Cloudflare/Nginx’e, Backend ise Docker/VPS/Cloud’a yüklenir, DNS kayıtları bağlanır ve SSL aktif edilir.',
    whereUsed: [
      'Statik/Frontend projeler: Vercel, Netlify, Cloudflare Pages',
      'Full-stack & Backend: Render, Railway, AWS, Azure, DigitalOcean VPS + Docker',
      'Kurumsal sistemler: Kubernetes kümeleri ve otomatik CI/CD hatları',
    ],
    realLifeAnalogy:
      'Evde prova yaptığınız bir tiyatro oyununu (localhost), ışıklandırması, biletlemesi ve salonu hazır gerçek sahnede (Production) seyirciyle buluşturmak gibidir.',
    projectExample:
      'GitHub’daki `main` dalına yeni bir commit attığınızda GitHub Actions otomatik testleri çalıştırır, Docker imajını oluşturur ve sıfır kesintiyle (Zero-Downtime) canlı sunucuyu günceller.',
    processSteps: [
      { title: '1. Build (Derleme)', detail: 'Kod optimize edilir, küçültülür (minify) ve üretim paketi hazırlanır.' },
      { title: '2. Ortam Değişkenleri', detail: 'Veritabanı URL ve gizli anahtarlar güvenli biçimde tanımlanır.' },
      { title: '3. Sunucu & DNS', detail: 'Uygulama sunucuya yüklenir, alan adı (A/CNAME) yönlendirilir.' },
      { title: '4. HTTPS & İzleme', detail: 'Let’s Encrypt SSL kurulur, log ve çalışma süresi izlenir.' },
    ],
    keyTakeaways: [
      'Şifreleri ve API anahtarlarını asla Git deposuna veya Frontend koduna gömmeyin.',
      'Canlıya almadan önce Staging (test) ortamında deneme yapmak kritik hataları önler.',
      'HTTPS sertifikası ve otomatik yedekleme canlıya almanın vazgeçilmez parçalarıdır.',
    ],
    relatedIds: ['sunucu-nedir', 'hosting-vps', 'dns-ip-domain', 'docker-konteyner', 'cicd-devops'],
    quiz: {
      question: 'Veritabanı şifresi ve API anahtarı gibi hassas bilgiler canlı ortamda nerede saklanmalıdır?',
      options: [
        'Ortam Değişkenlerinde (Environment Variables / Secret Manager)',
        'HTML dosyasında yorum satırında',
        'Herkese açık GitHub deposunda',
        'Tarayıcı URL adres çubuğunda',
      ],
      correctIndex: 0,
      explanation: 'Hassas anahtarlar kaynak koda yazılmaz; sunucudaki ortam değişkenleri veya Secret Manager servislerinde tutulur.',
    },
    tags: ['deploy', 'yayına alma', 'production', 'vercel', 'ssl', 'env'],
  },
];
