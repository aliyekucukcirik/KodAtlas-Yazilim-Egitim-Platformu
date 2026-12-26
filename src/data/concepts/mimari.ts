import { Concept } from '../../types';

export const MIMARI_CONCEPTS: Concept[] = [
  {
    id: 'middleware-nedir',
    order: 38,
    title: 'Middleware nedir?',
    shortTitle: 'Middleware',
    englishTerm: 'Middleware Pipeline',
    category: 'mimari',
    level: 'orta',
    readTimeMinutes: 5,
    summary: 'Sunucuya gelen her isteğin ana iş mantığına ulaşmadan önce sırayla geçtiği ara yazılım katmanı.',
    whatIsIt:
      'Middleware (Ara Yazılım), bir HTTP isteği sunucuya ulaştığında ana fonksiyon (Controller/Handler) çalışmadan önce ve yanıt dönmeden önce devreye giren, zincirleme (pipeline) çalışan fonksiyonlardır.',
    whyUsed:
      'Kimlik doğrulama (Auth), loglama, hata yakalama, CORS, hız sınırlama (Rate Limiting) gibi tüm endpointlerde ortak olan işleri tek bir merkezde toplar ve kod tekrarını bitirir.',
    howItWorks:
      'İstek sırayla Middleware 1 -> Middleware 2 -> Controller hattından geçer. Her middleware isterse isteği bir sonrakine (`next()`) aktarır, isterse yetkisizse doğrudan `401` dönüp zinciri keser.',
    whereUsed: [
      'JWT token doğrulama ve rol yetki kontrolü',
      'İstek süresi ölçme ve yapılandırılmış loglama',
      'Merkezi hata yakalama (Global Exception Handler) ve CORS ayarları',
    ],
    realLifeAnalogy:
      'Havaalanı güvenlik kontrol noktaları gibidir: Biniş kapısına (Controller) ulaşmadan önce sırayla Bilet Kontrolü (Auth), X-Ray (Validation) ve Pasaport Kontrolünden (Authorization) geçersiniz.',
    projectExample:
      'Bir Express veya ASP.NET Core API’sinde `rateLimitMiddleware` ekleyerek tek bir IP’nin dakikada 100’den fazla istek atıp sunucuyu kilitlemesini tüm rotalarda tek satırla engellersiniz.',
    processSteps: [
      { title: '1. İstek Gelir', detail: 'HTTP isteği sunucu pipeline’ına girer.' },
      { title: '2. Ortak Kontroller', detail: 'Log, CORS, Rate Limit ve JWT doğrulaması çalışır.' },
      { title: '3. next() veya Durdur', detail: 'Sorun yoksa Controller’a geçer, varsa hata döner.' },
    ],
    keyTakeaways: [
      'Middleware’lerin tanımlanma sırası çok önemlidir (örneğin CORS ve Auth, Controller’dan önce gelmelidir).',
      'Kesişen sorumlulukları (Cross-Cutting Concerns) iş mantığından ayırır.',
      'ASP.NET Core, Express.js, NestJS ve FastAPI’nin tamamında temel yapı taşıdır.',
    ],
    relatedIds: ['aspnet-nodejs-backend', 'jwt-auth', 'loglama-izleme-monitoring'],
    codeExample: {
      title: 'İstek Süresi Ölçen ve Yetki Kontrol Eden Middleware',
      language: 'javascript',
      code: `function logMiddleware(req, res, next) {
  const baslangic = Date.now();
  console.log(\`[\${req.method}] \${req.url} isteği başladı\`);
  next(); // Sıradaki middleware veya controller'a geç
  console.log(\`Tamamlandı: \${Date.now() - baslangic}ms\`);
}

function authMiddleware(req, res, next) {
  if (!req.headers.authorization) {
    return res.status(401).json({ hata: "Token gerekli!" });
  }
  next();
}`,
      explanation: '`next()` çağrıldığında akış bir sonraki katmana geçer; token yoksa `401` yanıtıyla istek Controller’a ulaşmadan durdurulur.',
    },
    quiz: {
      question: 'Middleware mimarisinin backend projelerinde en önemli faydası nedir?',
      options: [
        'Loglama ve kimlik doğrulama gibi ortak işlemleri tüm endpointler için tek merkezde yürütmek',
        'Veritabanı yerine düz metin dosyası kullanmak',
        'CSS animasyonlarını hızlandırmak',
        'Donanım fan hızını artırmak',
      ],
      correctIndex: 0,
      explanation: 'Middleware, her endpoint’te aynı auth/log kodunu tekrarlamayı önler ve merkezi bir kontrol hattı kurar.',
    },
    tags: ['middleware', 'pipeline', 'express', 'asp.net', 'auth', 'cors'],
  },
  {
    id: 'dependency-injection',
    order: 39,
    title: 'Dependency Injection nedir?',
    shortTitle: 'Dependency Injection',
    englishTerm: 'Dependency Injection (DI) & IoC',
    category: 'mimari',
    level: 'ileri',
    readTimeMinutes: 6,
    summary: 'Bir sınıfın ihtiyaç duyduğu bağımlılıkları içeride `new` ile üretmek yerine dışarıdan alması prensibi.',
    whatIsIt:
      'Dependency Injection (Bağımlılık Enjeksiyonu), bir sınıfın çalışmak için ihtiyaç duyduğu diğer servisleri (örneğin veritabanı deposu, e-posta servisi) kendi içinde oluşturmak yerine kurucu metot (constructor) aracılığıyla dışarıdan soyutlama (Interface) olarak almasıdır.',
    whyUsed:
      'Sınıflar arasındaki sıkı bağımlılığı (Tight Coupling) koparır. Böylece yarın MySQL’den PostgreSQL’e veya SendGrid’den AWS SES’e geçerken iş mantığı koduna dokunmazsınız ve birim test (Unit Test) yazarken sahte (Mock) servisler verebilirsiniz.',
    howItWorks:
      'Kontrolün Tersine Çevrilmesi (IoC — Inversion of Control) konteyneri bağımlılıkları kaydeder ve hangi sınıfa hangi servis gerekiyorsa otomatik olarak enjekte eder. ASP.NET Core, NestJS, Angular ve Spring Boot yerleşik DI konteynerine sahiptir.',
    whereUsed: [
      'ASP.NET Core (`builder.Services.AddScoped<...>`)',
      'Java Spring Boot, NestJS ve Angular servis mimarisi',
      'Mock servislerle izole Unit Test yazımı',
    ],
    realLifeAnalogy:
      'Bir arabanın motorunu kaputun içine kaynakla sabitlemek yerine standart bağlantı noktalarıyla takmak gibidir; gerektiğinde benzinli motoru çıkarıp elektrikli motor takabilirsiniz.',
    projectExample:
      '`SiparisServisi` doğrudan `GmailSender` yerine `IBildirimServisi` arayüzünü alır. Canlıda gerçek e-posta gönderir, test sırasında ise `FakeBildirimServisi` verilerek gerçek mail atmadan test edilir.',
    processSteps: [
      { title: '1. Soyutlama (Interface)', detail: 'Bağımlılığın sözleşmesi tanımlanır (`IEmailService`).' },
      { title: '2. Enjeksiyon', detail: 'Bağımlılık sınıfın `constructor` parametresiyle dışarıdan verilir.' },
      { title: '3. IoC Container', detail: 'Framework nesne ömürlerini (Singleton, Scoped, Transient) yönetir.' },
    ],
    keyTakeaways: [
      'SOLID prensiplerinden "Dependency Inversion" (D) ilkesinin en yaygın uygulamasıdır.',
      'Test edilebilirliği (Unit Testing) dramatik ölçüde kolaylaştırır.',
      'Kodun modüler kalmasını ve servis değişimlerinin zahmetsiz olmasını sağlar.',
    ],
    relatedIds: ['oop-nesne-yonelimli', 'clean-architecture', 'unit-integration-e2e-test', 'yazilim-tasarim-desenleri'],
    codeExample: {
      title: 'Dependency Injection ile Esnek Bildirim Servisi',
      language: 'javascript',
      code: `// Bağımlılık dışarıdan enjekte edilir (Tight Coupling yok!)
class SiparisServisi {
  constructor(bildirimServisi) {
    this.bildirim = bildirimServisi;
  }
  siparisOlustur(kullanici) {
    return this.bildirim.gonder(\`\${kullanici}, siparişiniz alındı!\`);
  }
}

const smsServisi = { gonder: (m) => "[SMS] " + m };
const emailServisi = { gonder: (m) => "[EMAIL] " + m };

console.log(new SiparisServisi(smsServisi).siparisOlustur("Can"));
console.log(new SiparisServisi(emailServisi).siparisOlustur("Ece"));`,
      explanation: '`SiparisServisi` kodunu hiç değiştirmeden hem SMS hem E-posta servisiyle çalıştırabiliyoruz.',
      runnableJs: `class SiparisServisi {
  constructor(bildirimServisi) { this.bildirim = bildirimServisi; }
  siparisOlustur(kullanici) { return this.bildirim.gonder(\`\${kullanici}, siparişiniz onaylandı!\`); }
}
const sms = { gonder: (m) => "[SMS] " + m };
const mail = { gonder: (m) => "[EMAIL] " + m };
console.log(new SiparisServisi(sms).siparisOlustur("Can"));
console.log(new SiparisServisi(mail).siparisOlustur("Ece"));`,
    },
    quiz: {
      question: 'Dependency Injection (DI) kullanmanın en büyük iki avantajı nedir?',
      options: [
        'Gevşek bağlılık (Loose Coupling) ve kolay birim testi (Unit Testing)',
        'HTML dosyalarını küçültme ve renk seçimi',
        'İnternetsiz çalışma ve daha hızlı SSD',
        'Veritabanına hiç ihtiyaç duymama',
      ],
      correctIndex: 0,
      explanation: 'DI, sınıfları somut bağımlılıklardan kurtarır ve testlerde sahte (mock) bağımlılıklar enjekte edilmesini sağlar.',
    },
    tags: ['dependency injection', 'di', 'ioc', 'solid', 'mimari'],
  },
  {
    id: 'clean-architecture',
    order: 40,
    title: 'Clean Architecture nedir?',
    shortTitle: 'Clean Architecture',
    englishTerm: 'Clean Architecture (Uncle Bob)',
    category: 'mimari',
    level: 'ileri',
    readTimeMinutes: 6,
    summary: 'İş kurallarını framework, veritabanı ve arayüz detaylarından tamamen bağımsız tutan katmanlı yazılım mimarisi.',
    whatIsIt:
      'Clean Architecture (Temiz Mimari — Robert C. Martin), yazılımı eş merkezli katmanlara ayırır: En merkezde iş kuralları (Domain/Entities), çevresinde kullanım senaryoları (Application/Use Cases), en dışta ise veritabanı, API ve UI gibi değişebilir teknik detaylar (Infrastructure/Presentation) yer alır.',
    whyUsed:
      'Teknolojiler ve veritabanları yıllar içinde değişir ama şirketin temel iş kuralları kalıcıdır. Clean Architecture sayesinde veritabanını veya web framework’ünü değiştirseniz bile çekirdek iş mantığınız bozulmaz.',
    howItWorks:
      'Tek bir altın kural vardır — Bağımlılık Kuralı (Dependency Rule): Dış katmanlar iç katmanları bilebilir ama iç katmanlar (Domain) dış katmanlardan (SQL, React, ASP.NET) asla haberdar olmaz!',
    whereUsed: [
      'Uzun ömürlü, büyük ekiplerin çalıştığı kurumsal backend projeleri',
      'Bankacılık, sigorta ve e-ticaret çekirdek sistemleri',
      'Karmaşık mobil uygulamalar (Flutter / Android Clean Architecture)',
    ],
    realLifeAnalogy:
      'Bir saat mekanizması gibi düşünün: Çarklar (Domain) zamanı hesaplar; saatin kasası, kayışı veya camı (UI/DB) değişse bile iç mekanizma kusursuz çalışmaya devam eder.',
    projectExample:
      'Bir .NET projesinde 4 katman açılır: `Core.Domain`, `Core.Application`, `Infrastructure` (EF Core, Redis) ve `WebAPI`. İş kuralları hiçbir veritabanı paketi olmadan saf C# ile test edilir.',
    processSteps: [
      { title: '1. Domain (Merkez)', detail: 'Varlıklar (Entities) ve saf iş kuralları; sıfır dış bağımlılık.' },
      { title: '2. Application', detail: 'Use Cases (örn. `CreateOrderHandler`) ve arayüz sözleşmeleri.' },
      { title: '3. Infrastructure', detail: 'Veritabanı (SQL/ORM), e-posta, dosya depolama uygulamaları.' },
      { title: '4. Presentation', detail: 'REST API Controller’ları, GraphQL veya UI katmanı.' },
    ],
    keyTakeaways: [
      'Bağımlılık yönü her zaman dıştan içe (Domain’e) doğru olmalıdır.',
      'Küçük bir MVP için aşırı karmaşık (over-engineering) olabilir; orta ve büyük projelerde parlar.',
      'Dependency Injection, Clean Architecture’ı mümkün kılan temel mekanizmadır.',
    ],
    relatedIds: ['dependency-injection', 'oop-nesne-yonelimli', 'microservice-mimarisi', 'yazilim-tasarim-desenleri'],
    quiz: {
      question: 'Clean Architecture’ın temel "Bağımlılık Kuralı"na göre en merkezde yer alan ve dış teknolojilerden bağımsız katman hangisidir?',
      options: ['Domain (İş Kuralları & Varlıklar)', 'PostgreSQL Sürücüsü', 'CSS Stil Dosyaları', 'Nginx Ayarları'],
      correctIndex: 0,
      explanation: 'Domain katmanı sistemin kalbidir ve hiçbir veritabanı, UI veya web framework’üne bağımlı olmamalıdır.',
    },
    tags: ['clean architecture', 'domain', 'katmanlı mimari', 'solid', 'mimari'],
  },
  {
    id: 'microservice-mimarisi',
    order: 41,
    title: 'Microservice mimarisi nedir?',
    shortTitle: 'Microservices',
    englishTerm: 'Microservice Architecture vs Monolith',
    category: 'mimari',
    level: 'ileri',
    readTimeMinutes: 6,
    summary: 'Büyük bir uygulamayı tek parça (Monolit) yerine bağımsız geliştirilip ölçeklenebilen küçük servislere bölme mimarisi.',
    whatIsIt:
      'Mikroservis mimarisi, bir sistemi her biri tek bir iş alanından sorumlu (Kullanıcı Servisi, Ödeme Servisi, Kargo Servisi), kendi veritabanına sahip, bağımsız olarak dağıtılabilen küçük servisler topluluğu olarak tasarlamaktır.',
    whyUsed:
      'Büyük monolitik projelerde tek bir satır değişiklik için tüm sistemin yeniden derlenmesi gerekir ve ödeme modülündeki bir çökme tüm siteyi kapatır. Mikroservislerde her ekip kendi servisini bağımsız geliştirip ölçekleyebilir.',
    howItWorks:
      'İstemciler tek bir giriş kapısı olan API Gateway’e bağlanır. Servisler birbirleriyle senkron (REST/gRPC) veya asenkron (Message Queue — RabbitMQ/Kafka) haberleşir. Docker ve Kubernetes ile yönetilir.',
    whereUsed: [
      'Netflix, Amazon, Uber, Trendyol gibi çok yüksek trafikli dev platformlar',
      'Onlarca farklı geliştirme ekibinin paralel çalıştığı büyük teknoloji şirketleri',
    ],
    realLifeAnalogy:
      'Monolit, tek bir dev dükkânda hem manav hem fırın hem kasap işletmektir (elektrik giderse hepsi durur). Mikroservis ise her biri bağımsız çalışan uzman dükkânlardan oluşan bir AVM’dir.',
    projectExample:
      'Efsane Cuma kampanyasında yalnızca "Sipariş Servisi" ve "Ödeme Servisi" 20 kopyaya çıkarılır; "Profil Servisi" tek kopyada kalarak sunucu maliyetinden tasarruf edilir.',
    processSteps: [
      { title: 'API Gateway', detail: 'Tüm dış istekleri karşılar, yetki kontrolü yapıp ilgili servise iletir.' },
      { title: 'Bağımsız Servisler', detail: 'Her servis kendi dilini (Go, Node, .NET) ve kendi DB’sini seçebilir.' },
      { title: 'Asenkron İletişim', detail: 'RabbitMQ/Kafka ile servisler birbirini beklemeden haberleşir.' },
    ],
    keyTakeaways: [
      'Her projeye mikroservisle başlamak hatadır! Küçük ekipler için "Modüler Monolit" çok daha doğru bir başlangıçtır.',
      'Mikroservisler dağıtık sistem karmaşıklığı (ağ gecikmesi, dağıtık loglama, veri tutarlılığı) getirir.',
      'En büyük gücü bağımsız ölçekleme ve ekip özerkliğidir.',
    ],
    relatedIds: ['docker-konteyner', 'kuyruklama-message-queue', 'loglama-izleme-monitoring', 'clean-architecture'],
    quiz: {
      question: 'Mikroservis mimarisinde istemcilerin tüm servislere tek bir merkezden ulaşmasını sağlayan bileşene ne ad verilir?',
      options: ['API Gateway', 'Primary Key', 'CSS Grid', 'BIOS'],
      correctIndex: 0,
      explanation: 'API Gateway, yönlendirme, kimlik doğrulama ve hız sınırlama işlemlerini merkezi olarak üstlenen giriş kapısıdır.',
    },
    tags: ['microservice', 'monolit', 'api gateway', 'dağıtık sistemler', 'mimari'],
  },
  {
    id: 'kuyruklama-message-queue',
    order: 42,
    title: 'Kuyruklama (Message Queue) nedir?',
    shortTitle: 'Message Queue',
    englishTerm: 'Message Queue & Event-Driven (RabbitMQ, Kafka)',
    category: 'mimari',
    level: 'ileri',
    readTimeMinutes: 6,
    summary: 'Ağır veya anlık trafik patlaması yaratan işleri sıraya alıp arka planda asenkron işleyen kuyruk mimarisi.',
    whatIsIt:
      'Mesaj Kuyruğu (Message Queue — RabbitMQ, Apache Kafka, AWS SQS), servislerin birbirini doğrudan beklemek zorunda kalmadan mesajları (iş görevlerini) bir aracıya (Broker) bıraktığı ve tüketici servislerin (Consumers/Workers) bu işleri sırayla işlediği asenkron iletişim yapısıdır.',
    whyUsed:
      'Kullanıcı "Sipariş Ver" dediğinde fatura PDF’i üretmek, e-posta atmak ve kargo API’sine bağlanmak 6 saniye sürebilir. Kuyruk sayesinde kullanıcıya 100ms’de "Siparişiniz alındı!" denir; ağır işler arka planda güvenle tamamlanır.',
    howItWorks:
      'Üretici (Producer) kuyruğa bir mesaj bırakır (`{ tip: "FATURA_OLUSTUR", siparisId: 901 }`). Broker mesajı güvenle saklar. Arka plandaki Worker (Consumer) servisleri kuyruktan mesajı alır, işler ve onaylar (ACK). Worker çökerse mesaj kaybolmaz, tekrar denenir.',
    whereUsed: [
      'E-posta, SMS ve Push bildirim gönderimi',
      'Video işleme, PDF fatura üretimi ve rapor oluşturma',
      'E-ticaret kampanya anlarında saniyede on binlerce siparişi çökmeden karşılama',
    ],
    realLifeAnalogy:
      'Popüler bir kahvecide kasa (Producer) siparişi alıp fişi sıraya (Queue) koyar ve sıradaki müşteriyi alır. Arkadaki baristalar (Consumers) fişleri sırayla alıp kahveleri hazırlar.',
    projectExample:
      'YouTube’a video yüklediğinizde yükleme hemen biter; 4K/1080p/720p dönüştürme görevleri bir Message Queue’ya atılır ve arka plandaki onlarca sunucu paralel işler.',
    processSteps: [
      { title: '1. Producer (Üretici)', detail: 'API görevi hızlıca kuyruğa bırakır ve kullanıcıya hemen yanıt döner.' },
      { title: '2. Broker (Queue)', detail: 'Mesajları FIFO sırasıyla bellekte/diskte güvenle tutar.' },
      { title: '3. Consumer (Worker)', detail: 'Mesajı alır, ağır işlemi yapar ve başarılıysa onaylar (ACK).' },
    ],
    keyTakeaways: [
      'Kullanıcı bekleme süresini (latency) dramatik biçimde düşürür.',
      'Ani trafik dalgalanmalarında (Traffic Spike) veritabanının çökmesini önler (Buffering).',
      'RabbitMQ klasik görev kuyrukları, Apache Kafka ise çok yüksek hacimli veri akışı (Event Streaming) için liderdir.',
    ],
    relatedIds: ['microservice-mimarisi', 'veri-yapilari-algoritmalar', 'cache-onbellekleme'],
    simulationId: 'message-queue',
    quiz: {
      question: 'Message Queue (Mesaj Kuyruğu) kullanımının sistem mimarisine sağladığı temel fayda nedir?',
      options: [
        'Ağır işlemleri asenkron hale getirip servisleri birbirinden bağımsız ve dayanıklı kılmak',
        'SQL tablolarını tamamen silmek',
        'Tarayıcı önbelleğini büyütmek',
        'İnternet kablosunu hızlandırmak',
      ],
      correctIndex: 0,
      explanation: 'Mesaj kuyrukları servisleri gevşek bağlar, ani yükleri tamponlar ve ağır işlerin arka planda güvenle işlenmesini sağlar.',
    },
    tags: ['message queue', 'rabbitmq', 'kafka', 'asenkron', 'worker', 'broker'],
  },
  {
    id: 'loglama-izleme-monitoring',
    order: 43,
    title: 'Loglama ve izleme (Monitoring) nedir?',
    shortTitle: 'Loglama & Monitoring',
    englishTerm: 'Logging, Monitoring & Observability',
    category: 'mimari',
    level: 'ileri',
    readTimeMinutes: 5,
    summary: 'Canlı sistemdeki hataları, performans darboğazlarını ve sistem sağlığını anlık görebilme (Gözlemlenebilirlik) disiplini.',
    whatIsIt:
      'Loglama (Logging), uygulamanın çalışırken ürettiği olayların ve hataların zaman damgalı kayıt altına alınmasıdır. İzleme (Monitoring) ise CPU, RAM, yanıt süresi ve hata oranı gibi metriklerin gerçek zamanlı panellerde takip edilip sorun çıktığında otomatik alarm verilmesidir.',
    whyUsed:
      'Canlı sistemde kullanıcı "Ödeme yapamıyorum!" dediğinde kör uçuş yapamazsınız. Loglama ve izleme olmadan sorunun nedenini bulmak karanlıkta iğne aramaya benzer.',
    howItWorks:
      'Gözlemlenebilirliğin (Observability) 3 sütunu vardır: Logs (olay kayıtları — ELK Stack/Loki), Metrics (sayısal ölçümler — Prometheus + Grafana) ve Traces (mikroservisler arası istek takibi — OpenTelemetry). Hata takibinde Sentry çok yaygındır.',
    whereUsed: [
      'Sentry: Canlıdaki istisna (Exception) hatalarını satır numarasıyla anlık yakalama',
      'Prometheus + Grafana: Sunucu CPU, bellek, saniyedeki istek sayısı (RPS) grafikleri',
      'Alerting: Hata oranı %1’i geçince ekibe Slack/PagerDuty bildirimi gitmesi',
    ],
    realLifeAnalogy:
      'Uçağın kokpitindeki göstergeler "Monitoring", kara kutu ise "Logging"dir. Pilot göstergelerden arızayı anında görür; kaza olursa kara kutudan sebebi çözülür.',
    projectExample:
      'Bir API’de her isteğe benzersiz bir `Correlation-ID` atanır; böylece 5 farklı mikroservisten geçen tek bir hatalı siparişin tüm logları saniyeler içinde birleştirilir.',
    processSteps: [
      { title: 'Yapısal Loglama (JSON)', detail: 'INFO, WARN, ERROR seviyelerinde aranabilir loglar.' },
      { title: 'Metrikler (Grafana)', detail: 'Yanıt süresi (p95/p99), hata oranı ve kaynak kullanımı.' },
      { title: 'Alarm (Alerting)', detail: 'Kullanıcı fark etmeden önce geliştirici ekibe otomatik uyarı.' },
    ],
    keyTakeaways: [
      'Loglara asla kullanıcı şifresi, kredi kartı numarası veya JWT token yazmayın!',
      'Structured Logging (JSON formatında log) arama ve filtrelemeyi çok kolaylaştırır.',
      'Observability = Logs + Metrics + Distributed Tracing.',
    ],
    relatedIds: ['middleware-nedir', 'microservice-mimarisi', 'cicd-devops'],
    quiz: {
      question: 'Loglama yaparken güvenlik açısından KESİNLİKLE log dosyalarına yazılmaması gereken bilgi hangisidir?',
      options: [
        'Kullanıcı şifreleri, kredi kartı bilgileri ve gizli API anahtarları',
        'HTTP durum kodları (200, 404)',
        'İşlem süresi (milisaniye)',
        'Zaman damgası (Timestamp)',
      ],
      correctIndex: 0,
      explanation: 'Hassas kişisel veriler ve kimlik bilgileri loglara yazılırsa ciddi veri ihlali riski doğar.',
    },
    tags: ['logging', 'monitoring', 'observability', 'grafana', 'prometheus', 'sentry'],
  },
  {
    id: 'cache-onbellekleme',
    order: 44,
    title: 'Cache (Önbellekleme) nedir?',
    shortTitle: 'Cache (Önbellekleme)',
    englishTerm: 'Caching (Redis, CDN, Browser Cache)',
    category: 'mimari',
    level: 'ileri',
    readTimeMinutes: 6,
    summary: 'Sık erişilen verileri RAM gibi çok hızlı bir katmanda geçici tutarak sistem yanıt hızını katlayan teknik.',
    whatIsIt:
      'Cache (Önbellekleme), üretilmesi veya veritabanından okunması maliyetli olan sık kullanılan verilerin bir kopyasını çok hızlı erişilebilen bellek katmanında (Redis, Memcached, Tarayıcı veya CDN) belirli bir süre (TTL) saklamaktır.',
    whyUsed:
      '10.000 kullanıcı aynı anda ana sayfadaki popüler ürünleri görüntülerken her biri için veritabanına aynı ağır sorguyu atmak sunucuyu çökertir. Cache ile veri RAM’den 1–2 milisaniyede döner ve veritabanı yükü %95 azalır.',
    howItWorks:
      'İstek geldiğinde önce Cache kontrol edilir: Veri varsa **Cache Hit** (anında döner). Veri yoksa **Cache Miss** olur; veri veritabanından çekilir, bir kopyası TTL (yaşam süresi — örn. 60 sn) ile Cache’e yazılır ve kullanıcıya döner.',
    whereUsed: [
      'Redis / Memcached: Backend API yanıtları, oturum verileri, döviz kurları',
      'CDN (Cloudflare): Görsellerin ve JS/CSS dosyalarının kullanıcıya en yakın sunucudan sunulması',
      'Tarayıcı Önbelleği & CPU L1/L2/L3 Cache',
    ],
    realLifeAnalogy:
      'Çok sık aradığınız bir telefon numarasını her seferinde rehberde (Veritabanı) aramak yerine aklınızda (Cache) tutmanızdır.',
    projectExample:
      'Bir haber sitesinin ana sayfası her saniye binlerce kez açılır; veritabanına saniyede 5000 sorgu atmak yerine ana sayfa verisi Redis’te 30 saniye önbelleklenir.',
    processSteps: [
      { title: '1. Cache Kontrolü', detail: 'Uygulama önce Redis/Cache katmanına sorar.' },
      { title: '2. Cache Hit (~2ms)', detail: 'Veri önbellekte varsa DB’ye hiç gitmeden döner.' },
      { title: '3. Cache Miss (~120ms)', detail: 'DB’den çekilir, TTL süresiyle Cache’e kaydedilir.' },
      { title: '4. Invalidation', detail: 'Veri güncellendiğinde eski önbellek temizlenir.' },
    ],
    keyTakeaways: [
      'Cache-Aside en yaygın önbellekleme desenidir.',
      'Her cache kaydına mutlaka mantıklı bir TTL (Time-To-Live) verilmelidir.',
      'Önbellek geçersiz kılma (Cache Invalidation) yazılım dünyasının en zorlu ama kritik konularından biridir.',
    ],
    relatedIds: ['ram-nedir', 'veritabani-yedekleme-optimizasyon', 'sql-nosql'],
    simulationId: 'cache-flow',
    quiz: {
      question: 'İstenen verinin önbellekte hazır bulunup veritabanına gitmeden hızla dönmesine ne ad verilir?',
      options: ['Cache Hit', 'Cache Miss', 'SQL Injection', 'Deadlock'],
      correctIndex: 0,
      explanation: 'Cache Hit, verinin önbellekte bulunduğu ve çok düşük gecikmeyle sunulduğu durumdur.',
    },
    tags: ['cache', 'önbellek', 'redis', 'cdn', 'ttl', 'performans'],
  },
  {
    id: 'hashleme-sifreleme',
    order: 45,
    title: 'Hashleme ve şifreleme nedir?',
    shortTitle: 'Hashleme & Şifreleme',
    englishTerm: 'Hashing vs Encryption (Cryptography)',
    category: 'mimari',
    level: 'orta',
    readTimeMinutes: 6,
    summary: 'Tek yönlü özetleme (Hash: bcrypt/SHA-256) ile anahtarla geri çözülebilen şifreleme (AES/RSA) arasındaki kritik fark.',
    whatIsIt:
      'Hashleme (Özetleme), herhangi bir veriyi sabit uzunlukta benzersiz bir parmak izine dönüştüren **tek yönlü** işlemdir; hash değerinden orijinal veri geri elde edilemez. Şifreleme (Encryption) ise veriyi bir anahtar yardımıyla okunamaz hale getirip doğru anahtarla **geri çözülebilen** çift yönlü işlemdir.',
    whyUsed:
      'Kullanıcı parolaları veritabanına ASLA düz metin (plain text) veya geri çözülebilir şifreli şekilde kaydedilmez; **Salt + Hash (bcrypt/Argon2)** ile saklanır. Kart numarası, mesajlaşma ve HTTPS trafiği ise geri okunabilmesi gerektiği için **Şifreleme (AES/TLS)** ile korunur.',
    howItWorks:
      'Parola kaydında rastgele bir "Salt" (tuz) eklenip Argon2/bcrypt ile hashlenir. Giriş yapılırken kullanıcının girdiği parola aynı şekilde hashlenir ve veritabanındaki hash ile karşılaştırılır. Şifrelemede ise Simetrik (aynı anahtar — AES-256) veya Asimetrik (Açık/Özel anahtar — RSA) kullanılır.',
    whereUsed: [
      'Hashleme (Argon2 / bcrypt): Kullanıcı parolalarının güvenli saklanması',
      'Hashleme (SHA-256): Dosya bütünlüğü doğrulama, Git commit ID’leri, Blockchain',
      'Şifreleme (AES / RSA / TLS): HTTPS trafiği, WhatsApp uçtan uca şifreleme, hassas veri saklama',
    ],
    realLifeAnalogy:
      'Hashleme, bir elmayı püre haline getirmektir (püreden tekrar elma yapamazsınız). Şifreleme ise elmayı anahtarlı bir kasaya kilitlemektir (anahtarı olan geri çıkarabilir).',
    projectExample:
      'Veritabanı çalınsa bile parolalar `bcrypt` ile salt+hash olarak saklandığı için saldırgan kullanıcıların gerçek parolalarını okuyamaz.',
    processSteps: [
      { title: 'Hashing (Tek Yönlü)', detail: 'Geri döndürülemez (Argon2, bcrypt, SHA-256).' },
      { title: 'Salting (Tuzlama)', detail: 'Aynı şifreyi kullanan iki kişide bile farklı hash üretir.' },
      { title: 'Simetrik Şifreleme', detail: 'Şifreleme ve çözme için tek gizli anahtar (AES-256).' },
      { title: 'Asimetrik Şifreleme', detail: 'Public Key ile şifrele, Private Key ile çöz (RSA/ECC).' },
    ],
    keyTakeaways: [
      'Parolalar için MD5 veya SHA-1 KESİNLİKLE kullanılmaz; Argon2id veya bcrypt kullanılmalıdır.',
      'Hashleme geri döndürülemez, Şifreleme anahtarla geri döndürülür.',
      'Salt (tuzlama), Rainbow Table saldırılarını etkisiz kılar.',
    ],
    relatedIds: ['jwt-auth', 'internet-http-https', 'siber-guvenlik-nedir', 'guvenli-yazilim-prensipleri'],
    quiz: {
      question: 'Kullanıcı parolalarını veritabanında saklamak için en doğru ve güvenli yöntem hangisidir?',
      options: [
        'Rastgele Salt ekleyerek Argon2 veya bcrypt ile hashlemek',
        'Düz metin (Plain Text) olarak kaydetmek',
        'Base64 ile kodlayıp kaydetmek',
        'MD5 ile tuzlamadan hashlemek',
      ],
      correctIndex: 0,
      explanation: 'Argon2 ve bcrypt, kaba kuvvet saldırılarını yavaşlatmak üzere tasarlanmış modern salt destekli parola hashleme algoritmalarıdır.',
    },
    tags: ['hash', 'şifreleme', 'bcrypt', 'argon2', 'aes', 'rsa', 'kriptografi'],
  },
  {
    id: 'jwt-auth',
    order: 46,
    title: 'JWT, Authentication ve Authorization nedir?',
    shortTitle: 'JWT, AuthN & AuthZ',
    englishTerm: 'JSON Web Token, Authentication & Authorization',
    category: 'mimari',
    level: 'orta',
    readTimeMinutes: 7,
    summary: 'Kimlik doğrulama ("Sen kimsin?"), yetkilendirme ("Neler yapabilirsin?") ve modern JWT token mimarisi.',
    whatIsIt:
      'Authentication (Kimlik Doğrulama — AuthN) kullanıcının kim olduğunu kanıtlamasıdır (giriş yapma). Authorization (Yetkilendirme — AuthZ) ise doğrulanan kullanıcının hangi kaynaklara erişebileceğidir (Admin vs Standart Üye). JWT (JSON Web Token), bu kimlik bilgisini dijital imzayla güvenli biçimde taşıyan kompakt bir standarttır.',
    whyUsed:
      'REST API’ler ve mobil uygulamalar durumsuzdur (stateless). Sunucunun belleğinde milyonlarca oturum tutmak yerine, imzalı JWT ile her istekte kullanıcının kimliği hızlıca doğrulanır.',
    howItWorks:
      'Kullanıcı giriş yaptığında sunucu 3 parçalı bir JWT üretir: `Header.Payload.Signature`. İstemci sonraki isteklerde `Authorization: Bearer <token>` başlığıyla bunu gönderir. Sunucu yalnızca gizli anahtarıyla imzayı (Signature) kontrol ederek token’ın değiştirilmediğinden emin olur.',
    whereUsed: [
      'Single Page Applications (React/Vue) + REST API kimlik yönetimi',
      'Mobil uygulamalar ve mikroservisler arası güvenli oturum paylaşımı',
      'OAuth 2.0 ve OpenID Connect ("Google ile Giriş Yap") sistemleri',
    ],
    realLifeAnalogy:
      'Havaalanında kimliğinizi göstermek "Authentication", biniş kartınızın sizi Ekonomi mi yoksa Business Lounge’a mı alacağını belirlemesi "Authorization", sahtesi yapılamayan barkodlu biniş kartı ise "JWT"dir.',
    projectExample:
      'Kısa ömürlü Access Token (15 dk) + HttpOnly Cookie’de tutulan Refresh Token (7 gün) ikilisi modern güvenli oturum yönetiminin altın standardıdır.',
    processSteps: [
      { title: '1. Login (AuthN)', detail: 'Kullanıcı e-posta/şifre gönderir, sunucu doğrular.' },
      { title: '2. JWT İmzalama', detail: 'Sunucu Header + Payload’ı Secret Key ile imzalayıp döner.' },
      { title: '3. Bearer İsteği', detail: 'İstemci korumalı API’ye token ile istek atar.' },
      { title: '4. Doğrulama & Yetki (AuthZ)', detail: 'İmza geçerliyse ve rol uygunsa veri döner.' },
    ],
    keyTakeaways: [
      'Authentication = "Kimsin?", Authorization = "Buna iznin var mı?"',
      'JWT’nin Payload kısmı şifreli DEĞİLDİR (Base64Url kodludur); içine asla parola gibi gizli veri koymayın!',
      'İmza (Signature) kısmı sayesinde token içeriği değiştirilirse sunucu bunu anında reddeder.',
    ],
    relatedIds: ['hashleme-sifreleme', 'api-rest-api', 'middleware-nedir', 'owasp-nedir'],
    simulationId: 'jwt-auth',
    quiz: {
      question: 'Sisteme giriş yapmış bir kullanıcının "Admin panelini silebilme" iznine sahip olup olmadığını kontrol etmek hangisidir?',
      options: [
        'Authorization (Yetkilendirme)',
        'Authentication (Kimlik Doğrulama)',
        'DNS Çözümleme',
        'Caching',
      ],
      correctIndex: 0,
      explanation: 'Authentication kimliği doğrular; Authorization ise o kimliğin hangi işlemlere yetkili olduğunu belirler.',
    },
    tags: ['jwt', 'authentication', 'authorization', 'oauth', 'token', 'güvenlik'],
  },
  {
    id: 'yazilim-tasarim-desenleri',
    order: 47,
    title: 'Yazılım tasarım desenleri nelerdir?',
    shortTitle: 'Tasarım Desenleri',
    englishTerm: 'Software Design Patterns (GoF)',
    category: 'mimari',
    level: 'ileri',
    readTimeMinutes: 6,
    summary: 'Yazılım mühendisliğinde sık tekrar eden mimari problemlere kanıtlanmış, yeniden kullanılabilir çözüm kalıpları.',
    whatIsIt:
      'Tasarım Desenleri (Design Patterns), nesne yönelimli yazılımda sıkça karşılaşılan yapısal sorunlar için yıllar içinde kanıtlanmış genel çözüm şablonlarıdır. Üç ana gruba ayrılır: Yaratımsal (Creational), Yapısal (Structural) ve Davranışsal (Behavioral).',
    whyUsed:
      'Tekerleği yeniden icat etmeyi önler, ekiplere ortak bir mimari dil kazandırır ("Burada Strategy Pattern kullanalım") ve kodun gelecekteki değişikliklere dirençli olmasını sağlar.',
    howItWorks:
      'En popüler desenler: **Singleton** (tek örnek), **Factory** (nesne üretimini soyutlama), **Strategy** (çalışma anında algoritma/ödeme yöntemi değiştirme), **Observer** (olay abonelik sistemi) ve **Repository** (veritabanı erişimini soyutlama).',
    whereUsed: [
      'Singleton: Veritabanı bağlantı havuzu, konfigürasyon yöneticisi',
      'Observer: React state güncellemeleri, EventEmitter, bildirim sistemleri',
      'Strategy: Farklı kargo veya indirim hesaplama algoritmalarını if/else yığını olmadan yönetme',
    ],
    realLifeAnalogy:
      'İnşaat mühendisliğindeki köprü kemeri veya kiriş standartları gibidir; her köprüde fiziği sıfırdan keşfetmez, kanıtlanmış yapı kalıplarını uygularsınız.',
    projectExample:
      'Bir e-ticaret sepetinde 10 farklı indirim kuponu kuralını dev bir `if/else` bloğu yerine `Strategy Pattern` ile her kuralı ayrı temiz bir sınıfa ayırabilirsiniz.',
    processSteps: [
      { title: 'Creational (Yaratımsal)', detail: 'Singleton, Factory, Builder — nesne oluşturma kontrolü.' },
      { title: 'Structural (Yapısal)', detail: 'Adapter, Decorator, Facade — sınıfları esnek birleştirme.' },
      { title: 'Behavioral (Davranışsal)', detail: 'Observer, Strategy, Command — nesneler arası iletişim.' },
    ],
    keyTakeaways: [
      'Tasarım desenleri hazır kod değil, probleme uyarlanan kavramsal şablonlardır.',
      'Her yere zorla desen koymaya çalışmak (Over-engineering) kodu gereksiz karmaşıklaştırır.',
      'Strategy, Factory, Observer ve Repository günlük backend/frontend işlerinde en sık kullanılanlardır.',
    ],
    relatedIds: ['oop-nesne-yonelimli', 'clean-architecture', 'dependency-injection'],
    codeExample: {
      title: 'Strategy Pattern ile Temiz Kargo Hesaplama',
      language: 'javascript',
      code: `const kargoStratejileri = {
  standart: (agirlik) => agirlik * 15,
  ekspres:  (agirlik) => agirlik * 35 + 20,
  ucretsiz: () => 0,
};

function kargoHesapla(tip, agirlik) {
  const strateji = kargoStratejileri[tip];
  return strateji ? strateji(agirlik) : 0;
}

console.log("Standart (3kg):", kargoHesapla("standart", 3), "TL");
console.log("Ekspres (3kg):", kargoHesapla("ekspres", 3), "TL");`,
      explanation: 'Yeni bir kargo firması eklendiğinde mevcut fonksiyonu bozmadan sadece yeni stratejiyi eklemek yeterlidir (Open/Closed Principle).',
      runnableJs: `const kargoStratejileri = {
  standart: (kg) => kg * 15,
  ekspres:  (kg) => kg * 35 + 20,
  ucretsiz: () => 0,
};
console.log("Standart (3kg):", kargoStratejileri.standart(3), "TL");
console.log("Ekspres (3kg):", kargoStratejileri.ekspres(3), "TL");
console.log("Ücretsiz Kampanya:", kargoStratejileri.ucretsiz(3), "TL");`,
    },
    quiz: {
      question: 'Bir nesnede değişiklik olduğunda ona abone olan diğer bileşenlerin otomatik haberdar edilmesini sağlayan tasarım deseni hangisidir?',
      options: ['Observer Pattern', 'Singleton Pattern', 'SQL Join', 'TCP Handshake'],
      correctIndex: 0,
      explanation: 'Observer (Gözlemci) deseni, yayıncı-abone (pub/sub) ilişkisi kurarak olay tabanlı güncellemeler sağlar.',
    },
    tags: ['design patterns', 'tasarım desenleri', 'singleton', 'factory', 'strategy', 'observer'],
  },
];
