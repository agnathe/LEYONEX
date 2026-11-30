import type { FairGuide } from "./types";

const UAE_VISA: [string, string] = ["Vize", "Umuma mahsus pasaportla BAE'ye gitmeden önce e-vize alınmalıdır; kapıda vize uygulanmıyor."];
const US_VISA: [string, string] = ["Vize", "Türk vatandaşları ABD için B1/B2 vizesi alır. Randevu bekleme süreleri uzun olabileceğinden fuardan en az 6–9 ay önce başvurun."];

export const enerjiGuides: FairGuide[] = [
  {
    slug: "solarex-istanbul",
    name: "SolarEX İstanbul",
    aka: ["Solarex", "Solarex İstanbul"],
    sector: "enerji",
    calendarSector: "Enerji ve Doğal Kaynaklar",
    title: "SolarEX İstanbul 2027: Güneş Enerjisi ve Depolama Fuarı",
    description:
      "SolarEX İstanbul 2027, 7–9 Nisan'da İstanbul Fuar Merkezi'nde. 2026'da 43.789 ziyaretçi; panel, inverter ve depolama kapsamı, yurt içi prestijli fuar desteği.",
    h1: "SolarEX İstanbul 2027: Güneş Enerjisi ve Depolama Fuarı",
    answer:
      "SolarEX İstanbul, Türkiye'nin en büyük güneş enerjisi ve enerji depolama fuarıdır. 19. edisyon 7–9 Nisan 2027'de İstanbul Fuar Merkezi'nde yapılacak. 2026'da 9.824'ü yabancı olmak üzere 43.789 profesyonel ziyaretçi katıldı. Fuar Bakanlık'ın yurt içi prestijli fuar listesinde.",
    next: { start: "2027-04-07", end: "2027-04-09", label: "7–9 Nisan 2027", status: "kesin", venue: "İstanbul Fuar Merkezi (İFM), Yeşilköy", city: "İstanbul", country: "Türkiye", countryCode: "TR" },
    facts: [
      ["Sıklık", "Yıllık (Nisan)"],
      ["Organizatör", "Voli Fuar Hizmetleri A.Ş."],
      ["Son edisyon", "18. SolarEX: 8–10 Nisan 2026, İFM"],
      ["Ziyaret", "Yalnızca profesyonel ziyaretçi"],
    ],
    website: "https://solarexistanbul.com/en/",
    scale: {
      title: "SolarEX 2026 (organizatör final raporu)",
      items: ["43.789 ziyaretçi: 9.824 yabancı, 33.965 yerli", "Organizatöre göre 125'ten fazla ülkeden yatırımcı ve alıcı"],
    },
    intro: [
      "SolarEX, panel, inverter, depolama ve montaj sistemi üreticilerini Türkiye'deki EPC firmaları, kurulumcular, proje yatırımcıları ve bölge ülkelerinden gelen alıcılarla buluşturur.",
      "Konut çatısı, ticari tesis ve arazi projesinin satın alma ölçütleri farklıdır; görüşmeleri kurulu güç, uygulama tipi ve projenin aşamasına göre sınıflandırmak verimi artırır.",
    ],
    products: [
      "Fotovoltaik modüller ve hücreler",
      "İnverterler, koruma ekipmanı",
      "Enerji depolama ve bataryalar",
      "Montaj ve konstrüksiyon sistemleri, kablo",
      "İzleme yazılımları, EPC ve proje geliştirme hizmetleri",
    ],
    audience:
      "Türkiye'deki EPC firmaları, kurulumcular, sanayi tesisleri, yatırımcılar ve distribütörler ile Ortadoğu, Kuzey Afrika, Balkanlar ve Orta Asya'dan alıcılar gelir. Türkiye pazarına girmek isteyen yabancı panel, inverter ve depolama üreticileri ile yerli panel ve konstrüksiyon üreticileri için uygundur.",
    exhibit:
      "Enerji depolamada temel değerleri kısa teknik föyle sunun. Bir tesis örneğiyle kullanım senaryosunu, entegrasyon sınırlarını ve yerel servis kapsamını açıklayın. Büyük bileşenleri sergiliyorsanız ürün demosu, teknik görüşme ve ziyaretçi akışı için ayrı yer ayırın.",
    visit:
      "Proje için teklif arıyorsanız panel, inverter, depolama ve EPC randevularına aynı proje özetini verin. Teslim süresini nominal güç, garanti kapsamı, sistem bileşenleri ve devreye alma teklifiyle birlikte karşılaştırın.",
    support: {
      kind: "yurtici",
      rows: [{ list: "2026 yurt içi (prestijli)", edition: "18. Uluslararası SolarEX İstanbul Güneş Enerjisi Teknolojileri ve Enerji Depolama Fuarı, 08–10.04.2026", base: "8.670", org: "DKİB" }],
      note: "Örnek: 8.670 TL/m² ve %50 oranla standart yurt içi üst limit (392.446 TL) yaklaşık 90 m²'lik stantta dolar; daha büyük stantlarda prestijli destek talebi (üst limit 1.292.800 TL) anlamlı hâle gelir. Yılda en fazla 2 prestijli fuar hakkı olduğunu unutmayın.",
    },
    practical: [
      ["Ulaşım", "İFM Yeşilköy'de; metro ve Marmaray ile ulaşım. İstanbul Havalimanı'na yaklaşık 35–45 dakika."],
      ["Konaklama", "Yeşilköy, Bakırköy ve Florya otelleri yakın."],
    ],
    faqs: [
      { q: "SolarEX İstanbul 2027 ne zaman?", a: "7–9 Nisan 2027'de İstanbul Fuar Merkezi'nde." },
      { q: "SolarEX ne kadar büyük?", a: "2026'da 9.824'ü yabancı olmak üzere 43.789 ziyaretçi." },
      { q: "SolarEX yalnızca panel üreticilerine mi yönelik?", a: "Hayır. İnverter, batarya, montaj, mühendislik, EPC ve güneş enerjisi tedarikçileri de katılıyor." },
      { q: "SolarEX'i kim düzenliyor?", a: "Voli Fuar Hizmetleri." },
      { q: "Devlet desteğinden yararlanır mı?", a: "Evet. 2026 yurt içi prestijli fuar listesinde; desteğe esas tutar m² başına 8.670 TL, başvuru mercii DKİB." },
    ],
    related: ["intersolar-europe", "eif", "snec", "re-plus"],
    sources: [
      { label: "SolarEX: fuar bilgisi", url: "https://solarexistanbul.com/en/fair-info/" },
      { label: "SolarEX 2026 final raporu", url: "https://solarexistanbul.com/wp-content/uploads/2026/04/final-raporu-en-web.pdf" },
      { label: "TOBB 2027 fuar takvimi", url: "https://fuarlar.tobb.org.tr/FuarTakvimi/2027" },
    ],
  },
  {
    slug: "adipec",
    name: "ADIPEC",
    aka: ["ADIPEC Abu Dabi", "Abu Dhabi International Petroleum Exhibition"],
    sector: "enerji",
    calendarSector: "Enerji ve Doğal Kaynaklar",
    title: "ADIPEC 2027 Abu Dabi: Tarih, Rakamlar ve Milli Katılım",
    description:
      "ADIPEC 2027, 1–4 Kasım'da Abu Dabi ADNEC'te. 2026'da 2.260 katılımcı ve 240 bin katılım; Selten milli katılımı, 40.970 TL/m² destek ve vize bilgisi.",
    h1: "ADIPEC 2027: Abu Dabi Enerji Fuarı ve Konferansı",
    answer:
      "ADIPEC, Abu Dabi'de her yıl Kasım'da yapılan, dünyanın en büyük enerji fuarı ve konferanslarından biridir. 2027 edisyonu 1–4 Kasım 2027'de ADNEC Centre Abu Dhabi'de düzenlenecek. 2026'da 2.260 katılımcı firma ve 170 ülkeden yaklaşık 240 bin kişilik katılım açıklandı.",
    next: { start: "2027-11-01", end: "2027-11-04", label: "1–4 Kasım 2027", status: "kesin", venue: "ADNEC Centre Abu Dhabi", city: "Abu Dabi", country: "BAE", countryCode: "AE" },
    facts: [
      ["Sıklık", "Yıllık (Kasım başı)"],
      ["Organizatör", "dmg events; ev sahibi ADNOC"],
      ["Son edisyon", "2–5 Kasım 2026, ADNEC"],
      ["Ziyaret", "Ücretli kayıt; 18 yaş altı alınmaz"],
      ["Türkiye milli katılımı", "2026'da Selten, başvuru mercii DENİB"],
    ],
    website: "https://www.adipec.com",
    scale: {
      title: "ADIPEC 2026",
      items: [
        "2.260 katılımcı firma, 30 ülke pavyonu, 4 özel sektör bölgesi; alan tamamen satıldı",
        "170 ülkeden yaklaşık 240.000 katılım",
        "Dört günde 50.000'den fazla anlaşma, yaklaşık 67 milyar dolar (2025'e göre %26,4 artış)",
        "En çok katılımcı Çin, ABD ve İtalya'dan",
      ],
    },
    intro: [
      "ADIPEC, ulusal petrol şirketlerini, uluslararası enerji şirketlerini, EPC yüklenicilerini ve tedarikçileri bir araya getirir. Fuarla birlikte büyük bir teknik konferans programı yürür.",
      "Vana, boru, pompa, çelik konstrüksiyon ve mühendislik hizmeti veren Türk firmalar için Körfez enerji projelerine açılan ana kapıdır. Fuar, Bakanlık listesindeki en yüksek desteğe esas tutarlardan birine sahiptir.",
    ],
    products: [
      "Arama ve üretim, boru hattı, rafineri ve petrokimya ekipmanı",
      "Vana, pompa, kompresör, boru ve bağlantı elemanları",
      "Ölçüm ve otomasyon, endüstriyel dijitalleşme ve yapay zekâ",
      "LNG ve gaz, hidrojen, karbon yakalama ve emisyon azaltımı",
      "Denizcilik ve offshore enerji, mühendislik ve EPC",
    ],
    audience:
      "Ulusal petrol şirketleri, uluslararası enerji şirketleri, EPC yüklenicileri ve tedarik zinciri yöneticileri gelir. Bir üretici; bakım birimi, EPC satın almacısı ve saha operatörü için aynı sunumun farklı bölümlerini öne çıkarabilir.",
    exhibit:
      "İlgilendiğiniz teknik sektörü belirleyin. Kısa dosyanızda referans proje, servis bölgesi, teslim süresi ve tedarikçi yeterlilik belgelerini listeleyin. Büyük ekipman getirmeden uygulamayı göstermek için ölçekli parça veya paylaşılabilir saha verisi kullanılabilir. Tedarikçi kaydı (vendor registration) süreçlerini fuar öncesinde başlatın.",
    visit:
      "Sergi ve konferans oturumları için kayıt türlerini organizatör ekranından kontrol edin. Teknik iş ortağı, operatör ve EPC randevularını ayrı gruplandırarak alan geçişlerine zaman bırakın.",
    turkey:
      "ADIPEC 2026, Bakanlık'ın bireysel ve milli katılım listelerindeydi. 2027 edisyonu henüz listede yok.",
    support: {
      kind: "yurtdisi",
      rows: [
        { list: "2026 bireysel ve milli", edition: "ADIPEC 2026, 02–05.11.2026", base: "40.970", target: "43.896", micro: "43.896", org: "SELTEN / DENİB" },
        { list: "2025 bireysel", edition: "ADIPEC 2025, 03–06.11.2025", base: "32.367", target: "34.679", micro: "34.679" },
      ],
    },
    practical: [
      UAE_VISA,
      ["Ulaşım", "Zayed Uluslararası Havalimanı (AUH) ADNEC'e yaklaşık 25–30 dakika; Dubai'den karayoluyla 1–1,5 saat. İstanbul'dan Abu Dabi'ye direkt uçuşlar var."],
      ["Konaklama", "Fuar haftasında Abu Dabi otelleri çok dolar; ADNEC çevresi ve Khalifa City, alternatif olarak Dubai'den günlük servis."],
    ],
    faqs: [
      { q: "ADIPEC 2027 ne zaman?", a: "1–4 Kasım 2027'de ADNEC Centre Abu Dhabi'de." },
      { q: "ADIPEC Dubai'de mi?", a: "Hayır, Abu Dabi'de." },
      { q: "ADIPEC ne kadar büyük?", a: "2026'da 2.260 katılımcı firma, 30 ülke pavyonu ve 170 ülkeden yaklaşık 240 bin katılım." },
      { q: "Milli katılımı kim düzenliyor?", a: "2026'da Selten; destek başvuru mercii DENİB." },
      { q: "Devlet desteği ne kadar?", a: "2026'da desteğe esas tutar m² başına 40.970 TL (hedef ülke/sektör ve mikro-küçük için 43.896 TL)." },
      { q: "Ziyaretçi kaydı konferansların tamamını kapsıyor mu?", a: "Hayır, erişim kayıt türüne göre değişir; ilgilendiğiniz oturumların koşullarına bakın." },
    ],
    related: ["enlit-europe", "eif", "idex"],
    guides: ["dubai-bae-fuar-katilimi"],
    sources: [
      { label: "ADIPEC: kayıt, tarih ve mekân", url: "https://www.adipec.com/visit/registration/" },
      { label: "ADIPEC 2026 kapanış raporu", url: "https://www.adipec.com/press-media/insights/2026/11/record-breaking-adipec-2026-mobilises-us-67bn-in-deals-as-global-leaders-align-on-energy-resilience-and-security/" },
      { label: "Abu Dabi Medya Ofisi: ADIPEC 2026", url: "https://www.mediaoffice.abudhabi/en/energy/abu-dhabi-shapes-future-of-energy-resilience-and-security-as-record-breaking-adipec-2026-mobilises-us67bn-in-energy-investment/" },
    ],
  },
  {
    slug: "intersolar-europe",
    name: "Intersolar Europe",
    aka: ["The smarter E Europe", "Intersolar Münih"],
    sector: "enerji",
    calendarSector: "Enerji ve Doğal Kaynaklar",
    title: "Intersolar Europe 2027 Münih: The smarter E, Tarih ve Destek",
    description:
      "Intersolar Europe 2027, 8–10 Haziran'da Messe München'de. The smarter E Europe çatısı, 2026 rakamları, İTO milli katılımı ve tüm alt fuarları kapsayan destek.",
    h1: "Intersolar Europe 2027: Münih Güneş Enerjisi Fuarı",
    answer:
      "Intersolar Europe, güneş enerjisi sektörünün dünyadaki önde gelen fuarıdır ve The smarter E Europe çatısı altında depolama, e-mobilite ve enerji yönetimi fuarlarıyla birlikte Münih'te yapılır. 2027 edisyonu 8–10 Haziran 2027'de Messe München'de. 2026'da 52 ülkeden yaklaşık 2.650 firma ve 105 bin ziyaretçi bir araya geldi.",
    next: { start: "2027-06-08", end: "2027-06-10", label: "8–10 Haziran 2027", status: "kesin", venue: "Messe München", city: "Münih", country: "Almanya", countryCode: "DE" },
    facts: [
      ["Sıklık", "Yıllık (Mayıs–Haziran)"],
      ["Organizatör", "Solar Promotion GmbH ve Freiburg Wirtschaft Touristik und Messe (FWTM)"],
      ["Çatı altındaki fuarlar", "Intersolar Europe, ees Europe, Power2Drive Europe, EM-Power Europe"],
      ["Konferans (2027)", "7–8 Haziran 2027"],
      ["Türkiye milli katılımı", "2026'da İTO, başvuru mercii OAİB"],
    ],
    website: "https://www.intersolar.de",
    scale: {
      title: "The smarter E Europe 2026 (dört fuar toplam)",
      items: ["52 ülkeden yaklaşık 2.650 katılımcı", "163 ülkeden yaklaşık 105.000 profesyonel ziyaretçi (2025: 157 ülkeden 107.218)"],
    },
    intro: [
      "The smarter E Europe, güneşten depolamaya, şarj altyapısından şebeke yönetimine yenilenebilir enerji değer zincirinin tamamını kapsar. EPC şirketleri, kurulumcular, teknik distribütörler ve yatırımcılar PV bileşenleriyle depolama ve enerji yönetimini aynı ziyarette değerlendirebilir.",
      "Avrupa'ya panel, konstrüksiyon, kablo veya depolama çözümü satmak isteyen Türk firmalar için ana fuardır. Bakanlık desteği tüm alt fuarları kapsıyor.",
    ],
    products: [
      "Intersolar: PV modüller ve hücreler, inverterler, montaj ve izleme, üretim ekipmanı",
      "ees Europe: batarya hücreleri ve depolama sistemleri",
      "Power2Drive Europe: şarj altyapısı ve e-mobilite",
      "EM-Power Europe: enerji yönetimi, akıllı şebeke, ısı pompaları",
    ],
    audience:
      "Avrupa'daki kurulumcular, EPC'ler, distribütörler, proje geliştiriciler, enerji şirketleri ve sanayi alıcıları gelir. Depolama markası için ees Europe, PV ekipmanı için Intersolar daha ilgili alıcı profili sunar.",
    exhibit:
      "Ürün ailesine uygun sergiyi belirleyin. Farklı ülkelerdeki müşteriler için teknik verinin yanında servis bölgesi, referans kurulum ve teslim modeli hazırlayın.",
    visit:
      "Modül, inverter, depolama ve enerji yönetimi görüşmelerini ortak bir proje senaryosu üzerine kurun. Kayıt türünü görüşme ve konferans oturumu takvimine göre seçin.",
    turkey:
      "The smarter E Europe / Intersolar Europe 2026, Bakanlık'ın bireysel ve milli katılım listelerindeydi ve satır “tüm alt kırılımlarıyla” yazılıydı. 2027 edisyonu henüz listede yok.",
    support: {
      kind: "yurtdisi",
      rows: [
        { list: "2026 bireysel ve milli", edition: "THE SMARTER E EUROPE / INTERSOLAR EUROPE 2026 (tüm alt kırılımlarıyla), 23–25.06.2026", base: "21.810", target: "23.368", micro: "23.368", org: "İTO / OAİB" },
        { list: "2025 bireysel", edition: "THE SMARTER E EUROPE / INTERSOLAR EUROPE 2025, 07–09.05.2025", base: "15.197", target: "16.283", micro: "16.283" },
      ],
    },
    practical: [
      ["Vize", "Türk vatandaşları Almanya için Schengen vizesi alır."],
      ["Ulaşım", "Münih Havalimanı (MUC) Messe München'e yaklaşık 30–40 dakika; şehir merkezinden U2 metrosu (Messestadt)."],
      ["Konaklama", "Haziran'da Münih'te başka büyük etkinlikler de olur; otel fiyatları yükselir. Messestadt ve doğu ilçeleri pratik."],
    ],
    faqs: [
      { q: "Intersolar Europe 2027 ne zaman?", a: "Sergi 8–10 Haziran 2027'de Münih'te; konferans 7–8 Haziran." },
      { q: "The smarter E Europe nedir?", a: "Intersolar Europe, ees Europe, Power2Drive Europe ve EM-Power Europe fuarlarını kapsayan ortak çatı." },
      { q: "Fuar ne kadar büyük?", a: "2026'da 52 ülkeden yaklaşık 2.650 katılımcı ve 163 ülkeden yaklaşık 105 bin ziyaretçi." },
      { q: "Milli katılımı kim düzenliyor?", a: "2026'da İTO; destek başvuru mercii OAİB." },
      { q: "Devlet desteği ne kadar?", a: "2026'da desteğe esas tutar m² başına 21.810 TL; tüm alt fuarlar kapsamda." },
      { q: "RE+ ile Intersolar arasında nasıl seçim yapılır?", a: "RE+ ABD temiz enerji pazarına, Intersolar Avrupa güneş ve entegre enerji ekosistemine erişim için değerlendirilir." },
    ],
    related: ["snec", "re-plus", "solarex-istanbul", "enlit-europe"],
    guides: ["almanya-fuar-katilimi"],
    sources: [
      { label: "Messe München: Intersolar Europe 2027", url: "https://messe-muenchen.de/en/events/intersolar-europe-2027.html" },
      { label: "Intersolar: 2026 kapanış bülteni", url: "https://www.intersolar.de/press-release/post-show" },
      { label: "Messe München: The smarter E Europe 2027", url: "https://messe-muenchen.de/en/events/the-smarter-e-europe-2027.html" },
    ],
  },
  {
    slug: "snec",
    name: "SNEC PV Power Expo",
    aka: ["SNEC", "SNEC Şanghay", "SNEC PV+"],
    sector: "enerji",
    calendarSector: "Enerji ve Doğal Kaynaklar",
    title: "SNEC 2027 Şanghay: PV Power Expo Tarihi ve Rehberi",
    description:
      "SNEC PV Power Expo 2027, 2–4 Haziran'da Şanghay NECC'de. 2026 rakamları, PV ve depolama kapsamı, Çin vizesi ve fuarın destek listesinde olmadığı bilgisi.",
    h1: "SNEC PV Power Expo 2027: Şanghay Güneş Enerjisi Fuarı",
    answer:
      "SNEC, Şanghay'da her yıl Haziran'da yapılan dünyanın en büyük güneş enerjisi ve enerji depolama fuarlarından biridir. 20. edisyon 2–4 Haziran 2027'de National Exhibition and Convention Center'da (NECC) düzenlenecek. Fuar Bakanlık destek listelerinde yer almıyor; Türk firmalar çoğunlukla tedarikçi bulmak için ziyaretçi olarak katılır.",
    next: { start: "2027-06-02", end: "2027-06-04", label: "2–4 Haziran 2027", status: "kesin", venue: "National Exhibition and Convention Center (NECC)", city: "Şanghay", country: "Çin", countryCode: "CN" },
    facts: [
      ["Sıklık", "Yıllık (Haziran)"],
      ["Organizatör", "Shanghai New Energy Industry Association ve organizasyon ortakları"],
      ["Son edisyon", "19. SNEC: 3–5 Haziran 2026"],
      ["Eş zamanlı", "SNEC ES+ (enerji depolama ve batarya), aynı tarihlerde"],
    ],
    website: "https://snec-pv.com",
    scale: {
      title: "SNEC 2026",
      items: [
        "Yaklaşık 115.000 ziyaretçi ve 3.000'den fazla katılımcı (pv magazine, organizatöre atıfla)",
        "İlk kez enerji depolama katılımcıları saf PV üreticilerini sergi alanında geçti; fuarda 92–97 GWh depolama anlaşması bildirildi",
        "Sektör basınına göre ziyaretçi sayısı önceki edisyonlara göre düştü",
      ],
    },
    intro: [
      "Dünyanın PV üretim zincirinin büyük bölümü Çin'de olduğu için SNEC, hücre, modül, malzeme, üretim hattı ve depolama tedarikçilerini tek yerde görmenin en hızlı yoludur.",
      "Türk panel üreticileri hammadde ve ekipman tedariki, proje şirketleri ise fiyat ve teknoloji takibi için fuarı ziyaret eder. Stant açacak firmalar için Bakanlık desteği yoktur.",
    ],
    products: [
      "Polisilikon, wafer, hücre ve modül üretimi",
      "Üretim ekipmanları, hat otomasyonu ve malzemeler",
      "İnverterler, montaj ve takip sistemleri",
      "Enerji depolama, batarya hücreleri ve sistemleri (SNEC ES+)",
      "Akıllı enerji ve hidrojen",
    ],
    audience:
      "İthalatçılar, satın alma ve üretim mühendisleri, proje ekipleri ve teknoloji sağlayıcıları farklı ihtiyaçlarla fuara gelir.",
    exhibit:
      "Hedefiniz makine, bileşen veya proje çözümü satmaksa Çince ya da iki dilli kısa teknik broşür hazırlayın. Randevuda üretim senaryosu, kurulu hat örneği, kabul kriteri ve hizmet bölgesi hakkında net cevap verin. Yerel temsilciyle satış öncesi ve sonrası sorumlulukları belirleyin.",
    visit:
      "Modül veya hücre tedarikinde seri ürün tanımını, kalite dosyasını, garantiyi, fabrika denetimini ve termin bilgisini aynı görüşmede isteyin. Teklifleri karşılaştırmak için ortak teknik form kullanın.",
    support: {
      kind: "yok",
      rows: [],
      note: "SNEC, Ticaret Bakanlığı'nın 2025, 2026 ve 2027 bireysel ve milli katılım listelerinde yer almıyor; stant açan firmalar yurt dışı fuar desteğinden yararlanamaz.",
    },
    practical: [
      ["Vize", "Türk vatandaşları Çin için iş vizesi almalıdır; davet mektubu gerekebilir. Transit vize muafiyeti iş amaçlı ziyaret için yeterli değildir. Güncel koşulları Çin Büyükelçiliği'nden kontrol edin."],
      ["Ulaşım", "NECC, Şanghay Hongqiao Havalimanı ve Hongqiao tren istasyonunun yanında (metro hat 2 ve 17). Pudong Havalimanı'na yaklaşık 1 saat. İstanbul'dan Şanghay'a direkt uçuş var."],
      ["İletişim", "Çin'de Google, WhatsApp ve birçok Batı uygulaması çalışmaz; WeChat ve yerel ödeme uygulamalarını önceden hazırlayın."],
    ],
    faqs: [
      { q: "SNEC 2027 ne zaman?", a: "2–4 Haziran 2027'de Şanghay'da, National Exhibition and Convention Center'da." },
      { q: "SNEC ne kadar büyük?", a: "2026'da 3.000'den fazla katılımcı ve yaklaşık 115 bin ziyaretçi." },
      { q: "SNEC devlet desteğinden yararlanır mı?", a: "Hayır. Fuar Bakanlık'ın 2025–2027 destek listelerinde yer almıyor." },
      { q: "Depolama şirketleri de sergiliyor mu?", a: "Evet. 2026'da depolama katılımcıları sergi alanında PV üreticilerini geçti; SNEC ES+ aynı tarihlerde yapılıyor." },
      { q: "Çin için vize gerekir mi?", a: "Evet, Türk vatandaşları iş vizesi almalıdır." },
    ],
    related: ["intersolar-europe", "re-plus", "solarex-istanbul"],
    guides: ["cin-fuar-katilimi"],
    sources: [
      { label: "SNEC PV 2027: tarih ve mekân", url: "https://snec-pv.com/channel/Time_venue" },
      { label: "pv magazine: SNEC 2026 değerlendirmesi", url: "https://www.pv-magazine.com/2026/06/08/key-takeaways-from-snec-2026-in-shanghai/" },
      { label: "Energy-Storage.news: SNEC 2026", url: "https://www.energy-storage.news/snec-2026-bess-overtakes-pv-modules-in-expo-floor-space-more-than-97gwh-of-deals-signed/" },
    ],
  },
  {
    slug: "enlit-europe",
    name: "Enlit Europe",
    aka: ["Enlit", "European Utility Week"],
    sector: "enerji",
    calendarSector: "Enerji ve Doğal Kaynaklar",
    title: "Enlit Europe 2027 Paris: Enerji Dönüşümü Fuarı Rehberi",
    description:
      "Enlit Europe 2027, 16–18 Kasım'da Paris'te. Şebeke, sayaç ve enerji dijitalleşmesi kapsamı, 2026 Viyana edisyonu, MERİDYEN milli katılımı ve destek bilgisi.",
    h1: "Enlit Europe 2027: Paris Enerji Dönüşümü Fuarı",
    answer:
      "Enlit Europe, Avrupa'nın elektrik şebekeleri ve enerji dönüşümü odaklı en büyük fuar ve konferanslarından biridir ve her yıl farklı bir Avrupa şehrinde yapılır. 2027 edisyonu 16–18 Kasım 2027'de Paris'te düzenlenecek; 2026 edisyonu Viyana'daydı. Fuar alanının adı henüz açıklanmadı.",
    next: { start: "2027-11-16", end: "2027-11-18", label: "16–18 Kasım 2027", status: "kesin", venue: "Paris (fuar alanı açıklanacak)", city: "Paris", country: "Fransa", countryCode: "FR" },
    facts: [
      ["Sıklık", "Yıllık; şehir her yıl değişir (2025 Bilbao, 2026 Viyana, 2027 Paris)"],
      ["Organizatör", "Enlit World (Clarion Energy)"],
      ["Son edisyon", "10–12 Kasım 2026, Viyana"],
      ["Türkiye milli katılımı", "2026'da MERİDYEN, başvuru mercii İMMİB"],
    ],
    website: "https://www.enlit.world/enlit-europe",
    scale: {
      title: "Ölçek",
      items: ["2026 Viyana için organizatör hedefi: toplam 15.000 sektör uzmanı, 750'den fazla katılımcı firma, 600'den fazla konuşmacı (kesin sonuç yayımlanmadı)"],
    },
    intro: [
      "Enlit Europe, elektrik üreticilerini, şebeke işletmecilerini, enerji tedarikçilerini ve teknoloji sağlayıcılarını fuar ve zirve formatında buluşturur.",
      "Trafo, kablo, şalt, akıllı sayaç ve enerji yazılımı üreten Türk firmalar için Avrupa şebeke yatırımlarına açılan bir kapıdır. Şehir her yıl değiştiği için seyahat ve lojistik bilgisi her edisyonda yeniden planlanmalıdır.",
    ],
    products: [
      "Şebeke teknolojileri: iletim ve dağıtım ekipmanı, trafo, kablo, şalt",
      "Akıllı sayaç ve ölçüm, enerji veri yönetimi",
      "Şebeke otomasyonu, dijitalleşme ve siber güvenlik",
      "Esneklik, depolama ve dağıtık üretim",
      "E-mobilite, hidrojen, enerji perakendesi yazılımları",
    ],
    audience:
      "Dağıtım ve iletim şirketleri, bağımsız elektrik üreticileri, enerji tedarikçileri, düzenleyiciler ve büyük endüstriyel enerji kullanıcıları gelir.",
    exhibit:
      "Teknik çözümü bir şebeke, sayaç veya müşteri problemi üzerinden anlatın. Proje verisinde kurulum ölçeği, öncesi ve sonrası ölçütleri ve birlikte çalışılan sistemler anlaşılır olsun. Uluslararası ortak arıyorsanız pilot proje süreci ile ticari dağıtım teklifini ayrı planlayın.",
    visit:
      "Pano ekipmanı, sayaç veya veri platformu alımında sistemin entegrasyon sınırlarını randevu öncesi paylaşın. Fuar alanı ile konferans erişimi ayrı biletlidir; zirve ve uygulama örnekleri programını önceden seçin.",
    turkey:
      "Enlit Europe 2026, Bakanlık'ın bireysel ve milli katılım listelerindeydi. 2027 edisyonu henüz listede yok.",
    support: {
      kind: "yurtdisi",
      rows: [{ list: "2026 bireysel ve milli", edition: "ENLIT EUROPE 2026 (Viyana), 10–12.11.2026", base: "21.036", micro: "31.554", org: "MERİDYEN / İMMİB" }],
      note: "2026 satırında hedef ülke/sektör tutarı tanımlanmamış; mikro ve küçük işletmeler için daha yüksek tutar uygulanıyor.",
    },
    practical: [
      ["Vize", "Türk vatandaşları Fransa için Schengen vizesi alır."],
      ["Ulaşım", "Paris'e CDG ve Orly havalimanlarından ulaşılır; fuar alanı açıklandığında ulaşım planını güncelleyin."],
    ],
    faqs: [
      { q: "Enlit Europe 2027 nerede ve ne zaman?", a: "16–18 Kasım 2027'de Paris'te. Fuar alanının adı henüz açıklanmadı." },
      { q: "Enlit Europe her yıl aynı şehirde mi?", a: "Hayır. 2025 Bilbao, 2026 Viyana, 2027 Paris." },
      { q: "Enlit Europe hangi şirketlere hitap ediyor?", a: "Şebeke işletmecisi, elektrik üreticisi, enerji tedarikçisi ve altyapı çözümleri geliştiren teknoloji firmalarına." },
      { q: "Milli katılım var mı?", a: "2026'da MERİDYEN düzenledi, başvuru mercii İMMİB." },
      { q: "Devlet desteği ne kadar?", a: "2026'da desteğe esas tutar m² başına 21.036 TL; mikro ve küçük işletmeler için 31.554 TL." },
    ],
    related: ["intersolar-europe", "adipec", "eif"],
    guides: ["fransa-paris-fuar-katilimi"],
    sources: [
      { label: "Enlit Europe: 2027 tarih ve şehir", url: "https://www.enlit.world/enlit-europe/about" },
      { label: "Enlit Europe: ziyaretçi profili", url: "https://www.enlit.world/enlit-europe/visit" },
    ],
  },
  {
    slug: "re-plus",
    name: "RE+",
    aka: ["RE Plus", "Solar Power International", "RE+ Las Vegas"],
    sector: "enerji",
    calendarSector: "Enerji ve Doğal Kaynaklar",
    title: "RE+ 2027 Las Vegas: Temiz Enerji Fuarı, Tarih ve Destek",
    description:
      "RE+ 2027, 15–18 Kasım'da Las Vegas Convention Center'da. 2025 rakamları, DOMİNO milli katılımı, Bakanlık listesinin en yüksek m² desteği ve ABD pazarı ipuçları.",
    h1: "RE+ 2027: Las Vegas Temiz Enerji Fuarı",
    answer:
      "RE+ (eski adıyla Solar Power International), Kuzey Amerika'nın en büyük temiz enerji fuarıdır. RE+ 2027, 15–18 Kasım 2027'de Las Vegas Convention Center'da yapılacak. 2025'te 1.325 firma ve 37 binden fazla profesyonel katıldı. Fuar, 2026'da Bakanlık listesindeki en yüksek m² başına destek tutarına sahipti.",
    next: { start: "2027-11-15", end: "2027-11-18", label: "15–18 Kasım 2027", status: "kesin", venue: "Las Vegas Convention Center", city: "Las Vegas", country: "ABD", countryCode: "US" },
    facts: [
      ["Sıklık", "Yıllık; ana fuar 2026–2028 arası Las Vegas Convention Center'da"],
      ["Organizatör", "RE+ Events (SEIA ve SEPA)"],
      ["Son edisyon", "RE+ 26: 16–19 Kasım 2026, Las Vegas"],
      ["Türkiye milli katılımı", "2026'da DOMİNO, başvuru mercii İMMİB"],
    ],
    website: "https://www.re-plus.com",
    scale: {
      title: "Son kesin rakamlar",
      items: [
        "RE+ 25 (Las Vegas): 37.000'den fazla sektör profesyoneli, 1.325 katılımcı firma",
        "RE+ 24 (Anaheim): yaklaşık 40.000 katılımcı (rekor)",
        "RE+ 26 sonuçları henüz yayımlanmadı",
      ],
    },
    intro: [
      "RE+, güneş enerjisi, depolama, mikro şebeke, rüzgâr, hidrojen ve elektrikli ulaşım altyapısını aynı temiz enerji pazarı etkinliğinde bir araya getirir. ABD'de ticari ortak ve pilot proje bağlantısı arayan enerji firmaları için değerlendirilebilecek bir fuardır.",
      "ABD'de gümrük vergileri, menşe kuralları ve yerli üretim teşvikleri pazara girişte belirleyicidir; fuar öncesi bu koşullar netleştirilmelidir. Vize, gümrük ve menşe kuralları nedeniyle hazırlık diğer fuarlardan uzun sürer.",
    ],
    products: [
      "PV modüller, inverterler, montaj ve tracker sistemleri",
      "Enerji depolama ve bataryalar",
      "Şebeke ve mikro şebeke çözümleri, şebeke yazılımı",
      "EV şarj altyapısı",
      "Kurulum ekipmanı, finansman ve hizmetler",
    ],
    audience:
      "Proje geliştiriciler, kurulumcular, EPC'ler, elektrik şirketleri ve distribütörler gelir. Güç elektroniği veya depolama çözümünde proje ölçeği, yerel teknik destek ve saha ekipleri arasındaki sorumluluk paylaşımı görüşmenin temelidir.",
    exhibit:
      "ABD'de hedeflediğiniz uygulama için uygunluk belgelerinizi, servis yol haritanızı ve kullanılabilir ürün konfigürasyonlarını netleştirin. Tanıtımı arazi tipi proje, ticari çatı veya endüstriyel depolama gibi bir veya iki uygulama etrafında kurun.",
    visit:
      "Randevuları teknoloji sağlayıcısı, proje sahibi ve ticari kanal olarak gruplandırın. Ekipman görüşmelerinde teknik teklif ile proje teslim süresini ayrı değerlendirin.",
    turkey:
      "RE+ 2026, Bakanlık'ın bireysel ve milli katılım listelerindeydi. 2027 edisyonu henüz listede yok.",
    support: {
      kind: "yurtdisi",
      rows: [
        { list: "2026 bireysel ve milli", edition: "RE+ SOLAR POWER INTERNATIONAL 2026, 16–19.11.2026", base: "46.186", target: "49.485", micro: "49.485", org: "DOMİNO / İMMİB" },
        { list: "2025 bireysel", edition: "RE+ SOLAR POWER INTERNATIONAL, 08–11.09.2025", base: "28.766", target: "30.820", micro: "30.820" },
      ],
    },
    practical: [
      US_VISA,
      ["Ulaşım", "Harry Reid Uluslararası Havalimanı (LAS) Las Vegas Convention Center'a yaklaşık 10–15 dakika; LVCC Loop ve monoray. İstanbul'dan direkt uçuş yok."],
      ["Konaklama", "LVCC çevresi ve Strip'in kuzeyi pratik; aynı hafta başka büyük etkinlik varsa fiyatlar sıçrar."],
    ],
    notice: ["RE+ fuarı Eylül'den Kasım'a alındı; eski takvimler Eylül tarihini gösterebilir."],
    faqs: [
      { q: "RE+ 2027 ne zaman?", a: "15–18 Kasım 2027'de Las Vegas Convention Center'da." },
      { q: "RE+ 2027 Anaheim'da mı?", a: "Hayır, 2027 ana fuarı Las Vegas Convention Center'da." },
      { q: "RE+ ile Solar Power International aynı mı?", a: "Evet, RE+ fuarın yeni adıdır." },
      { q: "RE+ ne kadar büyük?", a: "2025'te 1.325 katılımcı firma ve 37 binden fazla sektör profesyoneli." },
      { q: "Devlet desteği ne kadar?", a: "2026'da desteğe esas tutar m² başına 46.186 TL (hedef ülke/sektör ve mikro-küçük için 49.485 TL); Bakanlık listesinin en yüksek tutarlarından biri." },
      { q: "ABD pazarına girişte neye dikkat edilmeli?", a: "Gümrük vergileri, menşe kuralları ve yerli üretim teşvikleri; fuar öncesi uzman görüşü alınmalı." },
    ],
    related: ["intersolar-europe", "snec", "solarex-istanbul"],
    guides: ["amerika-abd-fuar-katilimi"],
    sources: [
      { label: "RE+: gelecek tarihler", url: "https://www.re-plus.com/about/future-dates/" },
      { label: "SEIA: RE+ 2027", url: "https://seia.org/events/re-2027/" },
      { label: "Solar Power World: RE+ 25 rakamları", url: "https://www.solarpowerworldonline.com/2025/09/re-2025-clocks-37k-attendees-over-1000-exhibitors/" },
    ],
  },
  {
    slug: "eif",
    name: "EIF Enerji Fuarı",
    aka: ["EIF", "EIF Enerji Dönüşüm Fuarı ve Kongresi", "EIF Antalya"],
    sector: "enerji",
    calendarSector: "Enerji ve Doğal Kaynaklar",
    title: "EIF Enerji Dönüşüm Fuarı ve Kongresi: Tarih ve Katılım",
    description:
      "EIF Enerji Dönüşüm Fuarı ve Kongresi 2026'da 5–7 Kasım'da Antalya ANFAŞ'ta yapıldı; 2027 Türkiye tarihi bekleniyor. Kapsam, B2B programı ve yurt içi destek bilgisi.",
    h1: "EIF Enerji Dönüşüm Fuarı ve Kongresi",
    answer:
      "EIF, enerji dönüşümünü konu alan uluslararası bir fuar ve kongredir. Son Türkiye edisyonu 5–7 Kasım 2026'da Antalya ANFAŞ Fuar ve Kongre Merkezi'nde Domino Fuarcılık tarafından düzenlendi. Bir sonraki Türkiye edisyonunun tarihi henüz açıklanmadı. Fuar Bakanlık'ın 2026 prestijli yurt içi fuar listesindeydi.",
    next: { label: "2027 Türkiye tarihi açıklanmadı", status: "aciklanmadi", venue: "Son edisyon: ANFAŞ Fuar ve Kongre Merkezi", city: "Antalya", country: "Türkiye", countryCode: "TR" },
    facts: [
      ["Sıklık", "Yıllık"],
      ["Organizatör", "Domino Fuarcılık (Domino Exhibitions)"],
      ["Son edisyon", "5–7 Kasım 2026, ANFAŞ Antalya"],
      ["Uluslararası edisyon", "EIF Energy Transition Expo Romania: 20–21 Mayıs 2027, Bükreş (ayrı etkinlik)"],
    ],
    website: "https://www.eif2050.com",
    scale: {
      title: "EIF 2026",
      items: [
        "Organizatör hedefi: yaklaşık 200 firma, 30.000 m² alan, 30.000'den fazla ziyaretçi (kesin sonuç yayımlanmadı)",
        "B2B programında 12 ülkeden 44 uluslararası sektör temsilcisi",
      ],
    },
    intro: [
      "EIF, enerji yatırımcılarını, dağıtım şirketlerini, ekipman üreticilerini ve kamu temsilcilerini kongre ve fuar formatında bir araya getirir. Kongre tarafında yatırım, finansman, mevzuat ve uygulama örnekleri ele alınır.",
      "Yabancı ticaret heyetleriyle yapılan B2B görüşmeler, yerli enerji ekipmanı üreticileri için ihracat bağlantısı kurma fırsatı sunar. Seyahat planından önce Türkiye ve yurt dışı edisyonların adını açıkça kontrol edin.",
    ],
    products: [
      "Güneş ve rüzgâr enerjisi ekipmanları, inverterler",
      "Enerji depolama ve güç sistemleri",
      "Şebeke, trafo ve kablo",
      "Enerji verimliliği, hidrojen, elektrikli araç şarj",
      "EPC, proje geliştirme, danışmanlık ve finansman",
    ],
    audience:
      "Enerji yatırımcıları, dağıtım şirketleri, EPC firmaları, sanayi tesisleri, kamu kurumları ve yabancı ticaret heyetleri gelir.",
    exhibit:
      "Yerel proje sahibi arayan firmalar büyüklük, teknoloji ve hedef teslim takvimine göre görüşme formu oluşturabilir. Kongreye konuşmacı veya sponsor olarak katılmayı düşünüyorsanız stant ve oturum başvurularını organizatörden ayrı doğrulayın.",
    visit:
      "Enerji projeniz için firma listesi oluştururken kongre konuşmacılarını, sergi katılımcılarını ve potansiyel dağıtıcıları farklı amaçlara göre değerlendirin.",
    support: {
      kind: "yurtici",
      rows: [{ list: "2026 yurt içi (prestijli)", edition: "EIF 2026 Enerji Dönüşümü Fuarı, 05–07.11.2026", base: "6.900", org: "AKİB" }],
    },
    practical: [
      ["Ulaşım", "ANFAŞ, Antalya Havalimanı'na yaklaşık 10–15 dakika; İstanbul ve Ankara'dan sık uçuş var."],
      ["Konaklama", "Kasım başı Antalya'da sezon sonuna denk gelir; Lara ve Kundu otelleri yakın ve yaz sezonuna göre uygun fiyatlıdır."],
    ],
    notice: ["Bükreş'teki EIF Energy Transition Expo Romania (20–21 Mayıs 2027) Türkiye edisyonundan ayrı bir etkinliktir."],
    faqs: [
      { q: "EIF 2026 nerede yapıldı?", a: "5–7 Kasım 2026'da Antalya ANFAŞ Fuar ve Kongre Merkezi'nde." },
      { q: "EIF Türkiye 2027 ne zaman?", a: "Bir sonraki Türkiye edisyonunun tarihi henüz açıklanmadı." },
      { q: "Bükreş'teki EIF hangi günlerde?", a: "20–21 Mayıs 2027'de; Türkiye edisyonundan ayrı bir etkinlik." },
      { q: "EIF'i kim düzenliyor?", a: "Domino Fuarcılık." },
      { q: "Devlet desteğinden yararlanır mı?", a: "2026 yurt içi prestijli fuar listesindeydi (m² başına 6.900 TL, başvuru mercii AKİB)." },
    ],
    related: ["solarex-istanbul", "enlit-europe", "adipec"],
    sources: [
      { label: "EIF Türkiye: organizatör bilgisi", url: "https://www.eif2050.com/tr/hakkimizda" },
      { label: "EIF Bükreş 2027", url: "https://eifworldexpo.com/bucharest-27" },
      { label: "Foreks: EIF 2026, 12 ülkeden 44 temsilci", url: "https://www.foreks.com/haber/detay/6af1a30d62bc3b2568f2fa48/FRKS/tr/eif-2026-12-ulkeden-44-uluslararasi-temsilci-turk-enerji-sektoruyle-bulustu-09-11-26/" },
    ],
  },
];
