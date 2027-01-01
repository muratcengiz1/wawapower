import type { FaqItem, ProcessStep } from "@/types";

/**
 * Home page service cards.
 */
export const serviceSummaries = [
  {
    title: "Şarj İstasyonu Kurulumu",
    description:
      "Türkiye genelinde keşiften devreye almaya kadar uçtan uca EV şarj kurulumu yapıyoruz.",
    href: "/hizmetler/sarj-istasyonu-kurulum",
    accent: "primary",
  },
  {
    title: "GES Danışmanlık",
    description:
      "Fizibiliteden işletmeye kadar tüm süreçleri teknik, finansal ve operasyonel bakışla yönetiyoruz.",
    href: "/hizmetler/ges-danismanlik",
    accent: "accent",
  },
  {
    title: "Site Yöneticileri İçin",
    description:
      "Apartman, site ve AVM otoparkları için gelir odaklı, sürdürülebilir şarj altyapısı geliştiriyoruz.",
    href: "/hizmetler/site-yoneticileri-icin",
    accent: "secondary",
  },
];

/**
 * Installation timeline steps for the EV service page.
 */
export const installationTimeline: ProcessStep[] = [
  {
    title: "Keşif",
    description: "Saha ziyareti, otopark ve kablo güzergâhı analizi.",
    image: {
      src: "/images/kurulum/1-kesif.svg",
      alt: "Boş bir park yerinde iki teknik görevli, pano ile cihazın takılacağı duvar arasındaki kablo yolunu ölçüyor.",
    },
  },
  {
    title: "Elektrik Analizi",
    description: "Mevcut pano, güç kapasitesi ve koruma elemanlarının değerlendirilmesi.",
    image: {
      src: "/images/kurulum/2-analiz.svg",
      alt: "Kapağı açık elektrik panosunda ölçüm yapan teknisyen ve yükün sınırın altında kaldığını gösteren grafik.",
    },
  },
  {
    title: "Teklif",
    description: "Ürün, kurulum ve ek altyapı maliyetlerinin netleştirilmesi.",
    image: {
      src: "/images/kurulum/3-teklif.svg",
      alt: "Kalemleri yazılı teklif belgesi; arkada müşteriyle el sıkışan görevli ve duvarda planlanan kablo yolu.",
    },
  },
  {
    title: "Altyapı",
    description: "Kablo, pano, koruma ve taşıyıcı sistem hazırlıklarının tamamlanması.",
    image: {
      src: "/images/kurulum/4-altyapi.svg",
      alt: "Merdivendeki teknisyen duvara döşenen kablo kanalına makaradan gelen kabloyu çekiyor.",
    },
  },
  {
    title: "Montaj",
    description: "Cihaz yerleşimi, bağlantılar ve etiketleme işlemlerinin yapılması.",
    image: {
      src: "/images/kurulum/5-montaj.svg",
      alt: "Teknisyen şarj cihazını duvara takıyor; kablo kanalı panodan cihaza kadar tamamlanmış.",
    },
  },
  {
    title: "Devreye Alma",
    description: "Test, kullanıcı eğitimi ve güvenli teslim sürecinin tamamlanması.",
    image: {
      src: "/images/kurulum/6-devreye-alma.svg",
      alt: "Mavi otomobil yeni cihazdan şarj oluyor; görevli müşteriyle el sıkışarak teslim ediyor.",
    },
  },
];

/**
 * Installation package summaries for residential and commercial buyers.
 */
export const installationPackages = [
  {
    title: "Bireysel",
    description:
      "Müstakil ev, villa ve bireysel otopark alanları için hızlı, temiz ve güvenli kurulum.",
  },
  {
    title: "Ticari",
    description:
      "Ofis, restoran, otel ve küçük ticari tesis otoparklarına uygun ölçeklenebilir altyapı.",
  },
  {
    title: "Site / AVM",
    description:
      "Çok kullanıcılı yapı, yönetim paneli ve ücretlendirme senaryolarına hazır sistem kurgusu.",
  },
];

/**
 * Frequently asked questions for installation service.
 */
