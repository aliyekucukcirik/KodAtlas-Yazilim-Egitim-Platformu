import { Concept } from '../../types';

export const SUNUCU_DEVOPS_CONCEPTS: Concept[] = [
  {
    id: 'sunucu-nedir',
    order: 30,
    title: 'Sunucu nedir, nasıl çalışır?',
    shortTitle: 'Sunucu (Server)',
    englishTerm: 'Server',
    category: 'sunucu-devops',
    level: 'baslangic',
    readTimeMinutes: 5,
    summary: 'Ağ üzerindeki istemcilerden gelen istekleri 7/24 kesintisiz dinleyip yanıtlayan özel bilgisayar ve yazılım.',
    whatIsIt:
      'Sunucu (Server), diğer bilgisayarlara (İstemcilere / Clients) ağ üzerinden web sayfası, veri, dosya veya işlem gücü sunmak üzere yapılandırılmış güçlü donanım veya bu hizmeti veren yazılımdır (Nginx, Apache, Node.js, IIS).',
    whyUsed:
      'Kişisel bilgisayarlar kapanır, interneti kesilir ve yüksek trafiği kaldıramaz. Sunucular veri merkezlerinde yedekli elektrik, fiber internet ve güçlü soğutma ile 7/24 kesintisiz hizmet verir.',
    howItWorks:
      'Sunucu sabit bir IP adresinde ve belirli portlarda (HTTP: 80, HTTPS: 443) bekler. Bir istemci istek gönderdiğinde sunucu isteği alır, işler ve yanıtı ağ üzerinden geri iletir.',
    whereUsed: [
      'Web sunucuları (Nginx, Apache, Caddy)',
      'Veritabanı sunucuları ve Dosya/Medya sunucuları',
      'Oyun sunucuları ve E-posta sunucuları',
    ],
    realLifeAnalogy:
      'Sunucu, 7/24 açık bir çağrı merkezidir. İstediğiniz saatte ararsınız (Request), müşteri temsilcisi talebinizi işler ve size bilgiyi iletir (Response).',
    projectExample:
      'Nginx bir ters vekil (Reverse Proxy) sunucusu olarak 443 portundan gelen HTTPS isteklerini karşılar ve arka plandaki backend uygulamasına güvenli şekilde yönlendirir.',
    processSteps: [
      { title: '1. Port Dinleme', detail: 'Sunucu yazılımı 80/443 gibi portlarda istek bekler.' },
      { title: '2. İstek Kabulü', detail: 'Aynı anda binlerce istemci bağlantısını karşılar.' },
      { title: '3. İşleme & Yanıt', detail: 'Dosyayı veya API çıktısını istemciye gönderir.' },
    ],
    keyTakeaways: [
      'Sunucu temelde kesintisiz ve çoklu hizmet için özelleştirilmiş bir bilgisayardır.',
      'Hem donanımı (fiziksel sunucu) hem de yazılımı (Nginx, Node.js) ifade etmek için kullanılır.',
      'Port numaraları aynı sunucuda birden fazla servisin çakışmadan çalışmasını sağlar.',
    ],
    relatedIds: ['internet-http-https', 'hosting-vps', 'dns-ip-domain', 'linux-windows-server'],
    quiz: {
      question: 'HTTPS (güvenli web) trafiği varsayılan olarak hangi sunucu portunu kullanır?',
      options: ['443', '21', '3306', '22'],
      correctIndex: 0,
      explanation: 'HTTP varsayılan olarak 80, şifreli HTTPS ise 443 portunu kullanır.',
    },
    tags: ['sunucu', 'server', 'nginx', 'port', 'client-server'],
  },
  {
    id: 'hosting-vps',
    order: 31,
    title: 'Hosting ve VPS nedir?',
    shortTitle: 'Hosting & VPS',
    englishTerm: 'Shared Hosting, VPS & Dedicated Server',
    category: 'sunucu-devops',
    level: 'orta',
    readTimeMinutes: 5,
    summary: 'Web projelerini barındırma seçenekleri: Paylaşımlı Hosting, Sanal Özel Sunucu (VPS) ve Fiziksel Sunucu.',
    whatIsIt:
      'Hosting (Paylaşımlı Barındırma), tek bir fiziksel sunucunun kaynaklarının onlarca web sitesi arasında paylaşıldığı ekonomik barındırma hizmetidir. VPS (Virtual Private Server — Sanal Özel Sunucu) ise bir fiziksel sunucunun sanallaştırma ile bölünerek size özel CPU, RAM ve kök (root) erişimi verdiği bağımsız sanal makinedir.',
    whyUsed:
      'Küçük bir tanıtım sitesi için kendi sunucunuzu yönetmek gereksiz zahmettir (Hosting yeterlidir). Ancak Docker, özel backend servisi veya yüksek kontrol gerekiyorsa VPS şarttır.',
    howItWorks:
      'Paylaşımlı hosting’de cPanel/Plesk gibi bir panelden dosya yüklersiniz ama işletim sistemine müdahale edemezsiniz. VPS’te ise SSH ile kendi Linux/Windows sunucunuza bağlanır, istediğiniz yazılımı ve veritabanını kurarsınız.',
    whereUsed: [
      'Paylaşımlı Hosting: Küçük bloglar, kurumsal tanıtım siteleri, WordPress',
      'VPS: Özel Node.js / .NET / Python uygulamaları, Docker konteynerleri, oyun sunucuları',
      'Dedicated (Fiziksel) Sunucu: Çok yüksek trafikli bankalar ve dev platformlar',
    ],
    realLifeAnalogy:
      'Paylaşımlı Hosting bir apartman dairesinde ortak mutfaklı oda kiralamaktır. VPS kendi kapısı ve anahtarı olan müstakil bir dairedir. Fiziksel sunucu ise binanın tamamına sahip olmaktır.',
    projectExample:
      'Aylık 5–10 dolara kiralanan bir Ubuntu VPS üzerine Docker ve Nginx kurarak birden fazla öğrenci projenizi ve veritabanınızı aynı anda yayınlayabilirsiniz.',
    processSteps: [
      { title: 'Shared Hosting', detail: 'En ucuz, yönetmesi kolay, sınırlı yetki ve paylaşımlı kaynak.' },
      { title: 'VPS', detail: 'Ayrılmış RAM/CPU, tam root/SSH erişimi, esnek yazılım kurulumu.' },
      { title: 'Cloud / PaaS', detail: 'Trafiğe göre otomatik büyüyen modern bulut barındırma.' },
    ],
    keyTakeaways: [
      'VPS size tam işletim sistemi kontrolü (root/SSH) sunar.',
      'Paylaşımlı hosting’de başka bir sitenin aşırı trafik alması sizi etkileyebilir ("komşu etkisi").',
      'VPS’te güvenlik güncellemeleri ve yedekleme sorumluluğu genellikle geliştiriciye aittir.',
    ],
    relatedIds: ['sunucu-nedir', 'sanallastirma-nedir', 'bulut-bilisim', 'uygulama-yayina-alma'],
    quiz: {
      question: 'Root/SSH erişimi alarak istediğiniz Docker veya backend servisini özgürce kurabileceğiniz barındırma türü hangisidir?',
      options: ['VPS (Virtual Private Server)', 'Statik PDF Barındırma', 'Sadece Alan Adı Kaydı', 'Tarayıcı Önbelleği'],
      correctIndex: 0,
      explanation: 'VPS size izole bir işletim sistemi ve tam yönetici (root) yetkisi verir.',
    },
    tags: ['hosting', 'vps', 'dedicated', 'barındırma', 'ssh'],
  },
  {
    id: 'dns-ip-domain',
    order: 32,
    title: 'DNS, IP ve Domain nedir?',
    shortTitle: 'DNS, IP & Domain',
    englishTerm: 'Domain Name System, IP Address & Domain',
    category: 'sunucu-devops',
    level: 'baslangic',
    readTimeMinutes: 5,
    summary: 'İnternetin telefon rehberi DNS, cihazların sayısal adresi IP ve insanların kolay hatırladığı alan adları (Domain).',
    whatIsIt:
      'IP (Internet Protocol) adresi, internete bağlı her cihaz veya sunucunun benzersiz sayısal kimliğidir (IPv4: `142.250.187.14` veya IPv6). Domain (Alan Adı), insanların bu sayıları ezberlememesi için kullanılan okunabilir isimdir (`google.com`). DNS (Domain Name System) ise alan adını ilgili IP adresine çeviren küresel sistemdir.',
    whyUsed:
      'Kimse yüzlerce web sitesinin sayısal IP adresini ezberleyemez; ayrıca sunucunun IP’si değiştiğinde sadece DNS kaydını güncellemek yeterlidir, kullanıcılar aynı alan adıyla girmeye devam eder.',
    howItWorks:
      'Tarayıcıya `kodatlas.dev` yazdığınızda bilgisayar önce yerel önbelleğine, yoksa DNS çözücüye (ISP/Cloudflare 1.1.1.1/Google 8.8.8.8) sorar. DNS, alan adının A (IPv4) veya CNAME kaydını döndürür ve tarayıcı o IP’deki sunucuya bağlanır.',
    whereUsed: [
      'A Kaydı: Alan adını doğrudan IPv4 adresine yönlendirme',
      'CNAME Kaydı: Bir alan adını başka bir alan adına yönlendirme (`www` -> ana adres)',
      'MX Kaydı: E-posta sunucularını tanımlama',
    ],
    realLifeAnalogy:
      'Telefonunuzdaki Rehber gibidir: "Annem" (Domain) adına tıklarsınız, telefon rehberi (DNS) bunu gerçek telefon numarasına (IP) çevirip aramayı başlatır.',
    projectExample:
      'Yeni aldığınız `.com` alan adını Cloudflare DNS’e ekleyip A kaydını VPS’inizin IP adresine yönlendirdiğinizde tüm dünya sitenize alan adınızla ulaşır.',
    processSteps: [
      { title: '1. Domain Girişi', detail: 'Kullanıcı tarayıcıya `ornek.com` yazar.' },
      { title: '2. DNS Sorgusu', detail: 'DNS sunucusu `ornek.com` -> `93.184.216.34` eşleşmesini bulur.' },
      { title: '3. IP Bağlantısı', detail: 'Tarayıcı doğrudan bu IP adresindeki sunucuya HTTP isteği atar.' },
    ],
    keyTakeaways: [
      'DNS internetin telefon rehberidir; Domain’i IP adresine çevirir.',
      'IPv4 adresleri tükendiği için 128-bitlik çok daha geniş IPv6 standardı yaygınlaşmaktadır.',
      'DNS önbellekleme (TTL) sayesinde her tıklamada baştan sorgu yapılmaz.',
    ],
    relatedIds: ['internet-http-https', 'sunucu-nedir', 'uygulama-yayina-alma'],
    quiz: {
      question: 'İnsanların okuduğu alan adını (örn. google.com) sunucunun sayısal IP adresine çeviren sistem hangisidir?',
      options: ['DNS (Domain Name System)', 'CSS', 'ORM', 'JWT'],
      correctIndex: 0,
      explanation: 'DNS, alan adlarını ağ cihazlarının iletişim kurduğu IP adreslerine dönüştürür.',
    },
    tags: ['dns', 'ip', 'domain', 'ipv4', 'ipv6', 'cname'],
  },
  {
    id: 'linux-windows-server',
    order: 33,
    title: 'Linux ve Windows Server nedir?',
    shortTitle: 'Linux & Windows Server',
    englishTerm: 'Server Operating Systems',
    category: 'sunucu-devops',
    level: 'orta',
    readTimeMinutes: 5,
    summary: 'Sunucu dünyasının iki büyük işletim sistemi ailesi: Açık kaynaklı Linux dağıtımları ve Microsoft Windows Server.',
    whatIsIt:
      'Linux (Ubuntu Server, Debian, RHEL, Alpine), açık kaynaklı, hafif, son derece kararlı ve dünya internet sunucularının %90’ından fazlasını çalıştıran işletim sistemi ailesidir. Windows Server ise Microsoft’un özellikle kurumsal Active Directory, IIS ve geleneksel .NET ekosistemleri için sunduğu sunucu işletim sistemidir.',
    whyUsed:
      'Linux lisans maliyeti gerektirmez, grafik arayüz olmadan (sadece terminal/SSH) çok az RAM tüketir ve Docker/Kubernetes’in doğal evidir. Windows Server ise büyük şirketlerin personel bilgisayarlarını ve Microsoft altyapısını merkezi yönetmede (Active Directory) standarttır.',
    howItWorks:
      'Linux sunucular genellikle uzaktan SSH protokolüyle komut satırından (Bash) yönetilir; paketler `apt` veya `dnf` ile kurulur. Windows Server grafik arayüz (RDP) veya PowerShell üzerinden yönetilir.',
    whereUsed: [
      'Linux: Bulut sunucuları (AWS/GCP/Azure), Docker konteynerleri, süper bilgisayarlar',
      'Windows Server: Kurumsal şirket içi ağlar, Active Directory, MSSQL/IIS ortamları',
    ],
    realLifeAnalogy:
      'Linux, her parçasına müdahale edebileceğiniz hafif ve yakıt cimrisi bir yarış aracı; Windows Server ise şirket içi tüm personeli tek merkezden yöneten tam donanımlı bir kurumsal servis otobüsüdür.',
    projectExample:
      'Modern bir ASP.NET Core veya Node.js uygulaması Docker ile genellikle yalnızca 50 MB boyutundaki `Alpine Linux` imajı üzerinde çalıştırılır.',
    processSteps: [
      { title: 'SSH & Terminal', detail: 'Linux sunuculara güvenli uzaktan komut satırı bağlantısı.' },
      { title: 'Dosya İzinleri', detail: 'Linux’ta `chmod`/`chown` ile katı kullanıcı/grup yetkileri.' },
      { title: 'Servis Yönetimi', detail: '`systemd` ile uygulamaların çökünce otomatik yeniden başlatılması.' },
    ],
    keyTakeaways: [
      'Bulut ve DevOps dünyasında temel Linux komutlarını (`ls, cd, grep, ps, systemctl, ssh`) bilmek büyük avantajdır.',
      'Modern .NET Core artık Linux üzerinde de tam performansla çalışmaktadır.',
      'Linux’un düşük kaynak tüketimi bulut sunucu maliyetlerini ciddi oranda azaltır.',
    ],
    relatedIds: ['isletim-sistemi', 'sunucu-nedir', 'docker-konteyner', 'hosting-vps'],
    codeExample: {
      title: 'Temel Linux Sunucu Yönetim Komutları',
      language: 'bash',
      code: `# Sunucuya güvenli SSH bağlantısı
ssh kullanici@192.168.1.50

# Sistem kaynaklarını ve çalışan süreçleri izle
htop

# Nginx servisinin durumunu kontrol et ve yeniden başlat
sudo systemctl status nginx
sudo systemctl restart nginx`,
      explanation: 'Linux sunucularda işlemler fare yerine hızlı ve otomasyona uygun terminal komutlarıyla yönetilir.',
    },
    quiz: {
      question: 'Bulut sunucularının ve Docker konteynerlerinin ezici çoğunluğunun üzerinde çalıştığı açık kaynaklı işletim sistemi hangisidir?',
      options: ['Linux', 'MS-DOS', 'iOS', 'BIOS'],
      correctIndex: 0,
      explanation: 'Linux açık kaynaklı, hafif, güvenli ve konteyner teknolojilerinin temelini oluşturduğu için sunucu dünyasında standarttır.',
    },
    tags: ['linux', 'ubuntu', 'windows server', 'ssh', 'bash', 'terminal'],
  },
  {
    id: 'docker-konteyner',
    order: 34,
    title: 'Docker ve konteyner teknolojileri',
    shortTitle: 'Docker & Konteyner',
    englishTerm: 'Docker & Containerization',
    category: 'sunucu-devops',
    level: 'ileri',
    readTimeMinutes: 7,
    summary: '"Benim bilgisayarımda çalışıyordu!" sorununu bitiren, uygulamayı tüm bağımlılıklarıyla paketleyen konteyner teknolojisi.',
    whatIsIt:
      'Docker, bir uygulamayı ihtiyaç duyduğu tüm kütüphaneler, dil sürümü ve ayarlarla birlikte "Konteyner" (Container) adı verilen hafif, taşınabilir ve izole paketler halinde çalıştıran platformdur.',
    whyUsed:
      'Geliştiricinin bilgisayarında Node 22 ile çalışan uygulama, sunucuda Node 18 olduğu için patlayabilir. Docker bu ortam farklarını tamamen ortadan kaldırır: Geliştirmede, testte ve canlı sunucuda birebir aynı paket çalışır.',
    howItWorks:
      '`Dockerfile` adlı tarif dosyasından salt-okunur bir şablon (Image) üretilir. Bu imaj çalıştırıldığında izole bir Konteyner ayağa kalkar. Sanal makinelerin aksine her konteyner ayrı bir işletim sistemi kurmaz; ana makinenin Linux çekirdeğini (Kernel) paylaşır ve saniyeler içinde açılır.',
    whereUsed: [
      'Mikroservis mimarileri ve çoklu servis geliştirme (`docker compose`)',
      'CI/CD otomasyon hatlarında tutarlı test ve dağıtım',
      'Kubernetes ile binlerce konteynerin bulutta otomatik ölçeklenmesi',
    ],
    realLifeAnalogy:
      'Standart nakliye konteynerleri gibidir: İçinde ister elektronik ister gıda olsun, gemiye de tıra da trene de aynı standart kilitlerle saniyeler içinde yüklenir.',
    projectExample:
      'Bir ekibe yeni katılan yazılımcı, 2 gün kurulum yapmak yerine tek bir `docker compose up` komutuyla Backend, Frontend, PostgreSQL ve Redis’i 30 saniyede çalıştırır.',
    processSteps: [
      { title: '1. Dockerfile', detail: 'Uygulamanın nasıl paketleneceğini anlatan talimat dosyası.' },
      { title: '2. Docker Image', detail: 'Derlenmiş, taşınabilir ve değişmez uygulama şablonu.' },
      { title: '3. Container', detail: 'İmajın çalışan, izole ve hafif canlı kopyası.' },
      { title: '4. Docker Compose', detail: 'API + DB + Redis gibi birden fazla konteyneri tek komutla yönetir.' },
    ],
    keyTakeaways: [
      'Image bir sınıf (taslak), Container ise o sınıftan çalışan bir nesne gibidir.',
      'Konteynerler ana işletim sistemi çekirdeğini paylaştığı için sanal makinelerden (VM) çok daha hafif ve hızlıdır.',
      'Docker, modern DevOps ve mikroservis dünyasının temel taşıdır.',
    ],
    relatedIds: ['sanallastirma-nedir', 'linux-windows-server', 'cicd-devops', 'microservice-mimarisi'],
    codeExample: {
      title: 'Örnek Bir Node.js Dockerfile Dosyası',
      language: 'dockerfile',
      code: `# Hafif Alpine Linux üzerinde Node 22 taban imajı
FROM node:22-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .

EXPOSE 3000
CMD ["node", "server.js"]`,
      explanation: 'Bu 8 satırlık dosya, uygulamanın dünyanın herhangi bir sunucusunda birebir aynı ortamda çalışmasını garanti eder.',
    },
    simulationId: 'docker-vm',
    quiz: {
      question: 'Docker konteynerlerinin geleneksel Sanal Makinelere (VM) göre çok daha hızlı ve hafif olmasının temel nedeni nedir?',
      options: [
        'Her konteyner için ayrı işletim sistemi yerine ana makinenin çekirdeğini (Kernel) paylaşması',
        'RAM kullanmaması',
        'Sadece HTML dosyalarını çalıştırması',
        'İnternet bağlantısı olmadan çalışamaması',
      ],
      correctIndex: 0,
      explanation: 'Konteynerler ağır misafir işletim sistemleri (Guest OS) yerine ana işletim sisteminin çekirdeğini paylaşır.',
    },
    tags: ['docker', 'container', 'dockerfile', 'kubernetes', 'devops'],
  },
  {
    id: 'sanallastirma-nedir',
    order: 35,
    title: 'Sanallaştırma nedir?',
    shortTitle: 'Sanallaştırma (VM)',
    englishTerm: 'Virtualization & Hypervisor',
    category: 'sunucu-devops',
    level: 'ileri',
    readTimeMinutes: 5,
    summary: 'Tek bir fiziksel sunucunun donanım kaynaklarını bölerek birden fazla izole sanal bilgisayar (VM) çalıştırma teknolojisi.',
    whatIsIt:
      'Sanallaştırma (Virtualization), "Hypervisor" adı verilen bir yazılım katmanı aracılığıyla tek bir güçlü fiziksel bilgisayarın CPU, RAM ve diskini bölerek üzerinde birbirinden tamamen izole birden fazla Sanal Makine (VM) çalıştırmaktır.',
    whyUsed:
      'Eskiden her uygulama için ayrı fiziksel sunucu alınır ve kapasitenin %80’i boş yatardı. Sanallaştırma donanım verimliliğini katlar, izolasyon sağlar ve bulut bilişimin temelini oluşturur.',
    howItWorks:
      'Hypervisor (VMware ESXi, KVM, Hyper-V, VirtualBox) fiziksel donanımı sanallaştırır. Her Sanal Makine kendi ayrı işletim sistemini (Guest OS — örn. biri Linux, biri Windows) çalıştırır.',
    whereUsed: [
      'VPS sağlayıcıları ve bulut veri merkezleri (AWS EC2, Azure VM)',
      'Windows içinde Linux denemek veya zararlı yazılımları izole ortamda (Sandbox) incelemek',
      'Eski (legacy) yazılımları uyumlu işletim sistemlerinde yaşatmak',
    ],
    realLifeAnalogy:
      'Büyük bir villayı, her birinin kendi elektrik/su sayacı ve tamamen bağımsız duvarları olan 5 ayrı daireye bölmek gibidir.',
    projectExample:
      'Bir siber güvenlik uzmanı, şüpheli bir dosyayı kendi bilgisayarına zarar vermeden incelemek için VirtualBox üzerinde kurduğu izole bir sanal makinede açar.',
    processSteps: [
      { title: 'Fiziksel Donanım', detail: 'Güçlü sunucu (64 Çekirdek CPU, 256 GB RAM).' },
      { title: 'Hypervisor Katmanı', detail: 'Donanımı sanal makineler arasında güvenli paylaştırır.' },
      { title: 'Sanal Makineler (VM)', detail: 'Her biri kendi Guest OS’sine sahip bağımsız bilgisayarlar.' },
    ],
    keyTakeaways: [
      'Sanallaştırma donanım seviyesinde izolasyon sağlar; Docker ise işletim sistemi seviyesinde izolasyon sağlar.',
      'Hypervisor’lar Tip 1 (doğrudan donanım üstü: KVM, ESXi) ve Tip 2 (OS üstü: VirtualBox) olarak ikiye ayrılır.',
      'Bulut bilişim (AWS, Azure, GCP) dev ölçekli sanallaştırma üzerine kuruludur.',
    ],
    relatedIds: ['docker-konteyner', 'hosting-vps', 'bulut-bilisim', 'isletim-sistemi'],
    simulationId: 'docker-vm',
    quiz: {
      question: 'Tek bir fiziksel donanım üzerinde birden fazla sanal makine (VM) oluşturup yöneten katmana ne ad verilir?',
      options: ['Hypervisor', 'Compiler', 'Router', 'Browser'],
      correctIndex: 0,
      explanation: 'Hypervisor, fiziksel CPU, RAM ve disk kaynaklarını sanal makineler arasında paylaştıran sanallaştırma katmanıdır.',
    },
    tags: ['sanallaştırma', 'vm', 'hypervisor', 'kvm', 'virtualbox'],
  },
  {
    id: 'bulut-bilisim',
    order: 36,
    title: 'Bulut bilişim nedir?',
    shortTitle: 'Bulut Bilişim (Cloud)',
    englishTerm: 'Cloud Computing (IaaS, PaaS, SaaS)',
    category: 'sunucu-devops',
    level: 'ileri',
    readTimeMinutes: 6,
    summary: 'Sunucu, depolama, veritabanı ve yapay zekâ kaynaklarının internet üzerinden kullandığın kadar öde modeliyle kiralanması.',
    whatIsIt:
      'Bulut Bilişim (Cloud Computing), kendi fiziksel veri merkezinizi kurmak yerine AWS, Google Cloud (GCP) ve Microsoft Azure gibi dev sağlayıcıların altyapısını internet üzerinden anında kiralayıp ölçeklendirebilme modelidir.',
    whyUsed:
      'Yüksek başlangıç donanım maliyetini sıfırlar. Siteniz bir kampanya günü 100 kat trafik aldığında saniyeler içinde otomatik büyür (Auto-Scaling), trafik bitince küçülerek sadece kullandığınız kadar ödersiniz.',
    howItWorks:
      'Üç ana hizmet modeli vardır: IaaS (sanal sunucu/ağ kiralama — AWS EC2), PaaS (altyapıyı dert etmeden kodu yükleme — Vercel, Heroku, App Engine) ve SaaS (doğrudan hazır yazılım kullanma — Gmail, Figma, Notion).',
    whereUsed: [
      'Netflix, Spotify, Airbnb gibi küresel ölçekli platformların tamamı',
      'S3 / Cloud Storage ile sınırsız medya ve yedek depolama',
      'Serverless (Sunucusuz) fonksiyonlar (AWS Lambda, Cloud Functions)',
    ],
    realLifeAnalogy:
      'Evde kendi elektrik jeneratörünüzü alıp bakımını yapmak yerine (On-Premise), şehir elektrik şebekesine bağlanıp (Cloud) yalnızca yaktığınız kilovat kadar fatura ödemek gibidir.',
    projectExample:
      'Bir e-ticaret uygulaması, ürün görsellerini AWS S3 + CDN’de, veritabanını yönetilen RDS’de, API’yi ise trafiğe göre otomatik çoğalan konteynerlerde barındırır.',
    processSteps: [
      { title: 'IaaS (Altyapı)', detail: 'Sanal sunucu, disk ve ağ kontrolü sizdedir (AWS EC2).' },
      { title: 'PaaS (Platform)', detail: 'Sunucu bakımını bulut yapar, siz sadece kodunuzu yüklersiniz.' },
      { title: 'SaaS (Yazılım)', detail: 'Son kullanıcının tarayıcıdan kullandığı hazır ürün (Google Docs).' },
    ],
    keyTakeaways: [
      'Bulutun en büyük güçleri: Esneklik (Auto-Scaling), küresel erişim ve kullandığın kadar öde modeli.',
      'IaaS -> PaaS -> SaaS sıralamasında sizin yönetim yükünüz azalır, hızınız artar.',
      'Maliyet takibi (FinOps) yapılmazsa unutulan bulut kaynakları yüksek faturalar çıkarabilir.',
    ],
    relatedIds: ['sanallastirma-nedir', 'docker-konteyner', 'cicd-devops', 'sunucu-nedir'],
    quiz: {
      question: 'Altyapı ve sunucu bakımıyla uğraşmadan yalnızca uygulama kodunu yükleyip çalıştırdığımız bulut modeli hangisidir?',
      options: ['PaaS (Platform as a Service)', 'BIOS', 'LAN', 'HDD'],
      correctIndex: 0,
      explanation: 'PaaS (Hizmet Olarak Platform), işletim sistemi ve donanım yönetimini sağlayıcıya bırakır.',
    },
    tags: ['bulut', 'cloud', 'aws', 'azure', 'gcp', 'iaas', 'paas', 'saas'],
  },
  {
    id: 'cicd-devops',
    order: 37,
    title: 'CI/CD ve DevOps nedir?',
    shortTitle: 'CI/CD & DevOps',
    englishTerm: 'Continuous Integration, Continuous Delivery & DevOps',
    category: 'sunucu-devops',
    level: 'ileri',
    readTimeMinutes: 6,
    summary: 'Yazılım geliştirme (Dev) ile sistem operasyonlarını (Ops) birleştiren kültür ve otomatik test/yayın hatları.',
    whatIsIt:
      'DevOps, yazılım geliştiriciler (Development) ile sistem/sunucu yöneticileri (Operations) arasındaki duvarları kaldıran, otomasyon ve sürekli iyileştirmeye dayalı mühendislik kültürüdür. CI (Sürekli Entegrasyon) kod değişikliklerini otomatik derleyip test eder; CD (Sürekli Dağıtım) ise testi geçen kodu otomatik olarak yayına alır.',
    whyUsed:
      'Elle dosya kopyalayarak yapılan yayınlarda insan hatası kaçınılmazdır ve ayda bir büyük riskli güncellemeler çıkarılır. CI/CD ile günde onlarca kez güvenli, küçük ve geri alınabilir güncellemeler yapılabilir.',
    howItWorks:
      'Geliştirici GitHub’a kod gönderdiğinde (Push/PR), bir pipeline (GitHub Actions, GitLab CI, Jenkins) tetiklenir: 1) Kod çekilir, 2) Bağımlılıklar kurulur, 3) Testler ve güvenlik taraması koşar, 4) Docker imajı üretilir, 5) Canlı sunucuya otomatik dağıtılır.',
    whereUsed: [
      'GitHub Actions, GitLab CI/CD, Azure DevOps, Jenkins',
      'Terraform ile kod olarak altyapı yönetimi (Infrastructure as Code)',
      'Sıfır kesintili (Blue-Green / Canary) canlı güncellemeler',
    ],
    realLifeAnalogy:
      'Otomobil fabrikasındaki tam otomatik montaj ve kalite kontrol bandı gibidir: Her yeni parça insan eli değmeden test edilir, onaylanırsa sevkiyata çıkar; hata varsa bant anında durur.',
    projectExample:
      'Bir yazılımcı yanlışlıkla testleri bozan bir kod gönderirse CI hattı kırmızı alarm verir ve bozuk kodun canlı (Production) ortama geçmesini otomatik engeller.',
    processSteps: [
      { title: '1. Commit & Push', detail: 'Geliştirici kodu Git deposuna gönderir.' },
      { title: '2. CI (Build & Test)', detail: 'Otomatik derleme, lint ve birim/entegrasyon testleri çalışır.' },
      { title: '3. Paketleme', detail: 'Docker imajı veya sürüm paketi oluşturulur.' },
      { title: '4. CD (Deploy)', detail: 'Testten geçen sürüm sıfır kesintiyle sunucuya dağıtılır.' },
    ],
    keyTakeaways: [
      'DevOps bir araçtan önce ekip kültürü ve otomasyon disiplinidir.',
      'CI hataları dakikalar içinde yakalar; CD kaliteli yazılımı hızlıca kullanıcıya ulaştırır.',
      'Test otomasyonu olmadan güvenli bir CD hattı kurulamaz.',
    ],
    relatedIds: ['docker-konteyner', 'bulut-bilisim', 'test-otomasyonu', 'uygulama-yayina-alma'],
    codeExample: {
      title: 'Basit Bir GitHub Actions CI İş Akışı (.yml)',
      language: 'yaml',
      code: `name: CI Build & Test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci
      - run: npm test
      - run: npm run build`,
      explanation: 'Her `git push` işleminde GitHub otomatik bir Linux makinesi açıp testleri ve derlemeyi doğrular.',
    },
    quiz: {
      question: 'CI/CD kısaltmasındaki "CI" (Continuous Integration) aşamasının temel görevi nedir?',
      options: [
        'Kod değişikliklerini otomatik olarak birleştirmek, derlemek ve test etmek',
        'Kullanıcı şifrelerini düz metin saklamak',
        'Logo ve afiş tasarlamak',
        'Monitör parlaklığını ayarlamak',
      ],
      correctIndex: 0,
      explanation: 'Sürekli Entegrasyon (CI), her kod değişikliğinin otomatik derlenip test edilerek hataların erken yakalanmasını sağlar.',
    },
    tags: ['ci/cd', 'devops', 'github actions', 'otomasyon', 'pipeline'],
  },
];
