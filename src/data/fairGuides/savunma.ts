import type { FairGuide } from "./types";

const IFM_ACCESS: [string, string] = ["Ulaşım", "İstanbul Fuar Merkezi Yeşilköy'de; metro ve Marmaray ile ulaşım. Fuar haftasında güvenlik önlemleri nedeniyle giriş ve araç trafiği kısıtlı olabilir."];
const UK_VISA: [string, string] = ["Vize", "Türk vatandaşları İngiltere için ayrı vize alır; Schengen vizesi geçerli değildir. Başvuruyu en az 2–3 ay önce yapın."];
const ACCREDITATION: [string, string] = ["Akreditasyon", "Savunma fuarlarında katılımcı ve ziyaretçi kaydı güvenlik incelemesine tabidir; ürün sergileme ve ihracat izinlerini önceden alın."];

export const savunmaGuides: FairGuide[] = [
  {
    slug: "idef",
    name: "IDEF",
    aka: ["IDEF 2027", "Uluslararası Savunma Sanayii Fuarı"],
    sector: "savunma",
    calendarSector: "Savunma, Silah ve Güvenlik",
    title: "IDEF 2027 İstanbul: Tarih, Yer ve Katılım Rehberi",
    description:
      "IDEF 2027, 3–9 Mayıs'ta İstanbul Fuar Merkezi'nde. 2025'te 1.491 firma, 120 bin ziyaretçi ve 9 milyar dolarlık sözleşme; organizasyon, kapsam ve stant hazırlığı.",
    h1: "IDEF 2027: Uluslararası Savunma Sanayii Fuarı",
    answer:
      "IDEF, Türkiye'nin en büyük uluslararası savunma sanayii fuarlarından biridir ve iki yılda bir İstanbul'da yapılır. 18. IDEF, 3–9 Mayıs 2027'de İstanbul Fuar Merkezi'nde Cumhurbaşkanlığı himayesinde düzenlenecek. 2025'te 1.491 firma ve 120 binden fazla ziyaretçi katıldı; yaklaşık 9 milyar dolarlık sözleşme imzalandı.",
    next: { start: "2027-05-03", end: "2027-05-09", label: "3–9 Mayıs 2027", status: "kesin", venue: "İstanbul Fuar Merkezi (İFM), Yeşilköy", city: "İstanbul", country: "Türkiye", countryCode: "TR" },
    facts: [
      ["Sıklık", "İki yılda bir (tek yıllar); 2026'da yapılmadı"],
      ["Organizatör", "TSK Güçlendirme Vakfı yönetiminde KFA Fuarcılık"],
      ["Son edisyon", "17. IDEF: Temmuz 2025, İstanbul"],
      ["Takvim notu", "2027'de geleneksel Temmuz dönemi yerine Mayıs'ta"],
    ],
    website: "https://idef.com.tr",
    scale: {
      title: "IDEF 2025 (Savunma Sanayii Başkanlığı açıklaması)",
      items: [
        "1.491 katılımcı firma, 103 ülke temsiliyeti",
        "231 resmî heyet, 120.000'den fazla ziyaretçi",
        "270 anlaşma, %65'i ihracat odaklı; toplam yaklaşık 9 milyar dolar sözleşme hacmi",
      ],
    },
    intro: [
      "IDEF, kamu kurumlarını, resmî heyetleri, ana yüklenicileri, tedarikçileri ve akademik kurumları bir araya getirir. Yan sanayi firmaları için ana yüklenicilerle tanışmak ve ihracat ortaklıkları kurmak açısından önemli bir platformdur.",
      "Güvenlik kuralları ve yoğun heyet trafiği nedeniyle stant, konaklama ve ziyaretçi kaydı erken planlanmalıdır. IDEF tek yıllarda, SAHA EXPO çift yıllarda yapılır.",
    ],
    products: [
      "Kara araçları ve silah sistemleri, zırhlı araçlar",
      "Hava platformları ve insansız hava araçları",
      "Deniz platformları, askerî gemi ve devriye botları",
      "Füze, güdümlü mühimmat ve mühimmat",
      "Savunma elektroniği, haberleşme, elektro-optik, siber",
      "Test, kalite, malzeme, hassas üretim ve bakım hizmetleri",
    ],
    audience:
      "Resmî askerî heyetler, savunma tedarik kurumları, ana yükleniciler ve alt yükleniciler gelir. Ana yüklenici görüşmesinde tedarik kapasitesi ve yeterlilik belgeleri ticari tanıtımın önemli parçalarıdır.",
    exhibit:
      "Ziyaretçilere açık karşılama alanını planlı kurumsal toplantı bölümünden ayırın. Ekipman nakli, giriş onayı ve gösterime uygun materyal listesini organizatörün kurallarıyla karşılaştırın. Ortak erişimde yalnızca yayıma açık ürün ve referans bilgisi bulundurun.",
    visit:
      "Kurum, üretici ve alt yüklenici temaslarını önceden gruplandırın. Resmî program saatlerini, profesyonel ziyaret koşullarını ve rozet kapsamını organizatörden kontrol edin.",
    support: {
      kind: "yurtici",
      rows: [],
      note: "IDEF 2026'da yapılmadığı için 2026 yurt içi listesinde yer almıyor; 2027 yurt içi destek listesi yayımlandığında kontrol edin.",
    },
    practical: [IFM_ACCESS, ["Konaklama", "Yeşilköy, Bakırköy ve Florya otelleri fuar haftasında resmî heyetler nedeniyle erken dolar."]],
    faqs: [
      { q: "IDEF 2027 ne zaman?", a: "3–9 Mayıs 2027'de İstanbul Fuar Merkezi'nde." },
      { q: "IDEF 2026'da yapıldı mı?", a: "Hayır. IDEF iki yılda bir, tek yıllarda yapılır." },
      { q: "IDEF'i kim düzenliyor?", a: "TSK Güçlendirme Vakfı yönetiminde KFA Fuarcılık, Cumhurbaşkanlığı himayesinde." },
      { q: "IDEF ne kadar büyük?", a: "2025'te 1.491 firma, 103 ülke temsiliyeti, 231 resmî heyet ve 120 binden fazla ziyaretçi." },
      { q: "IDEF ile SAHA EXPO aynı organizasyon mu?", a: "Hayır. IDEF Mayıs 2027'de; SAHA EXPO'nun sonraki edisyonu 16–20 Mayıs 2028." },
    ],
    related: ["saha-expo", "idex", "adex", "dsei"],
    sources: [
      { label: "IDEF: 2027 tarih ve yer", url: "https://idef.com.tr/" },
      { label: "IDEF tarihçe ve organizasyon", url: "https://www.idef.com.tr/tarihce" },
      { label: "Ekonomi Gazetesi: IDEF 2027 organizasyonu", url: "https://www.ekonomigazetesi.com/sirket-haberleri/idef-2027nin-organizasyonu-yeniden-kfa-fuarcilikta-73281" },
      { label: "Hürriyet Daily News: IDEF 2025 sonuçları", url: "https://www.hurriyetdailynews.com/idef-2025-concludes-with-9-billion-in-defense-contracts-211927" },
    ],
  },
  {
    slug: "saha-expo",
    name: "SAHA EXPO",
    aka: ["SAHA 2028", "SAHA İstanbul fuarı"],
    sector: "savunma",
    calendarSector: "Savunma, Silah ve Güvenlik",
    title: "SAHA EXPO 2028: Tarih, 2026 Sonuçları ve Katılım",
    description:
      "SAHA EXPO 2028, 16–20 Mayıs'ta İstanbul'da. 2026'da 150 bin ziyaretçi ve 8 milyar dolarlık ihracat sözleşmesi; savunma, havacılık ve uzay kapsamı ve destek.",
    h1: "SAHA EXPO 2028: Savunma, Havacılık ve Uzay Sanayi Fuarı",
    answer:
      "SAHA EXPO, İstanbul'da iki yılda bir yapılan uluslararası savunma, havacılık ve uzay sanayi fuarıdır. Son edisyon 5–9 Mayıs 2026'da İstanbul Fuar Merkezi'nde yapıldı; 150 binden fazla ziyaretçi ağırlandı ve yaklaşık 8 milyar dolarlık ihracat sözleşmesi imzalandı. SAHA İstanbul sonraki edisyonun 16–20 Mayıs 2028'de yapılacağını açıkladı.",
    next: { start: "2028-05-16", end: "2028-05-20", label: "16–20 Mayıs 2028", status: "kesin", venue: "İstanbul (2028 fuar alanı duyurulacak)", city: "İstanbul", country: "Türkiye", countryCode: "TR" },
    facts: [
      ["Sıklık", "İki yılda bir (çift yıllar)"],
      ["Organizatör", "SAHA İstanbul (SAHA Expo Fuarcılık Hizmetleri)"],
      ["Son edisyon", "5–9 Mayıs 2026, İstanbul Fuar Merkezi (son gün halka açık)"],
    ],
    website: "https://sahaexpo.com/en/home",
    scale: {
      title: "SAHA 2026 ve 2024",
      items: [
        "2026 kapanış: 150.000'den fazla ziyaretçi, yaklaşık 8 milyar dolar ihracat sözleşmesi, 75'ten fazla ülkenin heyeti",
        "2026 fuar öncesi: 120'den fazla ülkeden 1.700'ü aşkın firma, bunların 263'ü uluslararası",
        "2024: 120 ülkeden 1.478 firma, 25.000'den fazla planlı B2B görüşme, 6,2 milyar dolarlık ticari işlem",
      ],
    },
    intro: [
      "SAHA EXPO, savunma, havacılık ve uzay sanayiinin üretim ve tedarik ekosistemini buluşturur. Ana yükleniciler ve teknoloji şirketleri ile KOBİ'ler, üretim ortakları, araştırma kurumları ve profesyonel heyetler aynı alanda yer alır.",
      "Fuarın güçlü yanı yoğun B2B eşleştirme programıdır; hassas üretim, elektronik, yazılım, malzeme, test ve uzay teknolojileri alanındaki tedarikçiler için ana yüklenici görüşmeleri öne çıkar.",
    ],
    products: [
      "Havacılık: uçak, helikopter, insansız hava aracı, motor, aviyonik",
      "Uzay ve uydu teknolojileri",
      "Kara ve deniz platformları, silah ve mühimmat",
      "Savunma elektroniği, siber güvenlik, yapay zekâ ve otonom sistemler",
      "Malzeme, üretim teknolojileri, MRO, test ve sertifikasyon",
    ],
    audience:
      "Resmî heyetler, ana yükleniciler, savunma ve havacılık KOBİ'leri ve tedarik zinciri yöneticileri gelir.",
    exhibit:
      "Kurumsal anlatının odağını firmanın tedarik zincirinde üstlendiği role yerleştirin. Yayıma açık üretim kabiliyeti, kalite süreçleri ve örnek proje alanı kullanın. Randevulu kuruluşları karşılayacak bir ekip ve toplantı alanı planlayın.",
    visit:
      "Hedef görüşmeleri ana yüklenici, tedarik ortağı ve resmî kurum olarak gruplandırın. B2B eşleştirme programına kayıt fuardan haftalar önce açılır; görüşme takvimini erken doldurun.",
    support: {
      kind: "yurtici",
      rows: [{ list: "2026 yurt içi (prestijli)", edition: "SAHA Expo Uluslararası Savunma, Havacılık ve Uzay Sanayi Fuarı, 05–09.05.2026", base: "5.508", org: "OAİB" }],
    },
    practical: [IFM_ACCESS, ["Halka açık gün", "2026'da son gün halka açıktı; o gün yoğunluk çok artar, ticari görüşmeleri profesyonel günlere planlayın."]],
    faqs: [
      { q: "SAHA EXPO 2028 ne zaman?", a: "SAHA İstanbul, 2026 kapanışında 16–20 Mayıs 2028 tarihini duyurdu." },
      { q: "Son SAHA EXPO nerede yapıldı?", a: "5–9 Mayıs 2026'da İstanbul Fuar Merkezi'nde. 2028 mekânı duyurulacak." },
      { q: "SAHA 2026 ne kadar büyüktü?", a: "150 binden fazla ziyaretçi, 75'ten fazla ülkenin heyeti ve yaklaşık 8 milyar dolarlık ihracat sözleşmesi." },
      { q: "SAHA EXPO ile IDEF farkı ne?", a: "SAHA EXPO çift yıllarda, IDEF tek yıllarda yapılır; organizatörleri farklıdır. SAHA havacılık ve uzay tarafında daha güçlüdür." },
      { q: "SAHA EXPO devlet desteğinden yararlanır mı?", a: "2026 edisyonu yurt içi prestijli fuar listesindeydi (m² başına 5.508 TL, başvuru mercii OAİB)." },
    ],
    related: ["idef", "farnborough-airshow", "paris-air-show", "idex"],
    sources: [
      { label: "SAHA EXPO: fuar bilgisi", url: "https://sahaexpo.com/en/exhibition-information/" },
      { label: "Anadolu Ajansı: SAHA 2026 sona erdi, 2028 tarihi", url: "https://www.aa.com.tr/tr/ekonomi/saha-2026-uluslararasi-savunma-havacilik-ve-uzay-sanayi-fuari-sona-erdi/3932527" },
      { label: "CNN Türk: SAHA 2026 rekor katılım", url: "https://www.cnnturk.com/turkiye/saha-2026-fuari-sona-erdi-rekor-katilim-2425620" },
    ],
  },
  {
    slug: "adex",
    name: "ADEX",
    aka: ["ADEX Bakü", "Azerbaijan International Defence Exhibition"],
    sector: "savunma",
    calendarSector: "Savunma, Silah ve Güvenlik",
    title: "ADEX 2028 Bakü: Azerbaycan Savunma Fuarı Rehberi",
    description:
      "ADEX 2028, 4–6 Ekim'de Baku Expo Center'da. 2026'da 270'i aşkın firma ve 39 ülkeden 59 heyet; Türk firmalarının yeri, vize ve destek bilgisi.",
    h1: "ADEX 2028: Azerbaycan Uluslararası Savunma Fuarı",
    answer:
      "ADEX, Bakü'de iki yılda bir yapılan uluslararası savunma fuarıdır. 7. edisyon 4–6 Ekim 2028'de Baku Expo Center'da düzenlenecek. 2026'daki 6. edisyonda 270'i aşkın firma, 14 ülke pavyonu ve 39 ülkeden 59 resmî heyet yer aldı; Türk firmaları en kalabalık gruplar arasındaydı.",
    next: { start: "2028-10-04", end: "2028-10-06", label: "4–6 Ekim 2028", status: "kesin", venue: "Baku Expo Center", city: "Bakü", country: "Azerbaycan", countryCode: "AZ" },
    facts: [
      ["Sıklık", "İki yılda bir (çift yıllar)"],
      ["Organizatör", "Caspian Event Organisers; Azerbaycan Savunma Sanayii Bakanlığı desteğiyle"],
      ["Son edisyon", "6. ADEX: 30 Eylül–2 Ekim 2026"],
      ["Eş zamanlı", "Securex Caspian (güvenlik ve kurtarma)"],
    ],
    website: "https://adex.az/en",
    scale: {
      title: "ADEX 2026",
      items: [
        "270–280 firma ve kuruluş (ülke sayısı kaynağa göre 30–53)",
        "14 ülke pavyonu; 39 ülkeden 59 yabancı resmî heyet",
        "Tarihinin en büyük edisyonu; bir analize göre en kalabalık katılımcı grubu Türk firmaları",
      ],
    },
    intro: [
      "ADEX, Azerbaycan ve bölge ülkelerinin savunma kurumlarını savunma ve güvenlik firmalarıyla buluşturur. Türkiye ile Azerbaycan arasındaki yakın savunma iş birliği, Türk firmalarına bu fuarda güçlü bir konum sağlar.",
      "Kafkasya ve Orta Asya bağlantıları arayan Türk şirketleri için temaslar yerel tedarik, kurumsal iş birliği ve ana yüklenici görüşmeleri etrafında şekillenir.",
    ],
    products: [
      "Kara sistemleri ve zırhlı araçlar",
      "İnsansız hava araçları ve mühimmat",
      "Savunma elektroniği ve haberleşme",
      "Güvenlik ve sınır koruma (Securex Caspian)",
      "Simülasyon, eğitim, bakım ve hizmet",
    ],
    audience:
      "Azerbaycan Savunma Bakanlığı ve güvenlik kurumları ile Orta Asya, Kafkasya ve bölge ülkelerinden resmî heyetler gelir.",
    exhibit:
      "Başvuruda fuar ve ürün kategorisiyle birlikte gerekli toplantı alanını tarif edin. Kurumsal heyetler için Türkçe ve İngilizce kısa yetkinlik dosyası, gerektiğinde Azerbaycanca özet hazırlayın. Yurt dışına götürülecek sergi malzemeleri için onay ve taşıma takvimini fuar kılavuzuna göre netleştirin.",
    visit:
      "Resmî kayıt ve giriş belgesi sürecini seyahat öncesinde tamamlayın. Yerel iş ortağı toplantılarında temsil, servis ve satış sonrası rol dağılımını yazılı görüşme notuna alın.",
    turkey:
      "ADEX 2026, Bakanlık'ın 2026 bireysel katılım listesindeydi. 2028 listesi henüz yayımlanmadı.",
    support: {
      kind: "yurtdisi",
      rows: [{ list: "2026 bireysel", edition: "ADEX 2026 (Azerbaijan Defence Exhibition), 30.09–02.10.2026", base: "28.032", target: "30.035", micro: "30.035" }],
    },
    practical: [
      ["Vize", "Türk vatandaşları Azerbaycan'a kısa süreli seyahatlerde vizesiz girebilir; güncel kalış süresini Dışişleri Bakanlığı'ndan kontrol edin."],
      ["Ulaşım", "Haydar Aliyev Uluslararası Havalimanı Baku Expo Center'a yaklaşık 15 dakika; İstanbul'dan günde çok sayıda direkt uçuş var."],
      ACCREDITATION,
    ],
    notice: ["Cezayir'deki ADEX International Dental Expo farklı bir fuardır."],
    faqs: [
      { q: "ADEX 2028 ne zaman?", a: "4–6 Ekim 2028'de Baku Expo Center'da." },
      { q: "ADEX kaç yılda bir yapılır?", a: "İki yılda bir, çift yıllarda." },
      { q: "ADEX ne kadar büyük?", a: "2026'da 270–280 firma, 14 ülke pavyonu ve 39 ülkeden 59 resmî heyet." },
      { q: "ADEX ve Securex Caspian nasıl ayrılır?", a: "ADEX savunma sanayii fuarıdır; Securex Caspian güvenlik ve kurtarma alanlarına yönelen ayrı bir etkinliktir. 2026'da aynı merkezde yapıldılar." },
      { q: "Devlet desteğinden yararlanır mı?", a: "2026 edisyonu bireysel katılım listesindeydi (m² başına 28.032 TL)." },
    ],
    related: ["idef", "idex", "saha-expo"],
    guides: ["azerbaycan-baku-fuar-katilimi"],
    sources: [
      { label: "ADEX: 2028 tarih ve mekân", url: "https://adex.az/en" },
      { label: "ADEX 2026: 5. pavyon rekoru", url: "https://adex.az/en/news/adex-sets-a-new-record-with-the-first-time-opening-of-pavilion-5-at-the-baku-expo-center-20740" },
      { label: "Trend: ADEX 2026 yabancı katılım", url: "https://www.trend.az/azerbaijan/society/4230131.html" },
    ],
  },
  {
    slug: "eurosatory",
    name: "Eurosatory",
    aka: ["Eurosatory Paris"],
    sector: "savunma",
    calendarSector: "Savunma, Silah ve Güvenlik",
    title: "Eurosatory 2028 Paris: Savunma Fuarı Tarihi ve Katılım",
    description:
      "Eurosatory 2028, 19–23 Haziran'da Paris Nord Villepinte'de. 2026'da 67 ülkeden 2.633 katılımcı ve 440 resmî heyet; akreditasyon ve destek bilgisi.",
    h1: "Eurosatory 2028: Paris Savunma ve Güvenlik Fuarı",
    answer:
      "Eurosatory, Paris'te iki yılda bir yapılan dünyanın en büyük kara ve hava-kara savunma ve güvenlik fuarıdır. Sonraki edisyon 19–23 Haziran 2028'de Paris Nord Villepinte'de. 2026'da 67 ülkeden 2.633 firma, yaklaşık 60 bin profesyonel ziyaretçi ve 440 resmî heyet bir araya geldi.",
    next: { start: "2028-06-19", end: "2028-06-23", label: "19–23 Haziran 2028", status: "kesin", venue: "Paris Nord Villepinte", city: "Paris", country: "Fransa", countryCode: "FR" },
    facts: [
      ["Sıklık", "İki yılda bir (çift yıllar); 2027'de yapılmaz"],
      ["Organizatör", "COGES Events (GICAT)"],
      ["Son edisyon", "15–19 Haziran 2026"],
      ["Ziyaret", "Yalnızca akredite profesyoneller"],
    ],
    website: "https://www.eurosatory.com",
    scale: {
      title: "Eurosatory 2026 (COGES bilanço bülteni)",
      items: ["67 ülkeden 2.633 katılımcı", "59.972 profesyonel ziyaretçi", "440 resmî heyet"],
    },
    intro: [
      "Eurosatory, Avrupa ve dünyadan askerî heyetleri, savunma tedarik kurumlarını ve iç güvenlik kurumlarını kara sistemleri, mühimmat, elektronik ve güvenlik ekipmanı üreticileriyle buluşturur. Canlı araç ve insansız sistem gösterileri fuarın ayırt edici yanlarındandır.",
      "Avrupa'nın savunma harcamalarını artırdığı bir dönemde Türk savunma firmaları için Avrupa ve Afrika pazarlarına açılan önemli bir kapıdır.",
    ],
    products: [
      "Kara araçları ve zırhlı sistemler, topçu ve mühimmat",
      "Hava savunma, insansız kara ve hava sistemleri",
      "Muharip ve piyade ekipmanı",
      "C4ISR, haberleşme ve savunma elektroniği",
      "İç güvenlik, sivil koruma ve kriz yönetimi, lojistik",
    ],
    audience:
      "Resmî askerî heyetler, savunma tedarik kurumları, ana yükleniciler ve iç güvenlik kurumları gelir. Test, bakım, lojistik ve endüstriyel tedarik firmaları da ilgili ürün sektörü ve ülke pavyonları üzerinden temas kurar.",
    exhibit:
      "COGES Events'in 2028 katılımcı kanalına başvurun. Önceki edisyonun planı benzer profil ve ölçeklerin nerede kümelendiğini görmek için faydalıdır. Toplantı kapasitesi, giriş kuralları ve yalnızca açık tanıtıma uygun sergi içeriği üzerinden stant uygulamasını planlayın.",
    visit:
      "Kamu heyetleri, ticari kuruluşlar ve tedarik ortakları için farklı randevu amaçları belirleyin. Profesyonel rozet ve program kaydını önceden tamamlayın; salonlar arası geçişlere süre bırakın.",
    turkey:
      "Eurosatory 2026, Bakanlık'ın 2026 bireysel katılım listesindeydi. 2028 listesi henüz yayımlanmadı.",
    support: {
      kind: "yurtdisi",
      rows: [{ list: "2026 bireysel", edition: "EUROSATORY, 15–19.06.2026", base: "28.410", target: "30.439", micro: "30.439" }],
    },
    practical: [
      ["Vize", "Türk vatandaşları Fransa için Schengen vizesi alır."],
      ["Ulaşım", "Paris Nord Villepinte, Charles de Gaulle Havalimanı'na çok yakın (RER B ile 1–2 durak)."],
      ACCREDITATION,
    ],
    faqs: [
      { q: "Eurosatory 2028 ne zaman?", a: "19–23 Haziran 2028'de Paris Nord Villepinte'de." },
      { q: "Eurosatory 2027'de yapılıyor mu?", a: "Hayır, Eurosatory çift yıllarda yapılır." },
      { q: "Eurosatory ne kadar büyük?", a: "2026'da 67 ülkeden 2.633 katılımcı, yaklaşık 60 bin profesyonel ziyaretçi ve 440 resmî heyet." },
      { q: "Eurosatory ve Paris Air Show aynı fuar mı?", a: "Hayır. Eurosatory kara savunma ve güvenliğe odaklanır; Paris Air Show sivil havacılık ve uzayı da kapsayan farklı bir organizasyondur." },
      { q: "Devlet desteğinden yararlanır mı?", a: "2026 edisyonu bireysel katılım listesindeydi (m² başına 28.410 TL)." },
    ],
    related: ["dsei", "idex", "paris-air-show", "idef"],
    guides: ["fransa-paris-fuar-katilimi"],
    sources: [
      { label: "GICAT: 2028 tarih ve organizasyon takvimi", url: "https://gicat.com/salons/" },
      { label: "Paris Ticaret Odası: Eurosatory 2028 mekân kaydı", url: "https://www.cci-paris-idf.fr/evenements-salons/salons-foires-paris-ile-de-france/eurosatory" },
      { label: "COGES: Eurosatory 2026 bilanço bülteni", url: "https://coges.cdn.mediactive-network.net/wp-content/uploads/2026/07/CP_Bilan_Eurosatory_2026_Juillet.pdf" },
    ],
  },
  {
    slug: "dsei",
    name: "DSEI UK",
    aka: ["DSEI", "DSEI Londra", "Defence and Security Equipment International"],
    sector: "savunma",
    calendarSector: "Savunma, Silah ve Güvenlik",
    title: "DSEI UK 2027 Londra: Tarih, Katılım ve Destek",
    description:
      "DSEI UK 2027, 7–10 Eylül'de ExCeL London'da. 2025 rakamları, 2027 doğrudan alanın dolması, İngiltere vizesi, DSEI Germany farkı ve destek bilgisi.",
    h1: "DSEI UK 2027: Londra Savunma ve Güvenlik Fuarı",
    answer:
      "DSEI UK, Londra'da iki yılda bir yapılan dünyanın en büyük savunma ve güvenlik fuarlarından biridir. 2027 edisyonu 7–10 Eylül 2027'de ExCeL London'da düzenlenecek. 2025'te 90'dan fazla ülkeden 1.600'ü aşkın firma katıldı. Organizatöre göre 2027'de doğrudan stant alanı doldu; yeni katılımcılar uluslararası temsilci ağı üzerinden yer alabiliyor.",
    next: { start: "2027-09-07", end: "2027-09-10", label: "7–10 Eylül 2027", status: "kesin", venue: "ExCeL London, Royal Victoria Dock", city: "Londra", country: "İngiltere", countryCode: "GB" },
    facts: [
      ["Sıklık", "İki yılda bir (tek yıllar)"],
      ["Organizatör", "Clarion Defence and Security (Clarion Events)"],
      ["Son edisyon", "DSEI UK 2025: 9–12 Eylül 2025"],
      ["2027 alan durumu", "Organizatöre göre doğrudan alan doldu; uluslararası temsilciler üzerinden katılım"],
    ],
    website: "https://www.dsei.co.uk",
    scale: {
      title: "DSEI UK 2025 (organizatör sitesi)",
      items: ["1.600'den fazla katılımcı; katılımcıların %61'i uluslararası", "45.000'den fazla katılımcı ve ziyaretçi", "90'dan fazla ülke"],
    },
    intro: [
      "DSEI, kara, deniz, hava ve siber savunmanın tüm alanlarını kapsar ve İngiltere hükümetinin davet ettiği resmî heyetleri ağırlar. Rıhtımda deniz platformu ve insansız su üstü aracı gösterileri fuarın ayırt edici yanlarındandır.",
      "NATO ve İngiltere pazarına açılmak isteyen Türk savunma firmaları için önemli bir fuardır. İngiltere vizesi ve güvenlik kaydı nedeniyle hazırlık erken başlamalıdır. Organizatör 2027 katılımcı listesini 2027'de duyuracak.",
    ],
    products: [
      "Kara, deniz ve hava platformları",
      "Silah sistemleri ve mühimmat, insansız sistemler",
      "C4ISR, savunma elektroniği, siber güvenlik ve uzay",
      "Lojistik, destek, eğitim ve simülasyon",
      "Güvenlik ve sınır koruma",
    ],
    audience:
      "İngiltere ve NATO ülkelerinin savunma bakanlıkları, davetli resmî heyetler, ana yükleniciler ve tedarik zinciri gelir. Ziyaret yalnızca kayıtlı ve onaylı profesyonellere açıktır.",
    exhibit:
      "Görüşme alanı ihtiyacını tahmini günlük randevu sayısıyla hesaplayın. Kısa yetkinlik profili, İngilizce iletişim bilgileri ve paylaşılabilir kalite belgeleri hazırlayın. 2027 için doğrudan alan dolduğundan uluslararası temsilci ve ülke pavyonu seçeneklerini erken değerlendirin.",
    visit:
      "Önceki katılımcı ve program verisini hedef listesi oluşturmak için kullanın. Seyahat öncesi güncel profesyonel rozet ve erişim koşullarına bakın.",
    turkey:
      "DSEI UK 2025, Bakanlık'ın 2025 bireysel katılım listesindeydi. 2027 edisyonu henüz listede yok.",
    support: {
      kind: "yurtdisi",
      rows: [
        { list: "2025 bireysel", edition: "DSEI UK 2025, 09–12.09.2025", base: "36.180", target: "38.764", micro: "38.764" },
        { list: "2027 milli (ayrı fuar)", edition: "DSEI GERMANY 2027 (Hannover), 09–12.03.2027", base: "40.666", target: "43.571", micro: "43.571", org: "İMMİB / İMMİB" },
      ],
    },
    practical: [
      UK_VISA,
      ["Ulaşım", "ExCeL London, London City Havalimanı'na çok yakın; Heathrow'dan Elizabeth Line ile Custom House istasyonuna doğrudan ulaşılır."],
      ["Konaklama", "Docklands ve Royal Victoria Dock otelleri fuara yürüme mesafesinde; fuar haftasında hızla dolar."],
    ],
    notice: ["DSEI Germany (Hannover, 9–12 Mart 2027) ve DSEI Japan aynı organizatörün ayrı fuarlarıdır."],
    faqs: [
      { q: "DSEI UK 2027 ne zaman ve nerede?", a: "7–10 Eylül 2027'de ExCeL London'da." },
      { q: "DSEI kaç yılda bir yapılır?", a: "İki yılda bir, tek yıllarda." },
      { q: "DSEI 2027'de stant almak mümkün mü?", a: "Organizatöre göre doğrudan alan doldu; yeni firmalar uluslararası temsilci ağı üzerinden yer alabiliyor." },
      { q: "DSEI Germany nedir?", a: "Aynı organizatörün Hannover'de düzenlediği ayrı bir fuar; 2027'de 9–12 Mart'ta yapılacak ve Bakanlık milli katılım listesinde." },
      { q: "Devlet desteğinden yararlanır mı?", a: "DSEI UK 2025 bireysel katılım listesindeydi (m² başına 36.180 TL). 2027 edisyonu henüz listede değil." },
    ],
    related: ["eurosatory", "idex", "idef", "farnborough-airshow"],
    sources: [
      { label: "DSEI UK resmî sitesi", url: "https://www.dsei.co.uk/" },
      { label: "DSEI: 2027 tarih ve yer bilgisi", url: "https://dsei25.freshdesk.com/support/solutions/articles/79000146178-dsei-uk-when-and-where-dsei-2027-will-take-place-" },
      { label: "DSEI 2025 sonuç raporu", url: "https://www.dsei.co.uk/about/2025-post-event-report" },
    ],
  },
  {
    slug: "paris-air-show",
    name: "Paris Air Show",
    aka: ["Le Bourget", "Salon du Bourget", "SIAE"],
    sector: "savunma",
    calendarSector: "Savunma, Silah ve Güvenlik",
    title: "Paris Air Show 2027 Le Bourget: Tarih, Bilet ve Katılım",
    description:
      "Paris Air Show 2027, 14–20 Haziran'da Paris–Le Bourget'de. 2025'te 48 ülkeden 2.400 katılımcı ve 305 bin ziyaretçi; profesyonel ve halka açık günler, destek.",
    h1: "Paris Air Show 2027: Paris–Le Bourget Havacılık ve Uzay Fuarı",
    answer:
      "Paris Air Show, dünyanın en büyük ve en eski havacılık ve uzay fuarıdır ve iki yılda bir Paris–Le Bourget'de yapılır. Sonraki edisyon 14–20 Haziran 2027'de. Organizatör SIAE, 2025 için 48 ülkeden yaklaşık 2.400 katılımcı ve toplam 305 bin ziyaretçi bildirdi.",
    next: { start: "2027-06-14", end: "2027-06-20", label: "14–20 Haziran 2027", status: "kesin", venue: "Paris–Le Bourget", city: "Paris", country: "Fransa", countryCode: "FR" },
    facts: [
      ["Sıklık", "İki yılda bir (tek yıllar); çift yıllarda Farnborough"],
      ["Organizatör", "SIAE (GIFAS grubu)"],
      ["Son edisyon", "55. edisyon: 16–22 Haziran 2025"],
      ["Ziyaret", "İlk günler profesyonel, son günler halka açık"],
    ],
    website: "https://www.siae.fr/en/",
    scale: {
      title: "Paris Air Show 2025 (SIAE)",
      items: [
        "48 ülkeden yaklaşık 2.400 katılımcı; %46'sı Fransız",
        "Yaklaşık 141.000 profesyonel ve 164.200 halk ziyaretçisi (toplam ~305.000)",
        "Siparişlerde Airbus öne çıktı; toplam taahhütler 2023'ün altında kaldı",
      ],
    },
    intro: [
      "Paris Air Show, havayollarının büyük uçak siparişlerini açıkladığı, uçak ve motor üreticileri ile tedarik zincirinin buluştuğu bir fuardır. Sergi, uçuş gösterileri ve kurumsal görüşmeler aynı hafta içinde yapılır.",
      "Yapısal parça, kompozit, hassas işleme ve MRO alanında çalışan Türk firmalar için Avrupa havacılık tedarik zincirine girmenin önemli yollarından biridir. AS9100 sertifikası tedarik zinciri görüşmelerinde temel şarttır.",
    ],
    products: [
      "Ticari uçaklar ve helikopterler, savunma uçakları",
      "Motorlar ve itki sistemleri, aviyonik",
      "Yapısal parçalar, kompozitler ve kabin iç donanımı",
      "MRO, havalimanı ekipmanı",
      "İnsansız hava araçları, uzay ve uydu, sürdürülebilir havacılık",
    ],
    audience:
      "Havayolları, uçak ve motor üreticileri, Tier-1/2/3 tedarikçiler, savunma kurumları, uzay ajansları ve araştırma kurumları gelir.",
    exhibit:
      "Sergi, dış alan veya chalet ihtiyacını organizatörden ayrı öğrenin. Fiziksel parça, video ve toplantı alanının aynı müşteri hedefinde birleşmesini sağlayın. Paylaşılabilir kalite kapsamı ve üretim kapasitesi için kısa bir İngilizce dosya hazırlayın; KOBİ'ler için ülke ve bölge pavyonları daha uygun maliyetlidir.",
    visit:
      "Ticari görüşmeler için profesyonel günleri hedefleyin; halka açık günler gösterileri izlemek için farklı bir deneyim sunar. Bilet almadan önce hedeflediğiniz günün erişim kategorisini resmî sayfadan kontrol edin.",
    turkey:
      "Paris Air Show 2025, Bakanlık'ın 2025 bireysel katılım listesindeydi. 2027 edisyonu henüz listede yok.",
    support: {
      kind: "yurtdisi",
      rows: [{ list: "2025 bireysel", edition: "PARIS AIRSHOW 2025, 16–22.06.2025", base: "15.804", target: "16.933", micro: "16.933" }],
    },
    practical: [
      ["Vize", "Türk vatandaşları Fransa için Schengen vizesi alır."],
      ["Ulaşım", "Le Bourget, Paris'in kuzeyinde ve CDG Havalimanı'na yakın; RER B ve fuar servisleri. Halka açık günlerde trafik çok yoğundur."],
      ["Konaklama", "Fuar haftasında Paris ve havalimanı çevresi otelleri çok pahalanır; aylar önce rezervasyon gerekir."],
    ],
    faqs: [
      { q: "Paris Air Show 2027 ne zaman?", a: "14–20 Haziran 2027'de Paris–Le Bourget'de." },
      { q: "Paris Air Show kaç yılda bir yapılır?", a: "İki yılda bir, tek yıllarda. Çift yıllarda İngiltere'de Farnborough Airshow yapılır." },
      { q: "Fuar ne kadar büyük?", a: "2025'te 48 ülkeden yaklaşık 2.400 katılımcı ve toplam yaklaşık 305 bin ziyaretçi." },
      { q: "Halka açık bilet ile profesyonel kayıt aynı mı?", a: "Hayır, organizatör iş ziyareti ve halka açık ziyaret için ayrı erişim koşulları yayımlıyor." },
      { q: "Devlet desteğinden yararlanır mı?", a: "2025 edisyonu bireysel katılım listesindeydi (m² başına 15.804 TL). 2027 edisyonu henüz listede değil." },
    ],
    related: ["farnborough-airshow", "saha-expo", "eurosatory"],
    guides: ["fransa-paris-fuar-katilimi"],
    sources: [
      { label: "SIAE: fuar, kapsam ve 2025 rakamları", url: "https://www.siae.fr/en/the-show/" },
      { label: "SIAE: profesyonel ziyaret", url: "https://www.siae.fr/en/visiteur-professionnel/" },
      { label: "SIAE: 2025 rapor bülteni", url: "https://www.siae.fr/wp-content/uploads/2025/06/2025-06-23-PR-International-Paris-Air-Show-2025-Report.pdf" },
    ],
  },
  {
    slug: "farnborough-airshow",
    name: "Farnborough Airshow",
    aka: ["Farnborough International Airshow", "FIA"],
    sector: "savunma",
    calendarSector: "Savunma, Silah ve Güvenlik",
    title: "Farnborough Airshow 2028: Tarih, 2026 Sonuçları ve Katılım",
    description:
      "Farnborough International Airshow 2028, 17–21 Temmuz'da. 2026'da 141.580 ziyaretçi ve 84,7 milyar dolarlık anlaşma; stant ve chalet, İngiltere vizesi, destek.",
    h1: "Farnborough International Airshow 2028",
    answer:
      "Farnborough International Airshow, İngiltere'de iki yılda bir yapılan dünyanın en büyük havacılık ve savunma fuarlarından biridir. Sonraki edisyon 17–21 Temmuz 2028'de Farnborough International Exhibition & Conference Centre'da. 2026'da 136 ülkeden 141.580 ziyaretçi ağırlandı ve 84,7 milyar dolarlık anlaşma açıklandı.",
    next: { start: "2028-07-17", end: "2028-07-21", label: "17–21 Temmuz 2028", status: "kesin", venue: "Farnborough International Exhibition & Conference Centre", city: "Farnborough", country: "İngiltere", countryCode: "GB" },
    facts: [
      ["Sıklık", "İki yılda bir (çift yıllar); tek yıllarda Paris Air Show"],
      ["Organizatör", "Farnborough International Limited"],
      ["Son edisyon", "FIA 2026: 20–24 Temmuz 2026"],
      ["2028 alan durumu", "Organizatöre göre alanın büyük bölümü satıldı veya rezerve edildi"],
    ],
    website: "https://www.farnboroughairshow.com",
    scale: {
      title: "FIA 2026 (organizatör)",
      items: [
        "136 ülkeden 141.580 profesyonel ve halk ziyaretçisi; önceki edisyona göre %41 artış",
        "84,7 milyar dolar (62,9 milyar sterlin) anlaşma",
        "353 kesin ticari uçak siparişi ve 904 kesin motor siparişi",
      ],
    },
    intro: [
      "Farnborough, Paris Air Show ile dönüşümlü yapılan büyük havacılık fuarıdır. Havayolları, uçak ve motor üreticileri, uzay ve uydu ekipleri ile tedarik zincirini bir araya getirir.",
      "Havacılık yapısal parça, kompozit ve MRO alanındaki Türk firmalar için İngiliz ve küresel tedarik zincirine açılma fırsatıdır. 2028 için alanın büyük bölümü şimdiden ayrıldığından stant ve chalet olanaklarını erken sorgulayın.",
    ],
    products: [
      "Ticari ve askerî uçaklar, helikopterler",
      "Motorlar, aviyonik ve sistemler",
      "Yapısal parçalar, ileri üretim teknolojileri, MRO",
      "Uzay ve uydu, insansız sistemler",
      "Sürdürülebilir havacılık, havalimanı ve yer hizmetleri",
    ],
    audience:
      "Havayolları, uçak ve motor üreticileri, savunma kurumları, havacılık alt yüklenicileri ve konsorsiyum ortağı arayan firmalar gelir.",
    exhibit:
      "Stant ile chalet olanaklarını ayrı sorgulayın. Havacılık parçası sergileyecekseniz hacim, taşıma ve ambalaj planını tasarımla birlikte yürüterek toplantı alanını koruyun. AS9100 sertifikası ve kalite dosyası tedarik zinciri görüşmelerinin temelidir.",
    visit:
      "Üretici ve alt yüklenici randevularını ticari günlerde yoğunlaştırın. Bilet türüne göre erişim farkını kontrol edin; alan geçişleri ve gösteri saatleri için takvime boşluk bırakın.",
    turkey:
      "FIA 2026, Bakanlık'ın 2026 bireysel katılım listesindeydi. 2028 listesi henüz yayımlanmadı.",
    support: {
      kind: "yurtdisi",
      rows: [{ list: "2026 bireysel", edition: "FARNBOROUGH INTERNATIONAL AIRSHOW 2026 (FIA 2026), 20–24.07.2026", base: "18.365", target: "19.677", micro: "19.677" }],
    },
    practical: [
      UK_VISA,
      ["Ulaşım", "Farnborough, Londra'nın yaklaşık 55 km güneybatısında; Heathrow yaklaşık 45 dakika. Fuar haftasında trafik çok yoğundur; tren ve servisler önerilir."],
      ["Konaklama", "Farnborough çevresindeki oteller (Guildford, Basingstoke, Reading) hızla dolar; Londra'dan günlük gidiş-geliş de yaygındır."],
    ],
    notice: ["Bakanlık listesindeki “The Foot & Ankle Show Farnborough” farklı bir etkinliktir."],
    faqs: [
      { q: "Farnborough Airshow 2028 ne zaman?", a: "17–21 Temmuz 2028'de." },
      { q: "Farnborough Airshow 2027'de düzenleniyor mu?", a: "Hayır, fuar çift yıllarda yapılır; 2027'de Paris Air Show var." },
      { q: "Farnborough 2026 ne kadar büyüktü?", a: "136 ülkeden 141.580 ziyaretçi; 84,7 milyar dolarlık anlaşma, 353 kesin uçak ve 904 kesin motor siparişi." },
      { q: "Devlet desteğinden yararlanır mı?", a: "2026 edisyonu bireysel katılım listesindeydi (m² başına 18.365 TL)." },
      { q: "İngiltere için vize gerekir mi?", a: "Evet, Türk vatandaşları İngiltere vizesi almalıdır." },
    ],
    related: ["paris-air-show", "saha-expo", "dsei"],
    sources: [
      { label: "Farnborough: 2028 tarih ve SSS", url: "https://farnboroughairshow.com/visit/faqs/" },
      { label: "Farnborough 2026 sonuç açıklaması", url: "https://www.farnboroughairshow.com/resources/news-blogs/blog-list/farnborough-international-airshow-2026-delivers-a-landmark-week-for-global-aerospace/" },
      { label: "ADS: 2026 anlaşmaları", url: "https://www.adsgroup.org.uk/knowledge/63-billion-in-aircraft-deals/" },
    ],
  },
  {
    slug: "idex",
    name: "IDEX",
    aka: ["IDEX Abu Dabi", "IDEX ve NAVDEX", "International Defence Exhibition"],
    sector: "savunma",
    calendarSector: "Savunma, Silah ve Güvenlik",
    title: "IDEX 2027 Abu Dabi: Tarih, NAVDEX ve Katılım",
    description:
      "IDEX 2027, 25–29 Ocak'ta Abu Dabi ADNEC'te NAVDEX ile birlikte. 2025'te 65 ülkeden 1.565 katılımcı ve 206 bin ziyaretçi; vize, akreditasyon ve destek.",
    h1: "IDEX 2027: Abu Dabi Uluslararası Savunma Fuarı",
    answer:
      "IDEX, Abu Dabi'de iki yılda bir NAVDEX ile birlikte yapılan, Ortadoğu'nun en büyük savunma fuarıdır. 18. edisyon 25–29 Ocak 2027'de ADNEC Centre Abu Dhabi'de düzenlenecek. 2025'te 65 ülkeden 1.565 firma ve 206 binden fazla ziyaretçi katıldı; yaklaşık 6,85 milyar dolarlık anlaşma açıklandı.",
    next: { start: "2027-01-25", end: "2027-01-29", label: "25–29 Ocak 2027", status: "kesin", venue: "ADNEC Centre Abu Dhabi", city: "Abu Dabi", country: "BAE", countryCode: "AE" },
    facts: [
      ["Sıklık", "İki yılda bir (tek yıllar)"],
      ["Organizatör", "ADNEC Group; BAE Savunma Bakanlığı ve Tawazun Konseyi iş birliğiyle"],
      ["Son edisyon", "IDEX ve NAVDEX 2025: 17–21 Şubat 2025"],
      ["Eş zamanlı", "NAVDEX (deniz savunması) ve International Defence Conference"],
    ],
    website: "https://www.idexuae.ae/en",
    scale: {
      title: "IDEX ve NAVDEX 2025",
      items: [
        "65 ülkeden 1.565 katılımcı (rekor); 731'i ilk kez",
        "206.073 ziyaretçi (önceki edisyona göre %55,5 artış)",
        "181.501 m² sergi alanı",
        "Tawazun Konseyi'ne göre 55 anlaşma, toplam 25,15 milyar dirhem (yaklaşık 6,85 milyar dolar)",
      ],
    },
    intro: [
      "IDEX, Körfez, Ortadoğu, Afrika ve Asya'dan askerî heyetleri savunma firmalarıyla buluşturur. NAVDEX tarafında gemiler rıhtımda sergilenir.",
      "Kara ve deniz sistemleri, insansız araçlar ve savunma elektroniği üreten Türk firmalar için Körfez pazarının ana fuarıdır. Fuar haftasında Abu Dabi'de konaklama çok erken dolduğu için planlama erken başlamalıdır.",
    ],
    products: [
      "Kara sistemleri ve zırhlı araçlar",
      "Hava savunma, füze ve mühimmat",
      "İnsansız sistemler, savunma elektroniği ve C4ISR, siber",
      "Deniz platformları ve deniz sistemleri (NAVDEX)",
      "Simülasyon, eğitim ve lojistik",
    ],
    audience:
      "Üreticiler, sistem şirketleri, bileşen ve hizmet tedarikçileri, kamu temsilcileri ve profesyonel heyetler katılır. Stant hedefi; öncelikli kurumlar, entegratörler ve bölgesel iş ortaklarıyla planlı görüşmelerle somutlaştırılabilir.",
    exhibit:
      "IDEX ve NAVDEX alanlarından hangisinin kurumsal odağınıza uygun olduğunu seçin. İngilizce kurumsal tanıtım, gerekiyorsa Arapça kısa özet ve yayıma açık referans dosyası hazırlayın. Salon erişimi, numune taşıma, delegasyon karşılaması ve toplantı takvimini önceden eşleştirin.",
    visit:
      "Sergi, denizcilik programı ve konferans erişimini kayıt ekranında ayrı kontrol edin. Abu Dabi'deki transfer saatlerini randevuların ve giriş kontrollerinin etrafında planlayın.",
    turkey:
      "IDEX 2025, Bakanlık'ın 2025 bireysel katılım listesindeydi. 2027 edisyonu henüz 2027 listelerinde yok.",
    support: {
      kind: "yurtdisi",
      rows: [{ list: "2025 bireysel", edition: "IDEX 2025, 17–21.02.2025", base: "20.338", target: "21.791", micro: "21.791" }],
    },
    practical: [
      ["Vize", "Umuma mahsus pasaportla BAE'ye gitmeden önce e-vize alınmalıdır; kapıda vize uygulanmıyor."],
      ["Ulaşım", "Zayed Uluslararası Havalimanı (AUH) ADNEC'e yaklaşık 25–30 dakika; Dubai'den karayoluyla 1–1,5 saat."],
      ACCREDITATION,
    ],
    notice: [
      "İstanbul'daki IDEX İstanbul bir diş hekimliği (dental) fuarıdır; bu sayfa Abu Dabi'deki savunma fuarını kapsar.",
      "IDEX Egypt de farklı bir fuardır. Bazı takvimlerde IDEX 2027 için Mart veya Nisan tarihleri görünüyor; resmî site 25–29 Ocak 2027 diyor.",
    ],
    faqs: [
      { q: "IDEX 2027 ne zaman?", a: "25–29 Ocak 2027'de ADNEC Centre Abu Dhabi'de." },
      { q: "IDEX kaç yılda bir yapılır?", a: "İki yılda bir, tek yıllarda." },
      { q: "IDEX ne kadar büyük?", a: "2025'te 65 ülkeden 1.565 katılımcı, 206 binden fazla ziyaretçi ve yaklaşık 6,85 milyar dolarlık anlaşma." },
      { q: "NAVDEX nedir?", a: "IDEX ile aynı anda yapılan deniz savunması ve denizcilik güvenliği fuarı." },
      { q: "Devlet desteğinden yararlanır mı?", a: "IDEX 2025 bireysel katılım listesindeydi (m² başına 20.338 TL). 2027 edisyonu henüz listede değil." },
    ],
    related: ["idef", "adipec", "dsei", "eurosatory"],
    guides: ["dubai-bae-fuar-katilimi"],
    sources: [
      { label: "IDEX 2027 resmî sitesi", url: "https://www.idexuae.ae/en" },
      { label: "Abu Dabi Medya Ofisi: IDEX ve NAVDEX 2025 ziyaretçi rekoru", url: "https://www.mediaoffice.abudhabi/en/security/idex-and-navdex-2025-witness-record-breaking-visitor-numbers/" },
      { label: "WAM: IDEX ve NAVDEX 2025 anlaşmaları", url: "https://www.wam.ae/en/article/bibbrol-idex-and-navdex-2025-conclude-with-total-aed2515" },
    ],
  },
];