export const installationFaqs: FaqItem[] = [
  {
    question: "Kurulum ne kadar sürer?",
    answer:
      "Saha hazırsa bireysel kurulumlar çoğunlukla aynı gün tamamlanır. Ticari ve çok noktalı projelerde süre keşif sonrası netleşir.",
  },
  {
    question: "Elektrik altyapım uygun mu?",
    answer:
      "İlk keşifte pano kapasitesi, kablo kesiti ve koruma elemanlarını kontrol ediyoruz. Gereken ek altyapı varsa teklif içinde ayrı gösteriyoruz.",
  },
  {
    question: "Belediye izni gerekiyor mu?",
    answer:
      "Bireysel uygulamalarda çoğu zaman gerekmez. Ortak alan, ticari işletme ya da özel yönetmelik kapsamındaki projelerde ilgili izinleri birlikte planlıyoruz.",
  },
  {
    question: "Hangi araç markalarıyla uyumlu?",
    answer:
      "Type2 ve CCS tabanlı çözümlerimiz Avrupa standardına uygun olduğu için Türkiye'deki yaygın araç modelleriyle uyumludur.",
  },
  {
    question: "Bakım ve garanti nasıl?",
    answer:
      "Ürüne göre değişmekle birlikte düzenli bakım planı, uzaktan izleme ve üretici garanti süreçlerini tek kanaldan yürütüyoruz.",
  },
  {
    question: "Farklı şehirlerde de kurulum yapıyor musunuz?",
    answer:
      "Evet. Türkiye genelinde keşif ve kurulum hizmeti veriyoruz. Lokasyonunuzu formu doldurararak ya da telefon ile bildirin, saha planlamasını birlikte yapalım.",
  },
  {
    question: "Ödeme şekilleri neler?",
    answer:
      "Proje büyüklüğüne göre peşin, aşamalı ödeme veya kurumsal satın alma akışlarına uygun planlama yapılabiliyor.",
  },
  {
    question: "Kurulum sonrası destek var mı?",
    answer:
      "Teslimden sonra kullanıcı eğitimi, uzaktan destek ve periyodik bakım planı sunuyoruz.",
  },
];

/**
 * GES delivery process steps.
 */
export const gesProcess: ProcessStep[] = [
  {
    title: "Fizibilite Analizi",
    description: "Tüketim verisi, saha ölçümü ve yatırım geri dönüş senaryoları hazırlanır.",
    image: {
      src: "/images/ges/1-fizibilite.svg",
      alt: "Bir işletmenin boş çatısında ölçüm yapılıyor; üstte güneşin yolu ve aylık üretim grafiği var.",
    },
  },
  {
    title: "Bağlantı Başvurusu",
    description: "Lisanssız GES başvurusu elektrik dağıtım şirketine yapılır; evrak ve takip yürütülür.",
    image: {
      src: "/images/ges/2-basvuru.svg",
      alt: "Onaylı başvuru belgesi, binanın yanındaki trafoya ve elektrik hattına bağlanıyor.",
    },
  },
  {
    title: "Mühendislik Projesi",
    description: "Elektrik, mekanik ve saha yerleşim tasarımları detaylandırılır.",
    image: {
      src: "/images/ges/3-proje.svg",
      alt: "Çatıda kesik çizgilerle panel yerleşim planı; önde masadaki projeyi inceleyen iki mühendis.",
    },
  },
  {
    title: "Ekipman Temini",
    description: "Panel, inverter, konstrüksiyon ve yardımcı ekipman seçimi yapılır.",
    image: {
      src: "/images/ges/4-ekipman.svg",
      alt: "Panel paletleri taşıyan kamyon sahaya geliyor; görevliler malzemeyi teslim alıyor.",
    },
  },
  {
    title: "EPC Kurulum",
    description: "Saha uygulaması, test ve geçici kabul süreçleri yönetilir.",
    image: {
      src: "/images/ges/5-kurulum.svg",
      alt: "Vinç panelleri çatıya kaldırıyor; çatıdaki ekip panel sıralarını yerine takıyor.",
    },
  },
  {
    title: "İşletme & Bakım",
    description: "Verim takibi, saha kontrolleri ve üretim optimizasyonu sağlanır.",
    image: {
      src: "/images/ges/6-isletme.svg",
      alt: "Panellerle kaplı çatı üretim yapıyor; teknisyen günlük üretim eğrisini tabletinden izliyor.",
    },
  },
];

/**
 * GES FAQ items.
 */
export const gesFaqs: FaqItem[] = [
  {
    question: "GES projesi ne kadar sürede hazırlanır?",
    answer:
      "Sahanın tipine ve izin sürecine göre değişir. Fizibilite çalışması genellikle birkaç iş günü içinde tamamlanır.",
  },
  {
    question: "Çatı ve arazi projelerinde yaklaşım farklı mı?",
    answer:
      "Evet. Statik, gölgelenme, bağlantı noktası ve izin süreçleri proje tipine göre değiştiği için her sahayı ayrı değerlendiriyoruz.",
  },
  {
    question: "Yatırım geri dönüşünü nasıl hesaplıyorsunuz?",
    answer:
      "Aylık tüketim, tarife yapısı, öz tüketim oranı ve üretim senaryoları üzerinden nakit akış modeli oluşturuyoruz.",
  },
  {
    question: "Bakım hizmeti veriyor musunuz?",
    answer:
      "Kurulum sonrası performans takibi, saha bakımı ve arıza koordinasyonu için bakım paketleri sunuyoruz.",
  },
  {
    question: "EPDK süreçlerini siz mi yönetiyorsunuz?",
    answer:
      "Başvuru hazırlığı, mühendislik dokümantasyonu ve süreç takibini proje modeline göre destekliyoruz.",
  },
  {
    question: "GES üretimi işletmeme nasıl entegre edilir?",
    answer:
      "Enerji tüketim profilinize göre sistem boyutlandırması yapıp işletme tarafındaki kullanım senaryolarını birlikte planlıyoruz.",
  },
];

