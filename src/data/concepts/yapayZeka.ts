import { Concept } from '../../types';

export const YAPAY_ZEKA_CONCEPTS: Concept[] = [
  {
    id: 'yapay-zeka-ai',
    order: 55,
    title: 'Yapay zekâ (AI) nedir?',
    shortTitle: 'Yapay Zekâ (AI)',
    englishTerm: 'Artificial Intelligence',
    category: 'yapay-zeka',
    level: 'baslangic',
    readTimeMinutes: 5,
    summary: 'İnsan zekâsına özgü öğrenme, akıl yürütme, algılama ve karar verme görevlerini yerine getiren bilgisayar sistemleri.',
    whatIsIt:
      'Yapay Zekâ (AI — Artificial Intelligence), makinelerin verilerden öğrenerek problem çözmesini, örüntü tanımasını, dil anlamasını ve karar üretmesini sağlayan bilgisayar bilimi alanıdır. Makine Öğrenmesi, Derin Öğrenme ve Üretken Yapay Zekâ bu büyük şemsiyenin alt dallarıdır.',
    whyUsed:
      'Geleneksel yazılımda her kuralı (`if/else`) insan tek tek kodlar. Ancak bir fotoğrafta kedi olup olmadığını veya bir metnin duygusunu anlamak için milyonlarca kural yazılamaz; yapay zekâ bunu veriden kendisi öğrenir.',
    howItWorks:
      'Modern yapay zekâ sistemleri büyük miktarda veri üzerinde istatistiksel ve sinir ağı tabanlı modeller eğiterek girdi ile çıktı arasındaki karmaşık ilişkileri öğrenir ve hiç görmediği yeni verilerde yüksek doğrulukla tahmin yapar.',
    whereUsed: [
      'Tıbbi görüntüleme ve erken hastalık teşhisi',
      'Otonom araçlar, sesli asistanlar ve akıllı öneri sistemleri',
      'Kod yazma asistanları, çeviri ve müşteri destek otomasyonu',
    ],
    realLifeAnalogy:
      'Geleneksel yazılım bir çocuğa "4 bacaklı, bıyıklıysa kedidir" diye kurallar ezberletmektir; Yapay Zekâ ise ona 10.000 kedi fotoğrafı gösterip kediyi kendisinin tanımasını sağlamaktır.',
    projectExample:
      'E-posta sağlayıcınızın spam filtresi, milyonlarca spam ve normal e-postayı analiz ederek yeni gelen şüpheli mesajları saniyeler içinde spam klasörüne ayırır.',
    processSteps: [
      { title: 'AI (En Geniş Şemsiye)', detail: 'Akıllı davranış sergileyen tüm sistemler.' },
      { title: 'Machine Learning (ML)', detail: 'Veriden öğrenen algoritmalar.' },
      { title: 'Deep Learning (DL)', detail: 'Çok katmanlı yapay sinir ağları.' },
      { title: 'Generative AI / LLM', detail: 'Yeni metin, kod, görsel ve video üreten modeller.' },
    ],
    keyTakeaways: [
      'AI > Machine Learning > Deep Learning > Generative AI iç içe geçmiş katmanlardır.',
      'Kural tabanlı programlama kuralları siz yazarsınız; yapay zekâda kuralları veriden model çıkarır.',
      'Veri kalitesi, yapay zekâ başarısının en kritik belirleyicisidir ("Garbage in, garbage out").',
    ],
    relatedIds: ['makine-ogrenmesi', 'derin-ogrenme', 'buyuk-dil-modelleri-llm', 'veri-bilimi-madenciligi'],
    simulationId: 'ai-llm',
    quiz: {
      question: 'Yapay Zekâ alanındaki kapsam ilişkisi dıştan içe doğru hangisinde doğru verilmiştir?',
      options: [
        'Yapay Zekâ > Makine Öğrenmesi > Derin Öğrenme',
        'Derin Öğrenme > Yapay Zekâ > Makine Öğrenmesi',
        'Makine Öğrenmesi > Derin Öğrenme > Yapay Zekâ',
        'HTML > Yapay Zekâ > SQL',
      ],
      correctIndex: 0,
      explanation: 'Yapay Zekâ en geniş şemsiyedir; Makine Öğrenmesi onun alt dalı, Derin Öğrenme ise Makine Öğrenmesinin bir alt dalıdır.',
    },
    tags: ['yapay zeka', 'ai', 'artificial intelligence', 'temel'],
  },
  {
    id: 'makine-ogrenmesi',
    order: 56,
    title: 'Makine öğrenmesi nedir?',
    shortTitle: 'Makine Öğrenmesi (ML)',
    englishTerm: 'Machine Learning (ML)',
    category: 'yapay-zeka',
    level: 'orta',
    readTimeMinutes: 6,
    summary: 'Bilgisayarların açıkça programlanmadan geçmiş verilerdeki örüntülerden öğrenerek tahmin ve sınıflandırma yapması.',
    whatIsIt:
      'Makine Öğrenmesi (ML), algoritmaların büyük veri kümelerindeki matematiksel kalıpları öğrenerek yeni veriler hakkında tahmin (Regresyon), sınıflandırma (Classification) veya gruplama (Clustering) yapmasını sağlayan yapay zekâ alt dalıdır.',
    whyUsed:
      'Ev fiyatı tahmini, kredi risk skoru, müşteri kaybı (churn) tahmini ve dolandırıcılık tespiti gibi yüzlerce değişkenin etkileştiği problemlerde insan gözünün yakalayamayacağı ilişkileri keşfeder.',
    howItWorks:
      'Üç ana öğrenme türü vardır: **Gözetimli Öğrenme (Supervised)** etiketli verilerle (ev özellikleri -> fiyat), **Gözetimsiz Öğrenme (Unsupervised)** etiketsiz veride gizli grupları bularak (müşteri segmentasyonu), **Pekiştirmeli Öğrenme (Reinforcement)** ise ödül-ceza ile (satranç/robotik) öğrenir.',
    whereUsed: [
      'Bankacılıkta anlık kredi kartı dolandırıcılığı (Fraud) tespiti',
      'Netflix / Spotify kişiselleştirilmiş içerik önerileri',
      'E-ticarette dinamik fiyatlama ve talep tahmini (Scikit-learn, XGBoost)',
    ],
    realLifeAnalogy:
      'Bir emlakçının yıllar içinde yüzlerce ev satıp metrekare, konum ve oda sayısına bakarak yeni bir evin fiyatını isabetle tahmin edebilmesi gibidir.',
    projectExample:
      'Python ve `scikit-learn` ile geçmiş 50.000 ev satış verisini eğiten bir model, yeni girilen bir evin tahmini piyasa değerini saniyeler içinde hesaplar.',
    processSteps: [
      { title: '1. Veri Toplama & Temizleme', detail: 'Eksik ve hatalı veriler düzeltilir.' },
      { title: '2. Eğitim (Training)', detail: 'Verinin %80’iyle model parametreleri öğrenilir.' },
      { title: '3. Değerlendirme (Testing)', detail: 'Kalan %20 ile doğruluk (Accuracy/F1/RMSE) ölçülür.' },
      { title: '4. Tahmin (Inference)', detail: 'Eğitilmiş model canlı veride karar üretir.' },
    ],
    keyTakeaways: [
      'Model eğitim verisini ezberleyip yeni veride başarısız olursa buna "Overfitting" (Aşırı Öğrenme) denir.',
      'Gözetimli, Gözetimsiz ve Pekiştirmeli öğrenme ML’nin 3 ana yaklaşımıdır.',
      'Tablo verilerinde (Excel/SQL) XGBoost ve Random Forest gibi klasik ML modelleri hâlâ çok güçlüdür.',
    ],
    relatedIds: ['yapay-zeka-ai', 'derin-ogrenme', 'veri-bilimi-madenciligi'],
    codeExample: {
      title: 'Basit Doğrusal Tahmin (Linear Regression Mantığı)',
      language: 'javascript',
      code: `// Öğrenilmiş basit bir model: Ev Fiyatı = 18000 * m2 + 250000
function evFiyatiTahminEt(metrekare) {
  const agirlik = 18000; // Veriden öğrenilen katsayı (w)
  const sabit = 250000;  // Bias (b)
  return agirlik * metrekare + sabit;
}

console.log("90 m2 tahmini fiyat:", evFiyatiTahminEt(90).toLocaleString("tr-TR"), "TL");
console.log("140 m2 tahmini fiyat:", evFiyatiTahminEt(140).toLocaleString("tr-TR"), "TL");`,
      explanation: 'Makine öğrenmesinin özü, hatayı en aza indiren en doğru `ağırlık (w)` ve `sabit (b)` değerlerini veriden otomatik bulmaktır.',
      runnableJs: `function evFiyatiTahminEt(m2) { return 18000 * m2 + 250000; }
[75, 100, 130, 160].forEach(m2 => {
  console.log(\`\${m2} m² ev -> Tahmini Değer: \${evFiyatiTahminEt(m2).toLocaleString("tr-TR")} TL\`);
});`,
    },
    quiz: {
      question: 'Bir makine öğrenmesi modelinin eğitim verisini ezberleyip hiç görmediği test verisinde başarısız olmasına ne ad verilir?',
      options: ['Overfitting (Aşırı Öğrenme)', 'Caching', 'Hashing', 'Deployment'],
      correctIndex: 0,
      explanation: 'Overfitting, modelin genel örüntü yerine eğitim verisindeki gürültüyü ezberlemesi durumudur.',
    },
    tags: ['machine learning', 'ml', 'supervised', 'overfitting', 'scikit-learn'],
  },
  {
    id: 'derin-ogrenme',
    order: 57,
    title: 'Derin öğrenme nedir?',
    shortTitle: 'Derin Öğrenme (DL)',
    englishTerm: 'Deep Learning & Neural Networks',
    category: 'yapay-zeka',
    level: 'ileri',
    readTimeMinutes: 6,
    summary: 'İnsan beynindeki nöronlardan esinlenen çok katmanlı Yapay Sinir Ağları ile görüntü, ses ve dil işleme.',
    whatIsIt:
      'Derin Öğrenme (Deep Learning), girdi ile çıktı arasında çok sayıda gizli katmana (Hidden Layers) sahip Yapay Sinir Ağları (Neural Networks) kullanarak ham veriden (piksel, ses dalgası, metin) karmaşık özellikleri otomatik öğrenen makine öğrenmesi dalıdır.',
    whyUsed:
      'Klasik makine öğrenmesinde özellikleri insanın elle çıkarması gerekir. Derin öğrenme ise doğrudan milyonlarca pikselden veya metinden kendi temsillerini katman katman öğrenerek insanüstü görüntü, ses ve dil başarısına ulaşır.',
    howItWorks:
      'Veri giriş katmanından girer, her gizli katmanda ağırlıklarla çarpılıp aktivasyon fonksiyonlarından geçer. Çıktıdaki hata hesaplanır (Loss) ve Geri Yayılım (Backpropagation) algoritmasıyla tüm ağırlıklar milyonlarca kez güncellenir. Bu matris işlemleri güçlü GPU’larda yapılır.',
    whereUsed: [
      'Görüntü işleme (CNN): Yüz tanıma, tıbbi MR analizi, otonom sürüş',
      'Dil ve metin (Transformer): LLM’ler, anlık çeviri, ses tanıma (Whisper)',
      'PyTorch ve TensorFlow kütüphaneleri',
    ],
    realLifeAnalogy:
      'Bir resme bakan beynimiz önce çizgileri (1. katman), sonra şekilleri (2. katman), sonra göz/kulak parçalarını (3. katman) ve sonunda "Bu bir kedi" sonucunu (çıktı katmanı) birleştirir.',
    projectExample:
      'Bir fabrika kalite kontrol kamerası, PyTorch ile eğitilmiş derin öğrenme modeli sayesinde üretim bandından saniyede geçen 30 ürünün çatlak olanlarını %99.5 doğrulukla ayırır.',
    processSteps: [
      { title: 'Giriş Katmanı', detail: 'Piksel, ses veya kelime vektörleri ağa verilir.' },
      { title: 'Gizli Katmanlar', detail: 'Her katman giderek daha soyut özellikleri öğrenir.' },
      { title: 'Backpropagation', detail: 'Hata geriye doğru dağıtılarak nöron ağırlıkları optimize edilir.' },
    ],
    keyTakeaways: [
      'Derin öğrenmedeki "derin" kelimesi, sinir ağındaki çok sayıda gizli katmanı ifade eder.',
      'Büyük veri ve yüksek GPU işlem gücü gerektirir.',
      'Transformer mimarisi günümüzdeki modern yapay zekâ devriminin temelidir.',
    ],
    relatedIds: ['makine-ogrenmesi', 'anakart-donanim', 'buyuk-dil-modelleri-llm', 'dogal-dil-isleme-nlp'],
    simulationId: 'ai-llm',
    quiz: {
      question: 'Derin öğrenme modellerinde hatayı geriye doğru hesaplayıp nöron ağırlıklarını güncelleyen temel algoritma hangisidir?',
      options: ['Backpropagation (Geri Yayılım)', 'Binary Search', 'DNS Lookup', 'Merge Sort'],
      correctIndex: 0,
      explanation: 'Backpropagation, tahmin hatasını ağın gerisine doğru yayarak her ağırlığın ne yönde güncelleneceğini hesaplar.',
    },
    tags: ['deep learning', 'neural network', 'pytorch', 'tensorflow', 'transformer', 'gpu'],
  },
  {
    id: 'dogal-dil-isleme-nlp',
    order: 58,
    title: 'Doğal dil işleme (NLP) nedir?',
    shortTitle: 'Doğal Dil İşleme (NLP)',
    englishTerm: 'Natural Language Processing',
    category: 'yapay-zeka',
    level: 'ileri',
    readTimeMinutes: 5,
    summary: 'Bilgisayarların insan dilini (Türkçe, İngilizce vb.) anlama, analiz etme, çevirme ve üretme teknolojisi.',
    whatIsIt:
      'Doğal Dil İşleme (NLP — Natural Language Processing), bilgisayarların insanların konuştuğu ve yazdığı yapılandırılmamış dilleri anlamasını, yorumlamasını ve anlamlı yanıtlar üretmesini sağlayan yapay zekâ alanıdır.',
    whyUsed:
      'Dünyadaki verinin büyük kısmı metin ve ses halindedir (müşteri yorumları, hukuk belgeleri, e-postalar). NLP bu ham metinleri bilgisayarların işleyebileceği anlamlı bilgiye dönüştürür.',
    howItWorks:
      'Metin önce parçalara ayrılır (**Tokenization**), ardından her kelime veya parça anlamsal yakınlığını koruyan sayısal vektörlere (**Embeddings**) dönüştürülür. "Kral - Erkek + Kadın ≈ Kraliçe" gibi anlamsal matematik bu vektör uzayında mümkün olur.',
    whereUsed: [
      'Duygu analizi (Sentiment Analysis — ürün yorumları olumlu mu olumsuz mu?)',
      'Otomatik çeviri (Google Translate, DeepL) ve metin özetleme',
      'Sesli asistanlar, arama motorları ve sohbet botları',
    ],
    realLifeAnalogy:
      'Yabancı bir dili yalnızca sözlükten kelime kelime çevirmek değil, cümlenin bağlamını, mecazını ve niyetini kavrayan usta bir dilbilimci gibidir.',
    projectExample:
      'Bir e-ticaret sitesi 50.000 ürün yorumunu NLP ile analiz edip "kargo hızlı ama paketleme zayıf" gibi özet içgörüler çıkarır.',
    processSteps: [
      { title: '1. Tokenization', detail: 'Metin kelime/alt-kelime parçalarına (token) bölünür.' },
      { title: '2. Embedding', detail: 'Token’lar anlam taşıyan çok boyutlu sayısal vektörlere çevrilir.' },
      { title: '3. Bağlam Analizi', detail: 'Attention mekanizması kelimeler arası ilişkileri çözer.' },
    ],
    keyTakeaways: [
      'Bilgisayarlar kelimeleri doğrudan değil, sayısal vektörler (Embeddings) üzerinden anlar.',
      'Embedding’ler sayesinde yalnızca birebir kelime eşleşmesi değil, "anlamsal arama" (Semantic Search) yapılır.',
      'Modern NLP, Transformer ve Büyük Dil Modelleri ile devasa bir sıçrama yaşamıştır.',
    ],
    relatedIds: ['buyuk-dil-modelleri-llm', 'derin-ogrenme', 'yapay-zeka-uygulamalari'],
    simulationId: 'ai-llm',
    quiz: {
      question: 'NLP’de metinlerin anlamını koruyarak sayısal vektörlere dönüştürülmesine ne ad verilir?',
      options: ['Embedding (Gömme)', 'Compiling', 'Minification', 'Caching'],
      correctIndex: 0,
      explanation: 'Embedding, kelimeleri veya cümleleri anlamsal olarak benzer olanların birbirine yakın durduğu sayısal vektörlere çevirir.',
    },
    tags: ['nlp', 'tokenization', 'embedding', 'dil işleme', 'semantic search'],
  },
  {
    id: 'buyuk-dil-modelleri-llm',
    order: 59,
    title: 'Büyük dil modelleri (LLM) nedir?',
    shortTitle: 'Büyük Dil Modelleri (LLM)',
    englishTerm: 'Large Language Models (Gemini, GPT, Claude)',
    category: 'yapay-zeka',
    level: 'ileri',
    readTimeMinutes: 6,
    summary: 'Milyarlarca parametre ve Transformer mimarisiyle eğitilmiş, metin ve kod anlayıp üreten dev yapay zekâ modelleri.',
    whatIsIt:
      'Büyük Dil Modelleri (LLM — Large Language Models; Gemini, GPT, Claude, Llama), internet ölçeğindeki metin ve kod külliyatı üzerinde **Transformer** mimarisiyle eğitilmiş, çok amaçlı dil anlama, akıl yürütme ve üretim yapabilen dev derin öğrenme modelleridir.',
    whyUsed:
      'Tek bir model; çeviri, özetleme, kod yazma, hata ayıklama, veri analizi ve soru-cevap gibi yüzlerce farklı görevi ayrı ayrı model eğitmeye gerek kalmadan yalnızca doğal dil komutuyla (Prompt) çözebilir.',
    howItWorks:
      'LLM temelinde verilen bağlama (Context Window) bakarak **sıradaki en olası token’ı** tahmin eder. Transformer’ın **Self-Attention** mekanizması cümledeki her kelimenin diğer tüm kelimelerle bağını aynı anda tartarak derin bağlam kurar.',
    whereUsed: [
      'Yazılım geliştirme asistanları ve otonom kodlama ajanları',
      'Kurumsal bilgi bankası sorgulama (RAG sistemleri)',
      'Eğitim, araştırma, hukuk ve sağlık destek sistemleri',
    ],
    realLifeAnalogy:
      'Dünyadaki neredeyse tüm kütüphaneleri okumuş ve cümle kurarken önceki tüm bağlamı tartarak en anlamlı sonraki kelimeyi seçen çok hızlı bir danışman gibidir.',
    projectExample:
      'Bir şirketin teknik dokümanları vektör veritabanına atılır; çalışan soru sorduğunda LLM yalnızca ilgili belgeleri okuyarak halüsinasyonsuz doğru yanıt üretir (RAG).',
    processSteps: [
      { title: '1. Prompt & Token', detail: 'Kullanıcı metni token ID dizisine dönüştürülür.' },
      { title: '2. Transformer Attention', detail: 'Kelimeler arası bağlam ve önem ağırlıkları hesaplanır.' },
      { title: '3. Olasılık Dağılımı', detail: 'Sıradaki token için olasılıklar üretilir (Temperature ayarı).' },
      { title: '4. Streaming Çıktı', detail: 'Token’lar kelime kelime kullanıcı ekranına akar.' },
    ],
    keyTakeaways: [
      'LLM’ler kesin bilgi veritabanı değildir; olasılıksal üreticilerdir ve bazen "Halüsinasyon" (uydurma bilgi) üretebilirler.',
      'Context Window, modelin tek seferde aklında tutabildiği maksimum token miktarıdır.',
      'RAG ve Tool Calling ile LLM’ler güncel verilere ve gerçek yazılımlara bağlanır.',
    ],
    relatedIds: ['generative-ai', 'dogal-dil-isleme-nlp', 'yapay-zeka-uygulamalari', 'derin-ogrenme'],
    simulationId: 'ai-llm',
    quiz: {
      question: 'Modern Büyük Dil Modellerinin (LLM) temelini oluşturan ve kelimeler arası bağlamı çözen sinir ağı mimarisi hangisidir?',
      options: ['Transformer', 'Bubble Sort', 'B-Tree', 'Waterfall'],
      correctIndex: 0,
      explanation: '2017’de tanıtılan Transformer mimarisi (Self-Attention mekanizması), tüm modern LLM’lerin temelini oluşturur.',
    },
    tags: ['llm', 'transformer', 'attention', 'gemini', 'token', 'prompt'],
  },
  {
    id: 'generative-ai',
    order: 60,
    title: 'Generative AI nedir?',
    shortTitle: 'Generative AI',
    englishTerm: 'Generative Artificial Intelligence',
    category: 'yapay-zeka',
    level: 'ileri',
    readTimeMinutes: 5,
    summary: 'Yalnızca mevcut veriyi sınıflandırmakla kalmayıp sıfırdan metin, görsel, ses, müzik ve video üreten yapay zekâ.',
    whatIsIt:
      'Üretken Yapay Zekâ (Generative AI), öğrendiği veri dağılımlarını kullanarak daha önce var olmayan özgün içerikler — metin, kaynak kod, fotogerçekçi görsel, müzik, seslendirme ve video — üretebilen yapay zekâ sistemleridir.',
    whyUsed:
      'İçerik üretimi, tasarım prototipleme, yazılım geliştirme ve kişiselleştirilmiş eğitim süreçlerinde üretkenliği katlayarak yaratıcı iş akışlarını hızlandırır.',
    howItWorks:
      'Metin ve kod için **Transformer (LLM)**, görsel ve video üretimi için ise rastgele gürültüden adım adım net görüntü oluşturan **Diffusion (Difüzyon)** modelleri kullanılır. Çok modlu (Multimodal) modeller metin, görsel ve sesi birlikte işler.',
    whereUsed: [
      'Metin & Kod: Gemini, ChatGPT, Claude',
      'Görsel & Tasarım: Imagen, Midjourney, Nano Banana, Adobe Firefly',
      'Video & Ses: Veo, Sora, ElevenLabs, müzik üretimi',
    ],
    realLifeAnalogy:
      'Klasik AI bir sanat eleştirmenidir ("Bu tablo Van Gogh tarzı"). Generative AI ise tarzı öğrenip sıfırdan yeni bir tablo çizen ressamdır.',
    projectExample:
      'Bir e-ticaret markası, tek bir ürün fotoğrafından Generative AI ile farklı mevsim ve stüdyo arka planlarına sahip onlarca reklam görselini dakikalar içinde üretir.',
    processSteps: [
      { title: 'Prompt (İstem)', detail: 'Kullanıcı ne üretileceğini doğal dille tarif eder.' },
      { title: 'Latent Space', detail: 'Model kavramsal uzayda istenen özellikleri harmanlar.' },
      { title: 'Üretim & İyileştirme', detail: 'Metin (token) veya görsel (difüzyon) adım adım üretilir.' },
    ],
    keyTakeaways: [
      'Klasik AI analiz ve sınıflandırma yapar; Generative AI yeni içerik üretir.',
      'Multimodal modeller aynı anda metin, görsel, ses ve video anlayıp üretebilir.',
      'Telif hakları, deepfake ve doğrulama konuları etik kullanım açısından büyük önem taşır.',
    ],
    relatedIds: ['buyuk-dil-modelleri-llm', 'yapay-zeka-ai', 'yapay-zeka-uygulamalari'],
    quiz: {
      question: 'Modern yapay zekâ görsel ve video üretim modellerinin temelinde yaygın olarak kullanılan mimari hangisidir?',
      options: ['Diffusion (Difüzyon) Modelleri', 'SQL Trigger', 'HTTP Redirect', 'Bubble Sort'],
      correctIndex: 0,
      explanation: 'Difüzyon modelleri, rastgele gürültüyü metin istemine (prompt) uygun şekilde adım adım netleştirerek görsel üretir.',
    },
    tags: ['generative ai', 'üretken yapay zeka', 'diffusion', 'multimodal'],
  },
  {
    id: 'veri-bilimi-madenciligi',
    order: 61,
    title: 'Veri bilimi ve veri madenciliği nedir?',
    shortTitle: 'Veri Bilimi & Madenciliği',
    englishTerm: 'Data Science & Data Mining',
    category: 'yapay-zeka',
    level: 'orta',
    readTimeMinutes: 5,
    summary: 'Büyük ve karmaşık veri yığınlarından istatistik, programlama ve görselleştirme ile iş değeri üreten içgörüler çıkarma.',
    whatIsIt:
      'Veri Bilimi (Data Science), istatistik, matematik, programlama (Python/SQL) ve alan bilgisini birleştirerek veriden karar destek içgörüleri üreten disiplinlerarası alandır. Veri Madenciliği (Data Mining) ise büyük veri tabanlarındaki gizli ilişkileri, anomalileri ve birliktelik kurallarını keşfetme sürecidir.',
    whyUsed:
      'Şirketler tahmin ve sezgiyle değil, veriye dayalı (Data-Driven) kararlar alarak maliyet düşürür, müşteri memnuniyetini artırır ve yeni fırsatları erkenden yakalar.',
    howItWorks:
      'Veri önce toplanır ve temizlenir (ETL — Extract, Transform, Load), ardından keşifçi veri analizi (EDA) ile istatistiksel grafikler çizilir, örüntüler bulunur ve yönetim panellerine (Power BI, Tableau) veya ML modellerine aktarılır.',
    whereUsed: [
      'Market sepet analizi ("Bez alan müşterilerin %70’i ıslak mendil de alıyor")',
      'Telekom ve bankacılıkta müşteri kaybı (Churn) önleme',
      'Sağlık, spor analitiği ve akıllı şehir trafik optimizasyonu',
    ],
    realLifeAnalogy:
      'Tonlarca ham toprağın (ham veri) içinden eleme, yıkama ve analizle saf altını (işe yarar karar bilgisini) çıkarmaktır.',
    projectExample:
      'Bir online eğitim platformu Python (Pandas + Matplotlib) ile öğrenci verilerini analiz ederek hangi dersin 5. dakikasında kopma yaşandığını tespit edip müfredatı iyileştirir.',
    processSteps: [
      { title: '1. Veri Toplama (ETL)', detail: 'Veritabanı, log ve API’lerden ham veri birleştirilir.' },
      { title: '2. Veri Temizleme', detail: 'Eksik, tekrarlı ve aykırı değerler düzeltilir (işin %70’i!).' },
      { title: '3. Analiz & Madencilik', detail: 'İstatistiksel örüntüler ve korelasyonlar keşfedilir.' },
      { title: '4. Görselleştirme', detail: 'Karar vericiler için anlaşılır grafik ve raporlar sunulur.' },
    ],
    keyTakeaways: [
      'Veri bilimcilerinin zamanının büyük kısmı model kurmaktan çok veri temizlemeye gider.',
      'Korelasyon (birlikte değişim) her zaman nedensellik (sebep-sonuç) anlamına gelmez!',
      'Python (Pandas, NumPy), SQL ve görselleştirme araçları veri biliminin temel alet çantasıdır.',
    ],
    relatedIds: ['makine-ogrenmesi', 'sql-nosql', 'yapay-zeka-ai'],
    quiz: {
      question: 'Veri bilimi projelerinde genellikle en fazla zaman ve emek harcanan aşama hangisidir?',
      options: [
        'Veri temizleme ve hazırlama (Data Cleaning)',
        'Grafik rengi seçmek',
        'Logo tasarlamak',
        'Sunucuyu kapatmak',
      ],
      correctIndex: 0,
      explanation: 'Gerçek dünya verileri eksik, tutarsız ve gürültülüdür; temizlenmeden yapılan analizler yanlış sonuçlar verir.',
    },
    tags: ['veri bilimi', 'data science', 'data mining', 'pandas', 'etl', 'analitik'],
  },
  {
    id: 'yapay-zeka-uygulamalari',
    order: 62,
    title: 'Yapay zekâ destekli uygulamalar nasıl geliştirilir?',
    shortTitle: 'AI Uygulaması Geliştirme',
    englishTerm: 'Building AI-Powered Apps (API, RAG, Agents)',
    category: 'yapay-zeka',
    level: 'ileri',
    readTimeMinutes: 6,
    summary: 'LLM API’leri, Prompt Mühendisliği, RAG (Belge Tabanlı Yanıt) ve AI Ajanlarıyla gerçek yazılım ürünleri inşa etme.',
    whatIsIt:
      'Yapay zekâ destekli uygulama geliştirmek, sıfırdan milyar dolarlık model eğitmek değil; mevcut güçlü AI modellerini (Gemini API, OpenAI API, açık kaynaklı modeller) yazılım mimarinize API, RAG ve Tool Calling ile güvenli ve maliyet etkin biçimde entegre etmektir.',
    whyUsed:
      'Her yazılım ekibi kendi ürününü (e-ticaret, CRM, eğitim, hukuk) birkaç gün içinde doğal dil anlayan, özetleyen, belge tarayan ve görev tamamlayan akıllı bir asistana dönüştürebilir.',
    howItWorks:
      '1) **System Prompt** ile modelin rolü ve sınırları çizilir. 2) **RAG (Retrieval-Augmented Generation)** ile kendi veritabanınızdaki ilgili belgeler vektör aramayla bulunup prompt’a eklenir. 3) **Function/Tool Calling** ile modelin API çağırması veya veritabanı sorgulaması sağlanır. 4) **Guardrails & Eval** ile çıktı kalitesi ve güvenliği denetlenir.',
    whereUsed: [
      'Şirket içi dokümanlara cevap veren akıllı destek asistanları (RAG)',
      'Structured Output (JSON) ile fatura/CV okuyan otomasyon sistemleri',
      'Çok adımlı görevleri araç kullanarak çözen AI Ajanları (AI Agents)',
    ],
    realLifeAnalogy:
      'Çok zeki yeni bir çalışana (LLM) şirketin kılavuz kitaplarını (RAG) ve kullanabileceği bilgisayar araçlarını (Tool Calling) verip iş akışına dahil etmek gibidir.',
    projectExample:
      'Bir üniversite öğrenci işleri botu: Yönetmelik PDF’leri vektör veritabanına (`pgvector`) indekslenir; öğrenci soru sorduğunda ilgili madde bulunup Gemini API’ye verilir ve kaynaklı kesin yanıt üretilir.',
    processSteps: [
      { title: '1. API & System Prompt', detail: 'Model API’sine rol, ton ve JSON çıktı şeması tanımlanır.' },
      { title: '2. RAG Entegrasyonu', detail: 'Özel verileriniz Embedding + Vektör Arama ile bağlama eklenir.' },
      { title: '3. Tool Calling (Ajan)', detail: 'Model gerektiğinde harici fonksiyonları çağırıp eylem alır.' },
      { title: '4. Değerlendirme & Güvenlik', detail: 'Prompt Injection koruması, maliyet limiti ve doğruluk testleri.' },
    ],
    keyTakeaways: [
      'API anahtarlarını asla Frontend’e koymayın; AI çağrılarını her zaman Backend sunucunuzdan yapın.',
      'RAG, halüsinasyonları azaltmanın ve modeli güncel şirket verisiyle konuşturmanın en etkili yoludur.',
      'Streaming yanıt (SSE) kullanarak kullanıcının bekleme algısını büyük ölçüde iyileştirin.',
    ],
    relatedIds: ['buyuk-dil-modelleri-llm', 'api-rest-api', 'dogal-dil-isleme-nlp', 'guvenli-yazilim-prensipleri'],
    codeExample: {
      title: 'RAG Tabanlı AI İstek Akışı (Kavramsal Örnek)',
      language: 'typescript',
      code: `async function akilliAsistanSor(kullaniciSorusu: string) {
  // 1. Kendi bilgi bankamızdan en ilgili 3 parçayı bul (Vektör Arama)
  const ilgiliBelgeler = await vektorVeritabaniAra(kullaniciSorusu, { topK: 3 });

  // 2. LLM'e yalnızca bu kaynaklara dayanarak cevap vermesini söyle
  const yanit = await aiClient.generate({
    system: "Yalnızca verilen kaynaklara dayanarak net ve Türkçe yanıt ver.",
    context: ilgiliBelgeler.join("\\n---\\n"),
    prompt: kullaniciSorusu,
  });

  return yanit.text;
}`,
      explanation: 'RAG mimarisi, modeli kendi güncel verilerinizle besleyerek hem doğruluğu artırır hem de uydurma bilgi riskini düşürür.',
    },
    quiz: {
      question: 'LLM’lerin kendi güncel veritabanınızdaki belgeleri okuyarak daha doğru yanıt üretmesini sağlayan mimari yaklaşım hangisidir?',
      options: ['RAG (Retrieval-Augmented Generation)', 'SQL Injection', 'CSS Grid', 'RAID 0'],
      correctIndex: 0,
      explanation: 'RAG, önce ilgili belgeleri arayıp bulur (Retrieval), sonra bu bağlamı LLM’e vererek kaynaklı yanıt üretir (Generation).',
    },
    tags: ['ai apps', 'rag', 'prompt engineering', 'agents', 'tool calling', 'api'],
  },
];
