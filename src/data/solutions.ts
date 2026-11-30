// Çözüm sayfaları: birden fazla hizmeti tek soruya cevap verecek şekilde bir araya getirir.
// Adres: /hizmetler/<slug> (statik klasör, [slug] dinamik sayfasından önce eşleşir).
// Yayın ilkesi: yalnızca hizmet sayfalarında zaten doğrulanmış kapsam yazılır; vaka, rakam,
// garanti veya müşteri adı eklenmez. Satış takibi katılımcı firmada kalır.

export interface Solution {
  slug: string;
  kicker: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  /** İlk ekrandaki doğrudan cevap (GEO). */
  answer: { question: string; text: string };
  stepsTitle: string;
  steps: { title: string; text: string; links: { label: string; href: string }[] }[];
  flexible: { title: string; text: string; items: string[] };
  scope: { title: string; leyonex: string[]; client: string[]; handover?: string; note?: string };
  faqs: { question: string; answer: string }[];
  guides: string[];
  cta: string;
}

export const solutions: Solution[] = [
  {
    slug: "uctan-uca-fuar-yonetimi",
    kicker: "Uçtan uca fuar yönetimi",
    h1: "Uçtan Uca Fuar Yönetimi: Stratejiden Fuar Sonrası Değerlendirmeye Tek Merkez",
    seoTitle: "Uçtan Uca Fuar Yönetimi ve Anahtar Teslim Fuar Katılımı",
    metaDescription:
      "Fuar hedefinden stant tasarımına, seyahatten saha yönetimine ve fuar sonrası değerlendirmeye kadar fuar katılımınızı tek merkezden yönetiyoruz. İsterseniz yalnızca ihtiyacınız olan hizmetleri seçin.",
    answer: {
      question: "Uçtan uca fuar yönetimi nedir, LEYONEX neyi üstlenir?",
      text: "Uçtan uca fuar yönetimi, bir firmanın fuar katılımının hedef ve bütçeden stant tasarımına, davetten seyahat ve saha yönetimine, ziyaretçi kaydından fuar sonrası değerlendirmeye kadar tek bir koordinasyon altında yürütülmesidir. LEYONEX bu süreci firmanız adına tek iletişim noktasından planlar ve koordine eder; kararlar ve onaylar sizde kalır. Fuar sonunda ziyaretçi kayıtları satış ekibinize teslim edilir, müşteri dönüşlerini kendi ekibiniz yapar.",
    },
    stepsTitle: "Uçtan uca yönetim hangi adımlardan oluşur?",
    steps: [
      {
        title: "Hedef ve fuar seçimi",
        text: "Fuara neden katıldığınızı, hangi fuarın hedef pazarınıza uyduğunu ve neyi öne çıkaracağınızı birlikte netleştiririz.",
        links: [
          { label: "Strateji ve kurumsal hazırlık", href: "/hizmetler/fuar-strateji-kurumsal-hazirlik" },
          { label: "Fuar danışmanlığı", href: "/hizmetler/fuar-danismanligi" },
        ],
      },
      {
        title: "Bütçe ve destek planı",
        text: "Stant, ekip, seyahat ve tanıtım kalemlerini tek bütçede görür; fuar destek programlarına uygunluğu harcama yapılmadan kontrol ederiz.",
        links: [
          { label: "Fuar danışmanlığı", href: "/hizmetler/fuar-danismanligi" },
          { label: "Devlet desteği danışmanlığı", href: "/hizmetler/devlet-destegi-danismanligi" },
        ],
      },
      {
        title: "Stant ve marka sunumu",
        text: "Stant tasarım sürecini yönetir, üretim ve kurulum ekiplerini sizin adınıza koordine ederiz. Tasarımı siz onaylarsınız.",
        links: [{ label: "Stant tasarımı ve kurulum", href: "/hizmetler/stand-tasarimi" }],
      },
      {
        title: "Hedef pazarda davet",
        text: "Fuar açılmadan önce hedef pazarınızdaki potansiyel firmalara firmanız adına ulaşır, onları standınıza davet ederiz.",
        links: [{ label: "Davet yönetimi", href: "/hizmetler/fuar-davet-yonetimi" }],
      },
      {
        title: "Seyahat ve saha yönetimi",
        text: "Otel, transfer, hostes, ikram ve akşam organizasyonlarını tek planda yönetir, fuar boyunca sahada oluruz.",
        links: [
          { label: "Seyahat ve saha yönetimi", href: "/hizmetler/fuar-seyahat-ve-saha-yonetimi" },
          { label: "Hostes ve personel", href: "/hizmetler/hostes-personel" },
        ],
      },
      {
        title: "Ziyaretçi kaydı ve değerlendirme",
        text: "Stanttaki görüşmeler CReMa ile kayda geçer, fuar sonunda satış ekibinize teslim edilir. Gelişim raporu süreci değerlendirir ve sonraki fuar için öneri sunar.",
        links: [
          { label: "Ziyaretçi kaydı", href: "/hizmetler/fuar-ziyaretci-kayit-sistemi" },
          { label: "Gelişim raporu", href: "/hizmetler/raporlama-analiz" },
        ],
      },
    ],
    flexible: {
      title: "Tek elden, ama esnek",
      text: "Uçtan uca yönetim bir paket zorunluluğu değildir. Yalnızca ihtiyaç duyduğunuz alanları seçebilir, kapsamı fuardan fuara değiştirebilirsiniz.",
      items: [
        "Tek hizmet: örneğin yalnızca stant tasarımı ve kurulum koordinasyonu",
        "Seçili hizmetler: örneğin stant, otel ve transfer aynı takvimde",
        "Uçtan uca yönetim: hedeften fuar sonrası değerlendirmeye kadar",
        "Kapsam, onay mekanizması ve bütçe baştan yazılı olarak netleştirilir",
      ],
    },
    scope: {
      title: "Uçtan uca yönetimde kim ne yapar?",
      leyonex: [
        "Hazırlık takvimini ve bütçe kalemlerini tek planda toplar.",
        "Tasarım, üretim, seyahat ve saha tedarikçilerini koordine eder.",
        "Fuar boyunca sahada hizmetlerin akışını takip eder.",
        "Ziyaretçi kayıtlarını teslim eder, süreci gelişim raporuyla değerlendirir.",
      ],
      handover: "Fuar sonunda ziyaretçi kayıtları satış ekibinize teslim edilir.",
      client: [
        "Hedefleri, bütçeyi ve tasarımı onaylar.",
        "Ürünleri, sunumu ve stant ekibini hazırlar.",
        "Müşteri görüşmelerini yapar, fuar sonrası dönüşleri yürütür.",
      ],
      note: "Müşteri dönüşleri ve satış takibi firmanızda kalır. Anahtar teslim ifadesi bütün hizmetlerin otomatik olarak dahil olduğu anlamına gelmez; kapsam her teklifte yazılı tanımlanır.",
    },
    faqs: [
      {
        question: "Fuar organizasyonundan fuar sonrasına kadar tüm süreci tek merkezden yöneten bir firma ne yapar?",
        answer:
          "Hedef ve fuar seçimi, bütçe, stant, davet, seyahat, saha ve ziyaretçi kaydı gibi işleri tek bir plan ve tek bir iletişim noktası altında koordine eder. LEYONEX bu koordinasyonu üstlenir; fuar sonunda kayıtları satış ekibinize teslim eder ve süreci gelişim raporuyla değerlendirir.",
      },
      {
        question: "Stant tasarımından saha yönetimine kadar tek firmayla çalışmanın faydası nedir?",
        answer:
          "Tedarikçiler arasındaki takvim ve iletişimi kendi ekibiniz yürütmek zorunda kalmaz. Değişiklikler tek planda görülür, toplam bütçe baştan kalem kalem izlenir, aramanız gereken tek bir muhatap olur.",
      },
      {
        question: "Anahtar teslim fuar hizmeti her şeyi kapsar mı?",
        answer:
          "Otomatik olarak değil. Hangi işlerin LEYONEX'te, hangi kararların sizde kalacağı teklifte yazılı belirlenir. Organizatörün doğrudan faturaladığı bazı kalemler ayrıca kalabilir.",
      },
      {
        question: "Yalnızca ihtiyaç duyduğumuz alanlarda hizmet alabilir miyiz?",
        answer:
          "Evet. Tek bir hizmet, birkaç seçili hizmet ya da uçtan uca yönetim alabilirsiniz. Kapsamı ve bütçeyi baştan birlikte netleştiririz.",
      },
      {
        question: "Fuar sonrası müşteri takibini de yapıyor musunuz?",
        answer:
          "Hayır. LEYONEX stanttaki görüşmelerin kaydına destek olur ve fuar sonunda kayıtları ekibinize teslim eder. Teklif, numune ve toplantı taleplerine satış ekibiniz dönüş yapar.",
      },
      {
        question: "Yurt dışı fuarlarda da uçtan uca yönetim yapıyor musunuz?",
        answer:
          "Evet. Aynı süreci yurt içi ve yurt dışı fuarlarda, aynı muhatapla firmanız adına yürütüyoruz.",
      },
      {
        question: "Uçtan uca yönetim fuar bütçemizi artırır mı?",
        answer:
          "Firmaların her yıl ayırdığı bütçelere benzer bütçelerle çalışıyoruz. Gereksiz maliyetleri azaltıyor, harcamaları önceliklerinize göre yönlendiriyoruz.",
      },
      {
        question: "Fuar organizatörü ile fuar katılım yönetimi firması aynı mı?",
        answer:
          "Hayır. Organizatör fuarı ve katılım koşullarını yönetir. Katılım yönetimi firması, katılımcı şirketin hedefleri ve kararlaştırılan işleri için çalışır. LEYONEX katılımcı firmalar adına çalışır.",
      },
    ],
    guides: [
      "anahtar-teslim-fuar-katilim-yonetimi",
      "fuar-ajansi-secimi-hizmet-kapsami",
      "fuar-hazirlik-kontrol-listesi",
      "fuar-butcesi-optimizasyonu-devlet-destegi",
    ],
    cta: "Fuarınızı ve hedefinizi paylaşın, kapsamı birlikte belirleyelim",
  },
  {
    slug: "fuar-seyahat-ve-saha-yonetimi",
    kicker: "Seyahat ve saha yönetimi",
    h1: "Fuar Seyahat ve Saha Yönetimi: Otel, Transfer ve Stant Ekibi Tek Planda",
    seoTitle: "Uluslararası Fuar Seyahat ve Saha Yönetimi",
    metaDescription:
      "Yurt dışı ve yurt içi fuarlarda otel, havalimanı transferi, otel–fuar servisi, hostes ve stant personeli ile sahadaki koordinasyonu ekibinizin uçuş planına göre tek planda yönetiyoruz.",
    answer: {
      question: "Yurt dışı fuarda otel, ulaşım, hostes ve stant kurulumunu tek elden kim yönetir?",
      text: "LEYONEX, yurt dışı ve yurt içi fuarlarda otel ve konaklama, havalimanı transferi, otel ile fuar alanı arasındaki servis, hostes ve stant personeli ile stant kurulum koordinasyonunu tek bir plan altında yönetir. Plan, ekibinizin uçuş saatleri ve fuar programına göre kurulur. Rezervasyon ve değişiklik takibi LEYONEX'te, seçeneklerin onayı sizde kalır; tedarikçilerle iletişimde tek muhatabınız LEYONEX olur.",
    },
    stepsTitle: "Tek planda neler yönetilir?",
    steps: [
      {
        title: "Konaklama",
        text: "Fuar alanına erişim, ekip büyüklüğü ve bütçeye göre otel seçenekleri; kişi bazında giriş-çıkış tarihleriyle grup rezervasyonu.",
        links: [{ label: "Otel ve konaklama", href: "/hizmetler/otel-konaklama" }],
      },
      {
        title: "Ulaşım",
        text: "Uçuş saatlerine göre havalimanı transferleri, otel ile fuar alanı arasında günlük servis, gerektiğinde VIP araç.",
        links: [{ label: "Ulaşım ve shuttle", href: "/hizmetler/ulasim-shuttle" }],
      },
      {
        title: "Stant ekibi",
        text: "Karşılama, yönlendirme, kayıt desteği ve yabancı dil için hostes ve stant personeli; ihtiyaca göre ikram.",
        links: [
          { label: "Hostes ve personel", href: "/hizmetler/hostes-personel" },
          { label: "Stant ikramları", href: "/hizmetler/stand-ikramlari" },
        ],
      },
      {
        title: "Kurulum ve saha",
        text: "Stant kurulumunun takibi, açılış öncesi teslim ve fuar boyunca sahadaki anlık ihtiyaçlar.",
        links: [
          { label: "Stant tasarımı ve kurulum", href: "/hizmetler/stand-tasarimi" },
          { label: "Saha ve sistem yönetimi", href: "/hizmetler/fuar-ziyaretci-kayit-sistemi" },
        ],
      },
      {
        title: "Akşam programları",
        text: "Müşteri yemeği, distribütör buluşması ve VIP misafir ağırlaması; ulaşımı aynı plana bağlanır.",
        links: [{ label: "Akşam yemeği ve gala", href: "/hizmetler/aksam-yemegi-gala" }],
      },
    ],
    flexible: {
      title: "Plan dört liste üzerine kurulur",
      text: "Seyahatin düzenli ilerlemesi için kişi, uçuş, oda ve servis listeleri tek yerde ve güncel tutulur. Bir değişiklik olduğunda dördü birlikte güncellenir.",
      items: [
        "Kişi listesi: kim hangi gün geliyor, hangi görevle",
        "Uçuş grupları: yakın saatlerde inenler aynı transfer grubunda",
        "Oda listesi: kişi bazında giriş-çıkış, oda tipi ve fatura bilgisi",
        "Servis planı: sabah fuar açılışından önce, akşam birden fazla sefer",
      ],
    },
    scope: {
      title: "Seyahat ve sahada kim ne yapar?",
      leyonex: [
        "Otel seçeneklerini hazırlar, rezervasyon ve değişiklikleri takip eder.",
        "Transfer ve servis programını uçuş ve fuar saatlerine göre kurar.",
        "Hostes, personel ve ikram ihtiyacını planlar.",
        "Fuar boyunca sahada olur, değişiklikleri tek noktadan yönetir.",
      ],
      client: [
        "Ekip listesini ve uçuş bilgilerini paylaşır.",
        "Otel ve hizmet seçeneklerini onaylar.",
        "Ekibin vize ve kişisel seyahat belgelerini hazırlar.",
      ],
      note: "Vize gereklilikleri ülkeye ve pasaport türüne göre değişir; başvuru sürelerini seyahat planının başında resmî kaynaktan kontrol edin.",
    },
    faqs: [
      {
        question: "Uçak, otel ve fuar alanı transferlerini tek merkezden kim yönetir?",
        answer:
          "LEYONEX otel, havalimanı transferi ve otel ile fuar alanı arasındaki servisi ekibinizin uçuş planına göre tek planda yönetir. Uçak biletlerinin kim tarafından alınacağı teklif aşamasında birlikte netleştirilir.",
      },
      {
        question: "Otel, ulaşım, hostes ve stant kurulumuyla ayrı ayrı uğraşmak istemiyoruz. Ne yapmalıyız?",
        answer:
          "Bu hizmetleri tek bir koordinasyon altında toplayın. LEYONEX ile çalıştığınızda bu hizmetler aynı takvimde planlanır ve tedarikçilerle iletişimde tek muhatabınız LEYONEX olur. Kapsam ve bütçe baştan yazılı netleştirilir.",
      },
      {
        question: "Otel ve transferi neden birlikte planlamak gerekir?",
        answer:
          "Ekibin mesai başlangıcı, kurulum ziyareti ve müşteri yemekleri ulaşımı etkiler. Yalnızca gecelik fiyata bakmak yerine toplam yol süresi, servis maliyeti ve araç kapasitesi birlikte değerlendirilmelidir.",
      },
      {
        question: "Ekip farklı günlerde gelirse plan nasıl yönetilir?",
        answer:
          "Her kişi için giriş-çıkış tarihi ayrı yazılır, yakın saatlerde inenler aynı transfer grubuna alınır. Bir uçuş değiştiğinde transfer saati ve oda tarihi aynı gün güncellenir.",
      },
      {
        question: "Fuar sırasında bir sorun olursa kimi arayacağız?",
        answer:
          "Tek muhatabınızı. LEYONEX fuar boyunca sahada olur; otel, transfer ve personel tarafındaki değişiklikleri tek noktadan yönetir.",
      },
      {
        question: "Hostes ile tercüman aynı işi yapar mı?",
        answer:
          "Görevler farklıdır. Karşılama personeli yönlendirme, kayıt ve ikram desteği verir; tercümanın dil ve teknik terminoloji yeterliliği gerekir. İhtiyaç önceden netleştirilmelidir.",
      },
      {
        question: "Yurt içi fuarlarda da seyahat ve saha yönetimi yapıyor musunuz?",
        answer: "Evet. Aynı planlama yaklaşımını yurt içi ve yurt dışı fuarlarda uyguluyoruz.",
      },
    ],
    guides: [
      "yurt-disi-fuar-ekip-seyahati-planlama",
      "yurtdisinda-fuara-katilim-rehberi",
      "anahtar-teslim-fuar-katilim-yonetimi",
    ],
    cta: "Fuarınızı, ekip sayınızı ve uçuş planınızı paylaşın",
  },
];

export const getSolutionBySlug = (slug: string) => solutions.find((s) => s.slug === slug);
