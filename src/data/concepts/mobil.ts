import { Concept } from '../../types';

export const MOBIL_CONCEPTS: Concept[] = [
  {
    id: 'mobil-uygulama-nedir',
    order: 48,
    title: 'Mobil uygulama nedir?',
    shortTitle: 'Mobil Uygulama',
    englishTerm: 'Mobile Application (iOS & Android)',
    category: 'mobil',
    level: 'baslangic',
    readTimeMinutes: 4,
    summary: 'Akıllı telefon ve tabletler için tasarlanmış, cihaz donanımından (GPS, kamera, bildirim) yararlanan yazılımlar.',
    whatIsIt:
      'Mobil uygulama, Android ve iOS işletim sistemlerine sahip akıllı telefon ve tabletlerde çalışmak üzere geliştirilen, dokunmatik arayüze ve küçük ekran ergonomisine göre tasarlanmış yazılımlardır.',
    whyUsed:
      'Kullanıcılar günün büyük bölümünü telefonda geçirir. Mobil uygulamalar web sitelerine göre çok daha akıcı deneyim, çevrimdışı (offline) çalışma, anlık push bildirim, GPS, kamera ve biyometrik (FaceID/parmak izi) entegrasyonu sunar.',
    howItWorks:
      'Uygulama paketleri (Android için APK/AAB, iOS için IPA) Google Play Store veya Apple App Store üzerinden cihaza kurulur; cihazın işletim sistemi izinleriyle (konum, kamera) donanıma erişir ve API’lerle sunucuya bağlanır.',
    whereUsed: [
      'Sosyal medya, mesajlaşma ve içerik akışı (WhatsApp, Instagram)',
      'Mobil bankacılık, yemek siparişi ve ulaşım (GPS & NFC ödeme)',
      'Sağlık, spor takibi ve akıllı saat entegrasyonları',
    ],
    realLifeAnalogy:
      'Web sitesi şehre gittiğinizde ziyaret ettiğiniz bir şube gibidir; mobil uygulama ise cebinizde taşıdığınız kişisel asistanınızdır.',
    projectExample:
      'Bir kampüs yemekhane mobil uygulaması, öğrencinin telefonuna öğle yemeği menüsünü bildirimle gönderir ve QR kod ile hızlı turnike geçişi sağlar.',
    processSteps: [
      { title: 'Dokunmatik UX', detail: 'Başparmak erişimi, jestler (swipe) ve hızlı animasyonlar.' },
      { title: 'Donanım Erişimi', detail: 'Kamera, GPS, ivmeölçer, Bluetooth ve biyometrik doğrulama.' },
      { title: 'Offline & Senkronizasyon', detail: 'İnternet yokken yerel veritabanı (SQLite) ile çalışma.' },
    ],
    keyTakeaways: [
      'Mobil geliştirme pil tüketimi, sınırlı bellek ve değişken internet hızını hesaba katmalıdır.',
      'İki ana ekosistem vardır: Android (Google) ve iOS (Apple).',
      'Kullanıcı izinleri (kamera, konum) mutlaka şeffaf ve gerektiğinde istenmelidir.',
    ],
    relatedIds: ['native-cross-platform', 'flutter-nedir', 'react-native-nedir', 'mobil-api-kullanimi'],
    quiz: {
      question: 'Android uygulamalarının Google Play Store’a yüklenirken kullanılan standart paket formatları hangileridir?',
      options: ['APK / AAB', 'EXE / MSI', 'DMG / PKG', 'SQL / CSV'],
      correctIndex: 0,
      explanation: 'Android uygulamaları APK veya modern yayın formatı olan AAB (Android App Bundle) olarak paketlenir.',
    },
    tags: ['mobil', 'android', 'ios', 'uygulama', 'apk', 'app store'],
  },
  {
    id: 'native-cross-platform',
    order: 49,
    title: 'Native ve Cross-platform nedir?',
    shortTitle: 'Native vs Cross-Platform',
    englishTerm: 'Native vs Cross-Platform Development',
    category: 'mobil',
    level: 'orta',
    readTimeMinutes: 5,
    summary: 'iOS ve Android için ayrı ayrı yerel kod yazmak (Native) ile tek kod tabanından iki platforma çıktı almak (Cross-Platform).',
    whatIsIt:
      'Native geliştirme, her platform için o platformun resmi diliyle ayrı uygulama yazmaktır: iOS için Swift (Xcode), Android için Kotlin (Android Studio). Cross-Platform (Çapraz Platform) ise Flutter veya React Native ile tek bir kod tabanı yazıp hem iOS hem Android uygulaması üretmektir.',
    whyUsed:
      'Startuplar ve çoğu işletme iki ayrı ekip kurup aynı özelliği iki kez yazmak yerine Cross-Platform ile %40–50 zaman ve maliyet tasarrufu sağlar. Çok ağır 3D oyun, AR/VR veya özel donanım erişimi gerektiren projelerde ise Native öne çıkar.',
    howItWorks:
      'Native kod doğrudan işletim sisteminin SDK’sı ve UI bileşenleriyle konuşur. Cross-Platform araçları ise ortak kodunuzu platforma özgü makine koduna derler (Flutter) veya yerel bileşenlere köprüler (React Native).',
    whereUsed: [
      'Native (Swift/Kotlin): Yüksek performanslı kamera/AR uygulamaları, büyük bankalar',
      'Cross-Platform (Flutter/React Native): E-ticaret, fintech, sosyal medya, MVP ve kurumsal uygulamalar',
    ],
    realLifeAnalogy:
      'Native, iki farklı ülkeye iki ayrı yerel mimar tutup ayrı ev yaptırmaktır. Cross-Platform ise her iki iklimde de mükemmel çalışan modern bir prefabrik mimari sistem kullanmaktır.',
    projectExample:
      'Bir yemek siparişi girişimi ilk sürümünü Flutter veya React Native ile tek ekipte 2 ayda hem App Store hem Google Play’e çıkarabilir.',
    processSteps: [
      { title: 'Native (Swift & Kotlin)', detail: 'Maksimum performans, sıfır bekleme ile yeni OS özellikleri, 2 ayrı kod tabanı.' },
      { title: 'Cross-Platform', detail: 'Tek kod tabanı, hızlı geliştirme, düşük maliyet, %95+ native’e yakın hız.' },
    ],
    keyTakeaways: [
      'Günümüzde Cross-Platform performansları çoğu iş uygulaması için Native ile ayırt edilemeyecek düzeydedir.',
      'Ekibiniz web/React biliyorsa React Native; sıfırdan piksel kusursuzluğu ve hız istiyorsanız Flutter harika seçimdir.',
      'Gerektiğinde Cross-Platform içinde de Native (Swift/Kotlin) modül yazılabilir.',
    ],
    relatedIds: ['mobil-uygulama-nedir', 'flutter-nedir', 'react-native-nedir'],
    quiz: {
      question: 'Tek bir kod tabanı yazarak hem iOS hem de Android için uygulama üretme yaklaşımına ne ad verilir?',
      options: ['Cross-Platform (Çapraz Platform)', 'Monolitik Sunucu', 'Statik HTML', 'Low-Level Assembly'],
      correctIndex: 0,
      explanation: 'Cross-Platform yaklaşımı (Flutter, React Native), ortak kod tabanıyla birden fazla işletim sistemine çıktı verir.',
    },
    tags: ['native', 'cross-platform', 'swift', 'kotlin', 'mobil'],
  },
  {
    id: 'flutter-nedir',
    order: 50,
    title: 'Flutter nedir?',
    shortTitle: 'Flutter',
    englishTerm: 'Flutter & Dart UI Toolkit',
    category: 'mobil',
    level: 'orta',
    readTimeMinutes: 5,
    summary: 'Google tarafından geliştirilen, Dart diliyle çalışan ve kendi grafik motoruyla 60/120 FPS arayüz çizen çapraz platform aracı.',
    whatIsIt:
      'Flutter, Google’ın açık kaynaklı UI geliştirme kitidir. Dart programlama dilini kullanır ve tek kod tabanıyla iOS, Android, Web, Windows, macOS ve Linux için yerel performansta uygulamalar üretir.',
    whyUsed:
      'Kendi grafik motorunu (Impeller/Skia) kullandığı için her cihazda birebir aynı, pürüzsüz 60/120 FPS animasyonlar sunar. "Hot Reload" özelliği sayesinde kod değişikliği 1 saniyeden kısa sürede ekranda görülür.',
    howItWorks:
      'Flutter’da "Her şey bir Widget’tır" (Metin, buton, boşluk, hizalama). Dart kodu üretimde doğrudan ARM makine koduna (AOT — Ahead-of-Time) derlenir; bu yüzden JavaScript köprüsüne ihtiyaç duymadan çok hızlı çalışır.',
    whereUsed: [
      'Google Pay, Alibaba, BMW, Toyota, Nubank ve çok sayıda Türkiye fintech/e-ticaret uygulaması',
      'Zengin özel tasarım ve animasyon gerektiren mobil ürünler',
    ],
    realLifeAnalogy:
      'Bir oyun motoru gibi kendi tuvaline her pikseli bizzat çizer; bu yüzden telefon eski de olsa tasarımınız bozulmaz.',
    projectExample:
      'Bir finans uygulamasında özel animasyonlu harcama grafikleri ve karanlık mod desteği Flutter’ın Widget ağacıyla iOS ve Android’de birebir aynı görünümle çıkarılır.',
    processSteps: [
      { title: 'Dart Dili', detail: 'Tip güvenli (Null-Safety), Java/C#/JS bilenlerin hızla öğrendiği dil.' },
      { title: 'Widget Ağacı', detail: 'StatelessWidget ve StatefulWidget ile deklaratif UI.' },
      { title: 'Impeller Motoru', detail: 'GPU hızlandırmalı, takılmasız piksel çizimi.' },
    ],
    keyTakeaways: [
      'Flutter’da arayüzün her parçası bir Widget’tır.',
      'AOT derleme sayesinde yüksek performans ve akıcı animasyonlar sunar.',
      'Hot Reload özelliği geliştirme deneyimini son derece keyifli ve hızlı kılar.',
    ],
    relatedIds: ['native-cross-platform', 'react-native-nedir', 'firebase-nedir'],
    codeExample: {
      title: 'Basit Bir Flutter (Dart) Widget Örneği',
      language: 'dart',
      code: `import 'package:flutter/material.dart';

class SelamKarti extends StatelessWidget {
  final String isim;
  const SelamKarti({super.key, required this.isim});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Text('Merhaba, $isim!', style: const TextStyle(fontSize: 18)),
      ),
    );
  }
}`,
      explanation: 'Flutter’da düzen (Padding), kart (Card) ve metin (Text) iç içe Widget ağacı olarak tanımlanır.',
    },
    quiz: {
      question: 'Flutter ile uygulama geliştirirken kullanılan programlama dili hangisidir?',
      options: ['Dart', 'Ruby', 'PHP', 'SQL'],
      correctIndex: 0,
      explanation: 'Flutter, Google tarafından geliştirilen modern ve tip güvenli Dart programlama dilini kullanır.',
    },
    tags: ['flutter', 'dart', 'widget', 'cross-platform', 'google'],
  },
  {
    id: 'react-native-nedir',
    order: 51,
    title: 'React Native nedir?',
    shortTitle: 'React Native',
    englishTerm: 'React Native (Meta)',
    category: 'mobil',
    level: 'orta',
    readTimeMinutes: 5,
    summary: 'React ve JavaScript/TypeScript bilgisiyle gerçek yerel (Native) mobil bileşenler üreten Meta çatısı.',
    whatIsIt:
      'React Native, Meta (Facebook) tarafından geliştirilen ve web’deki React mantığıyla iOS ve Android uygulamaları geliştirmeyi sağlayan açık kaynaklı çapraz platform framework’üdür.',
    whyUsed:
      'Milyonlarca web geliştiricisi zaten JavaScript/TypeScript ve React biliyor. Aynı bilgi ve hatta paylaşılan iş mantığı koduyla web + iOS + Android üretilebilmesi büyük avantajdır.',
    howItWorks:
      'React Native web’deki gibi `<div>` değil, `<View>` ve `<Text>` bileşenlerini kullanır; bunlar çalışma anında iOS’un gerçek `UIView` ve Android’in gerçek `android.view.View` bileşenlerine dönüşür. Yeni Mimari (Fabric & JSI) ile C++ üzerinden doğrudan yüksek hızlı iletişim kurar. Expo ekosistemi kurulumu ve yayınlamayı çok kolaylaştırır.',
    whereUsed: [
      'Instagram, Facebook, Discord, Shopify, Microsoft Xbox, Pinterest',
      'React kullanan web ekiplerinin mobil uygulamaya geçiş projeleri',
    ],
    realLifeAnalogy:
      'Aynı film senaryosunu (React/TypeScript) iOS’ta ve Android’de yerel oyunculara (Native UI bileşenleri) oynatmak gibidir.',
    projectExample:
      'Bir SaaS şirketi web panelini React, mobil uygulamasını React Native (Expo) ile yazarak API istemcisi, tip tanımları ve doğrulama kodlarını ortak pakette paylaşır.',
    processSteps: [
      { title: 'React & TypeScript', detail: 'Hooks (`useState`, `useEffect`) ve bileşen mantığı birebir aynıdır.' },
      { title: 'Native Bileşenler', detail: 'Platformun gerçek yerel buton, liste ve geçişlerini kullanır.' },
      { title: 'Expo Ekosistemi', detail: 'Kamera, bildirim, OTA güncelleme ve kolay mağaza derlemesi.' },
    ],
    keyTakeaways: [
      'React bilen bir geliştirici React Native’e günler içinde adapte olabilir.',
      'Expo, modern React Native geliştirmenin resmi olarak önerilen en hızlı yoludur.',
      'Gerçek yerel işletim sistemi UI bileşenlerini render eder.',
    ],
    relatedIds: ['react-angular-vue', 'native-cross-platform', 'flutter-nedir', 'mobil-api-kullanimi'],
    quiz: {
      question: 'React Native geliştiricilerinin iOS ve Android’de gerçek yerel arayüzler oluşturmak için kullandığı temel dil hangisidir?',
      options: ['JavaScript / TypeScript', 'C++ yalnızca', 'COBOL', 'SQL'],
      correctIndex: 0,
      explanation: 'React Native, JavaScript ve TypeScript kullanarak React bileşen mimarisiyle mobil uygulamalar geliştirir.',
    },
    tags: ['react native', 'expo', 'meta', 'javascript', 'typescript', 'mobil'],
  },
  {
    id: 'firebase-nedir',
    order: 52,
    title: 'Firebase nedir?',
    shortTitle: 'Firebase (BaaS)',
    englishTerm: 'Firebase (Backend-as-a-Service)',
    category: 'mobil',
    level: 'orta',
    readTimeMinutes: 5,
    summary: 'Google’ın sunucu yazmadan kimlik doğrulama, gerçek zamanlı veritabanı, bildirim ve analiz sunan BaaS platformu.',
    whatIsIt:
      'Firebase, Google’ın mobil ve web uygulamaları için sunduğu kapsamlı bir BaaS (Backend-as-a-Service) platformudur. Authentication, Cloud Firestore (NoSQL DB), Cloud Storage, Push Bildirim (FCM), Crashlytics ve Analytics servislerini hazır olarak sunar.',
    whyUsed:
      'Tek başına çalışan bir geliştirici veya küçük bir startup, haftalarca backend sunucusu, auth ve bildirim altyapısı kodlamak yerine Firebase ile birkaç saatte çalışan bir ürün çıkarabilir.',
    howItWorks:
      'Uygulamanıza Firebase SDK’sı eklenir. Kullanıcı girişi (Google/Apple/E-posta), gerçek zamanlı veri senkronizasyonu (sohbet mesajının anında düşmesi) ve çökme raporları doğrudan Google bulut servisleriyle konuşur.',
    whereUsed: [
      'Hızlı MVP mobil uygulamalar ve hackathon projeleri',
      'Firebase Cloud Messaging (FCM) ile kurumsal mobil push bildirimleri',
      'Crashlytics ile canlı uygulamadaki çökmeleri anlık takip etme',
    ],
    realLifeAnalogy:
      'Kendi elektrik, su ve internet altyapınızı sıfırdan döşemek yerine tüm tesisatı hazır akıllı bir ofise taşınıp hemen işinize odaklanmak gibidir.',
    projectExample:
      'Bir canlı sohbet uygulamasında Cloud Firestore’un `onSnapshot` dinleyicisi ile bir kullanıcının gönderdiği mesaj diğer telefona milisaniyeler içinde yansır.',
    processSteps: [
      { title: 'Auth', detail: 'E-posta, Google, Apple ve telefon numarası ile hazır giriş.' },
      { title: 'Firestore & Storage', detail: 'Gerçek zamanlı NoSQL veritabanı ve medya depolama.' },
      { title: 'FCM & Crashlytics', detail: 'Anlık push bildirimleri ve çökme izleme.' },
    ],
    keyTakeaways: [
      'Firebase küçük ve orta ölçekli projelerde geliştirme süresini muazzam kısaltır.',
      'Firestore güvenlik kuralları (Security Rules) mutlaka doğru yazılmalıdır.',
      'Açık kaynaklı SQL tabanlı alternatifi olarak Supabase de çok popülerdir.',
    ],
    relatedIds: ['flutter-nedir', 'react-native-nedir', 'bildirim-uygulama-yayinlama', 'sql-nosql'],
    quiz: {
      question: 'Firebase’in mobil uygulamalara anlık bildirim (Push Notification) göndermek için sunduğu servisin adı nedir?',
      options: ['Firebase Cloud Messaging (FCM)', 'SQL Server', 'Docker Hub', 'DNS Resolver'],
      correctIndex: 0,
      explanation: 'FCM (Firebase Cloud Messaging), Android ve iOS cihazlara ücretsiz ve ölçeklenebilir push bildirim iletir.',
    },
    tags: ['firebase', 'baas', 'firestore', 'fcm', 'crashlytics', 'google'],
  },
  {
    id: 'mobil-api-kullanimi',
    order: 53,
    title: 'Mobil uygulamalarda API kullanımı',
    shortTitle: 'Mobilde API Kullanımı',
    englishTerm: 'Mobile Networking, Offline Cache & Security',
    category: 'mobil',
    level: 'orta',
    readTimeMinutes: 5,
    summary: 'Mobil cihazların değişken ağ koşullarında Backend API’lerle güvenli, hızlı ve kesintisiz haberleşme pratikleri.',
    whatIsIt:
      'Mobil uygulamalarda API kullanımı; telefonun HTTPS üzerinden REST veya GraphQL sunucularından veri çekmesi (JSON parsing), kimlik token’larını güvenli donanım alanında saklaması ve zayıf/kopuk internet durumlarını zarifçe yönetmesidir.',
    whyUsed:
      'Mobil uygulamalar veriyi kendi içinde değil merkezi sunucuda tutar; böylece telefonda yaptığınız işlem web sitesinde ve diğer cihazlarınızda da anında güncel olur.',
    howItWorks:
      'Flutter’da `Dio`/`http`, React Native’de `fetch`/`Axios` veya `TanStack Query` ile asenkron istekler atılır. Yükleniyor (Loading), Hata (Error) ve Başarılı (Data) durumları kullanıcıya net gösterilir. Token’lar `Keychain` (iOS) / `Keystore` (Android) içinde şifreli saklanır.',
    whereUsed: [
      'Sonsuz kaydırma (Infinite Scroll) ve sayfalama ile akış yükleme',
      'İyimser güncelleme (Optimistic UI): Beğen butonunun API yanıtını beklemeden anında kırmızı olması',
      'Çevrimdışı önbellekleme ve bağlantı gelince otomatik senkronizasyon',
    ],
    realLifeAnalogy:
      'Tünelden geçerken kesilen bir telefon görüşmesinde hattın tamamen kapanmaması için söyleneni not alıp sinyal gelince tekrar iletmeye benzer.',
    projectExample:
      'Bir e-ticaret mobil uygulamasında Dio Interceptor ile her API isteğine otomatik JWT eklenir; token süresi dolduğunda (`401`) arka planda otomatik yenilenir (Refresh Token).',
    processSteps: [
      { title: '1. Asenkron İstek', detail: 'Ana UI thread’ini dondurmadan arka planda HTTPS çağrısı.' },
      { title: '2. JSON -> Model', detail: 'Gelen JSON verisinin tip güvenli sınıflara dönüştürülmesi.' },
      { title: '3. Durum Yönetimi', detail: 'Loading skeleton, hata durumunda "Tekrar Dene" butonu ve yerel önbellek.' },
    ],
    keyTakeaways: [
      'Ağ istekleri asla ana arayüz (UI) iş parçacığını bloklamamalıdır.',
      'Token ve hassas veriler düz depolamada değil iOS Keychain / Android EncryptedSharedPreferences’ta tutulmalıdır.',
      'Sayfalama (Pagination) ve görsel sıkıştırma mobil veri kotasını ve pili korur.',
    ],
    relatedIds: ['api-rest-api', 'jwt-auth', 'flutter-nedir', 'react-native-nedir'],
    quiz: {
      question: 'Mobil uygulamada kullanıcı beğen butonuna bastığında API yanıtını beklemeden arayüzü anında güncelleyen tekniğe ne denir?',
      options: ['Optimistic UI (İyimser Güncelleme)', 'Full Table Scan', 'Cold Boot', 'Hard Coding'],
      correctIndex: 0,
      explanation: 'Optimistic UI, işlemin başarılı olacağını varsayarak anında tepki verir; hata olursa değişikliği geri alır.',
    },
    tags: ['mobil api', 'json', 'dio', 'axios', 'offline', 'keychain'],
  },
  {
    id: 'bildirim-uygulama-yayinlama',
    order: 54,
    title: 'Bildirim sistemleri ve uygulama yayınlama',
    shortTitle: 'Bildirim & Mağaza Yayını',
    englishTerm: 'Push Notifications, App Store & Play Store Publishing',
    category: 'mobil',
    level: 'orta',
    readTimeMinutes: 6,
    summary: 'Push bildirimlerinin (FCM/APNs) çalışma mantığı ve uygulamanın Google Play ile App Store’da yayınlanma süreci.',
    whatIsIt:
      'Push Bildirimleri (Anlık Bildirimler), uygulama kapalıyken bile sunucudan kullanıcının telefon ekranına mesaj iletmektir (Android’de FCM, iOS’ta APNs). Uygulama yayınlama ise imzalanmış paketlerin mağaza incelemesinden geçirilip dünyaya sunulmasıdır.',
    whyUsed:
      'Bildirimler kullanıcıya kargo durumu, mesaj veya güvenlik uyarısını anında ulaştırır. Mağaza yayın süreci ise güvenlik, gizlilik ve kalite standartlarını doğrulayarak kullanıcılara güvenli indirme sağlar.',
    howItWorks:
      'Uygulama açıldığında cihazdan benzersiz bir Device Token alır ve backend’e kaydeder. Bildirim atılacağında backend bu token’ı FCM/APNs’e iletir, Apple/Google servisleri bildirimi telefona ulaştırır. Mağaza yayınında ise uygulama dijital sertifika ile imzalanır, gizlilik politikası ve ekran görüntüleri eklenir, inceleme (Review) sonrası yayınlanır.',
    whereUsed: [
      'Banka 3D Secure onayları ve hesap hareketi bildirimleri',
      'Sipariş takibi ("Kurye yola çıktı!") ve sohbet mesajları',
      'TestFlight (iOS) ve Play Console Closed Testing ile beta testleri',
    ],
    realLifeAnalogy:
      'Push bildirimi, eviniz kapalıyken kapı altından acil telgraf bırakılması gibidir. Mağaza incelemesi ise bir ürünün süpermarket raflarına girmeden önce kalite ve sağlık onayından geçmesidir.',
    projectExample:
      'Fastlane veya EAS Build kullanarak tek komutla uygulamanın sürüm numarası artırılır, imzalanır ve TestFlight / Google Play beta kanalına otomatik yüklenir.',
    processSteps: [
      { title: '1. Cihaz İzin & Token', detail: 'Kullanıcıdan izin alınır, benzersiz push token backend’e kaydedilir.' },
      { title: '2. İmzalı Derleme', detail: 'Android Keystore (.aab) ve Apple Signing Certificate (.ipa).' },
      { title: '3. Beta Test', detail: 'TestFlight ve Play Console ile gerçek cihazlarda son kontrol.' },
      { title: '4. Mağaza İncelemesi', detail: 'Apple/Google politikalarına uygunluk onayı ve canlı yayın.' },
    ],
    keyTakeaways: [
      'Bildirim iznini uygulama açılır açılmaz değil, kullanıcıya neden faydalı olduğunu gösterdikten sonra isteyin.',
      'Android imza anahtarını (Keystore) kaybederseniz uygulamanıza bir daha güncelleme atamazsınız; güvenle yedekleyin.',
      'Apple App Store incelemesi tasarım ve gizlilik politikası konusunda çok titizdir.',
    ],
    relatedIds: ['firebase-nedir', 'mobil-uygulama-nedir', 'cicd-devops'],
    quiz: {
      question: 'iOS cihazlara anlık push bildirimi ulaştıran Apple’ın resmi servisi hangisidir?',
      options: ['APNs (Apple Push Notification service)', 'MySQL', 'SSH', 'FTP'],
      correctIndex: 0,
      explanation: 'iOS cihazlarda tüm push bildirimleri Apple Push Notification service (APNs) üzerinden iletilir.',
    },
    tags: ['push notification', 'fcm', 'apns', 'app store', 'google play', 'testflight'],
  },
];
