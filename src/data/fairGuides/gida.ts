import type { FairGuide } from "./types";

const SCHENGEN = (country: string): [string, string] => ["Vize", `Türk vatandaşları ${country} için Schengen vizesi alır. Fuar dönemlerinde randevu yoğun olduğu için başvuruyu 3–6 ay önceden planlayın.`];
const UAE_VISA: [string, string] = ["Vize", "Umuma mahsus pasaportla BAE'ye gitmeden önce e-vize alınmalıdır; kapıda vize uygulanmıyor. 2026 harcı tek giriş için 225, çok giriş için 700 BAE dirhemi."];
const RUSSIA_VISA: [string, string] = ["Vize ve ödeme", "Türk vatandaşları Rusya'ya kısa süreli seyahatlerde vizesiz girebilir (güncel kalış süresini Dışişleri Bakanlığı'ndan kontrol edin). Yurt dışında çıkarılmış Visa ve Mastercard kartlar Rusya'da çalışmıyor; nakit ve ödeme planını önceden yapın."];
const CROCUS: [string, string] = ["Ulaşım", "Crocus Expo, Moskova'nın kuzeybatısında Krasnogorsk'ta; metro Myakinino istasyonu fuar alanına bağlı. Şeremetyevo Havalimanı'na yaklaşık 30–40 dakika. İstanbul'dan Moskova'ya direkt uçuşlar var."];

