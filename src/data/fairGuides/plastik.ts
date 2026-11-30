import type { FairGuide } from "./types";

const SCHENGEN_DE: [string, string] = ["Vize", "Türk vatandaşları Almanya için Schengen vizesi alır. Başvuru en erken 6 ay önce yapılabilir; fuar dönemlerinde randevu yoğun olduğu için 3–6 ay önceden planlayın."];
const UAE_VISA: [string, string] = ["Vize", "Umuma mahsus pasaportla BAE'ye gitmeden önce e-vize alınmalıdır; kapıda vize uygulanmıyor. 2026 harcı tek giriş için 225, çok giriş için 700 BAE dirhemi (Dubai Başkonsolosluğu)."];

export const plastikGuides: FairGuide[] = [
  {
    slug: "npe",
    name: "NPE",
    aka: ["NPE: The Plastics Show", "NPE2027", "NPE Orlando"],
    sector: "plastik",
    calendarSector: "Plastik ve Teknolojisi",
    title: "NPE 2027 Orlando Plastik Fuarı: Tarih, Katılım, Destek",
    description:
      "NPE 2027, 3–7 Mayıs'ta Orlando'da. Ürün grupları, NPE2024 rakamları, İKMİB milli katılımı, m² başına devlet desteği ve ABD vizesi için hazırlık rehberi.",
    h1: "NPE 2027: Orlando Plastik Fuarı",
    answer:
      "NPE: The Plastics Show, Amerika kıtasının en büyük plastik fuarıdır ve üç yılda bir Orlando'da yapılır. NPE2027, 3–7 Mayıs 2027'de Orange County Convention Center'da düzenlenecek. 2024 edisyonunda 2.202 firma ve 51.396 kayıtlı ziyaretçi bir araya geldi. Fuar, Ticaret Bakanlığı'nın 2027 bireysel katılım destek listesinde; İKMİB milli katılım duyurdu.",
    next: { start: "2027-05-03", end: "2027-05-07", label: "3–7 Mayıs 2027", status: "kesin", venue: "Orange County Convention Center (OCCC)", city: "Orlando", country: "ABD", countryCode: "US" },
    facts: [
      ["Sıklık", "Üç yılda bir (2024, 2027; sonraki 2030)"],
      ["Organizatör", "Plastics Industry Association (PLASTICS)"],
      ["Son edisyon", "NPE2024: 6–10 Mayıs 2024, Orlando"],
      ["Ziyaret", "Profesyonel ziyaretçi, ön kayıtlı"],
      ["Türkiye milli katılımı", "İKMİB 2027 için duyuru yayımladı"],
    ],
    website: "https://www.npe.org",
    scale: {
      title: "NPE2024 resmî rakamları",
      items: [
        "2.202 katılımcı firma (NPE2018'e göre %10,3 artış)",
        "51.396 kayıtlı ziyaretçi; 15.156'sı ABD dışından (rekor uluslararası katılım)",
        "Yaklaşık 102.800 m² (1.106.767 ft²) ücretli sergi alanı",
        "Organizatör 2027 için de 2.200'ü aşan katılımcı ve 51.000'i aşan ziyaretçi öngörüyor",
      ],
    },
    intro: [
      "NPE, ABD plastik sanayi derneği PLASTICS tarafından düzenlenir ve makineden hammaddeye, geri dönüşümden otomasyona plastik değer zincirinin tamamını bir araya getirir. Kuzey ve Latin Amerika pazarına açılmak isteyen makine, kalıp, masterbatch ve plastik mamul üreticileri için yılın değil, üç yılın buluşma noktasıdır.",
      "Fuar beş gün sürer; 2027'de SPE'nin ANTEC teknik konferansı eğitim programına dahil ediliyor. Üç yılda bir yapıldığı için stant başvurusu, ABD vizesi ve otel planlaması diğer fuarlardan daha erken başlamalıdır.",
    ],
    products: [
      "Enjeksiyon, ekstrüzyon, şişirme ve termoform makineleri",
      "Kalıp ve takımlar, sıcak yolluk sistemleri",
      "Reçineler, katkılar, masterbatch ve renklendirme",
      "Yardımcı ekipman: kurutma, dozajlama, soğutma, taşıma",
      "Robot ve otomasyon, ölçüm ve kalite kontrol",
      "Geri dönüşüm ve döngüsel ekonomi teknolojileri, eklemeli imalat",
    ],
    audience:
      "Ziyaretçiler Kuzey ve Güney Amerika'daki plastik işleyiciler, ambalaj, otomotiv parçası, tıbbi cihaz, inşaat ve tüketici ürünleri üreticileri, satın alma ve mühendislik yöneticileridir. ABD ve Latin Amerika'ya plastik makinesi, kalıp, yardımcı ekipman, masterbatch veya plastik mamul satmak isteyen Türk firmalar için en doğru fuardır.",
    exhibit:
      "İKMİB 2027 Türkiye milli katılımı için duyuru yayımladı; bağımsız alan için doğrudan NPE organizatörüne başvurulabilir. Makine sergileyecekseniz tonaj, tesisat ve salon içi taşıma bilgilerini yerleşimden önce çıkarın. Kuzey Amerika distribütörü arıyorsanız teklifte kurulum, yedek parça ve yerel servis sorumluluğunu ayrı gösterin.",
    visit:
      "Salon planında hammadde, proses ekipmanı ve geri dönüşüm duraklarını gruplandırın. Satın alma görüşmelerine hedef çevrim süresi, fire oranı ve kurulum kapasitesiyle gidin. ANTEC oturumlarına erişim bilet türüne göre değişir; kaydı buna göre seçin.",
    turkey:
      "NPE 2027, Ticaret Bakanlığı'nın 2027 bireysel katılım listesinde yer alıyor. Milli katılım için İKMİB'in duyurusu takip edilmeli; bireysel katılımcılar da destekten yararlanabilir.",
    support: {
      kind: "yurtdisi",
      rows: [{ list: "2027 bireysel", edition: "NPE: The Plastics Show, 03–07.05.2027", base: "21.660", target: "23.207", micro: "23.207" }],
    },
    practical: [
      ["Vize", "Türk vatandaşları ABD için B1/B2 vizesi alır. Türkiye'de randevu bekleme süreleri uzun olabileceğinden başvuruyu fuardan en az 6–9 ay önce planlayın."],
      ["Ulaşım", "Orlando Uluslararası Havalimanı (MCO) OCCC'ye yaklaşık 20 dakika. İstanbul'dan direkt uçuş yok; aktarmalı uçuş gerekir."],
      ["Konaklama", "International Drive çevresindeki oteller fuar haftasında hızla dolar; organizatörün resmî otel bloğu üzerinden erken rezervasyon önerilir."],
    ],
    faqs: [
      { q: "NPE 2027 ne zaman ve nerede?", a: "3–7 Mayıs 2027'de Orlando'daki Orange County Convention Center'da yapılacak." },
      { q: "NPE kaç yılda bir yapılır?", a: "Üç yılda bir. Bir önceki edisyon Mayıs 2024'teydi, sonraki 2030'da." },
      { q: "NPE ne kadar büyük?", a: "2024'te 2.202 katılımcı firma ve 51.396 kayıtlı ziyaretçiyle yaklaşık 102.800 m² alanda yapıldı." },
      { q: "NPE'ye katılım devlet desteğinden yararlanır mı?", a: "Evet. Fuar Ticaret Bakanlığı'nın 2027 bireysel katılım listesinde; desteğe esas tutar m² başına 21.660 TL (hedef ülke/sektör ve mikro-küçük işletmeler için 23.207 TL). 2027 tutarları revize edilebilir." },
      { q: "Türk firmaları milli katılımla stant açabilir mi?", a: "İKMİB 2027 milli katılım organizasyonunu duyurdu. Başvuru koşulları ve alan durumu için birliğin duyurusunu inceleyin." },
      { q: "ABD vizesi için ne zaman başvurmalıyım?", a: "Randevu süreleri uzun olabileceği için fuardan en az 6–9 ay önce." },
    ],
    related: ["k-fuari", "fakuma", "arabplast", "plast-eurasia"],
    guides: ["yurtdisinda-fuara-katilim-rehberi"],
    sources: [
      { label: "NPE: tarih, yer ve SSS", url: "https://www.npe.org/faqs" },
      { label: "PLASTICS: NPE2024 resmî kayıt ve alan verileri", url: "https://www.plasticsindustry.org/newsroom/npe2024-unveils-official-registration-and-exhibit-space-data/" },
      { label: "İKMİB: NPE 2027 milli katılım", url: "https://ikmib.org.tr/faaliyetler/npe-2027-fuari-milli-katilim-organizasyonu" },
      { label: "Ticaret Bakanlığı: 2026–2027 destek kapsamındaki yurt dışı fuarlar", url: "https://ticaret.gov.tr/ihracat/fuarlar/2026-2027-yillarinda-destek-kapsamina-alinan-yurtdisi-fuarlar" },
    ],
  },
  {
    slug: "arabplast",
    name: "ArabPlast",
    aka: ["Arab Plast", "ArabPlast Dubai"],
    sector: "plastik",
    calendarSector: "Plastik ve Teknolojisi",
    title: "ArabPlast 2027 Dubai: Tarih, Katılımcılar ve Stant",
    description:
      "ArabPlast 2027, 24–26 Mart'ta Dubai World Trade Centre'da. Plastik, petrokimya, ambalaj ve geri dönüşüm kapsamı, 2025 rakamları, destek durumu ve vize bilgisi.",
    h1: "ArabPlast 2027: Dubai Plastik ve Petrokimya Fuarı",
    answer:
      "ArabPlast, Ortadoğu'nun en büyük plastik, petrokimya, ambalaj ve kauçuk fuarıdır ve iki yılda bir Dubai'de yapılır. 18. edisyon 24–26 Mart 2027'de Dubai World Trade Centre'da (Salon 1–8) düzenlenecek. 2025 edisyonunda 32 ülkeden 750'yi aşkın firma yer aldı. 2027'de fuar Ocak yerine Mart'ta yapılıyor.",
    next: { start: "2027-03-24", end: "2027-03-26", label: "24–26 Mart 2027", status: "kesin", venue: "Dubai World Trade Centre, Salon 1–8", city: "Dubai", country: "BAE", countryCode: "AE" },
    facts: [
      ["Sıklık", "İki yılda bir (tek yıllar)"],
      ["Organizatör", "Al Fajer Information & Services (AFIS); uluslararası iş ortağı Messe Düsseldorf"],
      ["Son edisyon", "17. ArabPlast: 7–9 Ocak 2025, DWTC"],
      ["Kapsam", "Plastik, petrokimya, geri dönüşüm, ambalaj, kauçuk"],
    ],
    website: "https://www.arabplast.info",
    scale: {
      title: "ArabPlast 2025 rakamları",
      items: [
        "750'den fazla katılımcı, 32 ülke, 11 ülke pavyonu (organizatörün açılış bülteni)",
        "Resmî 2025 katılımcı dizininde 29 ülkeden 703 firma kaydı var",
        "Ana sponsor: Umman'ın enerji ve petrokimya şirketi OQ",
      ],
    },
    intro: [
      "ArabPlast, Körfez, Afrika ve Güney Asya'daki plastik işleyicileri, ambalaj üreticilerini ve petrokimya alıcılarını Dubai'de bir araya getirir. Bölgeye makine, kalıp, masterbatch veya ambalaj satan Türk firmalar için hem yeni distribütör bulmak hem de mevcut müşterilerle görüşmek açısından önemli bir fuardır.",
      "2023 ve 2025 edisyonları Ocak ayında yapıldı; 2027 edisyonu 24–26 Mart'a alındı. Eski tarihli takvimler yanıltıcı olabilir.",
    ],
    products: [
      "Plastik işleme makineleri: enjeksiyon, ekstrüzyon, şişirme, termoform",
      "Polimerler, petrokimya ürünleri, masterbatch ve katkılar",
      "Ambalaj makineleri ve ambalaj malzemeleri",
      "Kalıplar ve yardımcı ekipman",
      "Kauçuk işleme",
      "Geri dönüşüm ve döngüsel ekonomi çözümleri",
    ],
    audience:
      "Körfez ülkeleri (BAE, Suudi Arabistan, Umman, Katar, Kuveyt), Irak, İran, Kuzey ve Doğu Afrika ile Güney Asya'dan plastik işleyiciler, ambalaj üreticileri, distribütörler ve petrokimya alıcıları gelir. Ortadoğu ve Afrika'ya makine, kalıp, masterbatch ve ambalaj satan Türk üreticiler için bölgenin ana plastik fuarıdır.",
    exhibit:
      "Organizatörün başvuru kanalında ürün türü, alan ve makine gösterimi ihtiyacını belirtin. Bölgesel distribütör görüşmelerine ülke kapsamı, münhasırlık, teknisyen eğitimi ve yedek parça planıyla hazırlanın. Makine başına uygulama örneğiyle birlikte bitmiş ürün numunesi sergilemek, kapasite iddiasını daha anlaşılır kılar.",
    visit:
      "Üç günlük programda tedarikçi, alıcı ve servis ortağı görüşmelerini ayrı bloklara alın. 2025 katılımcı dizinini rakip, üretici ve distribütör listesi çıkarmak için kullanın. Otel ve transfer seçiminde DWTC adresini esas alın.",
    turkey:
      "ArabPlast 2025, Ticaret Bakanlığı'nın 2025 bireysel katılım listesindeydi. 2027 edisyonu henüz 2027 listelerinde yer almıyor; listeler kısmi olduğu için ileride eklenebilir.",
    support: {
      kind: "yurtdisi",
      rows: [{ list: "2025 bireysel", edition: "ARAB PLAST, 07–09.01.2025", base: "19.847", target: "21.265", micro: "21.265" }],
      note: "2027 edisyonu Bakanlık listesine eklendiğinde bu tablo güncellenecek. Başvuru öncesi güncel listeyi kontrol edin.",
    },
    practical: [
      UAE_VISA,
      ["Ulaşım", "Dubai Uluslararası Havalimanı (DXB) DWTC'ye 15–20 dakika; metro World Trade Centre istasyonu fuar alanına bağlı. İstanbul'dan günde çok sayıda direkt uçuş var."],
      ["Konaklama", "Mart, Dubai'de yoğun sezondur. Trade Centre, Downtown ve Al Barsha otelleri pratik; erken rezervasyon önerilir."],
    ],
    faqs: [
      { q: "ArabPlast 2027 ne zaman?", a: "24–26 Mart 2027'de Dubai World Trade Centre'da." },
      { q: "ArabPlast kaç yılda bir yapılır?", a: "İki yılda bir, tek yıllarda." },
      { q: "ArabPlast 2027 hangi salonlarda?", a: "Organizatörün bilgi sayfasında DWTC Salon 1–8 belirtiliyor. Sektör yerleşimini güncel plandan kontrol edin." },
      { q: "ArabPlast ambalaj firmalarına uygun mu?", a: "Evet. Plastik ambalaj hammaddesi, üretim ve dönüştürme ekipmanı fuarın kapsamında." },
      { q: "ArabPlast devlet desteğinden yararlanır mı?", a: "2025 edisyonu Bakanlık bireysel katılım listesindeydi (m² başına 19.847 TL). 2027 edisyonu henüz listeye eklenmedi." },
      { q: "Dubai için vize gerekir mi?", a: "Evet, umuma mahsus pasaportla seyahat öncesinde e-vize alınmalı." },
    ],
    related: ["plast-eurasia", "k-fuari", "npe", "gulfood"],
    guides: ["dubai-bae-fuar-katilimi"],
    sources: [
      { label: "ArabPlast 2027 bilgi sayfası", url: "https://www.arabplast.info/fact-sheet.php" },
      { label: "ArabPlast 2025 katılımcı dizini", url: "https://www.arabplast.info/exhibitors-2025.php" },
      { label: "ArabPlast 2025 açılış bülteni", url: "https://arabplast.info/dayone.pdf" },
      { label: "Dubai Başkonsolosluğu: 2026 vize harçları", url: "https://dubai-cg.mfa.gov.tr/Mission/ShowAnnouncement/416182" },
    ],
  },
  {
    slug: "fakuma",
    name: "Fakuma",
    aka: ["Fakuma Friedrichshafen"],
    sector: "plastik",
    calendarSector: "Plastik ve Teknolojisi",
    title: "Fakuma 2027 Friedrichshafen: Plastik İşleme Fuarı",
    description:
      "Fakuma 2027, 11–15 Ekim'de Friedrichshafen'de. Enjeksiyon, ekstrüzyon ve kalıp kapsamı, 2026 sonuçları, 1 Aralık 2026 başvuru tarihi, destek ve konaklama.",
    h1: "Fakuma 2027: Friedrichshafen Plastik İşleme Fuarı",
    answer:
      "Fakuma, Almanya'nın Friedrichshafen kentinde yapılan ve özellikle enjeksiyon kalıplamada dünyanın önde gelen plastik işleme fuarıdır. 31. edisyon 11–15 Ekim 2027'de Messe Friedrichshafen'de düzenlenecek. 2026'daki 30. edisyonda 39 ülkeden 1.547 katılımcı ve 36.278 profesyonel ziyaretçi bir araya geldi.",
    next: { start: "2027-10-11", end: "2027-10-15", label: "11–15 Ekim 2027", status: "kesin", venue: "Messe Friedrichshafen", city: "Friedrichshafen", country: "Almanya", countryCode: "DE" },
    facts: [
      ["Sıklık", "Yıllık; K Fuarı yıllarında yapılmaz (2025'te ara verildi)"],
      ["Organizatör", "P. E. Schall GmbH & Co. KG"],
      ["Son edisyon", "30. Fakuma: 12–16 Ekim 2026"],
      ["2027 stant başvurusu", "Katılım koşullarına göre 1 Aralık 2026 (alan kalırsa sonrası mümkün)"],
      ["Mekân", "Fuar en az 2030'a kadar Friedrichshafen'de kalacak"],
    ],
    website: "https://www.fakuma-messe.de",
    scale: {
      title: "Fakuma 2026 rakamları (organizatör)",
      items: ["39 ülkeden 1.547 katılımcı", "36.278 profesyonel ziyaretçi", "2024 edisyonunda 1.639 katılımcı"],
    },
    intro: [
      "Fakuma, Bodensee kıyısındaki Friedrichshafen'de K Fuarı'nın yapılmadığı yıllarda düzenlenir. Enjeksiyon, ekstrüzyon, termoform ve eklemeli imalatı üretim ekipmanıyla birlikte görmek isteyen teknik ekipler için uygulama odaklı bir fuardır.",
      "K fuarına kıyasla Fakuma'da ziyaret gündemini üretim hücresi ve proses verimliliği etrafında daraltmak daha kolaydır. Avrupa otomotiv ve elektrik-elektronik yan sanayiine satış yapan Türk kalıpçılar ve parça üreticileri için iyi bir buluşma noktasıdır.",
    ],
    products: [
      "Enjeksiyon kalıplama makineleri (fuarın ağırlık merkezi)",
      "Ekstrüzyon ve termoform",
      "Kalıp ve takımlar, sıcak yolluk sistemleri",
      "Robot ve otomasyon, yardımcı ekipman",
      "Hammadde ve katkılar, ölçüm ve test",
      "3D baskı ve geri dönüşüm",
    ],
    audience:
      "Almanca konuşulan ülkeler, Orta ve Doğu Avrupa'daki enjeksiyon kalıpçılar, otomotiv yan sanayii, tıbbi ve elektrik-elektronik plastik parça üreticileri gelir; ziyaretçilerin büyük kısmı teknik karar vericidir. Kalıp, sıcak yolluk ve yardımcı ekipman üreticileri ile Avrupa'ya plastik parça tedarik eden Türk firmalar için uygundur.",
    exhibit:
      "Schall'ın katılım koşulları 2027 başvuru tarihini 1 Aralık 2026 olarak gösteriyor; alanlar daha erken dolabilir, alan kalırsa daha geç başvuru mümkün olabilir. Çalışan bir üretim hücresi gösterecekseniz güvenli gösterim, makine yerleşimi ve tesisat planını başvuruyla birlikte ele alın.",
    visit:
      "İşletmenizde darboğaz oluşturan bir parçayı seçin. Parça toleransı, hammadde ve hedef çevrim süresi üzerinden makine, kalıp ve otomasyon firmalarından karşılaştırılabilir teklifler isteyin.",
    turkey:
      "Fakuma 2026, Ticaret Bakanlığı'nın 2026 bireysel katılım listesindeydi. 2027 edisyonu henüz 2027 listelerinde yok.",
    support: {
      kind: "yurtdisi",
      rows: [{ list: "2026 bireysel", edition: "30. FAKUMA, 12–16.10.2026", base: "17.311", target: "18.548", micro: "18.548" }],
    },
    practical: [
      SCHENGEN_DE,
      ["Ulaşım", "Friedrichshafen Havalimanı (FDH) küçüktür. Çoğu ziyaretçi Zürih (yaklaşık 1,5–2 saat), Stuttgart (yaklaşık 2 saat) veya Münih (yaklaşık 2,5 saat) üzerinden gelir."],
      ["Konaklama", "Friedrichshafen küçük bir şehirdir; fuar haftasında otel kapasitesi yetmez. Konstanz, Lindau, Ravensburg ve Bodensee çevresindeki kasabalar alternatif. Konaklamayı aylar önce ayarlayın."],
    ],
    notice: ["Fakuma Friedrichshafen'dedir, Stuttgart'ta değil. Bazı takvimlerde şehir hatalı görünüyor."],
    faqs: [
      { q: "Fakuma 2027 ne zaman?", a: "11–15 Ekim 2027'de Messe Friedrichshafen'de." },
      { q: "Fakuma hangi şehirde?", a: "Almanya'nın Bodensee kıyısındaki Friedrichshafen kentinde." },
      { q: "Fakuma her yıl yapılır mı?", a: "Evet, ancak K Fuarı'nın yapıldığı yıllarda ara verilir. 2025'te K nedeniyle yapılmadı." },
      { q: "Fakuma 2027 için stant başvurusu ne zaman?", a: "Organizatörün katılım koşulları 1 Aralık 2026 tarihini gösteriyor; alan kalırsa sonrasında da başvurulabilir." },
      { q: "Fakuma devlet desteğinden yararlanır mı?", a: "2026 edisyonu bireysel katılım listesindeydi (m² başına 17.311 TL). 2027 edisyonu henüz listede değil." },
      { q: "Fakuma'da nerede kalınır?", a: "Friedrichshafen'in yanı sıra Lindau, Konstanz ve Ravensburg gibi Bodensee çevresindeki şehirlerde." },
    ],
    related: ["k-fuari", "plastpol", "plast-eurasia", "npe"],
    guides: ["almanya-fuar-katilimi"],
    sources: [
      { label: "Messe Friedrichshafen: Fakuma takvimi", url: "https://www.messe-friedrichshafen.com/event/fakuma-2026-2" },
      { label: "Fakuma katılım koşulları", url: "https://www.fakuma-messe.de/dl/Teilnahmebedingungen_Fakuma_EN.pdf" },
      { label: "Fakuma 2026 değerlendirmesi", url: "https://www.fakuma-messe.de/en/specials/fakuma-2026-promoting-technology-shaping-the-future-connecting-people/" },
      { label: "PlasticsToday: Fakuma 30. edisyon", url: "https://www.plasticstoday.com/industry-trends/fakuma-wraps-30th-anniversary-edition-in-germany" },
    ],
  },
  {
    slug: "plastpol",
    name: "PLASTPOL",
    aka: ["Plastpol Kielce"],
    sector: "plastik",
    calendarSector: "Plastik ve Teknolojisi",
    title: "PLASTPOL 2027 Kielce: Polonya Plastik ve Kauçuk Fuarı",
    description:
      "PLASTPOL 2027, 18–21 Mayıs'ta Kielce'de. Orta Avrupa'nın plastik işleme fuarında canlı makineler, 2026 rakamları, destek durumu ve ulaşım bilgisi.",
    h1: "PLASTPOL 2027: Kielce Plastik ve Kauçuk İşleme Fuarı",
    answer:
      "PLASTPOL, Polonya'nın Kielce şehrinde her yıl Mayıs'ta yapılan, Orta ve Doğu Avrupa'nın en büyük plastik ve kauçuk işleme fuarıdır. 31. edisyon 18–21 Mayıs 2027'de Targi Kielce'nin yeni salonunda düzenlenecek. 2026'da 36 ülkeden 660 firma ve 15 bini aşkın ziyaretçi katıldı.",
    next: { start: "2027-05-18", end: "2027-05-21", label: "18–21 Mayıs 2027", status: "kesin", venue: "Targi Kielce", city: "Kielce", country: "Polonya", countryCode: "PL" },
    facts: [
      ["Sıklık", "Yıllık (Mayıs)"],
      ["Organizatör", "Targi Kielce S.A."],
      ["Son edisyon", "30. PLASTPOL: 19–22 Mayıs 2026"],
      ["Öne çıkan", "Çalışır durumdaki üretim makineleri"],
    ],
    website: "https://www.targikielce.pl/en/plastpol",
    scale: {
      title: "PLASTPOL 2026 rakamları (organizatör)",
      items: ["36 ülkeden 660 katılımcı", "15.000'i aşan ziyaretçi, 41 ülkeden", "2027'de yeni bir salon kullanıma açılıyor"],
    },
    intro: [
      "PLASTPOL, Polonya ve çevresindeki plastik işleyicileri, beyaz eşya, otomotiv ve ambalaj üreticilerini bir araya getirir. Hammadde, makine ve yardımcı ekipman kararlarını aynı ziyarette ele almak isteyen Orta Avrupa üreticilerine hitap eder.",
      "Batı Avrupa'daki büyük fuarlara göre daha erişilebilir maliyetiyle, Orta Avrupa'da distribütör ya da müşteri arayan Türk makine, kalıp ve hammadde firmaları için iyi bir başlangıç noktasıdır. 2026'da Hindistan'daki Plastivision ile iş birliği duyuruldu.",
    ],
    products: [
      "Enjeksiyon, ekstrüzyon ve şişirme makineleri (canlı gösterimler)",
      "Kalıp ve takımlar",
      "Plastik ve kauçuk hammaddeleri, kompaundlar, katkılar",
      "Yardımcı ekipman, otomasyon ve robotik",
      "Geri dönüşüm teknolojileri, 3D baskı",
    ],
    audience:
      "Polonya başta olmak üzere Çekya, Slovakya, Macaristan, Baltık ülkeleri ve Ukrayna'daki plastik işleyiciler ve teknik servis şirketleri gelir. Polonya, Avrupa'nın büyük plastik işleme merkezlerinden biridir.",
    exhibit:
      "Orta Avrupa'da teknik satış yapacaksanız bir ürün ailesini öne çıkarın ve en sık gelen saha servis sorularına hazırlanın. Makine için hedef uygulamayı, satış bölgesini, kurulum takvimini ve devreye alma kapsamını anlatan kısa bir doküman bulundurun. Distribütörlere müşteriye ilk müdahale süresini ve hangi parçaların yerelde stoklanacağını sorun.",
    visit:
      "Canlı makine gösteriminde benzer bir iş parçası üzerinden çevrim süresi, enerji ve operatör gereksinimlerini not alın. Polonya pazarına giriş hedefleniyorsa satın alma ekiplerinin yanında yerel teknik servis şirketleriyle de görüşün.",
    turkey:
      "PLASTPOL 2025, Bakanlık'ın 2025 bireysel katılım listesindeydi; 2026 edisyonu 2026 listesinde yer almadı, 2027 edisyonu da henüz listede yok. Başvurudan önce güncel listeyi kontrol edin.",
    support: {
      kind: "yurtdisi",
      rows: [{ list: "2025 bireysel", edition: "PLASTPOL 2025, 20–23.05.2025", base: "5.956", micro: "8.934" }],
      note: "PLASTPOL 2026 Bakanlık listesinde yoktu. Liste dışı fuarlar için katılımcı, fuardan önce listeye eklenme talebinde bulunabilir.",
    },
    practical: [
      ["Vize", "Polonya için Schengen vizesi gerekir."],
      ["Ulaşım", "Kielce'de uluslararası havalimanı yok. Varşova (yaklaşık 2,5 saat) veya Krakov (yaklaşık 1,5–2 saat) havalimanından karayolu ya da trenle gidilir."],
      ["Konaklama", "Kielce küçük bir şehir; otel kapasitesi sınırlı. Fuar haftası için erken rezervasyon gerekir."],
      ["Maliyet", "Stant ve konaklama maliyeti Batı Avrupa fuarlarına göre belirgin biçimde düşüktür."],
    ],
    faqs: [
      { q: "PLASTPOL 2027 ne zaman?", a: "18–21 Mayıs 2027'de Kielce'de, Targi Kielce'nin yeni salonunda." },
      { q: "PLASTPOL ne kadar büyük?", a: "2026'da 36 ülkeden 660 katılımcı ve 15 binden fazla ziyaretçi." },
      { q: "PLASTPOL yalnızca Polonyalı firmalara mı yönelik?", a: "Hayır; 2026'da 36 ülkeden katılımcı vardı." },
      { q: "PLASTPOL'e nasıl gidilir?", a: "Varşova veya Krakov havalimanından karayolu ya da trenle." },
      { q: "PLASTPOL devlet desteğinden yararlanır mı?", a: "2025 edisyonu listedeydi, 2026 edisyonu değildi. 2027 için Bakanlık listesi güncellendiğinde kontrol edilmeli." },
    ],
    related: ["fakuma", "k-fuari", "plast-eurasia"],
    sources: [
      { label: "Targi Kielce: PLASTPOL", url: "https://www.targikielce.pl/en/plastpol" },
      { label: "PLASTPOL 2026 sonuç raporu", url: "https://www.targikielce.pl/storage/file/core_files/2026/7/6/4c0e47994b46ea04d83ba4cfacb8f092/plastpol-2026-raport-en.pdf" },
      { label: "PLASTPOL 2026 kapanış haberi", url: "https://www.targikielce.pl/en/about-us/news/plastpol-2026-machines-in-action-million-dollar-contracts-and-the-world-of-the-plastics-industry-convenes-in-kielce,80338" },
    ],
  },
  {
    slug: "k-fuari",
    name: "K Fuarı",
    aka: ["K Fair", "K Düsseldorf", "K Messe", "K 2028"],
    sector: "plastik",
    calendarSector: "Plastik ve Teknolojisi",
    title: "K Fuarı 2028 Düsseldorf: Plastik ve Kauçuk Fuarı",
    description:
      "K Fuarı 2028, 18–25 Ekim'de Düsseldorf'ta. K 2025 rakamları, 212 Türk firması, ürün grupları, destek bilgisi ve stant ile otel için erken planlama rehberi.",
    h1: "K Fuarı 2028: Düsseldorf Plastik ve Kauçuk Fuarı",
    answer:
      "K, Düsseldorf'ta üç yılda bir yapılan dünyanın en büyük plastik ve kauçuk fuarıdır. Sonraki edisyon K 2028, 18–25 Ekim 2028'de Messe Düsseldorf'ta düzenlenecek. Messe Düsseldorf'un K 2025 profili 65 ülkeden 3.246 katılımcı ve 157 ülkeden 168.660 ziyaretçi bildiriyor; Türkiye 212 firmayla en kalabalık ülkeler arasındaydı.",
    next: { start: "2028-10-18", end: "2028-10-25", label: "18–25 Ekim 2028", status: "kesin", venue: "Messe Düsseldorf", city: "Düsseldorf", country: "Almanya", countryCode: "DE" },
    facts: [
      ["Sıklık", "Üç yılda bir (2019, 2022, 2025, 2028)"],
      ["Organizatör", "Messe Düsseldorf GmbH"],
      ["Son edisyon", "K 2025: 8–15 Ekim 2025 (8 gün)"],
      ["Ziyaret saatleri", "10.00–18.30"],
    ],
    website: "https://www.k-online.com",
    scale: {
      title: "K 2025 rakamları",
      items: [
        "Messe Düsseldorf fuar profiline göre 65 ülkeden 3.246 katılımcı ve 157 ülkeden 168.660 ziyaretçi (kapanış açıklamasında 175.000'i aşan ziyaretçi duyurulmuştu)",
        "Ziyaretçilerin yaklaşık %73'ü Almanya dışından; 18 salon ve açık alanlar tam dolu",
        "PAGDER Başkanı'na göre K 2025'e 212 Türk firması katıldı",
      ],
    },
    intro: [
      "K, plastik ve kauçuk sektörünün hammaddeden makineye, geri dönüşümden dijitalleşmeye tüm değer zincirini sekiz gün boyunca Düsseldorf'ta toplar. Sektörde yeni ürünlerin tanıtıldığı ve büyük anlaşmaların konuşulduğu ana platformdur.",
      "Fuar 2026 ve 2027'de yapılmaz. Her edisyonda tam dolu çıktığı için stant başvurusu, konaklama ve vize planlaması fuardan bir buçuk–iki yıl önce başlar.",
    ],
    products: [
      "Polimerler, kompaundlar, katkılar ve masterbatch",
      "Yarı mamul ve teknik parçalar",
      "Enjeksiyon, ekstrüzyon, şişirme ve termoform makineleri",
      "Kauçuk işleme, kalıplar, ölçüm ve test",
      "Geri dönüşüm ve döngüsel ekonomi (Circular Economy Forum)",
      "Dijitalleşme ve otomasyon",
    ],
    audience:
      "Dünyanın her yerinden üst düzey yöneticiler, satın alma ve teknik karar vericiler gelir: otomotiv, ambalaj, inşaat, elektrik-elektronik, tıp ve tüketici ürünleri. Makine, kalıp, masterbatch, hammadde ve teknik parça üreticileri ile küresel distribütör ağı kurmak isteyen Türk firmalar için en önemli fuardır.",
    exhibit:
      "Farklı ülkelerden müşterilerle görüşecek bir Türk üretici için stant; örnek parça incelemesi, kısa demo ve sessiz ticari görüşme olmak üzere üç ihtiyacı karşılamalı. Büyük ekipman için nakliye ve tesisat kalemlerini tasarım bütçesine baştan ekleyin. Öne çıkarılacak iki uygulamayı ve randevuların kime atanacağını önceden belirleyin.",
    visit:
      "Katılımcı dizininden hammadde, ekipman ve geri dönüşüm için ayrı listeler çıkarın. Malzeme tedariki görüşmelerinde geri dönüştürülmüş içerik oranıyla birlikte parti tutarlılığı ve teknik bilgi formu isteyin. 2028 salon planı yayımlandığında rotayı güncelleyin.",
    turkey:
      "K 2025 Bakanlık'ın 2025 bireysel katılım listesindeydi. K 2028 için liste henüz yayımlanmadı.",
    support: {
      kind: "yurtdisi",
      rows: [{ list: "2025 bireysel", edition: "K 2025, 08–15.10.2025", base: "20.175", target: "21.616", micro: "21.616" }],
    },
    practical: [
      SCHENGEN_DE,
      ["Ulaşım", "Düsseldorf Havalimanı (DUS) fuar alanına yaklaşık 10 dakika. İstanbul'dan direkt uçuş var."],
      ["Konaklama", "K haftasında Düsseldorf otelleri çok pahalanır ve dolar; Köln, Duisburg, Essen ve Neuss alternatif. 12–18 ay önce rezervasyon yaygındır."],
    ],
    faqs: [
      { q: "K Fuarı 2028 ne zaman?", a: "18–25 Ekim 2028'de Düsseldorf'ta." },
      { q: "K Fuarı 2026 veya 2027'de yapılıyor mu?", a: "Hayır. K üç yılda bir yapılır; son edisyon Ekim 2025'te, sonraki Ekim 2028'de." },
      { q: "K Fuarı ne kadar büyük?", a: "Messe Düsseldorf'un K 2025 profiline göre 65 ülkeden 3.246 katılımcı ve 157 ülkeden 168.660 ziyaretçi." },
      { q: "K Fuarı'na kaç Türk firması katılıyor?", a: "PAGDER Başkanı'nın açıklamasına göre K 2025'e 212 Türk firması katıldı." },
      { q: "K ile Fakuma arasında nasıl seçim yapılır?", a: "K geniş bir plastik ve kauçuk tedarik görünümü sunar. Fakuma, işleme teknolojilerine yoğunlaşan ekipler için daha odaklıdır ve K olmayan yıllarda yapılır." },
      { q: "K Fuarı devlet desteğinden yararlanır mı?", a: "K 2025 Bakanlık bireysel katılım listesindeydi (m² başına 20.175 TL). K 2028 için liste henüz yayımlanmadı." },
    ],
    related: ["fakuma", "npe", "plast-eurasia", "plastpol"],
    guides: ["almanya-fuar-katilimi"],
    sources: [
      { label: "K Fuarı resmî sitesi", url: "https://www.k-online.com" },
      { label: "K 2025 Facts and Figures (Messe Düsseldorf)", url: "https://www.k-online.com/cgi-bin/md_k/lib/pub/object/downloadfile.cgi/Facts_and_Figures_K_2025_EN.pdf?lang=2&oid=200613&ticket=g_u_e_s_t" },
      { label: "K 2025 kapanış (Industrial Production Worldwide)", url: "https://www.industrial-production-worldwide.com/news/k-2025-welcomes-more-175000-trade-visitors" },
      { label: "Ekonomi Gazetesi: K 2025'te 212 Türk firması", url: "https://www.ekonomigazetesi.com/kose-yazisi/pagder-baskani-benlilerden-sektorel-uyarilar-66896" },
    ],
  },
  {
    slug: "plast-eurasia",
    name: "Plast Eurasia İstanbul",
    aka: ["Plast Eurasia", "İstanbul plastik fuarı", "RePlast Eurasia"],
    sector: "plastik",
    calendarSector: "Plastik ve Teknolojisi",
    title: "Plast Eurasia İstanbul 2026: Tarih, TÜYAP, Katılım",
    description:
      "Plast Eurasia İstanbul 2–5 Aralık 2026'da TÜYAP'ta, 2027 edisyonu 1–4 Aralık'ta. 2025 rakamları, ürün grupları, yurt içi prestijli fuar desteği ve ulaşım.",
    h1: "Plast Eurasia İstanbul: Plastik Endüstrisi Fuarı",
    answer:
      "Plast Eurasia İstanbul, TÜYAP'ın PAGEV iş birliğiyle her yıl Aralık'ta düzenlediği, Avrasya'nın en büyük plastik endüstrisi fuarıdır. 35. edisyon 2–5 Aralık 2026'da TÜYAP Büyükçekmece'de yapılıyor; 2027 edisyonu takvimde 1–4 Aralık 2027. Fuar Bakanlık'ın yurt içi prestijli fuar listesinde.",
    next: { start: "2026-12-02", end: "2026-12-05", label: "2–5 Aralık 2026", status: "kesin", venue: "TÜYAP Fuar ve Kongre Merkezi, Büyükçekmece", city: "İstanbul", country: "Türkiye", countryCode: "TR" },
    facts: [
      ["Sıklık", "Yıllık (Aralık başı)"],
      ["Organizatör", "TÜYAP Tüm Fuarcılık, PAGEV iş birliğiyle"],
      ["2027 edisyonu", "1–4 Aralık 2027 (takvim kaydı; organizatör ilanı bekleniyor)"],
      ["Eş zamanlı", "RePlast Eurasia (plastik geri dönüşüm)"],
    ],
    website: "https://plasteurasia.com",
    scale: {
      title: "Son edisyon rakamları",
      items: [
        "2025 (34. edisyon): 15 salonda 1.504 firma ve firma temsilciliği; katılımın %40'ı yerli, %60'ı yabancı (PAGEV)",
        "2025: 148 ülkeden yaklaşık 76 bin profesyonel ziyaretçi (basın)",
        "2026 için 1.700'den fazla firma bekleniyor",
      ],
    },
    intro: [
      "Plast Eurasia, Türkiye plastik sektörünün yılın son büyük buluşmasıdır. Makine, kalıp, hammadde ve geri dönüşüm firmaları; Ortadoğu, Kuzey Afrika, Orta Asya ve Avrupa'dan gelen alıcılarla İstanbul'da görüşür. Organizatör, Körfez ve Ortadoğu alıcıları için alım heyeti programları yürütüyor.",
      "Fuar, Ticaret Bakanlığı'nın prestijli yurt içi fuarları arasındadır; katılımcılar yurt içi fuar desteğinden yararlanabilir.",
    ],
    products: [
      "Plastik işleme makineleri: enjeksiyon, ekstrüzyon, şişirme, termoform",
      "Polimerler, katkılar ve masterbatch",
      "Kalıplar, sıcaklık ve proses kontrolü",
      "Hidrolik ve pnömatik ekipman, yardımcı makineler",
      "Geri dönüşüm makineleri ve teknolojileri (RePlast Eurasia)",
    ],
    audience:
      "Türkiye'deki plastik işleyiciler ile Ortadoğu, Kuzey Afrika, Orta Asya, Balkanlar ve Doğu Avrupa'dan gelen alıcılar fuarın ana ziyaretçileridir. Türkiye pazarına girmek isteyen yabancı makine ve hammadde üreticileri ile ihracat bölgelerinden alıcıyla İstanbul'da görüşmek isteyen Türk üreticiler için uygundur.",
    exhibit:
      "Çalışan ekipmanda elektrik gücü, zemin yükü ve basınçlı hava gibi teknik servisleri fuarın el kitabına göre planlayın. Demo hattının yanına numune tezgâhı koyun. Yurt dışı görüşmelerinde ürün seçimini ihracat sevkiyatı, garanti ve kurulum takvimiyle tamamlayın.",
    visit:
      "Beylikdüzü ulaşım süresini randevu takvimine ekleyin. Tedarikçilerden aynı teknik ihtiyaç üzerinden bütçe ve termin alın; teklifleri yatırım maliyeti, servis ve sarf gideriyle birlikte karşılaştırın.",
    support: {
      kind: "yurtici",
      rows: [{ list: "2026 yurt içi (prestijli)", edition: "Plast Eurasia İstanbul 35. Uluslararası Plastik Endüstrisi Fuarı, 02–05.12.2026", base: "6.660", org: "GAİB" }],
    },
    practical: [
      ["Ulaşım", "TÜYAP Büyükçekmece'de; İstanbul Havalimanı'na yaklaşık 40–50 dakika. Şehir içinden metrobüsle Beylikdüzü'ne, oradan servisle ulaşılır."],
      ["Konaklama", "Beylikdüzü ve Büyükçekmece otelleri fuar haftasında dolar; yabancı alıcı ağırlayacaksanız erken rezervasyon yapın."],
      ["Yabancı misafir", "Davet mektubu organizatörden alınabilir; vize koşulları misafirin ülkesine göre değişir."],
    ],
    notice: ["Bazı takvimlerde aynı tarihlerde “Plastik Fuarı İstanbul / CNR Expo” adıyla ayrı bir kayıt görünüyor. 2–5 Aralık 2026'daki fuar TÜYAP'taki Plast Eurasia'dır."],
    faqs: [
      { q: "Plast Eurasia 2026 ne zaman?", a: "2–5 Aralık 2026'da TÜYAP Fuar ve Kongre Merkezi'nde." },
      { q: "Plast Eurasia 2027 ne zaman?", a: "Takvim kaydına göre 1–4 Aralık 2027. Rezervasyon öncesi organizatör ilanını kontrol edin." },
      { q: "Plast Eurasia'yı kim düzenliyor?", a: "TÜYAP, PAGEV iş birliğiyle." },
      { q: "Plast Eurasia ne kadar büyük?", a: "2025'te 15 salonda 1.504 firma ve 148 ülkeden yaklaşık 76 bin profesyonel ziyaretçi. 2026'da 1.700'den fazla firma bekleniyor." },
      { q: "Plast Eurasia ve RePlast aynı fuar mı?", a: "RePlast Eurasia, aynı dönemde plastik geri dönüşüme odaklanan bölümdür; Plast Eurasia genel plastik endüstrisini kapsar." },
      { q: "Plast Eurasia devlet desteğinden yararlanır mı?", a: "Evet. 2026 yurt içi prestijli fuar listesinde; desteğe esas tutar m² başına 6.660 TL, başvuru mercii GAİB." },
    ],
    related: ["fakuma", "arabplast", "k-fuari", "plastpol"],
    sources: [
      { label: "Plast Eurasia: fuar hakkında", url: "https://plasteurasia.com/en/about-the-fair" },
      { label: "TÜYAP: Plast Eurasia İstanbul", url: "https://tuyap.com.tr/fuarlar/plast-eurasia-istanbul" },
      { label: "PAGEV Gazete (2025 rakamları)", url: "https://pagev.org/upload/files/PAGEV_Gazete_SAYI-_2-2025_small-s%C4%B1k%C4%B1%C5%9Ft%C4%B1r%C4%B1ld%C4%B1.pdf" },
      { label: "Ticaret Bakanlığı: 2026 yurt içi destekli fuarlar", url: "https://ticaret.gov.tr/ihracat/fuarlar/2026-yilinda-destek-kapsamina-alinan-sektorel-nitelikli-yurt-ici-fuarlar" },
    ],
  },
];
