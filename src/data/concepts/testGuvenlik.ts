import { Concept } from '../../types';

export const TEST_GUVENLIK_CONCEPTS: Concept[] = [
  {
    id: 'yazilim-testi-nedir',
    order: 63,
    title: 'Yazılım testi nedir?',
    shortTitle: 'Yazılım Testi',
    englishTerm: 'Software Testing & QA',
    category: 'test-guvenlik',
    level: 'baslangic',
    readTimeMinutes: 5,
    summary: 'Yazılımın beklenen şekilde çalıştığını doğrulama ve hataları kullanıcıdan önce yakalama süreci.',
    whatIsIt:
      'Yazılım Testi, geliştirilen bir uygulamanın gereksinimlere uygun çalıştığını doğrulamak, gizli hataları (bug), performans sorunlarını ve güvenlik açıklarını canlıya çıkmadan önce tespit etmek için yapılan planlı doğrulama sürecidir.',
    whyUsed:
      'Bir hatayı geliştirme aşamasında düzeltmek dakikalara mal olur; canlıya çıktıktan sonra (örneğin yanlış ödeme tutarı çekildiğinde) düzeltmek ise hem ciddi maddi zarara hem itibar kaybına yol açar.',
    howItWorks:
      'Manuel test (insan gözüyle senaryoları deneme) ve otomatik test (kodla yazılan testler) birlikte kullanılır. Fonksiyonel testler ("doğru çalışıyor mu?") ile fonksiyonel olmayan testler ("10.000 kişide çöküyor mu? Güvenli mi?") birlikte yürütülür.',
    whereUsed: [
      'Her yeni özellik sonrası eski özelliklerin bozulmadığını doğrulama (Regresyon Testi)',
      'Yük ve stres testleri (Load Testing)',
      'Kullanılabilirlik ve çapraz tarayıcı/cihaz uyumluluk testleri',
    ],
    realLifeAnalogy:
      'Yeni üretilen bir otomobilin satışa çıkmadan önce fren, çarpışma ve yol testlerinden geçirilmesi gibidir.',
    projectExample:
      'Bir e-ticaret sitesinde kupon kodu modülü güncellendiğinde, sepet tutarının negatif sayıya düşüp düşmediği sınır değer (Edge Case) testleriyle doğrulanır.',
    processSteps: [
      { title: 'Test Senaryosu', detail: 'Normal durumlar + uç/hatalı girdiler (Edge Cases) belirlenir.' },
      { title: 'Beklenen vs Gerçek', detail: 'Sistemin ürettiği sonuç beklenen sonuçla karşılaştırılır.' },
      { title: 'Regresyon Koruması', detail: 'Yeni kodun çalışan eski özellikleri bozmadığı garanti edilir.' },
    ],
    keyTakeaways: [
      'Test yazmak zaman kaybı değil, gelecekteki hata ayıklama saatlerinden kurtaran en iyi yatırımdır.',
      'Sadece "mutlu yol" (Happy Path) değil, hatalı girdi ve sınır durumları da test edilmelidir.',
      'Testler kodun canlı ve güncel dokümantasyonu gibi işlev görür.',
    ],
    relatedIds: ['unit-integration-e2e-test', 'test-otomasyonu', 'cicd-devops'],
    quiz: {
      question: 'Yeni bir özellik eklendikten sonra daha önce düzgün çalışan özelliklerin bozulmadığını doğrulamak için yapılan teste ne ad verilir?',
      options: ['Regresyon Testi', 'DNS Testi', 'Hash Testi', 'BIOS Testi'],
      correctIndex: 0,
      explanation: 'Regresyon testi, kod değişikliklerinin mevcut çalışan işlevlerde yan etki yaratmadığını doğrular.',
    },
    tags: ['test', 'qa', 'bug', 'regresyon', 'kalite'],
  },
  {
    id: 'unit-integration-e2e-test',
    order: 64,
    title: 'Unit Test, Integration Test ve E2E Test nedir?',
    shortTitle: 'Unit, Integration & E2E',
    englishTerm: 'Testing Pyramid (Unit, Integration, E2E)',
    category: 'test-guvenlik',
    level: 'orta',
    readTimeMinutes: 6,
    summary: 'Test piramidinin üç ana katmanı: Tek fonksiyon (Unit), parçaların uyumu (Integration) ve gerçek kullanıcı akışı (E2E).',
    whatIsIt:
      '**Unit Test (Birim Testi)** tek bir fonksiyonu veya sınıfı izole olarak test eder. **Integration Test (Entegrasyon Testi)** birden fazla modülün (örn. API + Veritabanı) birlikte uyumunu test eder. **E2E (Uçtan Uca) Test** ise gerçek bir tarayıcı açarak kullanıcının giriş yapıp ürün satın alması gibi tüm akışı baştan sona simüle eder.',
    whyUsed:
      'Test Piramidi dengesi kurmak içindir: Çok sayıda çok hızlı Unit Test, yeterli sayıda Integration Test ve kritik akışlar için az ama kapsamlı E2E Test yazılarak hem hız hem yüksek güven sağlanır.',
    howItWorks:
      'Unit testler milisaniyelerde koşar (Jest, Vitest, xUnit, pytest). Integration testler gerçek veya test konteynerli veritabanıyla API uçlarını doğrular. E2E testler Playwright veya Cypress ile gerçek tarayıcıda butonlara tıklayıp ekranı doğrular.',
    whereUsed: [
      'Unit Test: Vergi/indirim hesaplama, doğrulama fonksiyonları (Vitest, Jest, JUnit)',
      'Integration Test: REST API endpoint -> Veritabanı yazma/okuma testi',
      'E2E Test: Kayıt -> Giriş -> Sepet -> Ödeme akışı (Playwright, Cypress)',
    ],
    realLifeAnalogy:
      'Unit Test: Arabanın fren balatasını tek başına masada test etmek. Integration Test: Fren pedalına basınca hidroliğin balatayı sıkmasını test etmek. E2E Test: Arabayı piste çıkarıp 100 km hızdan durdurmak.',
    projectExample:
      'Bir e-ticaret projesinde 300 Unit test 2 saniyede, 40 API Integration testi 15 saniyede, 10 kritik Playwright E2E testi ise 1 dakikada koşar.',
    processSteps: [
      { title: 'Unit Test (Taban)', detail: 'En hızlı, en ucuz, en çok sayıda, tam izole.' },
      { title: 'Integration Test (Orta)', detail: 'Servis + Veritabanı + Cache entegrasyonunu doğrular.' },
      { title: 'E2E Test (Tepe)', detail: 'Gerçek kullanıcı gözüyle tam sistem doğrulaması.' },
    ],
    keyTakeaways: [
      'Sadece Unit testler geçse bile parçalar birleştiğinde hata çıkabilir; bu yüzden Integration ve E2E gerekir.',
      'E2E testler en gerçekçi sonucu verir ama en yavaş çalışan ve en kırılgan testlerdir.',
      'AAA kuralı (Arrange - Act - Assert) temiz test yazmanın standart kalıbıdır.',
    ],
    relatedIds: ['yazilim-testi-nedir', 'test-otomasyonu', 'dependency-injection'],
    codeExample: {
      title: 'AAA (Arrange - Act - Assert) Kalıbıyla Basit Unit Test',
      language: 'javascript',
      code: `function indirimUygula(fiyat, yuzde) {
  if (yuzde < 0 || yuzde > 100) throw new Error("Geçersiz oran");
  return fiyat - (fiyat * yuzde) / 100;
}

// Mini Test Koşucu
function assertEqual(gercek, beklenen, testAdi) {
  const gecti = gercek === beklenen;
  console.log(\`\${gecti ? "PASS" : "FAIL"} | \${testAdi} (Beklenen: \${beklenen}, Gerçek: \${gercek})\`);
}

assertEqual(indirimUygula(200, 25), 150, "%25 indirim doğru hesaplanmalı");
assertEqual(indirimUygula(100, 0), 100, "%0 indirimde fiyat değişmemeli");`,
      explanation: 'Her birim test belirli bir girdiye karşılık kesin bir çıktı bekler ve kod değiştiğinde anında güvence sağlar.',
      runnableJs: `function indirimUygula(fiyat, yuzde) {
  if (yuzde < 0 || yuzde > 100) throw new Error("Geçersiz oran");
  return fiyat - (fiyat * yuzde) / 100;
}
function assertEqual(gercek, beklenen, ad) {
  console.log(\`[\${gercek === beklenen ? "PASS ✓" : "FAIL ✗"}] \${ad} -> \${gercek}\`);
}
assertEqual(indirimUygula(200, 25), 150, "200 TL'ye %25 indirim");
assertEqual(indirimUygula(500, 10), 450, "500 TL'ye %10 indirim");
assertEqual(indirimUygula(100, 0), 100, "%0 indirim sınırı");`,
    },
    quiz: {
      question: 'Gerçek bir tarayıcı açarak kullanıcının giriş yapma ve sipariş verme adımlarını baştan sona simüle eden test türü hangisidir?',
      options: ['E2E (End-to-End) Test', 'Unit Test', 'Static Typing', 'Linting'],
      correctIndex: 0,
      explanation: 'E2E (Uçtan Uca) testler, gerçek kullanıcı davranışını tüm sistem katmanları boyunca simüle eder.',
    },
    tags: ['unit test', 'integration test', 'e2e', 'playwright', 'jest', 'vitest'],
  },
  {
    id: 'test-otomasyonu',
    order: 65,
    title: 'Test otomasyonu nedir?',
    shortTitle: 'Test Otomasyonu',
    englishTerm: 'Test Automation',
    category: 'test-guvenlik',
    level: 'ileri',
    readTimeMinutes: 5,
    summary: 'Tekrarlayan test senaryolarının insan eli değmeden otomatik scriptler ve CI/CD hatlarıyla 7/24 çalıştırılması.',
    whatIsIt:
      'Test Otomasyonu, manuel olarak saatler sürecek yüzlerce test senaryosunun özel yazılımlar (Playwright, Cypress, Selenium, Appium, k6) aracılığıyla kodlanıp her kod değişikliğinde otomatik çalıştırılmasıdır.',
    whyUsed:
      'Her yeni sürümde 200 ekranı elle kontrol etmek hem çok yavaştır hem insan yorgunluğuna açıktır. Otomasyon aynı testi saniyeler içinde sıfır dikkatsizlikle binlerce kez tekrarlar.',
    howItWorks:
      'Otomasyon testleri GitHub Actions veya GitLab CI hattına bağlanır. Geliştirici Pull Request açtığında testler otomatik başlar; görsel hata veya kırık akış varsa ekran görüntüsü/video kaydıyla rapor üretir ve birleştirmeyi (Merge) engeller.',
    whereUsed: [
      'Web E2E Otomasyonu: Playwright, Cypress, Selenium',
      'Mobil Test Otomasyonu: Appium, Maestro, Detox',
      'API & Performans Yük Testi: Postman/Newman, k6, JMeter',
    ],
    realLifeAnalogy:
      'Her üretilen şişeyi bir işçinin gözle kontrol etmesi yerine, lazer sensörlü otomatik kalite kontrol hattından saniyede 100 şişe geçirmektir.',
    projectExample:
      'Bir banka her gece saat 03:00’te otomatik Playwright + k6 testlerini koşturarak sabah mesai başlamadan tüm şube ve mobil API akışlarının sağlığını doğrular.',
    processSteps: [
      { title: '1. Kritik Akış Seçimi', detail: 'Önce en sık tekrar eden ve yüksek riskli akışlar otomatize edilir.' },
      { title: '2. Kararlı Seçiciler', detail: 'Kırılgan CSS sınıfları yerine `data-testid` veya erişilebilir roller kullanılır.' },
      { title: '3. CI/CD Entegrasyonu', detail: 'Her commit ve PR’da otomatik koşum ve raporlama.' },
    ],
    keyTakeaways: [
      'Her şeyi otomatize etmeye çalışmak yerine yüksek getirili ve tekrarlayan senaryoları seçin.',
      'Kırılgan (Flaky — bazen geçip bazen kalan) testler ekibin testlere güvenini sarsar; hemen düzeltilmelidir.',
      'Test otomasyonu manuel keşif testinin yerini almaz, onu destekler.',
    ],
    relatedIds: ['unit-integration-e2e-test', 'cicd-devops', 'yazilim-testi-nedir'],
    quiz: {
      question: 'Modern web test otomasyonunda tarayıcı senaryolarını hızlı ve güvenilir çalıştırmak için en yaygın kullanılan araçlardan biri hangisidir?',
      options: ['Playwright', 'Photoshop', 'Notepad', 'WinRAR'],
      correctIndex: 0,
      explanation: 'Playwright (ve Cypress/Selenium), web uygulamalarının otomatik E2E testlerini çalıştırmak için kullanılan lider araçlardır.',
    },
    tags: ['test otomasyonu', 'playwright', 'cypress', 'selenium', 'k6', 'ci/cd'],
  },
  {
    id: 'siber-guvenlik-nedir',
    order: 66,
    title: 'Siber güvenlik nedir?',
    shortTitle: 'Siber Güvenlik',
    englishTerm: 'Cybersecurity & CIA Triad',
    category: 'test-guvenlik',
    level: 'baslangic',
    readTimeMinutes: 5,
    summary: 'Sistemleri, ağları ve verileri yetkisiz erişim, saldırı ve kesintilerden koruma bilimi; CIA Üçlüsü.',
    whatIsIt:
      'Siber Güvenlik (Cybersecurity), bilgisayar sistemlerini, yazılımları, ağları ve dijital verileri hırsızlık, hasar, fidye yazılımı (Ransomware) ve hizmet aksatma (DDoS) saldırılarına karşı koruma pratiklerinin bütünüdür.',
    whyUsed:
      'Günümüzde bankacılıktan sağlığa tüm yaşam yazılımlar üzerinde çalışır. Tek bir güvenlik açığı milyonlarca kullanıcının kişisel verilerinin çalınmasına ve kurumların felç olmasına yol açabilir.',
    howItWorks:
      'Temelinde **CIA Üçlüsü** bulunur: **Confidentiality (Gizlilik)** veriyi sadece yetkili görsün, **Integrity (Bütünlük)** veri yolda/diskte değiştirilemesin, **Availability (Erişilebilirlik)** sistem ihtiyaç duyulduğunda kesintisiz çalışsın.',
    whereUsed: [
      'Ağ güvenliği (Firewall, VPN, WAF, DDoS koruması)',
      'Uygulama güvenliği (AppSec, Sızma Testi / Pentest)',
      'Kimlik güvenliği (2FA/MFA, Zero Trust yaklaşımı)',
    ],
    realLifeAnalogy:
      'Bir bankanın yalnızca kalın kapı kilidi değil; kamera sistemi, alarmı, kasa şifresi ve güvenlik görevlileriyle "Katmanlı Savunma" (Defense in Depth) kurması gibidir.',
    projectExample:
      'Bir web uygulamasına Cloudflare WAF (Web Application Firewall), HTTPS, güçlü parola politikası ve 2FA eklemek tek bir katman aşılsa bile sistemi korur.',
    processSteps: [
      { title: 'Confidentiality (Gizlilik)', detail: 'Şifreleme ve yetki kontrolleriyle veriyi yetkisiz gözlerden koruma.' },
      { title: 'Integrity (Bütünlük)', detail: 'Hash ve dijital imzayla verinin bozulmadığını garanti etme.' },
      { title: 'Availability (Erişilebilirlik)', detail: 'Yedekleme ve DDoS korumasıyla sistemin ayakta kalması.' },
    ],
    keyTakeaways: [
      'Güvenlik sonradan eklenen bir yama değil, ilk satır koddan itibaren düşünülen bir süreçtir.',
      'En zayıf halka çoğu zaman teknik açık değil insan hatasıdır (Phishing / Oltalama saldırıları).',
      'İki Faktörlü Doğrulama (2FA/MFA) hesap ele geçirme riskini %99’a varan oranda düşürür.',
    ],
    relatedIds: ['sql-injection-xss', 'guvenli-yazilim-prensipleri', 'owasp-nedir', 'hashleme-sifreleme'],
    quiz: {
      question: 'Siber güvenliğin temelini oluşturan CIA Üçlüsü (Confidentiality, Integrity, Availability) hangi üç kavramı ifade eder?',
      options: [
        'Gizlilik, Bütünlük ve Erişilebilirlik',
        'Hız, Renk ve Boyut',
        'Donanım, Ekran ve Klavye',
        'HTML, CSS ve JavaScript',
      ],
      correctIndex: 0,
      explanation: 'CIA Triad: Gizlilik (Confidentiality), Bütünlük (Integrity) ve Erişilebilirlik (Availability) bilgi güvenliğinin üç temel direğidir.',
    },
    tags: ['siber güvenlik', 'cybersecurity', 'cia', 'ddos', 'phishing', 'waf'],
  },
  {
    id: 'sql-injection-xss',
    order: 67,
    title: 'SQL Injection ve XSS nedir?',
    shortTitle: 'SQL Injection & XSS',
    englishTerm: 'SQL Injection (SQLi) & Cross-Site Scripting (XSS)',
    category: 'test-guvenlik',
    level: 'orta',
    readTimeMinutes: 6,
    summary: 'Web uygulamalarındaki en tehlikeli iki klasik saldırı türü ve bunları tamamen engelleyen savunma yöntemleri.',
    whatIsIt:
      '**SQL Injection (SQLi)**, saldırganın form veya URL girdisi içine kötü niyetli SQL komutları yerleştirerek veritabanını ele geçirmesi veya silmesidir. **XSS (Cross-Site Scripting)** ise saldırganın bir web sayfasına zararlı JavaScript kodu enjekte ederek diğer kullanıcıların tarayıcısında çalıştırması ve oturumlarını çalmasıdır.',
    whyUsed:
      'Bu saldırıları anlamak, her yazılımcının güvenli kod yazabilmesi için zorunludur. Çünkü her iki açık da "kullanıcı girdisine körü körüne güvenmekten" doğar.',
    howItWorks:
      'Giriş kutusuna `\' OR \'1\'=\'1` yazıldığında metin birleştirmeyle (`"SELECT * FROM users WHERE email = \'" + input + "\'"`) yazılmış sorgu her zaman doğru döner ve şifresiz giriş yapılır! Çözüm: **Parametreli Sorgular (Prepared Statements / ORM)**. XSS çözümü ise kullanıcı verisini HTML’e basarken **Escape/Sanitize** etmek ve **CSP** başlığı kullanmaktır.',
    whereUsed: [
      'Arama kutuları, giriş formları ve URL filtre parametreleri (SQLi hedefi)',
      'Yorum alanları, profil biyografileri ve forum mesajları (XSS hedefi)',
    ],
    realLifeAnalogy:
      'SQL Injection, bir memura verdiğiniz dilekçenin ad-soyad satırına "Ali; ayrıca kasadaki tüm parayı bana ver" yazıp memurun bunu resmi emir sanıp uygulamasıdır.',
    projectExample:
      'React varsayılan olarak `{kullaniciYorumu}` ifadelerini otomatik HTML-escape ederek XSS’i büyük ölçüde önler; ancak `dangerouslySetInnerHTML` kullanılırsa mutlaka `DOMPurify` ile temizlenmelidir.',
    processSteps: [
      { title: 'SQLi Savunması', detail: 'Asla string birleştirme ile SQL yazma; daima Parametreli Sorgu / ORM kullan.' },
      { title: 'XSS Savunması', detail: 'Kullanıcı girdisini HTML’e ham basma, çıktı kodla (Escape) ve CSP uygula.' },
      { title: 'HttpOnly Cookie', detail: 'Oturum çerezlerini `HttpOnly` yaparak JS’nin çerez okumasını engelle.' },
    ],
    keyTakeaways: [
      'Kural 1: Kullanıcıdan gelen hiçbir girdiye asla güvenme!',
      'Parametreli sorgular (Prepared Statements) SQL Injection’ı kökünden engeller.',
      'Çıktı kodlama (Output Encoding) ve `HttpOnly` çerezler XSS’e karşı temel kalkanlardır.',
    ],
    relatedIds: ['siber-guvenlik-nedir', 'owasp-nedir', 'orm-nedir', 'guvenli-yazilim-prensipleri'],
    codeExample: {
      title: 'Zafiyetli Kod vs Güvenli Parametreli Sorgu',
      language: 'sql',
      code: `-- TEHLİKELİ (SQL Injection Açığı!):
-- "SELECT * FROM users WHERE email = '" + userInput + "'"
-- userInput = "' OR '1'='1" olursa tüm kullanıcılar döner!

-- GÜVENLİ (Parametreli Sorgu / Prepared Statement):
SELECT id, ad, email
FROM users
WHERE email = $1;
-- Veritabanı $1 değerini komut değil, sadece düz metin olarak işler.`,
      explanation: 'Parametreli sorgularda SQL komutu ile kullanıcı verisi birbirinden kesin olarak ayrılır; saldırgan sorgunun yapısını değiştiremez.',
    },
    quiz: {
      question: 'SQL Injection saldırılarını kesin olarak engellemenin en temel ve doğru yolu nedir?',
      options: [
        'Parametreli Sorgular (Prepared Statements) veya güvenli ORM kullanmak',
        'Sadece buton rengini kırmızı yapmak',
        'Veritabanı tablo adını gizlemek',
        'Kullanıcıdan büyük harfle yazmasını istemek',
      ],
      correctIndex: 0,
      explanation: 'Parametreli sorgular kullanıcı girdisini SQL kodu olarak değil yalnızca veri parametresi olarak işler.',
    },
    tags: ['sql injection', 'xss', 'güvenlik açığı', 'prepared statements', 'csp'],
  },
  {
    id: 'guvenli-yazilim-prensipleri',
    order: 68,
    title: 'Güvenli yazılım geliştirme prensipleri',
    shortTitle: 'Güvenli Yazılım Prensipleri',
    englishTerm: 'Secure Software Development (SDLC & DevSecOps)',
    category: 'test-guvenlik',
    level: 'ileri',
    readTimeMinutes: 6,
    summary: 'En az yetki, katmanlı savunma, girdi doğrulama ve bağımlılık denetimi gibi güvenli mühendislik ilkeleri.',
    whatIsIt:
      'Güvenli Yazılım Geliştirme (Secure Coding / DevSecOps), güvenliği projenin sonuna bırakmak yerine tasarım, kodlama, kod inceleme (Code Review) ve CI/CD süreçlerinin her adımına yerleştiren mühendislik disiplinidir.',
    whyUsed:
      'Küçük bir yetki kontrolü unutulması (IDOR) veya güncel olmayan bir npm/NuGet paketindeki açık, tüm kurumsal sistemin ele geçirilmesine neden olabilir.',
    howItWorks:
      'Temel prensipler: **Least Privilege** (her kullanıcı ve servis sadece ihtiyacı olan en az yetkiye sahip olsun), **Defense in Depth** (çok katmanlı savunma), **Input Validation** (sunucuda sıkı şema doğrulaması — Zod/FluentValidation) ve **Dependency Scanning** (`npm audit`, Dependabot).',
    whereUsed: [
      'API’lerde her isteğin sahip olduğu kaynağa erişim kontrolü (IDOR önleme)',
      'CI/CD içinde otomatik güvenlik taraması (SAST / DAST / Secret Scanning)',
      'Rate Limiting ile kaba kuvvet (Brute-Force) giriş saldırılarını engelleme',
    ],
    realLifeAnalogy:
      'Bir hastanede her çalışana ameliyathane ve ilaç deposu anahtarı verilmez; herkes yalnızca kendi görev alanının anahtarına sahiptir (En Az Yetki Prensibi).',
    projectExample:
      'Bir sipariş detay endpoint’i (`GET /api/siparis/105`) yalnızca "kullanıcı giriş yapmış mı?" diye bakmaz; "105 nolu sipariş gerçekten BU kullanıcıya mı ait?" kontrolünü de yapar.',
    processSteps: [
      { title: 'En Az Yetki (Least Privilege)', detail: 'Gereksiz admin veya veritabanı yazma yetkisi verme.' },
      { title: 'Sunucuda Doğrulama', detail: 'Frontend kontrolü kolayca atlanır; her veri backend’de doğrulanır.' },
      { title: 'Sır Yönetimi', detail: '`.env` dosyalarını `.gitignore`’a ekle, anahtarları düzenli yenile.' },
      { title: 'Güncel Bağımlılıklar', detail: 'Açık bulunan kütüphaneleri düzenli güncelle (`npm audit`).' },
    ],
    keyTakeaways: [
      'Güvenlik yalnızca siber güvenlik ekibinin değil, her yazılımcının sorumluluğudur.',
      'Hata mesajlarında kullanıcıya ham SQL veya Stack Trace detayı gösterilmemelidir.',
      'IDOR (başkasının ID’sini URL’ye yazarak verisini görme) en sık yapılan mantık hatalarındandır.',
    ],
    relatedIds: ['owasp-nedir', 'sql-injection-xss', 'hashleme-sifreleme', 'jwt-auth'],
    quiz: {
      question: 'Bir kullanıcıya veya servise yalnızca görevini yapmak için gereken minimum iznin verilmesi hangi prensiptir?',
      options: [
        'En Az Yetki Prensibi (Principle of Least Privilege)',
        'Sonsuz Yetki Prensibi',
        'Tek Sayfa Prensibi',
        'Önbellekleme Prensibi',
      ],
      correctIndex: 0,
      explanation: 'Least Privilege, bir hesap veya servis ele geçirilse bile saldırganın verebileceği hasarı en aza indirir.',
    },
    tags: ['devsecops', 'secure coding', 'least privilege', 'idor', 'validation'],
  },
  {
    id: 'owasp-nedir',
    order: 69,
    title: 'OWASP nedir?',
    shortTitle: 'OWASP Top 10',
    englishTerm: 'Open Worldwide Application Security Project',
    category: 'test-guvenlik',
    level: 'ileri',
    readTimeMinutes: 5,
    summary: 'Web ve API güvenliği için küresel standartları ve en kritik 10 güvenlik riskini (OWASP Top 10) yayınlayan vakıf.',
    whatIsIt:
      'OWASP (Open Worldwide Application Security Project), yazılım güvenliğini artırmak amacıyla kâr amacı gütmeden çalışan küresel açık kaynaklı topluluk ve vakıftır. En ünlü çalışması olan **OWASP Top 10**, dünyadaki web uygulamalarında en sık görülen en kritik 10 güvenlik riskini listeler.',
    whyUsed:
      'Yazılımcılara, siber güvenlik uzmanlarına ve kurumlara "Uygulamamızı hangi kritik açıklar için kontrol etmeliyiz?" sorusuna evrensel, ücretsiz ve güncel bir kontrol listesi sunar.',
    howItWorks:
      'OWASP Top 10 listesi gerçek dünya veri ihlallerine göre güncellenir. Zirvede genellikle: 1) Broken Access Control (Yetki Kontrolü Zafiyeti), 2) Cryptographic Failures (Şifreleme Hataları), 3) Injection (SQLi/XSS), 4) Insecure Design ve 5) Security Misconfiguration yer alır.',
    whereUsed: [
      'Yazılım ekiplerinin canlıya çıkmadan önceki güvenlik kontrol listeleri (OWASP ASVS)',
      'OWASP ZAP aracı ile otomatik web zafiyet taraması',
      'Kurumsal güvenlik denetimleri ve sızma testleri',
    ],
    realLifeAnalogy:
      'Dünya Sağlık Örgütü’nün (WHO) en yaygın 10 hastalık ve korunma rehberini tüm doktorlar için ücretsiz yayınlaması gibidir.',
    projectExample:
      'Bir yazılım şirketi her çeyrekte API’lerini OWASP Top 10 ve OWASP API Security Top 10 maddelerine göre denetleyip raporlar.',
    processSteps: [
      { title: 'A01: Broken Access Control', detail: 'Yetkisiz kullanıcıların başka hesapların verilerine erişebilmesi.' },
      { title: 'A02: Cryptographic Failures', detail: 'Zayıf şifreleme, HTTP kullanımı veya düz metin parola.' },
      { title: 'A03: Injection', detail: 'SQL Injection, NoSQL Injection ve Komut Enjeksiyonu.' },
      { title: 'A05: Misconfiguration', detail: 'Varsayılan şifreler, açık bırakılan debug/admin portları.' },
    ],
    keyTakeaways: [
      'OWASP kaynakları, kılavuzları (Cheat Sheet Series) ve araçları tamamen ücretsiz ve açıktır.',
      'OWASP Top 10’u bilmek her backend, frontend ve mobil geliştirici için temel mesleki yetkinliktir.',
      'Yalnızca Web için değil; OWASP API Security ve OWASP Mobile Top 10 listeleri de mevcuttur.',
    ],
    relatedIds: ['siber-guvenlik-nedir', 'sql-injection-xss', 'guvenli-yazilim-prensipleri', 'jwt-auth'],
    quiz: {
      question: 'OWASP tarafından yayınlanan ve web uygulamalarındaki en kritik güvenlik risklerini sıralayan dünyaca ünlü rehberin adı nedir?',
      options: ['OWASP Top 10', 'HTTP 404 List', 'SQL 100', 'CSS Grid Guide'],
      correctIndex: 0,
      explanation: 'OWASP Top 10, web uygulama güvenliğinde küresel referans kabul edilen en kritik 10 risk listesi ve savunma rehberidir.',
    },
    tags: ['owasp', 'owasp top 10', 'appsec', 'güvenlik', 'zafiyet'],
  },
];
