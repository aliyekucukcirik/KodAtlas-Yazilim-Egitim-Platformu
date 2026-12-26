import { Concept } from '../../types';

export const YAZILIM_CONCEPTS: Concept[] = [
  {
    id: 'yazilim-nedir',
    order: 8,
    title: 'Yazılım nedir?',
    shortTitle: 'Yazılım',
    englishTerm: 'Software',
    category: 'yazilim',
    level: 'baslangic',
    readTimeMinutes: 4,
    summary: 'Donanıma belirli görevleri yerine getirmesi için verilen mantıksal komutlar ve veriler bütünü.',
    whatIsIt:
      'Yazılım (Software), bilgisayarın fiziksel donanımına neyi, ne zaman ve nasıl yapacağını söyleyen kodlar, kütüphaneler ve yapılandırma dosyalarının bütünüdür. Sistem yazılımları (işletim sistemi, sürücüler) ve uygulama yazılımları (tarayıcı, oyun, bankacılık uygulaması) olarak iki ana gruba ayrılır.',
    whyUsed:
      'Aynı donanımı (örneğin bir telefonu) saniyeler içinde hesap makinesine, kameraya, navigasyona veya sohbet aracına dönüştüren güç yazılımdır.',
    howItWorks:
      'Geliştiriciler insan diline yakın programlama dilleriyle kaynak kod yazar. Bu kod derleyici (compiler) veya yorumlayıcı (interpreter) aracılığıyla işlemcinin anlayacağı makine koduna çevrilir ve donanım üzerinde çalışır.',
    whereUsed: [
      'Web uygulamaları, mobil uygulamalar ve masaüstü yazılımları',
      'Bankacılık, sağlık, eğitim ve e-ticaret sistemleri',
      'Akıllı ev cihazları, otomobiller ve endüstriyel robotlar',
    ],
    realLifeAnalogy:
      'Piyano donanımdır, piyanonun çaldığı nota kâğıdı ise yazılımdır. Aynı piyano farklı notalarla bambaşka müzikler çalabilir.',
    projectExample:
      'Bir hastanenin randevu sistemi; hastaların randevu aldığı web arayüzü, verileri saklayan veritabanı ve SMS bildirim servisi gibi birçok yazılım parçasının birleşimidir.',
    processSteps: [
      { title: '1. Analiz & Tasarım', detail: 'Kullanıcı ihtiyacı belirlenir, ekran ve mimari tasarlanır.' },
      { title: '2. Kodlama', detail: 'Uygun programlama diliyle kaynak kod geliştirilir.' },
      { title: '3. Test Etme', detail: 'Hatalar (bug) tespit edilip düzeltilir.' },
      { title: '4. Yayınlama & Bakım', detail: 'Kullanıcılara sunulur ve sürekli güncellenir.' },
    ],
    keyTakeaways: [
      'Yazılım olmadan donanım işlevsiz bir elektronik yığınıdır.',
      'Sistem yazılımı donanımı yönetir; uygulama yazılımı kullanıcı işlerini çözer.',
      'Yazılım geliştirme yalnızca kod yazmak değil; analiz, test ve bakım döngüsüdür (SDLC).',
    ],
    relatedIds: ['bilgisayar-nedir', 'isletim-sistemi', 'programlama-dili', 'web-uygulamasi-gelistirme'],
    quiz: {
      question: 'Aşağıdakilerden hangisi "Sistem Yazılımı" kategorisine girer?',
      options: ['Linux İşletim Sistemi', 'Spotify Müzik Uygulaması', 'Instagram', 'Hesap Makinesi'],
      correctIndex: 0,
      explanation: 'İşletim sistemleri ve aygıt sürücüleri doğrudan donanımı yöneten sistem yazılımlarıdır.',
    },
    tags: ['yazılım', 'software', 'sdlc', 'uygulama', 'sistem yazılımı'],
  },
  {
    id: 'programlama-dili',
    order: 9,
    title: 'Programlama dili nedir?',
    shortTitle: 'Programlama Dili',
    englishTerm: 'Programming Language',
    category: 'yazilim',
    level: 'baslangic',
    readTimeMinutes: 5,
    summary: 'İnsanların bilgisayarlara komut verebilmek için kullandığı kurallı (sözdizimli) diller.',
    whatIsIt:
      'Programlama dili, algoritmaları ve iş mantığını bilgisayarların çalıştırabileceği talimatlara dönüştürmek için tasarlanmış biçimsel bir dildir. Düşük seviyeli (Assembly, C) ve yüksek seviyeli (Python, JavaScript, C#, Java, Go) olarak sınıflandırılır.',
    whyUsed:
      'Doğrudan 0 ve 1’lerle (makine koduyla) karmaşık uygulamalar yazmak neredeyse imkânsızdır. Programlama dilleri okunabilir, bakımı kolay ve hataya daha kapalı kod yazmamızı sağlar.',
    howItWorks:
      'Derlenen diller (C++, Go, Rust) kodu çalışmadan önce doğrudan makine koduna çevirir ve çok hızlı çalışır. Yorumlanan diller (Python, JavaScript) ise kodu satır satır veya JIT (Just-In-Time) derleyicilerle anlık çalıştırır.',
    whereUsed: [
      'JavaScript / TypeScript: Web Frontend ve Node.js Backend',
      'Python: Yapay zekâ, veri bilimi, otomasyon ve backend',
      'C# / Java: Kurumsal backend sistemleri, oyun (Unity) ve Android',
      'C / C++ / Rust: İşletim sistemleri, oyun motorları ve gömülü sistemler',
    ],
    realLifeAnalogy:
      'İki farklı dil konuşan kişi arasındaki tercüman gibidir; siz insan mantığıyla yazarsınız, derleyici/yorumlayıcı bunu CPU’nun anlayacağı ikilik dile çevirir.',
    projectExample:
      'Bir e-ticaret projesinde arayüz için TypeScript, backend servisi için C# (ASP.NET Core), öneri sistemi için Python aynı projede birlikte kullanılabilir.',
    processSteps: [
      { title: 'Kaynak Kod (Source Code)', detail: 'Geliştiricinin yazdığı okunabilir metin dosyası.' },
      { title: 'Sözdizimi Kontrolü (Parser)', detail: 'Yazım (Syntax) kuralları denetlenir.' },
      { title: 'Derleme / Yorumlama', detail: 'Kod makine koduna veya ara koda (bytecode) çevrilir.' },
      { title: 'Çalıştırma (Runtime)', detail: 'CPU komutları yürütür ve sonucu üretir.' },
    ],
    keyTakeaways: [
      '"En iyi dil" yoktur; probleme en uygun dil vardır.',
      'Derlenen diller performans, yüksek seviyeli diller geliştirme hızı avantajı sunar.',
      'Bir dilin temel mantığını öğrenmek diğer dilleri öğrenmeyi çok kolaylaştırır.',
    ],
    relatedIds: ['yazilim-nedir', 'algoritma-akis-semasi', 'degiskenler-veri-tipleri', 'html-css-javascript'],
    codeExample: {
      title: 'Aynı Mantığın Farklı Dillerdeki Görünümü',
      language: 'javascript',
      code: `// JavaScript
function selamla(isim) {
  return \`Merhaba, \${isim}!\`;
}

// Python karşılığı:
// def selamla(isim):
//     return f"Merhaba, {isim}!"

console.log(selamla("Yazılımcı"));`,
      explanation: 'Dillerin yazım biçimi (syntax) değişse de fonksiyon, parametre ve dönüş değeri mantığı tüm dillerde ortaktır.',
      runnableJs: `function selamla(isim) {
  return \`Merhaba, \${isim}! Programlama dünyasına hoş geldin.\`;
}
console.log(selamla("Ali"));`,
    },
    quiz: {
      question: 'Kaynak kodu çalıştırmadan önce tamamen makine koduna çeviren araca ne denir?',
      options: ['Derleyici (Compiler)', 'Veritabanı', 'Tarayıcı', 'IP Adresi'],
      correctIndex: 0,
      explanation: 'Derleyici (Compiler), tüm kaynak kodu analiz ederek doğrudan çalıştırılabilir makine koduna dönüştürür.',
    },
    tags: ['programlama dili', 'python', 'javascript', 'c#', 'compiler', 'interpreter'],
  },
  {
    id: 'algoritma-akis-semasi',
    order: 10,
    title: 'Algoritma ve akış şeması nedir?',
    shortTitle: 'Algoritma & Akış Şeması',
    englishTerm: 'Algorithm & Flowchart',
    category: 'yazilim',
    level: 'baslangic',
    readTimeMinutes: 6,
    summary: 'Bir problemi çözmek için izlenen net, sonlu adım dizisi ve bunun görsel diyagramla ifade edilmesi.',
    whatIsIt:
      'Algoritma, belirli bir problemi çözmek veya bir görevi tamamlamak için tasarlanmış, başlangıcı ve sonu belli, açık ve sıralı adımlar bütünüdür. Akış şeması (Flowchart) ise bu adımların standart geometrik şekillerle (oval, dikdörtgen, eşkenar dörtgen) görselleştirilmesidir.',
    whyUsed:
      'Koda başlamadan önce çözüm mantığını netleştirmek, hataları erken fark etmek ve karmaşık süreçleri ekip arkadaşlarına kolayca anlatmak için kullanılır.',
    howItWorks:
      'İyi bir algoritma 5 temel özelliğe sahiptir: Girdi alabilmeli, Çıktı üretmeli, Kesin (belirsiz olmayan) adımlardan oluşmalı, Sonlu sayıda adımda bitmeli ve Etkin (hızlı/az kaynak tüketen) olmalıdır.',
    whereUsed: [
      'Google Haritalar en kısa yol bulma (Dijkstra / A* algoritmaları)',
      'Sosyal medya içerik sıralama ve öneri sistemleri',
      'Bankacılık sahtekârlık (fraud) tespit kuralları',
    ],
    realLifeAnalogy:
      'Bir yemek tarifi algoritmadır: Malzemeler "Girdi", pişirme adımları "İşlem", tadına bakıp tuz eklemek "Koşul", hazır yemek ise "Çıktı"dır.',
    projectExample:
      'Bir ATM para çekme algoritması: Kartı oku -> PIN doğrula -> Bakiye kontrol et -> Yeterliyse parayı ver ve bakiyeyi düş, değilse hata mesajı göster -> Kartı iade et.',
    processSteps: [
      { title: 'Oval (Başla / Bitir)', detail: 'Algoritmanın giriş ve çıkış noktalarını gösterir.' },
      { title: 'Paralelkenar (Girdi / Çıktı)', detail: 'Kullanıcıdan veri alma veya ekrana yazdırma.' },
      { title: 'Dikdörtgen (İşlem)', detail: 'Hesaplama ve atama adımları.' },
      { title: 'Eşkenar Dörtgen (Karar)', detail: 'Evet / Hayır dallanması yapılan koşul noktaları.' },
    ],
    keyTakeaways: [
      'Algoritma programlama dilinden bağımsızdır; önce mantık kurulur, sonra koda dökülür.',
      'Her algoritma sonlu olmalıdır (sonsuz döngüye girmemelidir).',
      'Akış şemaları karmaşık karar ağaçlarını görselleştirerek hatayı azaltır.',
    ],
    relatedIds: ['programlama-dili', 'kosullar-donguler-fonksiyonlar', 'veri-yapilari-algoritmalar'],
    codeExample: {
      title: 'Sayı Asal mı? Algoritması',
      language: 'javascript',
      code: `function asalMi(sayi) {
  if (sayi < 2) return false;
  for (let i = 2; i <= Math.sqrt(sayi); i++) {
    if (sayi % i === 0) return false; // Tam bölünüyorsa asal değil
  }
  return true;
}

console.log("17 asal mı?", asalMi(17));
console.log("21 asal mı?", asalMi(21));`,
      explanation: 'Sadece sayının kareköküne kadar kontrol etmek, gereksiz döngüleri eleyerek algoritmayı çok daha verimli kılar.',
      runnableJs: `function asalMi(sayi) {
  if (sayi < 2) return false;
  for (let i = 2; i <= Math.sqrt(sayi); i++) {
    if (sayi % i === 0) return false;
  }
  return true;
}
[2, 9, 17, 21, 29, 97].forEach(n => console.log(\`\${n} -> \${asalMi(n) ? "ASAL" : "Asal değil"}\`));`,
    },
    simulationId: 'algorithm-sort',
    quiz: {
      question: 'Akış şemalarında (Flowchart) karar / koşul (Evet-Hayır) adımı hangi şekille gösterilir?',
      options: ['Eşkenar dörtgen (Baklava)', 'Oval', 'Daire', 'Üçgen'],
      correctIndex: 0,
      explanation: 'Eşkenar dörtgen (karar kutusu), bir koşulun Doğru (Evet) veya Yanlış (Hayır) olmasına göre akışı ikiye ayırır.',
    },
    tags: ['algoritma', 'akış şeması', 'flowchart', 'problem çözme'],
  },
  {
    id: 'degiskenler-veri-tipleri',
    order: 11,
    title: 'Değişkenler, veri tipleri ve operatörler',
    shortTitle: 'Değişkenler & Veri Tipleri',
    englishTerm: 'Variables, Data Types & Operators',
    category: 'yazilim',
    level: 'baslangic',
    readTimeMinutes: 5,
    summary: 'Bellekte veri saklayan etiketler (değişkenler), bu verilerin türleri ve üzerlerinde işlem yapan operatörler.',
    whatIsIt:
      'Değişken, program çalışırken verileri bellekte saklamak için kullanılan isimlendirilmiş bir kutudur. Veri tipi ise o kutuda ne tür bilgi tutulduğunu (sayı, metin, mantıksal doğru/yanlış, liste, nesne) belirler. Operatörler (+, -, ==, &&) bu veriler üzerinde işlem yapar.',
    whyUsed:
      'Kullanıcının adını, sepet tutarını veya giriş yapıp yapmadığını bellekte tutup program boyunca güncelleyebilmek için değişkenler şarttır.',
    howItWorks:
      'Bir değişken tanımlandığında (örn. `let yas = 22;`) RAM’de uygun boyutta bir alan ayrılır. Statik tipli diller (TypeScript, C#, Java) tip hatalarını kod yazarken yakalar; dinamik tipli diller (JavaScript, Python) tipi çalışma anında belirler.',
    whereUsed: [
      'Form verileri ve kullanıcı profilleri (String, Number)',
      'Yetki ve durum bayrakları (Boolean: isAdmin = true)',
      'Ürün listeleri (Array) ve yapılandırılmış veriler (Object)',
    ],
    realLifeAnalogy:
      'Değişkenler üzerinde etiket yapıştırılmış saklama kaplarıdır: "Şeker" kabına şeker (String), "Adet" kabına sayı (Number) koyarsınız.',
    projectExample:
      'Bir kargo hesaplama modülünde `sepetTutari >= 500 && !uyelikIptal` mantıksal operatör ifadesiyle ücretsiz kargo kazanılıp kazanılmadığı hesaplanır.',
    processSteps: [
      { title: 'Temel Tipler', detail: 'String (metin), Number/Int/Float (sayı), Boolean (true/false).' },
      { title: 'Karmaşık Tipler', detail: 'Array (dizi/liste) ve Object (anahtar-değer nesnesi).' },
      { title: 'Aritmetik Operatörler', detail: '+, -, *, /, % (mod alma).' },
      { title: 'Karşılaştırma & Mantık', detail: '===, !==, >, <, && (VE), || (VEYA), ! (DEĞİL).' },
    ],
    keyTakeaways: [
      'Değişmeyecek değerler için `const`, güncellenecek değerler için `let` tercih edin.',
      'Doğru veri tipi seçimi hem bellek tasarrufu sağlar hem de hesaplama hatalarını önler.',
      'JavaScript’te tip dönüşümü tuzaklarından kaçınmak için `==` yerine `===` kullanın.',
    ],
    relatedIds: ['ram-nedir', 'bit-byte-ikilik', 'kosullar-donguler-fonksiyonlar', 'oop-nesne-yonelimli'],
    codeExample: {
      title: 'Veri Tipleri ve Operatörler Örneği',
      language: 'javascript',
      code: `const urunAdi = "Mekanik Klavye";   // String
let fiyat = 1450.50;                // Number
const stoktaVar = true;             // Boolean
const etiketler = ["oyun", "rgb"];  // Array

const indirimliMi = fiyat > 1000 && stoktaVar;
const sonFiyat = indirimliMi ? fiyat * 0.9 : fiyat;

console.log(\`\${urunAdi} -> Son Fiyat: \${sonFiyat.toFixed(2)} TL\`);`,
      explanation: 'Metin, sayı, mantıksal değer ve dizi veri tipleri mantıksal operatörlerle (&&) birlikte karar üretmek için kullanılır.',
      runnableJs: `const urunAdi = "Mekanik Klavye";
let fiyat = 1450.50;
const stoktaVar = true;
const indirimliMi = fiyat > 1000 && stoktaVar;
const sonFiyat = indirimliMi ? fiyat * 0.9 : fiyat;
console.log("Ürün:", urunAdi);
console.log("İndirim Uygulandı mı?:", indirimliMi);
console.log("Son Fiyat:", sonFiyat.toFixed(2), "TL");`,
    },
    quiz: {
      question: 'Yalnızca "true" (doğru) veya "false" (yanlış) değeri alabilen veri tipi hangisidir?',
      options: ['Boolean', 'String', 'Integer', 'Float'],
      correctIndex: 0,
      explanation: 'Boolean veri tipi mantıksal doğruluk değerlerini (true/false) temsil eder ve karar yapılarında kullanılır.',
    },
    tags: ['değişken', 'veri tipi', 'string', 'boolean', 'operatör'],
  },
  {
    id: 'kosullar-donguler-fonksiyonlar',
    order: 12,
    title: 'Koşullar, döngüler ve fonksiyonlar',
    shortTitle: 'Koşul, Döngü & Fonksiyon',
    englishTerm: 'Conditionals, Loops & Functions',
    category: 'yazilim',
    level: 'baslangic',
    readTimeMinutes: 6,
    summary: 'Programın karar vermesini (if/else), tekrar yapmasını (for/while) ve kodun modülerleşmesini (fonksiyonlar) sağlayan temel yapı taşları.',
    whatIsIt:
      'Koşullar (if/else, switch) belirli bir şarta göre farklı kod yollarını çalıştırır. Döngüler (for, while) tekrarlanan işleri otomatikleştirir. Fonksiyonlar ise belirli bir işi yapan, isimlendirilmiş ve tekrar tekrar çağrılabilen kod bloklarıdır.',
    whyUsed:
      'Aynı kodu yüzlerce kez kopyala-yapıştır yapmak yerine döngü ve fonksiyon kullanarak temiz, okunabilir ve kolay değiştirilebilir (DRY — Don’t Repeat Yourself) yazılımlar üretiriz.',
    howItWorks:
      'Program yukarıdan aşağı akarken `if` bloğu koşulu değerlendirir; doğruysa ilgili bloğa girer. `for` döngüsü sayaç koşulu sağlandığı sürece bloğu yineler. Bir fonksiyon çağrıldığında parametreleri alır, işler ve `return` ile sonucu geri döndürür.',
    whereUsed: [
      'Kullanıcı girişinde şifre doğrulama (Koşullar)',
      'E-ticarette tüm ürünleri ekranda listeleme (Döngüler)',
      'Vergi hesaplama, tarih biçimlendirme gibi tekrar eden işler (Fonksiyonlar)',
    ],
    realLifeAnalogy:
      'Koşul: "Yağmur yağıyorsa şemsiye al." Döngü: "Sepetteki her elmayı tek tek yıka." Fonksiyon: "Kahve makinesinin tek tuşla espresso hazırlaması."',
    projectExample:
      'Bir öğrenci not sisteminde `harfNotuHesapla(puan)` fonksiyonu yazılıp tüm sınıf listesi üzerinde bir döngüyle çağrılarak yüzlerce öğrencinin notu milisaniyeler içinde hesaplanır.',
    processSteps: [
      { title: 'Koşul (if / else)', detail: 'Şarta göre program akışını dallandırır.' },
      { title: 'Döngü (for / while)', detail: 'Veri listeleri üzerinde tekrarlı işlem yürütür.' },
      { title: 'Fonksiyon', detail: 'Parametre alır, görevini yapar, sonuç (return) döndürür.' },
    ],
    keyTakeaways: [
      'Her fonksiyon mümkünse tek bir sorumluluğa (Single Responsibility) sahip olmalıdır.',
      'Döngülerde bitiş koşulunun mutlaka sağlanacağından emin olun (sonsuz döngü riski).',
      'Koşul + Döngü + Fonksiyon üçlüsüyle her türlü algoritma inşa edilebilir.',
    ],
    relatedIds: ['algoritma-akis-semasi', 'degiskenler-veri-tipleri', 'oop-nesne-yonelimli'],
    codeExample: {
      title: 'Not Hesaplama Fonksiyonu ve Döngüsü',
      language: 'javascript',
      code: `function harfNotu(puan) {
  if (puan >= 85) return "AA";
  if (puan >= 70) return "BB";
  if (puan >= 50) return "CC";
  return "FF";
}

const ogrenciler = [
  { ad: "Ayşe", puan: 92 },
  { ad: "Mehmet", puan: 74 },
  { ad: "Zeynep", puan: 45 },
];

for (const ogr of ogrenciler) {
  console.log(\`\${ogr.ad}: \${ogr.puan} -> \${harfNotu(ogr.puan)}\`);
}`,
      explanation: 'Koşul yapısı fonksiyon içine hapsedilmiş, ardından döngü ile tüm öğrenciler için yeniden kullanılmıştır.',
      runnableJs: `function harfNotu(puan) {
  if (puan >= 85) return "AA (Pekiyi)";
  if (puan >= 70) return "BB (İyi)";
  if (puan >= 50) return "CC (Geçti)";
  return "FF (Kaldı)";
}
const ogrenciler = [
  { ad: "Ayşe", puan: 92 },
  { ad: "Mehmet", puan: 74 },
  { ad: "Zeynep", puan: 45 },
];
for (const ogr of ogrenciler) {
  console.log(\`\${ogr.ad} (\${ogr.puan}) => \${harfNotu(ogr.puan)}\`);
}`,
    },
    quiz: {
      question: 'Aynı kodu tekrar tekrar yazmamak için belirli bir görevi paketleyen yapıya ne denir?',
      options: ['Fonksiyon (Function)', 'Değişken', 'Yorum Satırı', 'Operatör'],
      correctIndex: 0,
      explanation: 'Fonksiyonlar belirli bir mantığı tek bir yerde toplar ve ihtiyaç duyulan her yerden parametreyle çağrılmasını sağlar.',
    },
    tags: ['koşul', 'if', 'döngü', 'for', 'while', 'fonksiyon'],
  },
  {
    id: 'oop-nesne-yonelimli',
    order: 13,
    title: 'Nesne yönelimli programlama (OOP)',
    shortTitle: 'OOP',
    englishTerm: 'Object-Oriented Programming',
    category: 'yazilim',
    level: 'orta',
    readTimeMinutes: 7,
    summary: 'Gerçek dünya varlıklarını Sınıf (Class) ve Nesne (Object) olarak modelleyen programlama paradigması.',
    whatIsIt:
      'Nesne Yönelimli Programlama (OOP), yazılımı veri (özellik/property) ve o veri üzerinde çalışan davranışları (metot/method) bir arada tutan nesneler etrafında organize eden paradigmadır. 4 temel sütunu vardır: Kapsülleme (Encapsulation), Kalıtım (Inheritance), Çok Biçimlilik (Polymorphism) ve Soyutlama (Abstraction).',
    whyUsed:
      'Büyük projelerde binlerce satır kodun karmaşaya dönüşmesini engeller; kodun yeniden kullanımını, güvenliğini ve ekip içi iş bölümünü kolaylaştırır.',
    howItWorks:
      'Önce bir şablon (Class) tanımlanır (örneğin `Arac`). Bu şablondan `new` ile somut nesneler (örneğin `benimArabam`) üretilir. Alt sınıflar (`ElektrikliAraba`) üst sınıfın özelliklerini miras alabilir ve kendi davranışlarını özelleştirebilir.',
    whereUsed: [
      'Kurumsal backend sistemleri (C# ASP.NET, Java Spring Boot)',
      'Oyun geliştirme (Unity/C#, Unreal/C++: Oyuncu, Düşman, Silah sınıfları)',
      'Mobil uygulamalar (Flutter/Dart, Swift, Kotlin)',
    ],
    realLifeAnalogy:
      'Bir evin mimari çizimi "Sınıf (Class)"tır. O çizime bakılarak inşa edilen gerçek evler ise "Nesne (Object)"dir. Her evin rengi farklı olabilir ama temel yapısı aynıdır.',
    projectExample:
      'Bir ödeme sisteminde `OdemeYontemi` soyut sınıfından türeyen `KrediKartiOdeme` ve `HavaleOdeme` sınıfları aynı `ode()` metodunu kendi kurallarına göre uygular (Polymorphism).',
    processSteps: [
      { title: 'Kapsülleme (Encapsulation)', detail: 'Hassas veriyi gizler (private), kontrollü erişim sunar.' },
      { title: 'Kalıtım (Inheritance)', detail: 'Alt sınıfın üst sınıftan özellik ve metot devralması.' },
      { title: 'Çok Biçimlilik (Polymorphism)', detail: 'Aynı metodun farklı nesnelerde farklı davranması.' },
      { title: 'Soyutlama (Abstraction)', detail: 'Karmaşık iç detayları gizleyip sade arayüz sunma.' },
    ],
    keyTakeaways: [
      'Class taslaktır, Object o taslaktan üretilmiş somut örnektir.',
      'OOP’nin 4 ilkesi: Encapsulation, Inheritance, Polymorphism, Abstraction.',
      'Kalıtımı aşırı kullanmak yerine "Composition over Inheritance" ilkesi de gözetilmelidir.',
    ],
    relatedIds: ['degiskenler-veri-tipleri', 'yazilim-tasarim-desenleri', 'dependency-injection', 'clean-architecture'],
    codeExample: {
      title: 'Kapsülleme, Kalıtım ve Çok Biçimlilik Örneği',
      language: 'javascript',
      code: `class Odeme {
  constructor(tutar) { this.tutar = tutar; }
  ode() { return \`\${this.tutar} TL ödeme alındı.\`; }
}

class KrediKarti extends Odeme {
  ode() { return \`Kredi kartından \${this.tutar} TL çekildi (3D Secure).\`; }
}

class KriptoOdeme extends Odeme {
  ode() { return \`Cüzdandan \${this.tutar} TL karşılığı transfer edildi.\`; }
}

const odemeler = [new KrediKarti(500), new KriptoOdeme(1200)];
odemeler.forEach(o => console.log(o.ode()));`,
      explanation: 'Her alt sınıf `ode()` metodunu kendi iş kuralına göre ezer (override) ve tek bir döngüyle hepsi aynı arayüzden çalıştırılabilir.',
      runnableJs: `class Odeme {
  constructor(tutar) { this.tutar = tutar; }
  ode() { return \`\${this.tutar} TL ödeme alındı.\`; }
}
class KrediKarti extends Odeme {
  ode() { return \`[Kredi Kartı] \${this.tutar} TL 3D Secure ile çekildi.\`; }
}
class KriptoOdeme extends Odeme {
  ode() { return \`[Kripto] \${this.tutar} TL karşılığı blockchain'e gönderildi.\`; }
}
[new KrediKarti(500), new KriptoOdeme(1200)].forEach(o => console.log(o.ode()));`,
    },
    quiz: {
      question: 'Aynı metodun farklı alt sınıflarda farklı davranış sergilemesine OOP’de ne ad verilir?',
      options: ['Çok Biçimlilik (Polymorphism)', 'Kapsülleme (Encapsulation)', 'Derleme', 'İndeksleme'],
      correctIndex: 0,
      explanation: 'Polymorphism (Çok Biçimlilik), ortak bir arayüzdeki metodun her alt sınıfta kendine özgü çalışmasını sağlar.',
    },
    tags: ['oop', 'class', 'object', 'kalıtım', 'polymorphism', 'encapsulation'],
  },
  {
    id: 'veri-yapilari-algoritmalar',
    order: 14,
    title: 'Veri yapıları ve algoritmalar',
    shortTitle: 'Veri Yapıları & Big-O',
    englishTerm: 'Data Structures & Algorithms (DSA)',
    category: 'yazilim',
    level: 'orta',
    readTimeMinutes: 7,
    summary: 'Verileri verimli organize eden yapılar (Array, Stack, Queue, HashMap, Tree, Graph) ve Big-O zaman karmaşıklığı.',
    whatIsIt:
      'Veri yapıları, verilerin bellekte nasıl düzenleneceğini ve erişileceğini belirleyen yapılardır (Dizi, Bağlı Liste, Yığın/Stack, Kuyruk/Queue, Sözlük/HashMap, Ağaç/Tree, Graf/Graph). Algoritmalar ise bu yapılar üzerinde arama, sıralama ve en kısa yol bulma gibi işlemleri yapar.',
    whyUsed:
      '100 kayıtta fark edilmeyen kötü bir algoritma, 10 milyon kayıtta sistemi kilitleyebilir. Doğru veri yapısı ve algoritma seçimi saniyeler sürecek işlemi milisaniyelere indirir.',
    howItWorks:
      'Verimlilik Big-O notasyonu ile ölçülür: HashMap’te arama `O(1)` sabit sürede, sıralı dizide İkili Arama (Binary Search) `O(log n)` sürede, baştan sona tarama `O(n)` sürede, iç içe döngü ise `O(n²)` sürede çalışır.',
    whereUsed: [
      'Tarayıcı Geri/İleri geçmişi ve Ctrl+Z (Stack — LIFO)',
      'Yazıcı ve sunucu iş sıraları (Queue — FIFO)',
      'Veritabanı indeksleri (B-Tree) ve sosyal ağ arkadaşlık ilişkileri (Graph)',
    ],
    realLifeAnalogy:
      'Sözlükte bir kelimeyi ilk sayfadan başlayıp tek tek aramak `O(n)`dir. Ortadan açıp harfe göre yarıya bölerek aramak ise Binary Search `O(log n)`dir!',
    projectExample:
      '1 milyon kullanıcılı bir sistemde e-posta kontrolünü dizi taraması `O(n)` yerine HashMap / veritabanı indeksi `O(1)`-`O(log n)` ile yapmak binlerce kat hız kazandırır.',
    processSteps: [
      { title: 'Array & LinkedList', detail: 'Sıralı koleksiyonlar; dizide indekse erişim O(1)dir.' },
      { title: 'Stack & Queue', detail: 'Stack son giren ilk çıkar (LIFO), Queue ilk giren ilk çıkar (FIFO).' },
      { title: 'HashMap (Dictionary)', detail: 'Anahtar -> Değer eşlemesiyle ortalama O(1) erişim.' },
      { title: 'Tree & Graph', detail: 'Hiyerarşik veriler (DOM, B-Tree) ve ağ ilişkileri (haritalar).' },
    ],
    keyTakeaways: [
      'Big-O notasyonu, veri büyüdükçe algoritmanın performansının nasıl değiştiğini gösterir.',
      'HashMap hızlı arama, Tree sıralı hiyerarşi, Graph ise karmaşık bağlantılar için idealdir.',
      'Binary Search yalnızca sıralı verilerde çalışır ama 1 milyon elemanı en fazla 20 adımda bulur.',
    ],
    relatedIds: ['algoritma-akis-semasi', 'tablo-kayit-iliski-indeks', 'kuyruklama-message-queue', 'cache-onbellekleme'],
    codeExample: {
      title: 'İkili Arama (Binary Search — O(log n))',
      language: 'javascript',
      code: `function binarySearch(dizi, hedef) {
  let sol = 0, sag = dizi.length - 1, adim = 0;
  while (sol <= sag) {
    adim++;
    const orta = Math.floor((sol + sag) / 2);
    if (dizi[orta] === hedef) return { indeks: orta, adim };
    if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
  }
  return { indeks: -1, adim };
}

const sayilar = [4, 12, 19, 25, 33, 47, 58, 72, 88, 95];
console.log(binarySearch(sayilar, 72));`,
      explanation: 'Her adımda arama alanını yarıya böldüğü için 10 elemanlı dizide 72 sayısını sadece 3 adımda bulur.',
      runnableJs: `function binarySearch(dizi, hedef) {
  let sol = 0, sag = dizi.length - 1, adim = 0;
  while (sol <= sag) {
    adim++;
    const orta = Math.floor((sol + sag) / 2);
    console.log(\`Adım \${adim}: orta indeks=\${orta}, değer=\${dizi[orta]}\`);
    if (dizi[orta] === hedef) return { indeks: orta, adim };
    if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
  }
  return { indeks: -1, adim };
}
const sayilar = [4, 12, 19, 25, 33, 47, 58, 72, 88, 95];
console.log("Sonuç:", JSON.stringify(binarySearch(sayilar, 72)));`,
    },
    simulationId: 'algorithm-sort',
    quiz: {
      question: 'Son giren elemanın ilk çıktığı (LIFO) veri yapısı hangisidir?',
      options: ['Stack (Yığın)', 'Queue (Kuyruk)', 'Graph (Graf)', 'B-Tree'],
      correctIndex: 0,
      explanation: 'Stack (Yığın), üst üste dizilmiş tabaklar gibi çalışır; en son konulan tabak ilk alınır (Last In, First Out).',
    },
    tags: ['veri yapıları', 'big-o', 'stack', 'queue', 'hashmap', 'binary search', 'tree'],
  },
];