export const gidaGuides: FairGuide[] = [
  {
    slug: "anuga",
    name: "Anuga",
    aka: ["Anuga Köln", "Anuga Cologne"],
    sector: "gida",
    calendarSector: "Gıda, İçecek ve Mutfak (Horeca)",
    title: "Anuga 2027 Köln Gıda Fuarı: Tarih, Türk Katılımı, Destek",
    description:
      "Anuga 2027, 9–13 Ekim'de Köln'de. 10 ihtisas fuarı, 2025 rakamları, 413 Türk firması ve İTO milli katılımı, Anuga FoodTec farkı ve konaklama ipuçları.",
    h1: "Anuga 2027: Köln Gıda ve İçecek Fuarı",
    answer:
      "Anuga, Köln'de iki yılda bir yapılan dünyanın en büyük gıda ve içecek fuarıdır. Sonraki edisyon 9–13 Ekim 2027'de Koelnmesse'de düzenlenecek. 2025'te 110 ülkeden 8.015 firma ve 145 binden fazla profesyonel ziyaretçi katıldı; Türkiye 413 firmayla en kalabalık dördüncü ülke oldu.",
    next: { start: "2027-10-09", end: "2027-10-13", label: "9–13 Ekim 2027", status: "kesin", venue: "Koelnmesse", city: "Köln", country: "Almanya", countryCode: "DE" },
    facts: [
      ["Sıklık", "İki yılda bir (tek yıllar); çift yıllarda SIAL Paris yapılır"],
      ["Organizatör", "Koelnmesse GmbH, Alman gıda perakendecileri federasyonu BVLH ile"],
      ["Son edisyon", "Anuga 2025: 4–8 Ekim 2025"],
      ["Ziyaret", "Yalnızca profesyonel ziyaretçi"],
      ["Türkiye milli katılımı", "İstanbul Ticaret Odası (İTO)"],
    ],
    website: "https://www.anuga.com",
    scale: {
      title: "Anuga 2025 rakamları",
      items: [
        "110 ülkeden 8.015 katılımcı; katılımcıların %94'ü yurt dışından (Koelnmesse)",
        "190'dan fazla ülkeden 145.000'i aşan profesyonel ziyaretçi; %80'i yurt dışından",
        "Yaklaşık 300.000 m² brüt alan; tarihinin en büyük edisyonu",
        "Türkiye: 413 firma, bunların 312'si İTO milli pavyonunda; 78 ülke pavyonu arasında en büyük alan Türkiye'nin (İTO açıklaması)",
      ],
    },
    intro: [
      "Anuga, et ve süt ürünlerinden dondurulmuş gıdaya, içecekten organik ve alternatif proteinlere kadar on ayrı ihtisas fuarını tek çatı altında toplar. Avrupa'nın perakende zincirleri, ithalatçıları, toptancıları ve özel marka alıcıları burada tedarikçi arar.",
      "Türk gıda ihracatçıları için Avrupa pazarının en önemli vitrinlerinden biridir. Fuar dolu çıktığı için stant, vize ve özellikle Köln'de otel planlaması bir yıl önceden başlamalıdır. Anuga Taste Innovation Show, yeni ürünleri kategoriler arasında incelemek için iyi bir başlangıç noktasıdır.",
    ],
    products: [
      "Anuga Fine Food (şarküteri, paketli gıda), Anuga Drinks, Anuga Hot Beverages",
      "Anuga Meat, Anuga Frozen Food, Anuga Chilled & Fresh Food",
      "Anuga Dairy, Anuga Bread & Bakery",
      "Anuga Organic ve Anuga Alternatives (bitkisel ve alternatif proteinler)",
      "Özel marka (private label) ve yenilik alanları",
    ],
    audience:
      "Perakende zincirleri ve indirim marketleri, ithalatçılar, toptancılar, HoReCa satın alma ekipleri ve özel marka alıcıları gelir. Kuru meyve ve kuruyemiş, makarna, bakliyat, şekerleme ve çikolata, süt ürünleri, dondurulmuş ürün, zeytin ve zeytinyağı ihracatçıları ile özel marka üretimi yapan Türk firmalar için uygundur.",
    exhibit:
      "Perakende alıcısına raf ömrü, koli ve palet yerleşimi, ürün hacmi ve termin bilgisi hazırlayın. Market markası için teklif veriyorsanız ambalaj seçeneklerini ve minimum siparişi ayrı bir dosyada gösterin. Milli pavyon başvuruları İTO üzerinden genellikle fuardan bir yıldan fazla önce açılır; bireysel katılımda Koelnmesse'ye doğrudan başvurulur.",
    visit:
      "İlk gün hedef ürün salonunda yeni ürünleri ve ambalajı inceleyin. Görüşmelerin bir kısmını perakende, bir kısmını ithalat ve dağıtım firmalarına ayırın. Tadım saatleriyle planlı satın alma randevularını aynı ekip takviminde yönetin.",
    turkey:
      "Türkiye milli katılımını İstanbul Ticaret Odası düzenler. Anuga 2025, Bakanlık'ın 2025 bireysel katılım listesindeydi; Anuga 2027 henüz 2027 listelerinde yok (listeler kısmi).",
    support: {
      kind: "yurtdisi",
      rows: [{ list: "2025 bireysel", edition: "ANUGA 2025, 04–08.10.2025", base: "20.544", target: "22.012", micro: "22.012" }],
      note: "Anuga FoodTec 2027 (23–26 Şubat 2027, Köln) ayrı bir fuardır ve 2027 listesinde 24.126 TL/m² ile yer alıyor (milli katılım SENEXPO, başvuru mercii EİB).",
    },
    practical: [
      SCHENGEN("Almanya"),
      ["Ulaşım", "Köln/Bonn Havalimanı (CGN) yaklaşık 20 dakika, Düsseldorf (DUS) yaklaşık 45 dakika. Köln Messe/Deutz istasyonu fuar alanının yanında."],
      ["Konaklama", "Anuga haftasında Köln otelleri çok pahalanır; Düsseldorf, Bonn ve Leverkusen alternatif. Oteli bir yıl önceden ayarlayın."],
    ],
    notice: [
      "Anuga FoodTec, gıda üretim teknolojileri fuarıdır ve 2027'de Şubat'ta yapılır.",
      "Anuga Select (Brezilya, Japonya, Çin, Hindistan) ve THAIFEX-Anuga Asia, Koelnmesse'nin yurt dışı uzantılarıdır.",
    ],
    faqs: [
      { q: "Anuga 2027 ne zaman?", a: "9–13 Ekim 2027'de Köln'de, Koelnmesse fuar alanında." },
      { q: "Anuga kaç yılda bir yapılır?", a: "İki yılda bir, tek yıllarda. Çift yıllarda Paris'te SIAL düzenlenir." },
      { q: "Anuga ne kadar büyük?", a: "2025'te 110 ülkeden 8.015 firma ve 190'dan fazla ülkeden 145 binden fazla profesyonel ziyaretçi." },
      { q: "Anuga'ya kaç Türk firması katıldı?", a: "2025'te 413 Türk firması; 312'si İTO'nun milli pavyonundaydı." },
      { q: "Anuga ile Anuga FoodTec aynı fuar mı?", a: "Hayır. Anuga gıda ve içecek ticaretine, Anuga FoodTec gıda üretim teknolojilerine odaklanır." },
      { q: "Anuga devlet desteğinden yararlanır mı?", a: "2025 edisyonu Bakanlık bireysel katılım listesindeydi (m² başına 20.544 TL). 2027 edisyonu için liste güncellendiğinde bilgi eklenecek." },
    ],
    related: ["sial-paris", "gulfood", "alimentaria", "biofach"],
    guides: ["almanya-fuar-katilimi"],
    sources: [
      { label: "Anuga: fuar künyesi", url: "https://www.anuga.com/trade-fair/anuga/facts-figures/" },
      { label: "Anuga basın bültenleri (2027 tarihi)", url: "https://www.anuga.com/press/press-releases/press-releases-of-anuga" },
      { label: "Anuga 2025 sonuçları", url: "https://www.yumda.com/en/news/1187325/anuga-2025-writes-history-biggest-business-and-innovation-platform-of-the-global-food-industry.html" },
      { label: "Ekonomi Gazetesi: Anuga'da Türk katılımı", url: "https://www.ekonomigazetesi.com/ekonomi/avdagic-gida-enflasyonunu-asagi-cekebilmek-elimizde-61045" },
    ],
  },
  {
    slug: "sial-paris",
    name: "SIAL Paris",
    aka: ["SIAL", "Salon International de l'Alimentation"],
    sector: "gida",
    calendarSector: "Gıda, İçecek ve Mutfak (Horeca)",
    title: "SIAL Paris 2028: Tarih, İki Mekân, Türk Katılımı",
    description:
      "SIAL Paris 2028, 22–26 Ekim'de Villepinte ve Le Bourget'de. 2024 ve 2026 rakamları, İTO milli katılımı, SIAL Innovation ve m² başına devlet desteği.",
    h1: "SIAL Paris 2028: Uluslararası Gıda Fuarı",
    answer:
      "SIAL Paris, iki yılda bir Paris'te yapılan ve Anuga ile birlikte dünyanın en büyük iki gıda fuarından biri sayılan fuardır. Sonraki edisyon 22–26 Ekim 2028'de ilk kez iki mekânda, Paris Nord Villepinte ve Paris–Le Bourget'de düzenlenecek. Türkiye, en büyük beş katılımcı ülke arasında.",
    next: { start: "2028-10-22", end: "2028-10-26", label: "22–26 Ekim 2028", status: "kesin", venue: "Paris Nord Villepinte ve Paris–Le Bourget", city: "Paris", country: "Fransa", countryCode: "FR" },
    facts: [
      ["Sıklık", "İki yılda bir (çift yıllar); tek yıllarda Köln'de Anuga yapılır"],
      ["Organizatör", "Comexposium"],
      ["Son edisyon", "SIAL Paris 2026: 17–21 Ekim 2026, Paris Nord Villepinte"],
      ["Türkiye milli katılımı", "İstanbul Ticaret Odası (İTO)"],
    ],
    website: "https://www.sialparis.com",
    scale: {
      title: "Son edisyon rakamları",
      items: [
        "2024 (son kesin sonuç): 127 ülkeden 7.500 katılımcı, 270.000 m²'den fazla alan",
        "2026 için organizatör yaklaşık 8.000 katılımcı ve 295.000 profesyonel ziyaretçi öngördü",
        "Türkiye: 2024'te 356 Türk şirketi; 2026'da Türk firmalarına ayrılan alan %10 artışla 10.500 m²",
      ],
    },
    intro: [
      "SIAL Paris, gıda yeniliklerinin ve perakende trendlerinin tanıtıldığı, Avrupa, Afrika ve Ortadoğu'dan alıcıların buluştuğu bir fuardır. İTO'nun düzenlediği Türkiye pavyonu her edisyonda büyüyor.",
      "Organizatör 2028'den itibaren iki mekânı ortak rozet, eşgüdümlü program ve özel ulaşım bağlantılarıyla tek fuar olarak planlıyor. Ziyaret rotasında salon ile fuar alanı adını birlikte kaydedin.",
    ],
    products: [
      "Süt ürünleri, et, deniz ürünleri, şarküteri",
      "Meyve-sebze, dondurulmuş ve hazır gıda",
      "Unlu mamuller, şekerleme ve tatlı ürünler",
      "İçecekler, bakkaliye (dry groceries)",
      "Organik ve sağlıklı gıda, gıda hizmeti ekipmanları",
      "SIAL Innovation yarışması ve trend programı",
    ],
    audience:
      "Fransa ve Avrupa perakende zincirleri, ithalatçılar, Afrika ve Ortadoğu'dan alıcılar, catering ve HoReCa satın alma ekipleri gelir; ziyaretçilerin yaklaşık dörtte üçü uluslararasıdır. Anuga ile aynı profildeki firmalar ile Fransızca konuşan Afrika ve Mağrip pazarına satış yapmak isteyenler için uygundur.",
    exhibit:
      "Bir ürünü SIAL Innovation'a hazırlıyorsanız ürünün hangi alıcı problemi için geliştirildiğini, ambalaj formatını ve rakip ürünlerden farkını somutlaştırın. Fransızca veya İngilizce kısa ürün fişi, tadım adedi, alerjen bilgisi ve numune lojistiğini birlikte hazırlayın. Milli pavyon başvuruları İTO'dan takip edilir.",
    visit:
      "Villepinte ve Le Bourget randevularını bloklar hâlinde planlayın; iki tesis arasındaki yolculuk ve giriş kontrollerine pay bırakın. Kategori araştırması için SIAL Innovation programını, ticari görüşmeler için katılımcı listesini izleyin.",
    turkey:
      "SIAL Paris 2026, Bakanlık'ın hem bireysel hem milli katılım listesindeydi (milli katılım İTO, başvuru mercii OAİB). 2028 listesi henüz yayımlanmadı.",
    support: {
      kind: "yurtdisi",
      rows: [{ list: "2026 bireysel ve milli", edition: "SIAL PARIS 2026, 17–21.10.2026", base: "25.873", target: "27.721", micro: "27.721", org: "İTO / OAİB" }],
    },
    practical: [
      SCHENGEN("Fransa"),
      ["Ulaşım", "Paris Nord Villepinte, Charles de Gaulle Havalimanı'na çok yakın (RER B ile 1–2 durak). Le Bourget de havalimanı bölgesinde; organizatör iki mekân arasında özel ulaşım öngörüyor."],
      ["Konaklama", "Roissy-CDG havalimanı otelleri fuara en yakın seçenek; Paris merkezinden RER B ile yaklaşık 30–40 dakika."],
    ],
    faqs: [
      { q: "SIAL Paris 2028 ne zaman?", a: "22–26 Ekim 2028'de." },
      { q: "SIAL Paris 2028 nerede?", a: "İki tesiste: Paris Nord Villepinte ve Paris–Le Bourget." },
      { q: "SIAL Paris 2027'de yapılıyor mu?", a: "Hayır. SIAL çift yıllarda yapılır; 2027'de Köln'de Anuga var." },
      { q: "İki mekânı aynı rozetle ziyaret etmek mümkün mü?", a: "Organizatör ortak rozet ve özel ulaşım bağlantısı öngörüyor; ayrıntıları güncel ziyaretçi rehberinden kontrol edin." },
      { q: "SIAL'e kaç Türk firması katılıyor?", a: "2024'te 356 Türk şirketi katıldı; 2026'da Türkiye alanı 10.500 m²'ye çıktı." },
      { q: "SIAL Paris devlet desteğinden yararlanır mı?", a: "2026 edisyonu bireysel ve milli katılım listesindeydi (m² başına 25.873 TL)." },
    ],
    related: ["anuga", "gulfood", "alimentaria", "worldfood-istanbul"],
    guides: ["fransa-paris-fuar-katilimi"],
    sources: [
      { label: "SIAL Paris: tarih ve yer", url: "https://www.sialparis.com/en/pratical-info/Dates-venue-opening-times" },
      { label: "SIAL Paris: 2028 iki mekân duyurusu", url: "https://www.sialparis.com/en/medias/press-release/SIAL-Paris-Le-Bourget" },
      { label: "SIAL 2024 bilanço bülteni", url: "https://sialparis.com/-/media/Files/SIALPARIS-PDF/Communiques-de-presse/SIAL-CP-Bilan-Salon-2024_FR.pdf?rev=-1" },
      { label: "Ekonomim: SIAL'de Türk şirketleri", url: "https://www.ekonomim.com/ekonomi/paris-gida-fuari-turk-sirketlerin-govde-gosterisine-sahne-olacak-haberi-904751" },
    ],
  },
  {
    slug: "gulfood",
    name: "Gulfood",
    aka: ["Gulfood Dubai", "Gulfood 2027"],
    sector: "gida",
    calendarSector: "Gıda, İçecek ve Mutfak (Horeca)",
    title: "Gulfood 2027 Dubai: Tarih, İki Mekân, Milli Katılım",
    description:
      "Gulfood 2027, 15–19 Mart'ta Dubai World Trade Centre ve Expo City'de. 2026 rakamları, Selten milli katılımı, m² başına devlet desteği, vize ve ulaşım rehberi.",
    h1: "Gulfood 2027: Dubai Gıda ve İçecek Fuarı",
    answer:
      "Gulfood, Dubai'de her yıl yapılan ve Ortadoğu, Afrika ve Asya'ya açılan dünyanın en büyük gıda ve içecek tedarik fuarlarından biridir. 32. edisyon 15–19 Mart 2027'de Dubai World Trade Centre ve Expo City Dubai'deki Dubai Exhibition Centre'da, iki mekânda düzenlenecek. Fuar bu kez Ocak yerine Mart'ta yapılıyor.",
    next: { start: "2027-03-15", end: "2027-03-19", label: "15–19 Mart 2027", status: "kesin", venue: "Dubai World Trade Centre ve Dubai Exhibition Centre (Expo City Dubai)", city: "Dubai", country: "BAE", countryCode: "AE" },
    facts: [
      ["Sıklık", "Yıllık"],
      ["Organizatör", "Dubai World Trade Centre (DWTC)"],
      ["Son edisyon", "31. Gulfood: 26–30 Ocak 2026 (ilk kez iki mekânda)"],
      ["Ziyaret saatleri", "15–18 Mart 10.00–18.00, 19 Mart 10.00–17.00"],
      ["Türkiye milli katılımı", "Selten Fuarcılık (2027 duyurusu yayımlandı)"],
    ],
    website: "https://www.gulfood.com",
    scale: {
      title: "Gulfood 2026 rakamları (organizatör)",
      items: [
        "8.500'den fazla katılımcı, 195 ülke",
        "Yaklaşık 300.000 ziyaretçi; 280.000 m² tamamen satılmış alan",
        "3.500'den fazla planlı alıcı görüşmesi",
        "Organizatöre göre aynı anda iki büyük mekânda yapılan ilk fuar",
      ],
    },
    intro: [
      "Gulfood, Körfez'in ithalatçılarını, distribütörlerini ve perakende zincirlerini Afrika ve Asya'dan gelen alıcılarla Dubai'de buluşturur. Türk gıda ihracatçıları için bölgedeki en önemli fuardır; Türkiye her yıl büyük bir milli pavyonla katılır.",
      "2026'dan itibaren fuar iki ayrı mekânda yapıldığı için standınızın hangi mekânda olduğu ulaşım ve otel seçimini doğrudan etkiler. 2027'de tarihlerin Mart'a kaydığını da unutmayın; eski tarihli takvimler hâlâ Ocak gösterebilir.",
    ],
    products: [
      "İçecekler, süt ve süt ürünleri",
      "Et ve kümes hayvanları, deniz ürünleri",
      "Bakliyat, tahıl ve yağlar",
      "Tatlılar, atıştırmalıklar ve paketli gıda",
      "Dondurulmuş ürünler, sağlıklı gıda ve dünya mutfakları",
      "Startup programı ve yenilik ödülleri",
    ],
    audience:
      "Körfez ülkeleri, Ortadoğu, Afrika, Orta ve Güney Asya'dan ithalatçılar, distribütörler, perakende zincirleri, otel ve restoran grupları gelir. Un ve makarna, bakliyat, şekerleme ve çikolata, süt ürünleri, et ve tavuk, kuruyemiş, konserve ve dondurulmuş ürün ihracatçıları için en kritik fuarlardan biridir.",
    exhibit:
      "Bireysel alan için Gulfood organizatörünün katılımcı başvurusunu, Türkiye milli katılımı için Selten'in güncel duyurusunu kullanın. Görüşmeye İngilizce ürün kataloğu, sertifikalar, ihracat fiyatı, raf ömrü ve koli bilgisiyle gidin; gerekiyorsa Arapça kısa bir satış özeti hazırlayın.",
    visit:
      "İki tesisi aynı semtteymiş gibi planlamayın. Gıda kategorisi ve alıcı randevularına göre günü bölün. Standı olan ekipler numune yenileme, soğutma ve tadım akışını her salonun koşullarına göre belirlemeli.",
    turkey:
      "2026'da milli katılımı Selten düzenledi, destek başvuru mercii EİB'dir. 2026'da Yatırım ve Finans Ofisi liderliğinde 9 Türk tarım-gıda girişimi Startup Programme'da yer aldı. Gulfood 2027 henüz Bakanlık'ın 2027 listelerinde yok.",
    support: {
      kind: "yurtdisi",
      rows: [
        { list: "2026 bireysel ve milli", edition: "GULFOOD 2026, 26–30.01.2026", base: "29.785", target: "31.913", micro: "31.913", org: "SELTEN / EİB" },
        { list: "2025 bireysel", edition: "GULFOOD 2025, 17–21.02.2025", base: "24.725", target: "26.491", micro: "26.491" },
      ],
      note: "Gulfood 2027 için tutar, Bakanlık 2027 listesi güncellendiğinde belli olacak.",
    },
    practical: [
      UAE_VISA,
      ["İki mekân", "DWTC şehir merkezinde (metro World Trade Centre istasyonu). Expo City Dubai, Jebel Ali tarafında ve Al Maktoum Havalimanı'na yakın (metro kırmızı hat, Expo 2020 istasyonu). İki mekân arasında yol 30–45 dakika sürebilir."],
      ["Konaklama", "Mart ortası Dubai'de yoğun sezon. Standınız Expo City'deyse Jebel Ali ve Dubai South, DWTC'deyse Trade Centre ve Downtown otelleri daha pratik."],
    ],
    notice: ["Gulfood Manufacturing (gıda üretim, işleme ve ambalaj teknolojileri) ayrı bir fuardır ve Kasım'da yapılır."],
    faqs: [
      { q: "Gulfood 2027 ne zaman?", a: "15–19 Mart 2027'de. 15–18 Mart'ta 10.00–18.00, son gün 19 Mart'ta 10.00–17.00 arası açık." },
      { q: "Gulfood 2027 Ocak'ta mı?", a: "Hayır. 2027 edisyonu Mart'a alındı." },
      { q: "Gulfood 2027 nerede?", a: "İki mekânda: Dubai World Trade Centre ve Expo City Dubai'deki Dubai Exhibition Centre." },
      { q: "Gulfood ne kadar büyük?", a: "Organizatöre göre 2026'da 195 ülkeden 8.500'den fazla katılımcı ve yaklaşık 300 bin ziyaretçi." },
      { q: "Gulfood'a milli katılımla nasıl katılınır?", a: "Türkiye milli katılımını Selten Fuarcılık düzenliyor; 2027 duyurusu yayımlandı. Destek başvuru mercii EİB." },
      { q: "Gulfood devlet desteğinden yararlanır mı?", a: "Evet. 2026'da desteğe esas tutar m² başına 29.785 TL (hedef ülke/sektör ve mikro-küçük için 31.913 TL). 2027 tutarı liste yayımlanınca belli olacak." },
      { q: "Gulfood ile Gulfood Manufacturing farkı ne?", a: "Gulfood gıda ve içecek ürünleri fuarıdır; Gulfood Manufacturing gıda üretim, işleme ve ambalaj teknolojileri fuarıdır ve Kasım'da yapılır." },
    ],
    related: ["anuga", "sial-paris", "worldfood-istanbul", "prodexpo"],
    guides: ["dubai-bae-fuar-katilimi"],
    sources: [
      { label: "Gulfood: mekân ve ziyaret saatleri", url: "https://www.gulfood.com/explore-venue" },
      { label: "Gulfood: katılımcı başvurusu", url: "https://gulfood.com/exhibit-gulfood" },
      { label: "Gulfood 2026 sonuçları (Zawya)", url: "https://www.zawya.com/en/press-release/events-and-conferences/two-mega-venues-one-commercial-powerhouse-gulfood-2026-delivers-record-global-trade-impact-d0oxxiw1" },
      { label: "Selten: Gulfood 2027 milli katılım", url: "https://selten.com/fuardetay.asp?id=12" },
      { label: "Ticaret Bakanlığı: yurt dışı destek listeleri", url: "https://ticaret.gov.tr/ihracat/fuarlar/2026-2027-yillarinda-destek-kapsamina-alinan-yurtdisi-fuarlar" },
    ],
  },
  {
    slug: "foodist-istanbul",
    name: "Foodist İstanbul",
    aka: ["Foodist", "Foodist Expo"],
    sector: "gida",
    calendarSector: "Gıda, İçecek ve Mutfak (Horeca)",
    title: "Foodist İstanbul 2027: TÜYAP Gıda Fuarı, Tarih ve Katılım",
    description:
      "Foodist İstanbul 2027, 1–4 Eylül'de TÜYAP'ta. Ürün grupları, 2026 katılımcı sayısı, alım heyetleri, WorldFood İstanbul farkı ve yurt içi fuar desteği.",
    h1: "Foodist İstanbul 2027: Gıda ve İçecek Ürünleri Fuarı",
    answer:
      "Foodist İstanbul, TÜYAP'ın 2026'da başlattığı uluslararası gıda ve içecek ürünleri fuarıdır. 2027 edisyonu 1–4 Eylül 2027'de TÜYAP Büyükçekmece'de yapılacak. Ticaret Bakanlığı'na göre ilk edisyonda 561 yerli ve 76 yabancı katılımcı yer aldı; 60 ülkeden 2 binden fazla yabancı alıcı ağırlandı.",
    next: { start: "2027-09-01", end: "2027-09-04", label: "1–4 Eylül 2027", status: "kesin", venue: "TÜYAP Fuar ve Kongre Merkezi, Büyükçekmece", city: "İstanbul", country: "Türkiye", countryCode: "TR" },
    facts: [
      ["Sıklık", "Yıllık (ilk edisyon 2026)"],
      ["Organizatör", "TÜYAP ve ALZ Fuar, Türkiye Gıda Platformu iş birliğiyle"],
      ["Son edisyon", "1–4 Eylül 2026, TÜYAP"],
      ["Program", "Foodist Forum ve Show Kitchen"],
    ],
    website: "https://www.foodistexpo.com",
    scale: {
      title: "Foodist 2026 (ilk edisyon)",
      items: [
        "Açılışta Ticaret Bakanlığı'nın açıkladığı katılımcı sayısı: 561 yerli, 76 yabancı",
        "60 ülkeden 2.000'i aşkın yabancı alıcı ve alım heyeti (basın)",
        "Çek Cumhuriyeti İstanbul Başkonsolosluğu'na göre 46 ülkeden 77.213 ziyaretçi",
      ],
    },
    intro: [
      "Foodist, gıda ve içecek üreticilerini toptancılar, profesyonel satın almacılar ve gastronomi sektörüyle buluşturur; Türk gıda üreticilerini yurt dışından gelen alım heyetleriyle İstanbul'da bir araya getirmeyi hedefler.",
      "WorldFood İstanbul'un Aralık ayına ve İstanbul Fuar Merkezi'ne taşınmasıyla İstanbul'da Eylül'de ve Aralık'ta olmak üzere iki ayrı büyük gıda fuarı oluştu. Hangi fuarın size uygun olduğu hedef alıcı ülkelerine, ürün grubunuza ve ihracat takviminize bağlıdır.",
    ],
    products: [
      "Süt ürünleri, et ve tavuk",
      "Un ve fırıncılık ürünleri, makarna, bakliyat",
      "Yağlar, zeytin ve zeytinyağı",
      "Şekerleme, atıştırmalık, kuruyemiş ve kuru meyve",
      "İçecekler ve paketli gıda",
      "Profesyonel mutfak ürünleri (Show Kitchen)",
    ],
    audience:
      "Türkiye'deki perakende ve toptan alıcılar ile Ortadoğu, Kuzey Afrika, Balkanlar, Orta Asya ve Avrupa'dan gelen alım heyetleri fuarın ana ziyaretçileridir. Yurt dışına çıkmadan İstanbul'da yabancı alıcıyla görüşmek isteyen Türk gıda üreticileri ile Türk pazarına giriş arayan yabancı markalar için uygundur.",
    exhibit:
      "Perakende, ihracat ve otel-restoran kanallarına aynı ürün yelpazesiyle gidiyorsanız her kanal için ayrı fiyat ve ambalaj örneği hazırlayın. Raf sunumu ve mutfak denemesine ayrılan alanın yanında görüşmelere uygun bir masa planlayın. Katılımcı başvurusunda tadım ve hazırlık düzeninizi belirtin.",
    visit:
      "Katılımcı dizininden ürün grubu bazında kısa liste çıkarın. Forum veya mutfak gösterisini takip edecekseniz oturum saatini ve salon konumunu randevulara göre yerleştirin.",
    support: {
      kind: "yurtici",
      rows: [{ list: "2026 yurt içi", edition: "Foodist 2026 İstanbul Gıda ve İçecek Ürünleri Fuarı, 01–04.09.2026", base: "8.100", org: "İİB" }],
    },
    practical: [
      ["Ulaşım", "TÜYAP Büyükçekmece'de; İstanbul Havalimanı'na yaklaşık 40–50 dakika. Metrobüsle Beylikdüzü'ne, oradan servisle ulaşılır."],
      ["Yabancı alıcı ağırlama", "Alım heyeti programına dahil olmayan müşterileriniz için davet, otel ve transfer planını fuar öncesi yapın."],
    ],
    notice: [
      "WorldFood İstanbul ayrı bir fuardır: ICA Events düzenler, 2026'dan itibaren Aralık'ta İstanbul Fuar Merkezi'nde yapılır.",
      "F İstanbul da ayrı bir gıda fuarıdır ve Ağustos'ta yapılır.",
    ],
    faqs: [
      { q: "Foodist İstanbul 2027 ne zaman?", a: "1–4 Eylül 2027'de TÜYAP Fuar ve Kongre Merkezi'nde." },
      { q: "Foodist İstanbul nedir?", a: "TÜYAP ve ALZ Fuar'ın Türkiye Gıda Platformu iş birliğiyle 2026'da başlattığı uluslararası gıda ve içecek ürünleri fuarı." },
      { q: "Foodist ile WorldFood İstanbul aynı fuar mı?", a: "Hayır. Foodist Eylül'de TÜYAP'ta, WorldFood İstanbul Aralık'ta İstanbul Fuar Merkezi'nde yapılır; organizatörleri farklıdır." },
      { q: "Foodist 2026'ya kaç firma katıldı?", a: "Ticaret Bakanlığı açılışta 561 yerli ve 76 yabancı katılımcı açıkladı." },
      { q: "Foodist devlet desteğinden yararlanır mı?", a: "2026 edisyonu Bakanlık yurt içi fuar listesindeydi (m² başına 8.100 TL, başvuru mercii İİB)." },
    ],
    related: ["worldfood-istanbul", "gulfood", "anuga"],
    sources: [
      { label: "Foodist İstanbul resmî sitesi", url: "https://www.foodistexpo.com/" },
      { label: "Ticaret Bakanlığı: Foodist açılışı ve katılımcı sayısı", url: "https://risk.ticaret.gov.tr/haberler/ticaret-bakani-omer-bolat-foodist-istanbul-fuarinin-acilisinda-konustu" },
      { label: "Çek Cumhuriyeti İstanbul Başkonsolosluğu: Foodist 2026", url: "https://mzv.gov.cz/istanbul/cz/foodist_istanbul_2026.html" },
      { label: "Ticaret Bakanlığı: 2026 yurt içi destekli fuarlar", url: "https://ticaret.gov.tr/ihracat/fuarlar/2026-yilinda-destek-kapsamina-alinan-sektorel-nitelikli-yurt-ici-fuarlar" },
    ],
  },
  {
    slug: "worldfood-istanbul",
    name: "WorldFood İstanbul",
    aka: ["WorldFood Istanbul", "World Food İstanbul"],
    sector: "gida",
    calendarSector: "Gıda, İçecek ve Mutfak (Horeca)",
    title: "WorldFood İstanbul: 2026 ve 2027 Tarihleri, İFM, Katılım",
    description:
      "WorldFood İstanbul 15–18 Aralık 2026 ve 15–18 Aralık 2027'de İstanbul Fuar Merkezi'nde. 2025 rakamları, Hosted Buyer programı ve yurt içi prestijli fuar desteği.",
    h1: "WorldFood İstanbul: Gıda Ürünleri ve Teknolojileri Fuarı",
    answer:
      "WorldFood İstanbul, Türkiye'nin köklü uluslararası gıda fuarıdır. 34. edisyon 15–18 Aralık 2026'da ilk kez İstanbul Fuar Merkezi'nde (İFM) yapılıyor; 35. edisyon 15–18 Aralık 2027'de aynı yerde planlanıyor. 2025'te 1.345 katılımcı ve 20 bini yabancı 78.341 ziyaretçi ağırladı.",
    next: { start: "2026-12-15", end: "2026-12-18", label: "15–18 Aralık 2026", status: "kesin", venue: "İstanbul Fuar Merkezi (İFM), Yeşilköy", city: "İstanbul", country: "Türkiye", countryCode: "TR" },
    facts: [
      ["Sıklık", "Yıllık"],
      ["Organizatör", "ICA Events (ICA Fuarcılık A.Ş.)"],
      ["2027 edisyonu", "15–18 Aralık 2027, İFM (İFM takvimi)"],
      ["Önceki mekân", "2025'e kadar Eylül'de TÜYAP"],
      ["Alıcı programı", "Hosted Buyer (ayrı başvuru ve uygunluk koşulları)"],
    ],
    website: "https://worldfood-istanbul.com",
    scale: {
      title: "WorldFood İstanbul 2025 (organizatör sonuç raporu)",
      items: [
        "1.345 katılımcı",
        "78.341 ziyaretçi, bunların 20.182'si yabancı",
        "Katılımcıların %88'i fuarda sipariş veya ön anlaşmayla ayrıldı",
      ],
    },
    intro: [
      "WorldFood İstanbul, Türk gıda üreticilerini Ortadoğu, Afrika, Orta Asya, Kafkasya ve Balkanlardan gelen alıcılarla buluşturan yerleşik bir fuardır. Organizatör uzun yıllardır profesyonel satın almacılara yönelik Hosted Buyer programı yürütür.",
      "2026'da hem tarih (Eylül'den Aralık'a) hem mekân (TÜYAP'tan İFM'ye) değişti. Fuar, Ticaret Bakanlığı'nın prestijli yurt içi fuarları arasında yer alıyor.",
    ],
    products: [
      "Süt ürünleri, et ve tavuk",
      "Bakliyat, tahıl, un ve unlu mamuller",
      "Yağlar, şekerleme, kuruyemiş",
      "Donuk, konserve ve paketli gıda, içecekler",
      "Organik ve helal ürünler",
      "Gıda işleme, ambalaj ve soğuk zincir teknolojileri",
    ],
    audience:
      "Türkiye'deki perakende, toptan ve HoReCa alıcıları ile ithalatçılar ve distribütörler gelir. İstanbul'da yabancı alıcıyla buluşmak isteyen Türk gıda üreticileri ile Türkiye pazarına giriş arayan yabancı tedarikçiler için uygundur.",
    exhibit:
      "Tadım odaklı ürünlerde açık servis bankosu ile distribütör görüşmeleri için ayrılmış alanı birlikte planlayın. Süt veya donuk üründe depolama ve servis koşullarını organizatörle teyit edin. İhracat görüşmelerinde ürün kriterleri, raf ömrü, sipariş minimumu ve teslim şekli için kısa bir dosya bulundurun.",
    visit:
      "Perakende, ithalat ve yiyecek hizmeti alıcılarını ayrı listelerle takip edin. Satın alım için gidiyorsanız tadım sonrası numune talebini, fiyat geçerlilik süresini ve ikinci toplantının tarihini tek kayda bağlayın.",
    support: {
      kind: "yurtici",
      rows: [{ list: "2026 yurt içi (prestijli)", edition: "WorldFood İstanbul 2026, 34. Uluslararası Gıda Ürünleri Teknolojileri Fuarı, 15–18.12.2026", base: "9.155", org: "İİB" }],
    },
    practical: [
      ["Ulaşım", "İFM, Yeşilköy'de (Atatürk Havalimanı bölgesi); metro ve Marmaray ile ulaşım kolay. İstanbul Havalimanı'na yaklaşık 35–45 dakika."],
      ["Konaklama", "Yeşilköy, Bakırköy ve Florya otelleri fuara en yakın seçenekler."],
    ],
    notice: [
      "Foodist İstanbul ayrı bir fuardır: TÜYAP'ta Eylül'de yapılır.",
      "WorldFood Moscow ve WorldFood Poland adları benzer, organizatörleri farklı fuarlardır.",
    ],
    faqs: [
      { q: "WorldFood İstanbul 2026 ne zaman?", a: "15–18 Aralık 2026'da İstanbul Fuar Merkezi'nde." },
      { q: "WorldFood İstanbul 2027 ne zaman?", a: "İFM takvimine göre 15–18 Aralık 2027'de, yine İstanbul Fuar Merkezi'nde." },
      { q: "WorldFood İstanbul nerede yapılıyor?", a: "2026'dan itibaren İstanbul Fuar Merkezi'nde (İFM, Yeşilköy). Önceki yıllarda TÜYAP'taydı." },
      { q: "WorldFood İstanbul ne kadar büyük?", a: "2025'te 1.345 katılımcı ve 20 bini yabancı olmak üzere 78.341 ziyaretçi." },
      { q: "Hosted Buyer kaydı normal ziyaretçi kaydıyla aynı mı?", a: "Hayır, Hosted Buyer organizatörün uygunluk kriterleri olan ayrı bir başvurudur." },
      { q: "WorldFood İstanbul devlet desteğinden yararlanır mı?", a: "Evet. 2026 yurt içi prestijli fuar listesinde; desteğe esas tutar m² başına 9.155 TL, başvuru mercii İİB." },
    ],
    related: ["foodist-istanbul", "gulfood", "anuga", "worldfood-moscow"],
    sources: [
      { label: "WorldFood İstanbul: 2026 etkinlik bilgisi", url: "https://worldfood-istanbul.com/en/events" },
      { label: "İFM: WorldFood İstanbul 2027", url: "https://ifm.com.tr/tr/fuarlar/worldfood-istanbul-uluslararasi-gida-urunleri-teknolojileri-fuari-2027" },
      { label: "WorldFood İstanbul 2025 sonuç raporu", url: "https://worldfood-istanbul.com/mediafile/3379/490/WFI-2025_PostShowReport.pdf" },
      { label: "Hosted Buyer programı", url: "https://worldfood-istanbul.com/en/hosted-buyer-program" },
    ],
  },
  {
    slug: "biofach",
    name: "BIOFACH",
    aka: ["Biofach Nürnberg"],
    sector: "gida",
    calendarSector: "Gıda, İçecek ve Mutfak (Horeca)",
    title: "BIOFACH 2027 Nürnberg Organik Gıda Fuarı: Tarih ve Destek",
    description:
      "BIOFACH 2027, 16–19 Şubat'ta Nürnberg'de. Organik ürün kabul koşulları, 2026 rakamları, EİB milli katılımı ve 2027 m² başına devlet desteği.",
    h1: "BIOFACH 2027: Nürnberg Organik Gıda Fuarı",
    answer:
      "BIOFACH, Nürnberg'de her yıl Şubat'ta yapılan dünyanın önde gelen organik gıda fuarıdır. 2027 edisyonu 16–19 Şubat 2027'de NürnbergMesse'de düzenlenecek. Organizatör 2026'da 2.150 katılımcı ve 31.914 profesyonel ziyaretçi bildirdi. Türkiye milli katılımını Ege İhracatçı Birlikleri (EİB) düzenliyor.",
    next: { start: "2027-02-16", end: "2027-02-19", label: "16–19 Şubat 2027", status: "kesin", venue: "NürnbergMesse (Exhibition Centre Nuremberg)", city: "Nürnberg", country: "Almanya", countryCode: "DE" },
    facts: [
      ["Sıklık", "Yıllık (Şubat)"],
      ["Organizatör", "NürnbergMesse GmbH; uluslararası himaye IFOAM – Organics International"],
      ["Son edisyon", "BIOFACH 2026: 10–13 Şubat 2026"],
      ["Eş zamanlı fuar", "VIVANESS (doğal ve organik kozmetik)"],
      ["Türkiye milli katılımı", "Ege İhracatçı Birlikleri (EİB)"],
    ],
    website: "https://www.biofach.de",
    scale: {
      title: "BIOFACH 2026 rakamları (organizatör)",
      items: [
        "2.150 katılımcı, yaklaşık 90 ülke",
        "31.914 profesyonel ziyaretçi; her iki ziyaretçiden biri yurt dışından",
        "Katılımcıların %92'si ana hedef kitlesine ulaştığını belirtti",
      ],
    },
    intro: [
      "BIOFACH, organik sertifikalı gıda ve hammadde üreticilerini Avrupa'nın organik perakendecileri, doğal ürün ithalatçıları ve gıda bileşeni alıcılarıyla buluşturur. Kongre programı organik sektörün politika ve pazar gündemini belirler.",
      "Organik kuru incir, kayısı, fındık, üzüm, zeytinyağı, baharat ve bakliyat ihraç eden Türk firmalar için en hedefli fuardır. Sergilenen ürünlerin organizatörün kabul koşullarına uyması gerekir.",
    ],
    products: [
      "Organik kuru meyve ve kuruyemiş",
      "Tahıl, bakliyat ve yağlar",
      "Süt ürünleri, meyve-sebze, taze ve işlenmiş gıda",
      "İçecekler, baharat, bal ve süper gıdalar",
      "Organik hammadde ve yarı mamuller, sertifikasyon hizmetleri",
    ],
    audience:
      "Organik perakende zincirleri, doğal ürün mağazaları, ithalatçılar, organik hammadde alıcıları ve gıda üreticileri gelir. Organizatör profesyonel ziyaretçi erişimi uygular.",
    exhibit:
      "Başvurudan önce sergilenecek her ürünü güncel katılım koşullarıyla karşılaştırın; sertifika kapsamı, ürün kodu ve üretim veya paketleme tesisini eşleştirin. Alıcılar için güncel belgeyi, izlenebilirlik akışını ve parti bazında numune planını hazırlayın.",
    visit:
      "İthalatçı veya hammadde tedarikçisi arıyorsanız ürünün yıllık tedarik hacmini, hasat ve teslim dönemlerini ve belgenin kapsamını aynı görüşmede sorun. Organik pazar eğilimleri için kongre programını ayrıca inceleyin.",
    turkey:
      "BIOFACH, Bakanlık'ın 2026 ve 2027 bireysel ve milli katılım listelerinde yer alıyor; milli katılımı ve başvuru merciini EİB üstleniyor.",
    support: {
      kind: "yurtdisi",
      rows: [
        { list: "2027 bireysel ve milli", edition: "BIOFACH 2027, 16–19.02.2027", base: "24.204", target: "25.933", micro: "25.933", org: "EİB / EİB" },
        { list: "2026 bireysel ve milli", edition: "BIOFACH 2026, 10–13.02.2026", base: "14.627", target: "15.671", micro: "15.671", org: "EİB / EİB" },
      ],
    },
    practical: [
      SCHENGEN("Almanya"),
      ["Ulaşım", "Nürnberg Havalimanı (NUE) fuar alanına metroyla yaklaşık 25 dakika; Münih'ten trenle yaklaşık 1,5 saat."],
      ["Konaklama", "Nürnberg'de otel sınırlı ve fuar haftasında pahalı; Fürth, Erlangen ve Bamberg alternatif."],
    ],
    faqs: [
      { q: "BIOFACH 2027 ne zaman?", a: "16–19 Şubat 2027'de Nürnberg'de." },
      { q: "BIOFACH ne kadar büyük?", a: "Organizatöre göre 2026'da 2.150 katılımcı ve 31.914 profesyonel ziyaretçi." },
      { q: "BIOFACH'a kimler katılabilir?", a: "Organik sertifikalı ürün ve hammadde üreticileri, ithalatçılar ve hizmet sağlayıcılar. Her ürünün kabul koşullarına uyması gerekir." },
      { q: "BIOFACH'a herkes ziyaretçi olarak girebilir mi?", a: "Hayır, organizatör profesyonel ziyaretçi erişimi uyguluyor." },
      { q: "BIOFACH'a milli katılımı kim düzenliyor?", a: "Ege İhracatçı Birlikleri (EİB)." },
      { q: "BIOFACH devlet desteğinden yararlanır mı?", a: "Evet. 2027 listesinde desteğe esas tutar m² başına 24.204 TL (hedef ülke/sektör ve mikro-küçük için 25.933 TL); tutarlar revize edilebilir." },
    ],
    related: ["anuga", "sial-paris", "gulfood"],
    guides: ["almanya-fuar-katilimi"],
    sources: [
      { label: "BIOFACH: fuar ayrıntıları ve kabul koşulları", url: "https://www.biofach.de/en/all-about-the-exhibition/biofach/exhibition-details" },
      { label: "BIOFACH 2026 değerlendirmesi", url: "https://www.biofach.de/en/all-about-the-exhibition/biofach/impressions-review" },
      { label: "BIOFACH 2026 kapanış raporu", url: "https://www.biofach.de/en/press/press-releases/2026/02/biofach-2026-closing-report" },
      { label: "Ticaret Bakanlığı: yurt dışı destek listeleri", url: "https://ticaret.gov.tr/ihracat/fuarlar/2026-2027-yillarinda-destek-kapsamina-alinan-yurtdisi-fuarlar" },
    ],
  },
  {
    slug: "alimentaria",
    name: "Alimentaria",
    aka: ["Alimentaria Barcelona", "Alimentaria & Hostelco"],
    sector: "gida",
    calendarSector: "Gıda, İçecek ve Mutfak (Horeca)",
    title: "Alimentaria 2028 Barselona: Tarih, Hostelco ve Destek",
    description:
      "Alimentaria 2028, 20–23 Mart'ta Fira Barcelona Gran Via'da. 2026 rakamları, Hostelco, SİMEXPO milli katılımı ve m² başına devlet desteği rehberi.",
    h1: "Alimentaria 2028: Barselona Gıda ve Gastronomi Fuarı",
    answer:
      "Alimentaria, iki yılda bir Barselona'da Hostelco ile birlikte yapılan uluslararası gıda, içecek ve gıda hizmeti fuarıdır. Sonraki edisyon 20–23 Mart 2028'de Fira Barcelona Gran Via'da. 2026'da 120 ülkeden 109.600'ü aşkın profesyonel ziyaretçi ve yaklaşık 3.300 şirket bir araya geldi.",
    next: { start: "2028-03-20", end: "2028-03-23", label: "20–23 Mart 2028", status: "kesin", venue: "Fira de Barcelona Gran Via", city: "Barselona", country: "İspanya", countryCode: "ES" },
    facts: [
      ["Sıklık", "İki yılda bir (çift yıllar)"],
      ["Organizatör", "Alimentaria Exhibitions, Fira de Barcelona"],
      ["Son edisyon", "Alimentaria + Hostelco 2026: 23–26 Mart 2026 (50. edisyon)"],
      ["Eş zamanlı", "Hostelco (otel, restoran ve gıda hizmeti ekipmanı)"],
    ],
    website: "https://www.alimentaria.com",
    scale: {
      title: "Alimentaria + Hostelco 2026 (organizatör)",
      items: [
        "109.600'ü aşan profesyonel ziyaretçi, %25'i uluslararası, 120 ülke",
        "Yaklaşık 3.300 şirket; tarihinin en uluslararası edisyonu",
        "Yaklaşık 14.500 iş görüşmesi",
      ],
    },
    intro: [
      "Alimentaria, İspanya ve Akdeniz gıda sektörünü Avrupa ve Latin Amerika'dan gelen alıcılarla buluşturur; yabancı ziyaretçiler en çok ABD, Avrupa ve Latin Amerika'dan gelir. Akdeniz ürünleri, şekerleme ve konserve ihracatçıları için Latin Amerika bağlantısı olan nadir Avrupa fuarlarındandır.",
      "Hostelco'nun aynı anda yapılması, mutfak ve ikram ekipmanı üreticilerine de aynı alıcı kitlesine ulaşma imkânı verir. Fuar 2027'de yapılmaz.",
    ],
    products: [
      "Et ve şarküteri, süt ürünleri",
      "Akdeniz gıdaları: zeytinyağı, konserve, kuru meyve",
      "Şekerleme ve atıştırmalıklar, gurme ürünler",
      "İçecekler, dondurulmuş ve paketli gıda",
      "Profesyonel mutfak ve gıda hizmeti ürünleri (Hostelco)",
    ],
    audience:
      "İspanya ve Avrupa perakendecileri, Latin Amerika ithalatçıları, HoReCa ve gıda hizmeti alıcıları gelir. İspanyol ve Latin Amerika pazarına açılmak isteyen Türk Akdeniz ürünleri, şekerleme, makarna ve bakliyat ihracatçıları ile Hostelco tarafında mutfak ekipmanı üreticileri için uygundur.",
    exhibit:
      "Ürünün nasıl servis edildiğini gösterecekseniz porsiyonu, hazırlık süresini ve depolama ihtiyacını belirleyin. Perakende tüketici ambalajı ile restoran grubu ambalajını ayrı fiyatlandırın. Perakende için raf sunumu, toplu tüketim için standardizasyon ve operasyon maliyeti daha güçlü görüşme konularıdır.",
    visit:
      "Gran Via'nın birden fazla girişi var; otel ve transfer planına randevu salonuna en yakın girişi ekleyin. Gıda ve mutfak ekipmanı arayışınız varsa Alimentaria ve Hostelco rotalarını önceden gruplandırın.",
    turkey:
      "2026'da milli katılımı SİMEXPO düzenledi, destek başvuru mercii EİB'dir. 2028 listesi henüz yayımlanmadı.",
    support: {
      kind: "yurtdisi",
      rows: [
        { list: "2026 bireysel ve milli", edition: "ALİMENTARİA AND HOSTELCO BARCELONA 2026, 23–26.03.2026", base: "13.713", target: "14.692", micro: "14.692", org: "SİMEXPO / EİB" },
      ],
    },
    practical: [
      SCHENGEN("İspanya"),
      ["Ulaşım", "Barselona El Prat Havalimanı (BCN) Gran Via fuar alanına yaklaşık 15 dakika; metro L9 Sud hattı havalimanını fuar alanına bağlar."],
      ["Konaklama", "L'Hospitalet ve Gran Via çevresi otelleri fuara en yakın; şehir merkezinden metroyla 20–30 dakika. Mart sonu Barselona'da turizm hareketlidir."],
    ],
    notice: [
      "Alimentaria FoodTech (gıda üretim teknolojileri) ayrı bir fuardır ve Ekim'de yapılır.",
      "Expoalimentaria (Lima, Peru) adı benzer, farklı bir fuardır.",
    ],
    faqs: [
      { q: "Alimentaria 2028 ne zaman?", a: "20–23 Mart 2028'de Barselona'da, Fira de Barcelona Gran Via'da." },
      { q: "Alimentaria 2027'de yapılıyor mu?", a: "Hayır. Alimentaria iki yılda bir, çift yıllarda yapılır." },
      { q: "Alimentaria ne kadar büyük?", a: "2026'da 120 ülkeden 109.600'ü aşkın profesyonel ziyaretçi ve yaklaşık 3.300 şirket." },
      { q: "Hostelco hangi alana odaklanıyor?", a: "Profesyonel mutfak, konaklama ve yiyecek hizmeti ekipmanına." },
      { q: "Alimentaria'ya milli katılım var mı?", a: "2026'da milli katılımı SİMEXPO düzenledi; başvuru mercii EİB." },
      { q: "Alimentaria devlet desteğinden yararlanır mı?", a: "2026 edisyonu bireysel ve milli katılım listelerindeydi (m² başına 13.713 TL)." },
    ],
    related: ["sial-paris", "anuga", "gulfood"],
    sources: [
      { label: "Alimentaria: tarihler ve 2026 sonuçları", url: "https://www.alimentaria.com/en/" },
      { label: "Alimentaria: ziyaret bilgileri", url: "https://www.alimentaria.com/en/useful-information/" },
      { label: "Alimentaria + Hostelco 2026 kapanış bülteni", url: "https://www.aap.com.au/aapreleases/cision20260326ae20608/" },
    ],
  },
  {
    slug: "prodexpo",
    name: "Prodexpo",
    aka: ["Prodexpo Moskova", "Prodexpo Moscow"],
    sector: "gida",
    calendarSector: "Gıda, İçecek ve Mutfak (Horeca)",
    title: "Prodexpo 2027 Moskova: Crocus Expo, Milli Katılım, Destek",
    description:
      "Prodexpo 2027, 1–4 Mart'ta Moskova Crocus Expo'da. 2026 rakamları, İİB milli katılımı, m² başına devlet desteği, vize ve Rusya'da ödeme ipuçları.",
    h1: "Prodexpo 2027: Moskova Gıda ve İçecek Fuarı",
    answer:
      "Prodexpo, Rusya'nın en büyük gıda ve içecek fuarıdır ve her yıl Moskova'da düzenlenir. 34. edisyon 1–4 Mart 2027'de Crocus Expo'da yapılacak. Organizatör EXPOCENTRE, 2026 için 37 ülkeden 2.017 katılımcı şirket ve 66.333 sektör ziyaretçisi bildirdi. Türkiye milli katılımını İstanbul İhracatçı Birlikleri düzenliyor.",
    next: { start: "2027-03-01", end: "2027-03-04", label: "1–4 Mart 2027", status: "kesin", venue: "Crocus Expo", city: "Moskova", country: "Rusya", countryCode: "RU" },
    facts: [
      ["Sıklık", "Yıllık (genellikle Şubat; 2027'de Mart başı)"],
      ["Organizatör", "AO EXPOCENTRE"],
      ["Son edisyon", "Prodexpo 2026: 9–12 Şubat 2026"],
      ["Türkiye milli katılımı", "İİB (İHBİR) 2027 duyurusu yayımlandı"],
    ],
    website: "https://www.prod-expo.ru/en/",
    scale: {
      title: "Prodexpo 2026 (organizatör sonuç raporu)",
      items: ["37 ülkeden 2.017 katılımcı şirket", "66.333 sektör ziyaretçisi", "2025'te 13 yabancı milli pavyon vardı"],
    },
    intro: [
      "Prodexpo, Rusya ve Avrasya Ekonomik Birliği pazarındaki perakende zincirlerini, toptancıları ve ithalatçıları yeni sezon öncesinde tedarikçilerle buluşturur. Meyve-sebze, şekerleme, kuruyemiş ve işlenmiş gıda ihraç eden Türk firmalar için Rusya pazarının ana fuarıdır.",
      "2027 edisyonu Crocus Expo'nun birden fazla pavyonunda yapılacak. Bazı stant ve tur siteleri hâlâ eski Şubat tarihini ve Expocentre adresini gösteriyor; güncel bilgi 1–4 Mart 2027, Crocus Expo.",
    ],
    products: [
      "Et ve et ürünleri, süt ürünleri, deniz ürünleri",
      "Şekerleme ve unlu mamuller, bakkaliye",
      "Meyve-sebze, dondurulmuş ve hazır gıda",
      "İçecekler, çay ve kahve, yağlar",
      "Gıda hammaddeleri ve katkılar",
    ],
    audience:
      "Rusya, Kazakistan, Belarus, Ermenistan ve Kırgızistan'ın perakende zincirleri, toptancıları ve ithalatçıları gelir. Görüşme planında perakende zinciri, bölgesel distribütör ve gıda sanayine bileşen satan şirketleri ayrı ele alın.",
    exhibit:
      "İİB/İHBİR'in 2027 Türkiye milli katılım duyurusu yayımlandı; bireysel alan için EXPOCENTRE kanalını kullanın. Rusça ürün fişine içerik, koli miktarı, sıcaklık koşulu, parti ve raf ömrü bilgilerini ekleyin. Numune, ticari mal ve ödeme koşulları ürün ve taraflara göre değişebildiğinden gönderimden önce gümrük müşaviri ve ödeme sağlayıcısıyla teyit alın.",
    visit:
      "Firma profilinizi alıcıların anlayacağı kategorilerle doldurun. Görüşmeyi kayda alırken satın alma kanalı, hedef bölge ve numune talebinin yanında pavyon ve stant numarasını da yazın.",
    turkey:
      "Prodexpo, Bakanlık'ın 2026 ve 2027 bireysel ve milli katılım listelerinde; milli katılımı ve başvuru merciini İİB üstleniyor.",
    support: {
      kind: "yurtdisi",
      rows: [
        { list: "2027 bireysel ve milli", edition: "PRODEXPO, 01–04.03.2027", base: "31.281", target: "33.516", micro: "33.516", org: "İİB / İİB" },
        { list: "2026 bireysel ve milli", edition: "PRODEXPO 2026, 09–12.02.2026", base: "23.407", target: "25.079", micro: "25.079", org: "İİB / İİB" },
      ],
    },
    practical: [RUSSIA_VISA, CROCUS, ["Numune", "Numune ve sergi malzemesi için gümrük ve ATA Karnesi koşullarını önceden kontrol edin; gecikme riskine karşı basılı materyali yerelde bastırmak pratik olabilir."]],
    faqs: [
      { q: "Prodexpo 2027 ne zaman?", a: "1–4 Mart 2027'de Moskova'da, Crocus Expo'da." },
      { q: "Prodexpo ne kadar büyük?", a: "Organizatöre göre 2026'da 37 ülkeden 2.017 katılımcı şirket ve 66.333 sektör ziyaretçisi." },
      { q: "Prodexpo'ya milli katılımı kim düzenliyor?", a: "İstanbul İhracatçı Birlikleri (İİB); 2027 duyurusu yayımlandı." },
      { q: "Prodexpo devlet desteğinden yararlanır mı?", a: "Evet. 2027 listesinde desteğe esas tutar m² başına 31.281 TL (hedef ülke/sektör ve mikro-küçük için 33.516 TL)." },
      { q: "Prodexpo ile WorldFood Moscow farkı ne?", a: "İkisi de Moskova'daki büyük gıda fuarlarıdır. Prodexpo yılın başında (2027'de Mart), WorldFood Moscow Eylül'de yapılır; organizatörleri farklıdır." },
      { q: "Rusya'ya gitmek için vize gerekir mi?", a: "Türk vatandaşları kısa süreli seyahatlerde vizesiz girebilir; güncel kalış süresini kontrol edin." },
    ],
    related: ["worldfood-moscow", "gulfood", "anuga"],
    guides: ["rusya-moskova-fuar-katilimi"],
    sources: [
      { label: "Prodexpo resmî sitesi", url: "https://www.prod-expo.ru/en/" },
      { label: "Prodexpo 2026 sonuç raporu", url: "https://www.prod-expo.ru/common/img/uploaded/exhibitions/prodexpo/doc_2026/prodexpo2026_post_show_report_eng.pdf" },
      { label: "Crocus Expo: Mart 2027 takvimi", url: "https://eng.crocus-expo.ru/exhibition/index.php?month=3&year=2027" },
      { label: "İİB: Prodexpo 2027 milli katılım", url: "https://www.iib.org.tr/prodexpo-2027-fuari-turkiye-milli-katilim-organizasyonu-moskova-rusya-1780465589851" },
    ],
  },
  {
    slug: "worldfood-moscow",
    name: "WorldFood Moscow",
    aka: ["World Food Moskova", "WorldFood Expo"],
    sector: "gida",
    calendarSector: "Gıda, İçecek ve Mutfak (Horeca)",
    title: "WorldFood Moscow 2027: Tarih, Crocus Expo ve Katılım",
    description:
      "WorldFood Moscow 2027, 14–17 Eylül'de Crocus Expo Pavyon 3'te. 16 ürün bölümü, 2026 sonuçları, perakende görüşme programı ve devlet desteği bilgisi.",
    h1: "WorldFood Moscow 2027: Gıda ve İçecek Fuarı",
    answer:
      "WorldFood Moscow, Moskova'da her yıl Eylül'de yapılan uluslararası gıda ve içecek fuarıdır. 36. edisyon 14–17 Eylül 2027'de Crocus Expo Pavyon 3'te düzenlenecek. Organizatör 2026'da 21.800'ün üzerinde sektör ziyaretçisi bildirdi; perakende görüşme programında 3.800'ü aşkın görüşme yapıldı.",
    next: { start: "2027-09-14", end: "2027-09-17", label: "14–17 Eylül 2027", status: "kesin", venue: "Crocus Expo, Pavyon 3", city: "Moskova", country: "Rusya", countryCode: "RU" },
    facts: [
      ["Sıklık", "Yıllık (Eylül)"],
      ["Organizatör", "ITE Group (ITE Eurasian Exhibitions)"],
      ["Son edisyon", "35. edisyon: 15–18 Eylül 2026"],
      ["Ürün bölümleri", "2027 için 16 bölüm"],
    ],
    website: "https://world-food.ru/en/",
    scale: {
      title: "WorldFood Moscow 2026",
      items: [
        "21.800'ün üzerinde sektör ziyaretçisi (organizatör)",
        "Perakende alıcı programında 3.803 görüşme (bir önceki yıla göre %8 fazla); 2.901'i ön anlaşmayla sonuçlandı",
        "Basına göre yaklaşık 117 milyar rublelik ön sözleşme",
      ],
    },
    intro: [
      "WorldFood Moscow, paketli ve taze gıda üreticilerini Rus perakende zincirleri, toptancılar ve yiyecek hizmeti alıcılarıyla buluşturur. Fuarın güçlü yanı yapılandırılmış perakendeci-tedarikçi görüşme programıdır.",
      "Rus zincir marketlerine girmek isteyen Türk gıda üreticileri için Prodexpo'nun ardından ikinci büyük fırsattır. Mart'taki Prodexpo ile aynı hedef listesine gidiyorsanız iki fuar için ayrı toplantı amacı belirleyin.",
    ],
    products: [
      "Taze meyve ve sebze",
      "Et, süt ürünleri ve deniz ürünleri",
      "Donuk gıda, hazır ürünler ve bakkaliye",
      "Şekerleme, içecekler, çay ve kahve",
      "Helal ürünler, özel marka ve milli pavyonlar",
    ],
    audience:
      "Rus perakende zincirleri, toptancılar, ithalatçılar ve HoReCa alıcıları gelir. Taze ürün görüşmelerinde sezon, kalibre, ambalaj ve soğuk zincir kapasitesi; paketli gıdada etiket, raf ömrü, koli düzeni ve dağıtım modeli öne çıkar.",
    exhibit:
      "Hedeflediğiniz alıcı tipiyle görüşmeye uygun bölümü belirleyip alan için ITE'ye başvurun. Rusça hazırlanmış ürün ve tedarik tablosu, ürünlerin farklı kategorilerde aranmasından doğan yanlış eşleşmeleri azaltır. Tadım, numune ve depolamayı alana göre planlayın.",
    visit:
      "Eylül edisyonuna ürün kategorileri ve satın almacı profiliyle hazırlanın. Örneğin Mart'ta Prodexpo'da portföy tanıtımı, Eylül'de WorldFood Moscow'da perakende listelenmesi için numune ve fiyat görüşmesi planlanabilir.",
    turkey:
      "2026'da milli katılımı EXPOTİM düzenledi, destek başvuru mercii AKİB'dir. 2027 edisyonu henüz Bakanlık listesinde yok.",
    support: {
      kind: "yurtdisi",
      rows: [
        { list: "2026 bireysel ve milli", edition: "WORLD FOOD MOSCOW 2026, 15–18.09.2026", base: "31.555", target: "33.808", micro: "33.808", org: "EXPOTİM / AKİB" },
        { list: "2025 bireysel", edition: "WORLD FOOD MOSCOW 2025, 16–19.09.2025", base: "23.988", target: "25.701", micro: "25.701" },
      ],
    },
    practical: [RUSSIA_VISA, CROCUS, ["Konaklama", "Crocus Expo çevresindeki oteller ve Moskova'nın kuzeybatı ilçeleri pratik."]],
    notice: ["WorldFood İstanbul ve WorldFood Poland adları benzer, organizatörleri farklı fuarlardır."],
    faqs: [
      { q: "WorldFood Moscow 2027 ne zaman?", a: "14–17 Eylül 2027'de Crocus Expo Pavyon 3'te." },
      { q: "WorldFood Moscow ne kadar büyük?", a: "Organizatöre göre 2026'da 21.800'ün üzerinde sektör ziyaretçisi; perakende programında 3.803 görüşme yapıldı." },
      { q: "WorldFood Moscow, Prodexpo ile aynı fuar mı?", a: "Hayır. Prodexpo 1–4 Mart 2027'de, WorldFood Moscow 14–17 Eylül 2027'de yapılır; organizatörleri farklıdır." },
      { q: "WorldFood Moscow'a milli katılım var mı?", a: "2026'da milli katılımı EXPOTİM düzenledi, başvuru mercii AKİB." },
      { q: "WorldFood Moscow devlet desteğinden yararlanır mı?", a: "2026 edisyonu bireysel ve milli listelerdeydi (m² başına 31.555 TL). 2027 edisyonu henüz listede değil." },
    ],
    related: ["prodexpo", "worldfood-istanbul", "gulfood"],
    guides: ["rusya-moskova-fuar-katilimi"],
    sources: [
      { label: "WorldFood Moscow: tarih ve yer", url: "https://world-food.ru/en/" },
      { label: "WorldFood Moscow 2027 ürün bölümleri", url: "https://world-food.ru/ru/razdely-vystavki/" },
      { label: "WorldFood Moscow 2026 sonuçları", url: "https://world-food.ru/ru/media/news/vystavka-worldfood-moscow-2026-zavershilas/" },
    ],
  },
];