/**
 * Site management selling points.
 */
export const siteManagerReasons = [
  {
    title: "Yasal Zorunluluk",
    description:
      "Yeni dönem bina yönetmelikleri ve artan taleple birlikte altyapı hazırlığı artık stratejik bir ihtiyaç haline geliyor.",
  },
  {
    title: "Değer Artışı",
    description:
      "Şarj altyapısı bulunan konut projeleri, yeni nesil alıcı ve kiracılar için daha cazip hale geliyor.",
  },
  {
    title: "Gelir Fırsatı",
    description:
      "Otopark kullanımına uygun ücretlendirme senaryoları ile ortak alan gelirini çeşitlendirmek mümkün oluyor.",
  },
];

/**
 * Site management implementation steps.
 */
export const siteManagerSteps: ProcessStep[] = [
  {
    title: "İhtiyaç Analizi",
    description: "Araç sayısı, otopark kapasitesi ve mevcut elektrik altyapısı değerlendirilir.",
  },
  {
    title: "Yönetim Planı",
    description: "Ücretlendirme, kullanıcı yetkilendirme ve işletme modeli tasarlanır.",
  },
  {
    title: "Kurulum",
    description: "Altyapı, cihaz yerleşimi ve yazılım entegrasyonu kontrollü şekilde tamamlanır.",
  },
  {
    title: "İşletme",
    description: "Kullanım raporları, bakım ve destek süreçleri düzenli olarak sürdürülür.",
  },
];

/**
 * Site management FAQ items.
 */
export const siteManagerFaqs: FaqItem[] = [
  {
    question: "Apartman elektriğini etkiler mi?",
    answer:
      "Yük analizi ve güç paylaşımı doğru kurgulandığında mevcut sistemin güvenli sınırlar içinde çalışması sağlanır.",
  },
  {
    question: "Kurulum maliyetini kim öder?",
    answer:
      "Bu karar yönetim modeli ve yatırım kurgusuna göre değişir. Toplu yatırım, bireysel ödeme ya da karma model uygulanabilir.",
  },
  {
    question: "Sakinler nasıl ödeme yapar?",
    answer:
      "RFID, mobil uygulama veya kullanıcı hesabı üzerinden seans bazlı ödeme ve raporlama yapılabilir.",
  },
  {
    question: "Bakımı kim üstlenir?",
    answer:
      "Bakım ve işletme sorumluluğu yönetim, yatırımcı veya hizmet sağlayıcı modeline göre netleştirilir. Wawa Power bakım hizmeti sunar.",
  },
  {
    question: "Kaç araç aynı anda şarj olabilir?",
    answer:
      "Bu sayı toplam güç kapasitesine, yük yönetimine ve seçilen cihaz yapısına göre belirlenir. Keşif aşamasında hesaplıyoruz.",
  },
  {
    question: "Hangi binaların zorunlu uygulaması var?",
    answer:
      "Güncel yönetmelik ve ruhsat koşulları proje tipine göre farklılık gösterebilir; teknik ve hukuki çerçeveyi projeye özel yorumluyoruz.",
  },
  {
    question: "OCPP nedir, neden önemli?",
    answer:
      "OCPP açık haberleşme protokolüdür. Cihaz bağımsız yönetim, raporlama ve ölçeklenebilir işletme için kritik rol oynar.",
  },
  {
    question: "Sigorta gerekiyor mu?",
    answer:
      "Elektriksel koruma ekipmanları zorunludur. Proje ölçeğine göre ayrıca tesis ya da ekipman sigortası önerilebilir.",
  },
  {
    question: "Kullanım raporlarına nasıl ulaşırım?",
    answer:
      "Bulut paneli veya aylık raporlama çıktıları üzerinden kullanıcı, seans ve tüketim verileri izlenebilir.",
  },
  {
    question: "Ne kadar sürede kurulur?",
    answer:
      "Altyapı durumu ve cihaz sayısına göre değişir. Hazır saha koşullarında kurulum birkaç gün içinde tamamlanabilir.",
  },
];
