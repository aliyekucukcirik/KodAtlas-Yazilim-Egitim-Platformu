import { Concept } from '../../types';

export const DONANIM_CONCEPTS: Concept[] = [
  {
    id: 'bilgisayar-nedir',
    order: 1,
    title: 'Bilgisayar nedir, nasıl çalışır?',
    shortTitle: 'Bilgisayar',
    englishTerm: 'Computer & Von Neumann Architecture',
    category: 'donanim',
    level: 'baslangic',
    readTimeMinutes: 5,
    summary: 'Girdi alan, bu veriyi işleyen, depolayan ve anlamlı çıktı üreten elektronik makinenin temel çalışma döngüsü.',
    whatIsIt:
      'Bilgisayar; klavye, fare, sensör veya ağ üzerinden ham veri (girdi) alan, bu veriyi merkezi işlem biriminde (CPU) program komutlarına göre işleyen, geçici ya da kalıcı bellekte saklayan ve ekran, hoparlör veya dosya olarak sonuç (çıktı) üreten programlanabilir elektronik bir sistemdir.',
    whyUsed:
      'İnsanların saatlerce sürecek matematiksel hesaplamalarını, veri analizlerini, iletişim ve otomasyon süreçlerini saniyede milyarlarca işlem hızıyla hatasız gerçekleştirmek için kullanılır.',
    howItWorks:
      'Modern bilgisayarların neredeyse tamamı Von Neumann Mimarisi ile çalışır: Girdi (Input) -> İşleme (Process) -> Depolama (Storage) -> Çıktı (Output). Açılışta BIOS/UEFI donanımı kontrol eder, işletim sistemini SSD/HDD’den RAM’e yükler ve CPU komutları sırayla yürütür.',
    whereUsed: [
      'Kişisel masaüstü ve dizüstü bilgisayarlar',
      'Akıllı telefonlar ve tabletler',
      'Veri merkezlerindeki dev sunucular',
      'Otomobil, uçak ve tıbbi cihazlardaki gömülü sistemler',
    ],
    realLifeAnalogy:
      'Bir restoran mutfağı düşünün: Sipariş fişi "Girdi", aşçı "CPU", çalışma tezgâhı "RAM", kiler dolabı "SSD", servis edilen yemek ise "Çıktı"dır.',
    projectExample:
      'Bir e-ticaret sitesinde "Sepete Ekle" butonuna bastığınızda fare tıklaması girdi olarak alınır, işlemci sepet tutarını hesaplar, bellek yeni durumu tutar ve ekran güncellenerek çıktı gösterilir.',
    processSteps: [
      { title: '1. Girdi (Input)', detail: 'Klavye, fare, dokunmatik ekran veya ağdan veri alınır.' },
      { title: '2. Bellek Yükleme', detail: 'Program ve veriler hızlı erişim için RAM’e taşınır.' },
      { title: '3. İşleme (CPU)', detail: 'İşlemci aritmetik ve mantıksal komutları çalıştırır.' },
      { title: '4. Depolama & Çıktı', detail: 'Sonuçlar kalıcı diske kaydedilir ve ekrana yansıtılır.' },
    ],
    keyTakeaways: [
      'Her bilgisayar Girdi -> İşleme -> Depolama -> Çıktı döngüsüyle çalışır.',
      'Donanım fiziksel parçaları, yazılım ise donanıma ne yapacağını söyleyen komutları ifade eder.',
      'Hız yalnızca işlemciye değil; RAM, depolama ve veri yollarının uyumuna bağlıdır.',
    ],
    relatedIds: ['islemci-cpu', 'ram-nedir', 'hdd-ssd', 'anakart-donanim', 'isletim-sistemi', 'yazilim-nedir'],
    codeExample: {
      title: 'Girdi -> İşleme -> Çıktı Döngüsü Simülasyonu',
      language: 'javascript',
      code: `// Bilgisayarın temel 4 aşamalı döngüsü
const girdi = { urun: "Klavye", fiyat: 1200, adet: 2 };

// İşleme (CPU)
const araToplam = girdi.fiyat * girdi.adet;
const kdv = araToplam * 0.20;
const genelToplam = araToplam + kdv;

// Çıktı (Output)
console.log(\`Ürün: \${girdi.urun}\`);
console.log(\`Toplam (KDV dahil): \${genelToplam} TL\`);`,
      explanation: 'Kullanıcıdan gelen ham veriler bellekte tutulur, CPU tarafından aritmetik olarak işlenir ve kullanıcıya anlamlı çıktı olarak sunulur.',
      runnableJs: `const girdi = { urun: "Klavye", fiyat: 1200, adet: 2 };
const araToplam = girdi.fiyat * girdi.adet;
const kdv = araToplam * 0.20;
const genelToplam = araToplam + kdv;
console.log("Girdi:", JSON.stringify(girdi));
console.log("Ara Toplam:", araToplam, "TL");
console.log("KDV (%20):", kdv, "TL");
console.log("Çıktı -> Genel Toplam:", genelToplam, "TL");`,
    },
    simulationId: 'cpu-cycle',
    quiz: {
      question: 'Modern bilgisayarların temelini oluşturan ve Girdi-İşleme-Depolama-Çıktı döngüsünü tanımlayan mimari hangisidir?',
      options: ['Von Neumann Mimarisi', 'MVC Mimarisi', 'REST Mimarisi', 'TCP/IP Modeli'],
      correctIndex: 0,
      explanation: 'Von Neumann Mimarisi, komut ve verilerin bellekte tutulup CPU tarafından sırayla işlendiği temel bilgisayar mimarisidir.',
    },
    tags: ['bilgisayar', 'donanım', 'von neumann', 'girdi', 'çıktı', 'temel'],
  },
  {
    id: 'islemci-cpu',
    order: 2,
    title: 'İşlemci (CPU) nedir, nasıl çalışır?',
    shortTitle: 'İşlemci (CPU)',
    englishTerm: 'Central Processing Unit',
    category: 'donanim',
    level: 'baslangic',
    readTimeMinutes: 6,
    summary: 'Bilgisayarın beyni olarak bilinen CPU’nun Fetch-Decode-Execute döngüsü, çekirdekler ve saat hızı mantığı.',
    whatIsIt:
      'CPU (Central Processing Unit — Merkezi İşlem Birimi), yazılımların oluşturduğu makine komutlarını okuyan, yorumlayan ve gerçekleştiren ana donanım bileşenidir. İçerisinde Kontrol Birimi (CU), Aritmetik Mantık Birimi (ALU), Register (yazmaç) ve L1/L2/L3 önbellekler bulunur.',
    whyUsed:
      'Tüm toplama, çıkarma, karşılaştırma, karar verme ve donanım koordinasyonu işlemleri CPU tarafından yürütülür. CPU olmadan hiçbir yazılım çalışamaz.',
    howItWorks:
      'CPU, saniyede milyarlarca kez (GHz) üç aşamalı döngüyü tekrarlar: 1) Fetch (Getir): RAM’den sıradaki komutu alır. 2) Decode (Çöz): Komutun ne istediğini Kontrol Birimi çözer. 3) Execute (Çalıştır): ALU işlemi yapar ve sonucu yazmaca veya RAM’e yazar.',
    whereUsed: [
      'Masaüstü ve dizüstü işlemciler (Intel Core, AMD Ryzen, Apple M serisi)',
      'Mobil cihazlar (Snapdragon, Apple A serisi ARM işlemciler)',
      'Sunucu ve veri merkezleri (Intel Xeon, AMD EPYC)',
    ],
    realLifeAnalogy:
      'CPU, bir orkestranın şefi ve aynı zamanda en hızlı matematikçisidir. Çok çekirdekli (Multi-Core) bir işlemci ise aynı mutfakta paralel çalışan birden fazla aşçı gibidir.',
    projectExample:
      'Bir video düzenleme uygulamasında 4K videoyu dışa aktarırken çoklu çekirdekler (Multi-threading) devreye girer; her çekirdek videonun farklı bir karesini aynı anda işler.',
    processSteps: [
      { title: 'Fetch (Getir)', detail: 'Program Sayacı (PC) adresindeki komut RAM’den okunur.' },
      { title: 'Decode (Çözümle)', detail: 'Kontrol Birimi (CU) ikilik komutu işlem koduna çevirir.' },
      { title: 'Execute (Yürüt)', detail: 'ALU aritmetik veya mantıksal işlemi gerçekleştirir.' },
      { title: 'Write-Back (Yaz)', detail: 'Üretilen sonuç Register veya RAM’e kaydedilir.' },
    ],
    keyTakeaways: [
      'CPU’nun temel çalışma döngüsü Fetch -> Decode -> Execute şeklindedir.',
      'Saat hızı (GHz) saniyedeki döngü sayısını, çekirdek sayısı ise paralel iş kapasitesini belirler.',
      'CPU içi L1/L2/L3 Cache bellekler RAM’den çok daha hızlıdır.',
    ],
    relatedIds: ['bilgisayar-nedir', 'ram-nedir', 'bit-byte-ikilik', 'isletim-sistemi', 'cache-onbellekleme'],
    codeExample: {
      title: 'Basit CPU Komut Döngüsü (Fetch-Decode-Execute)',
      language: 'javascript',
      code: `const program = [
  { op: "LOAD", value: 15 },
  { op: "ADD",  value: 27 },
  { op: "MUL",  value: 2  },
];

let registerA = 0;
for (const instruction of program) {
  if (instruction.op === "LOAD") registerA = instruction.value;
  if (instruction.op === "ADD")  registerA += instruction.value;
  if (instruction.op === "MUL")  registerA *= instruction.value;
  console.log(\`\${instruction.op} \${instruction.value} => Register A: \${registerA}\`);
}`,
      explanation: 'Gerçek işlemciler de bu örneğe benzer şekilde makine komutlarını sırayla getirir, çözümler ve register değerlerini günceller.',
      runnableJs: `const program = [
  { op: "LOAD", value: 15 },
  { op: "ADD",  value: 27 },
  { op: "MUL",  value: 2  },
];
let registerA = 0;
for (const inst of program) {
  if (inst.op === "LOAD") registerA = inst.value;
  if (inst.op === "ADD")  registerA += inst.value;
  if (inst.op === "MUL")  registerA *= inst.value;
  console.log(\`[ALU] \${inst.op} \${inst.value}  -->  Register A = \${registerA}\`);
}
console.log("Sonuç:", registerA);`,
    },
    simulationId: 'cpu-cycle',
    quiz: {
      question: 'CPU’nun bir komutu işlerken izlediği doğru sıralama hangisidir?',
      options: [
        'Fetch -> Decode -> Execute',
        'Execute -> Fetch -> Decode',
        'Decode -> Execute -> Fetch',
        'Compile -> Save -> Delete',
      ],
      correctIndex: 0,
      explanation: 'CPU önce komutu bellekten getirir (Fetch), sonra ne olduğunu çözer (Decode), ardından çalıştırır (Execute).',
    },
    tags: ['cpu', 'işlemci', 'alu', 'fetch', 'decode', 'execute', 'çekirdek'],
  },
  {
    id: 'ram-nedir',
    order: 3,
    title: 'RAM nedir, ne işe yarar?',
    shortTitle: 'RAM Bellek',
    englishTerm: 'Random Access Memory',
    category: 'donanim',
    level: 'baslangic',
    readTimeMinutes: 5,
    summary: 'Çalışan uygulamaların anlık verilerini yüksek hızda tutan geçici bellek yapısı.',
    whatIsIt:
      'RAM (Random Access Memory — Rastgele Erişimli Bellek), bilgisayar açıkken çalışan işletim sistemi, programlar ve aktif verilerin geçici olarak tutulduğu çok hızlı bir bellek türüdür. Elektrik kesildiğinde içeriği silinir (volatile).',
    whyUsed:
      'SSD ve HDD gibi kalıcı diskler CPU’ya göre çok yavaştır. CPU’nun beklemeden veri okuyup yazabilmesi için çalışan veriler önce RAM’e alınır.',
    howItWorks:
      'RAM, her biri benzersiz bir bellek adresine sahip milyarlarca hücreden oluşur. "Rastgele Erişimli" denmesinin sebebi, hangi adreste olursa olsun her veriye aynı sabit sürede (nanosaniyeler içinde) ulaşabilmesidir.',
    whereUsed: [
      'Aynı anda birden fazla tarayıcı sekmesi ve uygulama çalıştırma',
      'Oyunlarda harita, doku ve karakter verilerini anlık yükleme',
      'Sunucularda Redis gibi bellek içi (in-memory) veri tabanları',
    ],
    realLifeAnalogy:
      'RAM çalışma masanızdır, SSD ise kitaplığınızdır. Kitaplıktan her seferinde kitap almak yavaştır; aktif kullandığınız defterleri masanıza (RAM) koyarsınız. Masa ne kadar genişse aynı anda o kadar rahat çalışırsınız.',
    projectExample:
      'Bir Node.js veya Java uygulamasında bellek sızıntısı (Memory Leak) olduğunda gereksiz nesneler RAM’de birikir ve uygulama "Out of Memory" hatasıyla çöker.',
    processSteps: [
      { title: '1. Uygulama Açılır', detail: 'Program dosyaları SSD’den okunup RAM’e kopyalanır.' },
      { title: '2. Adresleme', detail: 'İşletim sistemi her değişkene ve nesneye RAM adresi tahsis eder.' },
      { title: '3. Hızlı Erişim', detail: 'CPU nanosaniyeler içinde RAM’den veri okuyup yazar.' },
      { title: '4. Kapanış', detail: 'Program kapandığında veya güç kesildiğinde RAM temizlenir.' },
    ],
    keyTakeaways: [
      'RAM geçici (volatile) bir bellektir; bilgisayar kapanınca veriler silinir.',
      'Kalıcı diskten (SSD/HDD) onlarca kat daha hızlıdır.',
      'Yetersiz RAM, sistemin diski sanal bellek (Swap) olarak kullanmasına ve yavaşlamasına yol açar.',
    ],
    relatedIds: ['islemci-cpu', 'hdd-ssd', 'bit-byte-ikilik', 'cache-onbellekleme', 'isletim-sistemi'],
    codeExample: {
      title: 'Bellek Adresleme ve Referans Mantığı',
      language: 'javascript',
      code: `// Her değişken RAM'de bir alan kaplar
let kullaniciSayisi = 42; // Stack bellekte tutulur
const profil = { ad: "Elif", rol: "Geliştirici" }; // Heap bellekte nesne, Stack'te referans

// Aynı referansı paylaşmak yeni nesne oluşturmaz
const kopyaReferans = profil;
kopyaReferans.rol = "Kıdemli Geliştirici";
console.log(profil.rol); // "Kıdemli Geliştirici"`,
      explanation: 'Programlama dillerinde basit tipler genelde Stack, büyük nesneler ise Heap adı verilen RAM bölgelerinde saklanır.',
      runnableJs: `let kullaniciSayisi = 42;
const profil = { ad: "Elif", rol: "Geliştirici" };
const kopyaReferans = profil;
kopyaReferans.rol = "Kıdemli Geliştirici";
console.log("Orijinal profil.rol:", profil.rol);
console.log("İki değişken RAM'de aynı nesne adresini işaret ediyor!");`,
    },
    simulationId: 'ram-binary',
    quiz: {
      question: 'RAM bellek için aşağıdakilerden hangisi doğrudur?',
      options: [
        'Elektrik kesildiğinde içindeki veriler silinir (geçicidir)',
        'Dosyaları yıllarca kalıcı olarak saklamak için kullanılır',
        'HDD’den daha yavaştır',
        'Yalnızca internet bağlantısı varken çalışır',
      ],
      correctIndex: 0,
      explanation: 'RAM uçucu (volatile) bir bellektir; güç kesildiğinde veriler kaybolur ancak çalışma hızı son derece yüksektir.',
    },
    tags: ['ram', 'bellek', 'stack', 'heap', 'volatile', 'donanım'],
  },
  {
    id: 'hdd-ssd',
    order: 4,
    title: 'HDD ve SSD nedir?',
    shortTitle: 'HDD ve SSD',
    englishTerm: 'Hard Disk Drive & Solid State Drive',
    category: 'donanim',
    level: 'baslangic',
    readTimeMinutes: 5,
    summary: 'Kalıcı veri depolama birimleri: Mekanik HDD ile flaş bellek tabanlı SSD arasındaki farklar.',
    whatIsIt:
      'HDD (Hard Disk Drive) verileri dönen manyetik plakalar üzerinde mekanik bir okuma/yazma kafasıyla saklayan geleneksel disktir. SSD (Solid State Drive) ise hareketli parçası olmayan, NAND Flash bellek yongaları kullanan çok daha hızlı modern depolama birimidir.',
    whyUsed:
      'İşletim sistemi, fotoğraflar, belgeler, veritabanları ve uygulamalar bilgisayar kapandığında da kaybolmaması için kalıcı depolama birimlerinde tutulur.',
    howItWorks:
      'HDD’de motor diski dakikada 5400 veya 7200 devir (RPM) döndürür ve mekanik kafa verinin bulunduğu sektöre gider. SSD’de ise veriler elektrik yükleriyle bellek hücrelerine yazılır; mekanik gecikme olmadığı için NVMe SSD’ler saniyede 7000 MB’a varan hızlara ulaşabilir.',
    whereUsed: [
      'İşletim sistemi ve yazılımların hızlı açılması (NVMe SSD)',
      'Büyük arşivler, güvenlik kamerası kayıtları ve yedekleme sunucuları (HDD)',
      'Yüksek performanslı veritabanı sunucuları (Enterprise SSD)',
    ],
    realLifeAnalogy:
      'HDD, plak çalar gibidir; iğnenin doğru şarkıya gitmesi için dönmesi ve hareket etmesi gerekir. SSD ise dijital bir kütüphane gibidir; istediğiniz sayfayı anında açarsınız.',
    projectExample:
      'Bir PostgreSQL veritabanını HDD yerine NVMe SSD üzerinde çalıştırmak, milyonlarca satırlık sorgularda disk I/O gecikmesini 20 kata kadar düşürür.',
    processSteps: [
      { title: 'HDD (Manyetik)', detail: 'Dönen plaka + mekanik kafa (~150 MB/sn), GB başına ucuz.' },
      { title: 'SATA SSD', detail: 'Hareketli parça yok (~550 MB/sn), sessiz ve darbelere dayanıklı.' },
      { title: 'NVMe M.2 SSD', detail: 'Doğrudan PCIe veri yoluna bağlanır (3500–7500+ MB/sn).' },
    ],
    keyTakeaways: [
      'HDD ve SSD kalıcı (non-volatile) depolama birimleridir.',
      'SSD’ler mekanik parça içermediği için çok daha hızlı, sessiz ve dayanıklıdır.',
      'NVMe SSD, SATA arayüzünün sınırlarını aşarak PCIe üzerinden en yüksek hızı sunar.',
    ],
    relatedIds: ['ram-nedir', 'anakart-donanim', 'veritabani-nedir', 'veritabani-yedekleme-optimizasyon'],
    quiz: {
      question: 'SSD’nin HDD’ye göre çok daha hızlı olmasının temel sebebi nedir?',
      options: [
        'Hareketli mekanik parça yerine elektronik NAND Flash yongaları kullanması',
        'İçinde daha büyük bir motor bulunması',
        'Sadece metin dosyalarını kaydetmesi',
        'Elektrik kesilince verileri silmesi',
      ],
      correctIndex: 0,
      explanation: 'SSD’lerde dönen disk veya hareket eden okuma kafası yoktur; verilere elektronik olarak anında erişilir.',
    },
    tags: ['hdd', 'ssd', 'nvme', 'depolama', 'disk', 'donanım'],
  },
  {
    id: 'anakart-donanim',
    order: 5,
    title: 'Anakart, ekran kartı ve diğer donanım bileşenleri',
    shortTitle: 'Anakart & GPU',
    englishTerm: 'Motherboard, GPU, PSU & Peripherals',
    category: 'donanim',
    level: 'baslangic',
    readTimeMinutes: 6,
    summary: 'Tüm donanımları birbirine bağlayan anakart, paralel işlem devi GPU ve güç/soğutma bileşenleri.',
    whatIsIt:
      'Anakart (Motherboard), CPU, RAM, GPU, SSD ve giriş/çıkış portlarını veri yolları (bus) üzerinden birbirine bağlayan ana devre kartıdır. Ekran Kartı (GPU) ise görüntü işleme ve paralel matematiksel hesaplamalarda uzmanlaşmış binlerce çekirdekli işlemcidir.',
    whyUsed:
      'Her donanım parçası tek başına bir şey ifade etmez; anakart bunların senkronize iletişim kurmasını sağlar. GPU ise 3D grafikler, video işleme ve günümüzde Yapay Zekâ eğitiminde CPU’dan yüzlerce kat hızlı paralel hesaplama yapar.',
    howItWorks:
      'Anakart üzerindeki yonga seti (Chipset) ve PCIe/SATA/USB veri yolları veriyi bileşenler arasında taşır. Güç Kaynağı (PSU) prizden gelen AC elektriği bileşenlerin ihtiyaç duyduğu DC voltajlara (12V, 5V, 3.3V) dönüştürür. Soğutma sistemi ise oluşan ısıyı uzaklaştırır.',
    whereUsed: [
      'Oyun ve 3D tasarım iş istasyonları (GPU render)',
      'Yapay zekâ ve büyük dil modeli (LLM) eğitimi (NVIDIA H100/A100 GPU kümeleri)',
      'Ağ iletişimi için NIC (Ağ Kartı) ve Wi-Fi modülleri',
    ],
    realLifeAnalogy:
      'Anakart bir şehrin yolları ve elektrik şebekesidir; CPU belediye başkanı, GPU ise binlerce işçisi olan dev bir fabrika, PSU ise şehrin enerji santralidir.',
    projectExample:
      'PyTorch ile bir derin öğrenme modeli eğitirken kodu CPU yerine CUDA destekli GPU üzerinde çalıştırmak, 10 saatlik eğitimi 15 dakikaya indirebilir.',
    processSteps: [
      { title: 'Anakart (Motherboard)', detail: 'CPU soketi, RAM slotları, PCIe hatları ve BIOS/UEFI barındırır.' },
      { title: 'Ekran Kartı (GPU)', detail: 'Binlerce küçük çekirdekle matris ve grafik işlemlerini paralel yapar.' },
      { title: 'Güç Kaynağı (PSU)', detail: 'Tüm sisteme kararlı ve korumalı elektrik enerjisi sağlar.' },
      { title: 'Ağ & Soğutma', detail: 'NIC internete bağlar; fan/sıvı soğutma termal darboğazı önler.' },
    ],
    keyTakeaways: [
      'Anakart tüm donanım parçalarının ortak iletişim platformudur.',
      'CPU az sayıda çok güçlü çekirdeğe, GPU ise binlerce paralel çekirdeğe sahiptir.',
      'Modern yapay zekâ devrimi GPU’ların paralel matris çarpımı gücüne dayanır.',
    ],
    relatedIds: ['bilgisayar-nedir', 'islemci-cpu', 'ram-nedir', 'derin-ogrenme', 'buyuk-dil-modelleri-llm'],
    quiz: {
      question: 'Yapay zekâ modellerinin eğitiminde GPU’ların CPU’ya göre tercih edilmesinin ana nedeni nedir?',
      options: [
        'Binlerce çekirdekle matris hesaplamalarını paralel yapabilmesi',
        'Daha fazla kalıcı dosya saklayabilmesi',
        'İnternet bağlantısını doğrudan sağlaması',
        'İşletim sistemine ihtiyaç duymaması',
      ],
      correctIndex: 0,
      explanation: 'GPU’lar çok sayıda paralel çekirdek içerir; derin öğrenmedeki büyük matris çarpımları paralel işlemeye mükemmel uygundur.',
    },
    tags: ['anakart', 'gpu', 'ekran kartı', 'psu', 'donanım', 'pcie'],
  },
  {
    id: 'isletim-sistemi',
    order: 6,
    title: 'İşletim sistemi nedir?',
    shortTitle: 'İşletim Sistemi',
    englishTerm: 'Operating System (OS)',
    category: 'donanim',
    level: 'baslangic',
    readTimeMinutes: 6,
    summary: 'Donanım ile kullanıcı/yazılımlar arasında köprü kuran, kaynakları yöneten çekirdek yazılım.',
    whatIsIt:
      'İşletim Sistemi (OS — Windows, Linux, macOS, Android, iOS), bilgisayar donanımını yöneten ve uygulamaların çalışması için güvenli, standart bir ortam sunan en temel sistem yazılımıdır. Kalbinde "Kernel" (Çekirdek) bulunur.',
    whyUsed:
      'Her programcının ekran kartına piksel çizmek veya disk sektörüne veri yazmak için donanım sinyalleri yazması imkânsızdır. İşletim sistemi donanımı soyutlar, CPU zamanını, RAM’i ve dosyaları adil ve güvenli biçimde paylaştırır.',
    howItWorks:
      'Bir uygulama dosya açmak istediğinde doğrudan diske erişemez; işletim sistemine bir Sistem Çağrısı (System Call) yapar. Kernel yetki kontrolü yapar, sürücü (Driver) aracılığıyla donanımla konuşur ve sonucu uygulamaya döner.',
    whereUsed: [
      'Kişisel bilgisayarlar: Windows, macOS, Linux (Ubuntu, Fedora)',
      'Sunucular ve Bulut: Linux (Ubuntu Server, Debian, RHEL), Windows Server',
      'Mobil cihazlar: Android (Linux çekirdeği tabanlı) ve iOS',
    ],
    realLifeAnalogy:
      'İşletim sistemi bir havaalanı kontrol kulesidir. Uçaklar (uygulamalar) piste (CPU/RAM) rastgele inemez; kule çarpışmaları önler, sırayı belirler ve güvenliği sağlar.',
    projectExample:
      'Docker konteynerleri, ana makinedeki Linux işletim sistemi çekirdeğini (Kernel) paylaşarak hafif ve izole uygulama ortamları oluşturur.',
    processSteps: [
      { title: 'Süreç Yönetimi (Process)', detail: 'CPU zamanını çalışan programlar arasında paylaştırır (Scheduler).' },
      { title: 'Bellek Yönetimi', detail: 'Her uygulamaya izole sanal bellek alanı ayırır.' },
      { title: 'Dosya Sistemi', detail: 'Verileri klasör ve dosya hiyerarşisiyle (NTFS, ext4, APFS) düzenler.' },
      { title: 'Cihaz Sürücüleri', detail: 'Yazıcı, GPU ve ağ kartı gibi donanımları yönetir.' },
    ],
    keyTakeaways: [
      'İşletim sistemi donanım ile uygulamalar arasındaki yöneticidir.',
      'Kernel (Çekirdek), donanımla doğrudan konuşan en yetkili katmandır.',
      'Süreç, bellek, dosya sistemi ve güvenlik yönetimi OS’nin temel görevleridir.',
    ],
    relatedIds: ['bilgisayar-nedir', 'linux-windows-server', 'docker-konteyner', 'sanallastirma-nedir', 'yazilim-nedir'],
    quiz: {
      question: 'İşletim sisteminin donanımla doğrudan iletişim kuran en temel parçasına ne ad verilir?',
      options: ['Kernel (Çekirdek)', 'Compiler (Derleyici)', 'Browser (Tarayıcı)', 'Router (Yönlendirici)'],
      correctIndex: 0,
      explanation: 'Kernel (Çekirdek), CPU, bellek ve aygıt sürücülerini doğrudan yöneten işletim sistemi merkezidir.',
    },
    tags: ['işletim sistemi', 'os', 'kernel', 'windows', 'linux', 'macos'],
  },
  {
    id: 'bit-byte-ikilik',
    order: 7,
    title: 'Bit, Byte, ikilik sayı sistemi',
    shortTitle: 'Bit & İkilik Sistem',
    englishTerm: 'Bit, Byte & Binary Number System',
    category: 'donanim',
    level: 'baslangic',
    readTimeMinutes: 5,
    summary: 'Bilgisayarların yalnızca 0 ve 1 ile metin, sayı, resim ve ses verilerini nasıl temsil ettiği.',
    whatIsIt:
      'Bit (Binary Digit), bilgisayardaki en küçük bilgi birimidir ve yalnızca 0 (kapalı/düşük voltaj) veya 1 (açık/yüksek voltaj) değerini alır. 8 bit bir araya gelerek 1 Byte oluşturur. İkilik sayı sistemi (Binary), 2 tabanında çalışan sayı sistemidir.',
    whyUsed:
      'Elektronik devrelerdeki transistörler iki kararlı durumu (elektrik var = 1, yok = 0) çok güvenilir ve hatasız şekilde ayırt edebilir.',
    howItWorks:
      '1 Byte (8 bit), 2^8 = 256 farklı kombinasyon (0’dan 255’e kadar) tutabilir. ASCII ve UTF-8 standartları sayesinde her harf bir sayıya, o sayı da ikilik koda dönüştürülür. Örneğin "A" harfi onlukta 65, ikilikte 01000001’dir.',
    whereUsed: [
      'Tüm dosya boyutları (KB, MB, GB, TB)',
      'Metin kodlama standartları (ASCII, UTF-8, Emoji kodları)',
      'Renk kodları (RGB: Kırmızı, Yeşil, Mavi için 1’er Byte) ve ağ adresleme (IPv4)',
    ],
    realLifeAnalogy:
      'Bir odadaki 8 adet ışık anahtarını düşünün. Her anahtarın açık (1) veya kapalı (0) olmasına göre 256 farklı sinyal kodu oluşturabilirsiniz.',
    projectExample:
      'Bir web sitesinde Türkçe karakterlerin ("ş, ğ, ü") bozuk görünmemesi için HTML dosyasında `<meta charset="UTF-8">` tanımlanır; bu, byte’ların doğru harflere çevrilmesini sağlar.',
    processSteps: [
      { title: '1 Bit', detail: '0 veya 1 (Tek bir elektrik anahtarı).' },
      { title: '1 Byte = 8 Bit', detail: 'Tek bir ASCII karakteri (örn. A = 01000001).' },
      { title: 'KB / MB / GB', detail: '1024 katları ile büyüyen depolama ölçü birimleri.' },
      { title: 'Hexadecimal (16’lık)', detail: 'Uzun ikilik dizileri kısaltmak için 0-9 ve A-F kullanılır (#4F46E5).' },
    ],
    keyTakeaways: [
      '1 Byte = 8 Bit’tir ve 0–255 arası 256 değer temsil eder.',
      'Bilgisayardaki her fotoğraf, video ve metin nihayetinde 0 ve 1 dizisidir.',
      'UTF-8, dünya dillerindeki tüm harfleri ve emojileri ikilik düzende temsil eden modern standarttır.',
    ],
    relatedIds: ['islemci-cpu', 'ram-nedir', 'degiskenler-veri-tipleri', 'hashleme-sifreleme'],
    codeExample: {
      title: 'Metni İkilik (Binary) Koda Çevirme',
      language: 'javascript',
      code: `const kelime = "KOD";
const ikilik = [...kelime]
  .map(harf => harf.charCodeAt(0).toString(2).padStart(8, "0"))
  .join(" ");

console.log(\`"\${kelime}" ikilik gösterimi: \${ikilik}\`);
// K(75) = 01001011, O(79) = 01001111, D(68) = 01000100`,
      explanation: 'Her karakter önce ASCII/Unicode sayısal koduna, ardından 8 bitlik 2 tabanlı gösterime çevrilir.',
      runnableJs: `const kelime = "KOD";
for (const harf of kelime) {
  const kod = harf.charCodeAt(0);
  const bin = kod.toString(2).padStart(8, "0");
  console.log(\`'\${harf}' -> Onluk: \${kod} -> İkilik: \${bin}\`);
}`,
    },
    simulationId: 'ram-binary',
    quiz: {
      question: '1 Byte kaç Bit’ten oluşur ve kaç farklı değer temsil edebilir?',
      options: [
        '8 Bit — 256 farklı değer (0–255)',
        '4 Bit — 16 farklı değer',
        '16 Bit — 1000 farklı değer',
        '10 Bit — 100 farklı değer',
      ],
      correctIndex: 0,
      explanation: '1 Byte = 8 Bit’tir ve 2 üzeri 8 = 256 farklı kombinasyon oluşturur.',
    },
    tags: ['bit', 'byte', 'binary', 'ikilik', 'ascii', 'utf-8'],
  },
];
