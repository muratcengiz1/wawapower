import type { ShapeName } from "@/lib/dot-scene/shapes";
import type { FaqItem, LeadType, ProcessStep } from "@/types";

export type InfrastructureServiceKey =
  | "scada"
  | "ogAg"
  | "yeralti"
  | "enerjiNakil";

export interface InfrastructureServiceContent {
  slug: string;
  path: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
  leadType: LeadType;
  /** Animated shape in the page header. */
  scene: { shape: ShapeName; label: string };
  keywords: string[];
  summary: string;
  capabilities: string[];
  sectors: string[];
  process: ProcessStep[];
  faqs: FaqItem[];
  defaultMessage: string;
}

/**
 * SEO-focused industrial infrastructure service pages for local search demand.
 */
export const infrastructureServices: Record<
  InfrastructureServiceKey,
  InfrastructureServiceContent
> = {
  scada: {
    slug: "scada-yapim-isleri",
    path: "/hizmetler/scada-yapim-isleri",
    eyebrow: "SCADA & Otomasyon",
    title: "SCADA Yapım İşleri ve Otomasyon Çözümleri",
    metaTitle: "SCADA Yapım İşleri | Wawa Power",
    metaDescription:
      "Enerji tesisleri için SCADA, uzaktan izleme, saha otomasyonu ve devreye alma hizmetleri. Türkiye genelinde proje desteği.",
    description:
      "Enerji tesisleri, GES sahaları, trafo merkezleri ve endüstriyel işletmeler için ölçüm, izleme, kontrol ve raporlama altyapısını projeden devreye almaya kadar kuruyoruz.",
    leadType: "scada",
    scene: { shape: "scada", label: "SCADA izleme ekranı ve saha birimleri görseli" },
    keywords: [
      "scada yapım işleri",
      "enerji scada otomasyon",
      "uzaktan izleme sistemi",
      "ges scada kurulumu",
    ],
    summary:
      "SCADA projelerinde saha ekipmanından merkez yazılıma kadar haberleşme, alarm, raporlama ve kullanıcı yetkilendirme katmanlarını birlikte tasarlıyoruz.",
    capabilities: [
      "RTU, PLC, sayaç ve koruma rölesi haberleşme entegrasyonu",
      "GES, trafo merkezi ve endüstriyel tesisler için uzaktan izleme",
      "Alarm, olay kaydı, trend ve raporlama ekranlarının kurgulanması",
      "Modbus, IEC 60870-5-104 ve proje ihtiyacına uygun haberleşme mimarisi",
      "Saha testleri, devreye alma ve kullanıcı eğitimi",
      "Mevcut sistemlerin iyileştirme ve revizyon planlaması",
    ],
    sectors: ["GES sahaları", "OSB işletmeleri", "Trafo merkezleri", "Endüstriyel tesisler"],
    process: [
      {
        title: "Saha Analizi",
        description: "Mevcut ekipman, haberleşme altyapısı ve izlenecek sinyaller belirlenir.",
      },
      {
        title: "Mimari Tasarım",
        description: "Pano, ağ, protokol ve yazılım mimarisi işletme ihtiyacına göre hazırlanır.",
      },
      {
        title: "Entegrasyon",
        description: "Saha cihazları, merkez izleme ekranları ve raporlama akışları bağlanır.",
      },
      {
        title: "Test & Devreye Alma",
        description: "Alarm, komut, veri doğruluğu ve kesinti senaryoları kontrollü şekilde test edilir.",
      },
    ],
    faqs: [
      {
        question: "SCADA sistemi hangi tesisler için uygundur?",
        answer:
          "GES, trafo merkezi, üretim tesisi, OSB altyapısı ve enerji tüketimi izlenmesi gereken endüstriyel işletmeler için uygundur.",
      },
      {
        question: "Mevcut panolar SCADA sistemine bağlanabilir mi?",
        answer:
          "Cihazların haberleşme desteğine göre çoğu sistem entegre edilebilir. Saha keşfinde sayaç, röle ve haberleşme yapısını kontrol ediyoruz.",
      },
      {
        question: "Uzaktan izleme için internet şart mı?",
        answer:
          "Uzaktan erişim için güvenli bir bağlantı gerekir. Kablolu internet, LTE router veya kurumsal ağ senaryoları projeye göre seçilir.",
      },
      {
        question: "Alarm ve rapor ekranları özelleştirilebilir mi?",
        answer:
          "Evet. Kritik ekipmanlar, kullanıcı rolleri, rapor periyotları ve alarm seviyeleri işletme modeline göre düzenlenebilir.",
      },
      {
        question: "Devreye alma sonrası destek veriyor musunuz?",
        answer:
          "Evet. Kullanıcı eğitimi, periyodik kontrol, uzaktan destek ve revizyon ihtiyaçlarında teknik destek sağlıyoruz.",
      },
    ],
    defaultMessage: "SCADA yapım işleri ve uzaktan izleme altyapısı için teklif almak istiyorum.",
  },
  ogAg: {
    slug: "og-ag-elektrik-sebekesi",
    path: "/hizmetler/og-ag-elektrik-sebekesi",
    eyebrow: "OG-AG Elektrik",
    title: "OG-AG Elektrik Şebekesi Projelendirme ve Tesis",
    metaTitle: "OG-AG Elektrik Şebekesi | Wawa Power",
    metaDescription:
      "OG-AG elektrik şebekesi projelendirme, tesis, pano, kablo ve devreye alma hizmetleri. Türkiye genelinde proje desteği.",
    description:
      "Sanayi tesisleri, ticari yapılar ve enerji üretim sahaları için orta gerilim ve alçak gerilim elektrik altyapılarını güvenli, ölçeklenebilir ve mevzuata uyumlu şekilde planlıyoruz.",
    leadType: "og-ag-sebekesi",
    scene: { shape: "distribution", label: "Direk tipi trafo ve tesis besleme hattı görseli" },
    keywords: [
      "og ag elektrik şebekesi",
      "orta gerilim proje",
      "alçak gerilim tesis işleri",
      "elektrik şebekesi projelendirme",
    ],
    summary:
      "OG-AG şebeke çalışmalarında yük analizi, kablo kesiti, pano yapısı, koruma koordinasyonu ve devreye alma adımlarını tek teknik akışta ele alıyoruz.",
    capabilities: [
      "OG ve AG enerji dağıtım altyapısı projelendirme",
      "Ana dağıtım panosu, tali pano ve kompanzasyon çözümleri",
      "Kablo güzergahı, kanal, tava ve koruma elemanı seçimi",
      "Kısa devre, gerilim düşümü ve yük dağılımı değerlendirmesi",
      "Saha montaj koordinasyonu ve devreye alma testleri",
      "GES, EV şarj ve trafo projeleriyle entegre altyapı tasarımı",
    ],
    sectors: ["Sanayi tesisleri", "Ticari yapılar", "GES projeleri", "Şarj istasyonu sahaları"],
    process: [
      {
        title: "Yük Analizi",
        description: "Mevcut ve hedef tüketim değerleri üzerinden güç ihtiyacı netleştirilir.",
      },
      {
        title: "Projelendirme",
        description: "Tek hat, pano, kablo ve koruma yapısı teknik standartlara göre hazırlanır.",
      },
      {
        title: "Tesis",
        description: "Saha uygulaması, ekipman montajı ve bağlantılar kontrollü şekilde yapılır.",
      },
      {
        title: "Test",
        description: "Enerjilendirme öncesi ölçüm, süreklilik ve güvenlik kontrolleri tamamlanır.",
      },
    ],
    faqs: [
      {
        question: "OG-AG elektrik şebekesi için keşif gerekiyor mu?",
        answer:
          "Evet. Güç ihtiyacı, mevcut pano durumu, güzergah ve işletme senaryosu görülmeden sağlıklı proje maliyeti çıkarılamaz.",
      },
      {
        question: "Şarj istasyonu ve GES projeleriyle birlikte planlanabilir mi?",
        answer:
          "Evet. Özellikle yüksek güçlü şarj ve GES projelerinde OG-AG altyapısının birlikte tasarlanması doğru kapasite ve güvenlik için önemlidir.",
      },
      {
        question: "Kompanzasyon ve pano çözümleri dahil mi?",
        answer:
          "Proje kapsamına göre ana dağıtım panosu, tali panolar, kompanzasyon ve koruma ekipmanları birlikte planlanabilir.",
      },
      {
        question: "Farklı şehirlerde proje yapıyor musunuz?",
        answer:
          "Evet. Türkiye genelinde proje bazlı keşif ve saha desteği veriyoruz. Lokasyonunuzu bizimle paylaşın, birlikte planlayalım.",
      },
    ],
    defaultMessage: "OG-AG elektrik şebekesi projesi için keşif ve teklif almak istiyorum.",
  },
  yeralti: {
    slug: "yeralti-tesisleri",
    path: "/hizmetler/yeralti-tesisleri",
    eyebrow: "Yeraltı Elektrik Tesisleri",
    title: "Yeraltı Elektrik Tesisleri ve Kablo Altyapısı",
    metaTitle: "Yeraltı Elektrik Tesisleri | Wawa Power",
    metaDescription:
      "Yeraltı elektrik tesisleri, kablo güzergahı, kanal, boru ve altyapı uygulamaları. Türkiye genelinde proje desteği.",
    description:
      "Kablo güzergahı planlama, kanal-boru altyapısı, saha koordinasyonu ve elektriksel devreye alma adımlarıyla yeraltı enerji tesislerini güvenli ve sürdürülebilir şekilde kuruyoruz.",
    leadType: "yeralti-tesisleri",
    scene: { shape: "underground", label: "Yeraltı kablosu kesiti görseli" },
    keywords: [
      "yeraltı elektrik tesisleri",
      "yeraltı kablo altyapısı",
      "enerji altyapısı",
      "kablo güzergahı tesis",
    ],
    summary:
      "Yeraltı tesislerinde sadece kazı ve kablolamayı değil; güzergah güvenliği, mekanik koruma, işletme sürekliliği ve bakım erişimini birlikte planlıyoruz.",
    capabilities: [
      "Kablo güzergahı ve altyapı keşfi",
      "Kanal, boru, menhol ve mekanik koruma planlaması",
      "OG-AG kablo çekimi ve saha bağlantı koordinasyonu",
      "İş güvenliği, etiketleme ve saha teslim dokümantasyonu",
      "Enerji nakil hattı, trafo ve şarj sahalarıyla entegre altyapı",
      "Mevcut yeraltı hatlarında revizyon ve kapasite artırımı",
    ],
    sectors: ["OSB sahaları", "Fabrika kampüsleri", "GES bağlantıları", "Ticari otoparklar"],
    process: [
      {
        title: "Güzergah Keşfi",
        description: "Saha koşulları, mevcut altyapılar ve kablo geçiş ihtiyaçları analiz edilir.",
      },
      {
        title: "Altyapı Planı",
        description: "Kanal, boru, menhol ve koruma detayları işletme ihtiyacına göre belirlenir.",
      },
      {
        title: "Uygulama",
        description: "Kablo çekimi, bağlantı ve mekanik koruma çalışmaları sahada koordine edilir.",
      },
      {
        title: "Kontrol",
        description: "Etiketleme, test, ölçüm ve teslim dokümanlarıyla süreç kapatılır.",
      },
    ],
    faqs: [
      {
        question: "Yeraltı kablo güzergahı nasıl belirlenir?",
        answer:
          "Mevcut altyapılar, mesafe, araç trafiği, bakım erişimi ve elektriksel kapasite birlikte değerlendirilerek güvenli güzergah seçilir.",
      },
      {
        question: "OG ve AG kablolar aynı çalışmada planlanabilir mi?",
        answer:
          "Evet. Ancak kablo tipi, koruma mesafesi ve güzergah detayları teknik standartlara göre ayrı değerlendirilir.",
      },
      {
        question: "Kazı ve altyapı koordinasyonu dahil mi?",
        answer:
          "Proje kapsamına göre saha koordinasyonu, kablo altyapısı ve elektriksel bağlantı süreçleri birlikte planlanabilir.",
      },
      {
        question: "Mevcut hattın kapasitesi artırılabilir mi?",
        answer:
          "Keşif sonrası mevcut kablo, pano ve koruma yapısı uygun bulunursa kapasite artışı veya revizyon projesi hazırlanabilir.",
      },
    ],
    defaultMessage: "Yeraltı elektrik tesisleri ve kablo altyapısı için teklif almak istiyorum.",
  },
  enerjiNakil: {
    slug: "enerji-nakil-hatlari",
    path: "/hizmetler/enerji-nakil-hatlari",
    eyebrow: "Enerji Nakil Hatları",
    title: "Enerji Nakil Hattı Projelendirme ve Tesis",
    metaTitle: "Enerji Nakil Hatları | Wawa Power",
    metaDescription:
      "Enerji nakil hattı projelendirme, güzergah planlama, tesis ve devreye alma danışmanlığı. Türkiye genelinde proje desteği.",
    description:
      "Enerji üretim sahaları, trafo merkezleri ve endüstriyel tesisler için enerji nakil hattı güzergahını, bağlantı senaryosunu ve saha uygulamasını teknik gerekliliklere göre planlıyoruz.",
    leadType: "enerji-nakil-hatlari",
    scene: { shape: "pylon", label: "Enerji nakil hattı direği görseli" },
    keywords: [
      "enerji nakil hattı",
      "enh projelendirme",
      "enerji nakil hattı tesis",
      "trafo bağlantı hattı",
    ],
    summary:
      "Enerji nakil hattı projelerinde güzergah seçimi, bağlantı noktası, direk/kablo yapısı ve saha uygulama risklerini erken aşamada netleştiriyoruz.",
    capabilities: [
      "Enerji nakil hattı güzergah analizi",
      "Trafo, GES ve tesis bağlantı senaryoları",
      "Direk, kablo, koruma ve bağlantı ekipmanı koordinasyonu",
      "Saha uygulama planı ve yüklenici koordinasyonu",
      "Devreye alma, ölçüm ve teknik teslim desteği",
      "Türkiye geneli için proje bazlı danışmanlık",
    ],
    sectors: ["GES projeleri", "Trafo merkezleri", "Sanayi tesisleri", "Kırsal enerji altyapısı"],
    process: [
      {
        title: "Bağlantı Analizi",
        description: "Tesisin güç ihtiyacı, bağlantı noktası ve hat uzunluğu değerlendirilir.",
      },
      {
        title: "Güzergah Planı",
        description: "Saha koşulları, erişim, güvenlik ve işletme sürekliliği birlikte planlanır.",
      },
      {
        title: "Teknik Proje",
        description: "Ekipman, koruma ve uygulama detayları proje dokümanlarına dönüştürülür.",
      },
      {
        title: "Tesis & Teslim",
        description: "Saha uygulaması, test ve devreye alma süreci teknik olarak yönetilir.",
      },
    ],
    faqs: [
      {
        question: "Enerji nakil hattı projesinde ilk adım nedir?",
        answer:
          "Bağlantı ihtiyacı, güç kapasitesi, güzergah ve mevcut şebeke koşulları analiz edilerek teknik çerçeve oluşturulur.",
      },
      {
        question: "GES projeleri için ENH desteği veriyor musunuz?",
        answer:
          "Evet. GES sahalarının bağlantı senaryosu, trafo ilişkisi ve hat planlaması proje kapsamına göre birlikte ele alınır.",
      },
      {
        question: "Havai hat ve yeraltı çözümü nasıl seçilir?",
        answer:
          "Saha koşulları, mesafe, maliyet, bakım erişimi ve izin süreçleri değerlendirilerek uygun teknik çözüm belirlenir.",
      },
      {
        question: "Farklı şehirlerde proje yapıyor musunuz?",
        answer:
          "Evet. Türkiye genelinde proje bazlı teknik destek sunuyoruz. Lokasyonunuzu bizimle paylaşın, birlikte değerlendirelim.",
      },
    ],
    defaultMessage: "Enerji nakil hattı projesi için keşif ve danışmanlık almak istiyorum.",
  },
};
