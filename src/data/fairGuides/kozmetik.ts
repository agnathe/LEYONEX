import type { FairGuide } from "./types";

const SCHENGEN = (country: string): [string, string] => ["Vize", `Türk vatandaşları ${country} için Schengen vizesi alır. Başvuruyu fuardan 3–6 ay önce planlayın.`];
const UK_VISA: [string, string] = ["Vize", "Türk vatandaşları İngiltere için ayrı vize alır; Schengen vizesi geçerli değildir. Başvuruyu en az 2–3 ay önce yapın."];
const US_VISA: [string, string] = ["Vize", "Türk vatandaşları ABD için B1/B2 vizesi alır. Randevu bekleme süreleri uzun olabileceğinden fuardan en az 6–9 ay önce başvurun."];

export const kozmetikGuides: FairGuide[] = [
  {
    slug: "cosmoprof-bologna",
    name: "Cosmoprof Worldwide Bologna",
    aka: ["Cosmoprof Bologna", "Cosmoprof", "Cosmopack"],
    sector: "kozmetik",
    calendarSector: "Kozmetik",
    title: "Cosmoprof Bologna 2027: Tarihler, Salonlar ve Milli Katılım",
    description:
      "Cosmoprof Worldwide Bologna 2027, 18–21 Mart'ta. Cosmopack ve parfümeri 18–20 Mart, salon bölümü 18–21 Mart. 2026 rakamları, İKMİB milli katılımı ve destek.",
    h1: "Cosmoprof Worldwide Bologna 2027: Kozmetik Fuarı",
    answer:
      "Cosmoprof Worldwide Bologna, kozmetik ve güzellik sektörünün dünyadaki en büyük B2B fuarıdır. 58. edisyon, fuarın 60. yılında, 18–21 Mart 2027'de BolognaFiere'de yapılacak. 2026'da 68 ülkeden 3.104 şirket ve 255 binden fazla profesyonel bir araya geldi. Türkiye milli katılımını İKMİB düzenliyor.",
    next: { start: "2027-03-18", end: "2027-03-21", label: "18–21 Mart 2027", status: "kesin", venue: "BolognaFiere", city: "Bologna", country: "İtalya", countryCode: "IT" },
    facts: [
      ["Sıklık", "Yıllık (Mart)"],
      ["Organizatör", "BolognaFiere Cosmoprof S.p.A."],
      ["Son edisyon", "57. edisyon: 26–29 Mart 2026"],
      ["Bölüm tarihleri (2027)", "Cosmopack ve Cosmo Perfumery & Cosmetics 18–20 Mart; Cosmo Hair & Nail & Beauty Salon 18–21 Mart"],
      ["Türkiye milli katılımı", "İKMİB (2027 duyurusu yayımlandı)"],
    ],
    website: "https://www.cosmoprof.com",
    scale: {
      title: "Cosmoprof 2026 rakamları",
      items: [
        "68 ülkeden 3.104 katılımcı, 10.000'den fazla marka (2025: 3.128)",
        "150'den fazla ülkeden 255.000'i aşan profesyonel ziyaretçi",
        "Fuar tamamen satılmış olarak açıklandı",
      ],
    },
    intro: [
      "Cosmoprof, bitmiş kozmetik ürünlerinden kuaför ve salon ürünlerine, hammaddeden ambalaja ve fason üretime kadar sektörün tüm halkalarını tek fuarda toplar. Türk kozmetik markaları ve fason üreticiler için yeni distribütör bulmanın en etkili yollarından biridir.",
      "2027'de bitmiş ürün salonları perakende ve profesyonel kanal olarak yeniden düzenleniyor. Salon kapanışları farklı olduğu için Pazar gününe Cosmopack görüşmesi bırakmayın.",
    ],
    products: [
      "Cosmo Perfumery & Cosmetics: parfüm, makyaj, cilt ve vücut bakımı, doğal ürünler",
      "Cosmo Hair & Nail & Beauty Salon: kuaför, tırnak ve güzellik salonu ürün ve ekipmanları",
      "Cosmopack: hammadde, formülasyon, ambalaj, makine ve fason (private label) üretim",
    ],
    audience:
      "Distribütörler, perakende zincirleri, parfümeri ve eczane zincirleri, e-ticaret platformları, salon sahipleri ve fason üretim arayan marka sahipleri gelir. Kişisel bakım markaları, fason üreticiler, ambalaj üreticileri ve kuaför ürünleri üreticileri için uygundur.",
    exhibit:
      "İKMİB 2027 Türkiye milli katılımını duyurdu; bireysel alan veya bölüm seçimi için organizatörle görüşün. Parfüm standında koku deneme akışı, tester yenileme ve ticari görüşme düzenini birlikte tasarlayın. Bütçede alan kirası, stant, konaklama, ulaşım ve numune sevkiyatını ayrı hesaplayın.",
    visit:
      "Dağıtım, özel marka veya ambalaj tedariki için hangi günlerin ortak olduğunu kontrol edin. Cosmopack ve parfümeri bölümleri 20 Mart'ta kapanırken salon bölümü 21 Mart'a kadar açık.",
    turkey:
      "Cosmoprof 2026, Bakanlık'ın bireysel ve milli katılım listelerindeydi; milli katılım İMMİB bünyesinde düzenlendi. Bakanlık salon bölümünü ayrı satırda ve farklı tutarla listeliyor.",
    support: {
      kind: "yurtdisi",
      rows: [
        { list: "2026 bireysel ve milli", edition: "Cosmoprof Worldwide Bologna 2026 (salon bölümü hariç), 26–28.03.2026", base: "21.449", target: "22.981", micro: "22.981", org: "İMMİB / İMMİB" },
        { list: "2026 bireysel", edition: "Cosmoprof Worldwide Bologna 2026 (Cosmo Hair & Nail & Beauty Salon), 26–29.03.2026", base: "18.046", target: "19.335", micro: "19.335" },
      ],
      note: "2027 edisyonu Bakanlık listesine eklendiğinde tutarlar güncellenecek.",
    },
    practical: [
      SCHENGEN("İtalya"),
      ["Ulaşım", "Bologna Guglielmo Marconi Havalimanı (BLQ) fuar alanına 15–20 dakika; Milano ve Floransa'dan hızlı trenle yaklaşık 1 saat."],
      ["Konaklama", "Bologna'da fuar haftasında otel bulmak zordur ve fiyatlar çok yükselir. Modena, Ferrara ve Floransa'dan trenle gidip gelmek yaygın."],
    ],
    faqs: [
      { q: "Cosmoprof Bologna 2027 ne zaman?", a: "18–21 Mart 2027'de BolognaFiere'de." },
      { q: "Cosmoprof Bologna 2027 parfümeri bölümü hangi günlerde açık?", a: "Cosmo Perfumery & Cosmetics ve Cosmopack 18–20 Mart 2027; salon bölümü 18–21 Mart." },
      { q: "Cosmoprof ne kadar büyük?", a: "2026'da 68 ülkeden 3.104 şirket ve 150'den fazla ülkeden 255 binden fazla profesyonel ziyaretçi." },
      { q: "Cosmoprof'a milli katılımı kim düzenliyor?", a: "İKMİB 2027 Türkiye milli katılımını duyurdu." },
      { q: "Cosmoprof devlet desteğinden yararlanır mı?", a: "2026'da evet: salon bölümü hariç alanlar için m² başına 21.449 TL, salon bölümü için 18.046 TL. 2027 listesi yayımlanınca güncellenecek." },
      { q: "Bologna ile Las Vegas Cosmoprof farkı ne?", a: "Bologna geniş uluslararası ve Avrupa odaklı bağlantılar sağlar. Las Vegas, ABD ve Amerika kıtası alıcılarına yönelik ayrı bir edisyondur." },
    ],
    related: ["beautyworld-dubai", "cosmoprof-north-america", "in-cosmetics-global", "beautyistanbul"],
    guides: ["italya-fuar-katilimi"],
    sources: [
      { label: "Cosmoprof: 2027 basın bülteni", url: "https://www.cosmoprof.com/media/cosmoprof/press_releases/2027/Cosmoprof_Worldwide_Bologna_2027_Comunicato_Stampa_28072026.pdf" },
      { label: "BolognaFiere takvimi ve bölüm tarihleri", url: "https://bolognafiere.it/calendario/" },
      { label: "Cosmoprof 2026 kapanış (Cosmetics Business)", url: "https://cosmeticsbusiness.com/cosmoprof-worldwide-bologna-2026-closes-with-outstanding-results" },
      { label: "İKMİB: Cosmoprof Bologna 2027 milli katılım", url: "https://ikmib.org.tr/fuarlarimiz/cosmoprof-bologna-2027-fuar-milli-katilim-duyurusu" },
    ],
  },
  {
    slug: "beautyworld-dubai",
    name: "Beautyworld Dubai",
    aka: ["Beautyworld Middle East", "Beauty World Dubai"],
    sector: "kozmetik",
    calendarSector: "Kozmetik",
    title: "Beautyworld Dubai (Middle East) 2027: Tarih ve Yeni Mekân",
    description:
      "Beautyworld Middle East adıyla da aranan Beautyworld Dubai 2027, 19–21 Ekim'de Expo City Dubai'de. 2025 ve 2026 rakamları, İMMİB milli katılımı ve destek.",
    h1: "Beautyworld Dubai 2027: Kozmetik ve Parfüm Fuarı",
    answer:
      "Beautyworld Dubai (eski adıyla Beautyworld Middle East), Ortadoğu'nun en büyük kozmetik, parfüm ve güzellik fuarıdır. 2027 edisyonu 19–21 Ekim 2027'de ilk kez Expo City Dubai'deki Dubai Exhibition Centre'da yapılacak. 2026'da 56 ülkeden yaklaşık 1.300 firma ve 62 bin ziyaretçi katıldı.",
    next: { start: "2027-10-19", end: "2027-10-21", label: "19–21 Ekim 2027", status: "kesin", venue: "Dubai Exhibition Centre, Expo City Dubai", city: "Dubai", country: "BAE", countryCode: "AE" },
    facts: [
      ["Sıklık", "Yıllık (Ekim)"],
      ["Organizatör", "Messe Frankfurt Middle East GmbH"],
      ["Son edisyon", "30. edisyon: 6–8 Ekim 2026, Dubai World Trade Centre"],
      ["Ziyaret", "Yalnızca 18 yaş üstü profesyonel ziyaretçi"],
    ],
    website: "https://beautyworld-dubai.ae.messefrankfurt.com/dubai/en.html",
    scale: {
      title: "Son iki edisyon",
      items: [
        "2026: 56 ülkeden yaklaşık 1.300 katılımcı; üç günde yaklaşık 62.130 ziyaretçi, %42'si BAE dışından",
        "2025: 68 ülkeden 2.500'den fazla katılımcı, 178 ülkeden 85.297 ziyaretçi (Messe Frankfurt)",
        "2026'da ziyaretçilerin önde gelen ülkeleri arasında Brezilya, ABD, İngiltere, Fransa, Suudi Arabistan, Kuveyt ve Umman vardı",
      ],
    },
    intro: [
      "Beautyworld Dubai, Körfez, Afrika, Güney Asya ve BDT'den distribütör ve perakendecileri kozmetik üreticileriyle buluşturur. Bölgenin parfüm pazarı nedeniyle parfüm ve koku bölümü özellikle güçlüdür.",
      "Fuar 30. edisyonuyla birlikte Beautyworld Dubai adını kullanmaya başladı; 2027'deki en önemli değişiklik yeni mekânı. Konaklama, transfer ve numune teslimatını Expo City Dubai'ye göre planlayın.",
    ],
    products: [
      "Parfüm, oud ve koku hammaddeleri",
      "Kozmetik ve kişisel bakım",
      "Saç ve kuaför ürünleri, tırnak",
      "Güzellik ve spa ekipmanları, estetik cihazlar",
      "Ambalaj, hammadde ve fason üretim",
    ],
    audience:
      "Körfez, Ortadoğu, Afrika, Güney Asya ve BDT'den distribütörler, perakendeciler, parfüm evleri, salon ve spa sahipleri gelir. Kozmetik ve kişisel bakım markaları, saç bakım ürünleri, kolonya ve parfüm üreticileri, fason ve ambalaj üreticileri için uygundur.",
    exhibit:
      "Parfüm markaları ziyaretçiye tüm portföyü aynı anda denetmek yerine koku ailelerine göre kısa bir rota oluşturabilir. Görüşme dosyasına tester politikası, ilk sipariş minimumu, hedef ülkeler ve distribütör desteğini ekleyin. Ambalaj veya özel marka firmaları fiziksel örnekleri proje termin ve minimum adet bilgisiyle eşleştirmeli.",
    visit:
      "Parfüm ve kişisel bakım kategorilerine ayrı randevu blokları ayırın. Aynı distribütörle birden çok Körfez ülkesini görüşürken mevcut satış ağı, ülke bazında yetki kapsamı ve sevkiyat modelini kaydedin.",
    turkey:
      "2026'da milli katılımı ve başvuru merciini İMMİB üstlendi. Organizatörün 2025 sonuç raporu İKMİB sitesinde yayımlandı.",
    support: {
      kind: "yurtdisi",
      rows: [
        { list: "2026 bireysel ve milli", edition: "BEAUTYWORLD MIDDLE EAST 2026, 06–08.10.2026", base: "34.832", target: "37.320", micro: "37.320", org: "İMMİB / İMMİB" },
        { list: "2025 bireysel", edition: "BEAUTYWORLD MIDDLE EAST, 27–29.10.2025", base: "25.112", target: "26.906", micro: "26.906" },
      ],
    },
    practical: [
      ["Vize", "Umuma mahsus pasaportla BAE'ye gitmeden önce e-vize alınmalıdır; kapıda vize uygulanmıyor."],
      ["Yeni mekân", "Expo City Dubai, Jebel Ali tarafında; Al Maktoum Havalimanı'na (DWC) yakın, DXB'ye yaklaşık 40–50 dakika. Metro kırmızı hat, Expo 2020 istasyonu."],
      ["Konaklama", "Dubai South, Jebel Ali ve Dubai Marina otelleri yeni mekâna daha yakın."],
    ],
    faqs: [
      { q: "Beautyworld Dubai 2027 ne zaman?", a: "19–21 Ekim 2027'de." },
      { q: "Beautyworld Middle East ile Beautyworld Dubai aynı fuar mı?", a: "Evet. Fuar 30. edisyonuyla birlikte Beautyworld Dubai adını kullanmaya başladı." },
      { q: "Beautyworld Dubai 2027 Dubai World Trade Centre'da mı?", a: "Hayır. 2027 adresi Expo City Dubai'deki Dubai Exhibition Centre." },
      { q: "Fuar ne kadar büyük?", a: "2026'da 56 ülkeden yaklaşık 1.300 katılımcı ve 62 bin ziyaretçi; 2025'te 2.500'den fazla katılımcı ve 85 bin ziyaretçi." },
      { q: "Beautyworld Dubai devlet desteğinden yararlanır mı?", a: "2026 edisyonu bireysel ve milli listelerdeydi (m² başına 34.832 TL)." },
    ],
    related: ["cosmoprof-bologna", "beautyistanbul", "intercharm"],
    guides: ["dubai-bae-fuar-katilimi"],
    sources: [
      { label: "Messe Frankfurt: 2027 tarih ve mekân değişikliği", url: "https://beautyworld-dubai.ae.messefrankfurt.com/dubai/en/press/press-releases1/2026/191120261.html" },
      { label: "Beautyworld Dubai 2025 sonuçları", url: "https://beautyworld-dubai.ae.messefrankfurt.com/dubai/en/press/press-releases/all/20251113.html" },
      { label: "Beautyworld Dubai 2026 kapanış (Zawya)", url: "https://www.zawya.com/en/press-release/events-conferences/from-gateway-to-global-stage-beautyworld-dubai-closes-a-defining-30th-edition-1586574" },
    ],
  },
  {
    slug: "cosmoprof-north-america",
    name: "Cosmoprof North America",
    aka: ["Cosmoprof Las Vegas", "Cosmoprof Miami", "CPNA"],
    sector: "kozmetik",
    calendarSector: "Kozmetik",
    title: "Cosmoprof North America Las Vegas 2027: Tarih ve Katılım",
    description:
      "Cosmoprof Las Vegas 2027, 13–15 Temmuz'da Mandalay Bay'de; Miami edisyonu 26–28 Ocak 2027. 2026 rakamları, Cosmopack North America, ABD vizesi ve destek.",
    h1: "Cosmoprof North America 2027: Las Vegas ve Miami",
    answer:
      "Cosmoprof North America, ABD kozmetik ve güzellik pazarının ana B2B fuarıdır ve yılda iki kez yapılır: Ocak'ta Miami'de, Temmuz'da Las Vegas'ta. Las Vegas edisyonu 13–15 Temmuz 2027'de Mandalay Bay Convention Center'da, Miami edisyonu 26–28 Ocak 2027'de düzenlenecek. Las Vegas 2026'da 39 ülkeden 950'yi aşkın katılımcı vardı.",
    next: { start: "2027-07-13", end: "2027-07-15", label: "13–15 Temmuz 2027 (Las Vegas)", status: "kesin", venue: "Mandalay Bay Convention Center", city: "Las Vegas", country: "ABD", countryCode: "US" },
    facts: [
      ["Sıklık", "Yılda iki edisyon: Miami (Ocak), Las Vegas (Temmuz)"],
      ["Miami 2027", "26–28 Ocak 2027, Miami Beach Convention Center"],
      ["Organizatör", "USA Beauty LLC (BolognaFiere Cosmoprof ve Informa Markets ortaklığı)"],
      ["Son Las Vegas edisyonu", "23. edisyon: 13–15 Temmuz 2026"],
    ],
    website: "https://cosmoprofnorthamerica.com",
    scale: {
      title: "Las Vegas 2026 (organizatör)",
      items: [
        "39 ülkeden 950'den fazla katılımcı",
        "88 ülkeden 26.500'ü aşan ziyaret",
        "3 ülke pavyonu: Çin, Dominik Cumhuriyeti, Güney Kore",
        "Miami 2026: 115 ülkeden yaklaşık 900 katılımcı ve 19.000 ziyaret",
      ],
    },
    intro: [
      "Cosmoprof North America, Cosmoprof Bologna'nın Kuzey Amerika ayağıdır ve ABD, Kanada ve Latin Amerika'dan perakendeci, distribütör ve e-ticaret alıcılarını bir araya getirir. ABD pazarına girmek isteyen Türk kozmetik markaları ve fason üreticiler için doğru başlangıç noktasıdır.",
      "Vize randevuları ve FDA/MoCRA uyumu nedeniyle hazırlık süreci diğer fuarlardan uzundur. Miami ve Las Vegas edisyonları farklı mekân ve tarihlerde yapılır; bazı takvimlerde ikisi karıştırılıyor.",
    ],
    products: [
      "Bitmiş ürünler: cilt bakımı, makyaj, saç, tırnak, koku ve kişisel bakım",
      "Profesyonel kuaför ve güzellik ürünleri",
      "Cosmopack North America: hammadde, özel marka ve fason üretim, ambalaj ve makine",
      "Discover Beauty (yeni markalar), CosmoTrends trend raporu",
    ],
    audience:
      "ABD, Kanada ve Latin Amerika'dan perakendeciler, distribütörler, e-ticaret satıcıları, salon zincirleri ve marka sahipleri gelir. ABD pazarına girmek isteyen kozmetik markaları, saç bakım ürünleri, fason ve ambalaj üreticileri için uygundur.",
    exhibit:
      "ABD'de raf fiyatı ile ithalat ve dağıtım maliyetleri arasındaki ilişkiyi önceden hesaplayın. Alıcıya sunulan dosyada ürün iddiası, ambalaj boyutu, beklenen sipariş adedi ve sevkiyat koşulları birlikte yer alsın. Kozmetik ürünler FDA denetimindedir; MoCRA ile tesis kaydı ve ürün listeleme yükümlülükleri geldi, etiket ve kayıt uyumunu fuar öncesi kontrol edin.",
    visit:
      "Marka görüşmelerini sözleşmeli üretim ve ambalaj randevularından ayırın. Bir ambalaj tedarikçisiyle görüşüyorsanız test, numune ve seri alım tarihlerini ortak takvime oturtun.",
    turkey:
      "Miami 2026 edisyonu için milli katılımı İMMİB düzenledi. Las Vegas edisyonu Bakanlık'ın bireysel katılım listesinde yer alıyor.",
    support: {
      kind: "yurtdisi",
      rows: [
        { list: "2026 bireysel", edition: "COSMOPROF NORTH AMERICA LAS VEGAS 2026, 13–15.07.2026", base: "21.261", target: "22.780", micro: "22.780" },
        { list: "2026 bireysel ve milli", edition: "COSMOPROF NORTH AMERICA 2026 (Miami), 27–29.01.2026", base: "28.420", target: "30.450", micro: "30.450", org: "İMMİB / İMMİB" },
      ],
    },
    practical: [
      US_VISA,
      ["Ulaşım", "Harry Reid Uluslararası Havalimanı (LAS) Mandalay Bay'e yaklaşık 10 dakika. İstanbul'dan direkt uçuş yok."],
      ["Konaklama", "Mandalay Bay ve Strip'in güney ucundaki oteller fuara yürüme mesafesinde. Temmuz'da Las Vegas çok sıcaktır; fuar alanı klimalıdır."],
    ],
    faqs: [
      { q: "Cosmoprof Las Vegas 2027 ne zaman?", a: "13–15 Temmuz 2027'de Mandalay Bay Convention Center'da." },
      { q: "Cosmoprof Miami 2027 ne zaman?", a: "26–28 Ocak 2027'de Miami Beach Convention Center'da." },
      { q: "Fuar ne kadar büyük?", a: "Las Vegas 2026'da 39 ülkeden 950'den fazla katılımcı ve 88 ülkeden 26 bini aşkın ziyaret." },
      { q: "Cosmopack North America kimlere uygun?", a: "Özel marka, formülasyon, ambalaj, makine ve fason üretim tedarikçisi arayan profesyonellere." },
      { q: "Devlet desteğinden yararlanır mı?", a: "2026'da Las Vegas edisyonu bireysel listede (m² başına 21.261 TL), Miami edisyonu bireysel ve milli listede (28.420 TL) yer aldı." },
      { q: "ABD'ye kozmetik satmak için ne gerekir?", a: "FDA kuralları ve MoCRA kapsamında tesis kaydı ve ürün listeleme; fuar öncesi uyum kontrolü yapılmalı." },
    ],
    related: ["cosmoprof-bologna", "beautyworld-dubai", "in-cosmetics-global"],
    guides: ["amerika-abd-fuar-katilimi"],
    sources: [
      { label: "Cosmoprof North America Las Vegas", url: "https://cosmoprofnorthamerica.com/las-vegas/" },
      { label: "Las Vegas 2026 Facts & Figures", url: "https://cosmoprofnorthamerica.com/wp-content/uploads/LV26_FactsFigures_FINAL.pdf" },
      { label: "Düzenleyici kuruluş", url: "https://cosmoprofnorthamerica.com/about-cosmoprof-na/" },
    ],
  },
  {
    slug: "in-cosmetics-global",
    name: "in-cosmetics Global",
    aka: ["in-cosmetics", "in cosmetics Barcelona"],
    sector: "kozmetik",
    calendarSector: "Kozmetik",
    title: "in-cosmetics Global 2027 Barselona: Kozmetik Hammadde Fuarı",
    description:
      "in-cosmetics Global 2027, 6–8 Nisan'da Fira Barcelona Gran Via'da. Aktif madde ve formülasyon odaklı fuarın 2026 rakamları, 2027 destek tutarı ve hazırlık rehberi.",
    h1: "in-cosmetics Global 2027: Kozmetik Bileşenleri Fuarı",
    answer:
      "in-cosmetics Global, kişisel bakım ve kozmetik hammaddelerinin dünyadaki önde gelen fuarıdır ve her yıl farklı bir Avrupa şehrinde yapılır. 2027 edisyonu 6–8 Nisan 2027'de Barselona'da, Fira Gran Via'da düzenlenecek. 2026'da Paris'te 12.559 tekil ziyaretçi ile rekor kırıldı. Fuar Bakanlık'ın 2027 bireysel destek listesinde.",
    next: { start: "2027-04-06", end: "2027-04-08", label: "6–8 Nisan 2027", status: "kesin", venue: "Fira Barcelona Gran Via", city: "Barselona", country: "İspanya", countryCode: "ES" },
    facts: [
      ["Sıklık", "Yıllık (Nisan); şehir değişir (2025 Amsterdam, 2026 Paris, 2027 Barselona)"],
      ["Organizatör", "RX (Reed Exhibitions)"],
      ["Son edisyon", "14–16 Nisan 2026, Paris"],
      ["Odak", "Hammadde, aktif madde ve formülasyon (bitmiş ürün değil)"],
    ],
    website: "https://www.in-cosmetics.com/global/en-gb.html",
    scale: {
      title: "Paris 2026 (organizatör)",
      items: [
        "12.559 tekil ziyaretçi (rekor)",
        "Yaklaşık 1.070 katılımcı (bir önceki yıla göre %4 artış)",
        "Yeni bölüm: Inner Beauty Zone (güzellik ve besin takviyesi kesişimi)",
      ],
    },
    intro: [
      "in-cosmetics Global, kozmetik markalarının Ar-Ge ve satın alma ekiplerini hammadde ve aktif madde tedarikçileriyle buluşturur. Ziyaretçi sayısı Cosmoprof'a göre küçük ama tamamen teknik ve hedeflidir.",
      "Bitkisel ekstrakt, esans ve kozmetik hammaddesi üreten Türk firmalar için uygun bir fuardır. Fuar her yıl şehir değiştirdiği için önceki yılın lojistik bilgisi geçerli değildir.",
    ],
    products: [
      "Aktif maddeler ve botanik ekstraktlar",
      "Emülgatörler ve yüzey aktif maddeler, koruyucu sistemler",
      "Renklendiriciler, pigmentler ve UV filtreleri",
      "Koku ve duyu bileşenleri, biyoteknolojik hammaddeler",
      "Test, laboratuvar ve formülasyon hizmetleri",
    ],
    audience:
      "Formülatörler, Ar-Ge ekipleri, teknik satın almacılar, hammadde distribütörleri ve fason üreticiler gelir. Teknik ekipler aynı işlevi sağlayan hammaddeleri performans, kullanım oranı, tedarik süresi ve fiyat üzerinden karşılaştırır.",
    exhibit:
      "Hammaddeyi içerik adı, kullanım oranı aralığı, uyum ve uygulama örneğiyle gösterin. Teknik veri formları ve numune talep kanalı katalogdan daha çok iş görür. Formülasyon gösterimi yapacaksanız örnekleri açık biçimde etiketleyin ve verilerin hangi koşullarda elde edildiğini anlatın.",
    visit:
      "Her randevuya bir formülasyon hedefiyle gidin: duyusal profil, stabilite veya bitkisel kaynaklı içerik gibi. Fuar sonrasında laboratuvar denemesi için numune miktarı ve teknik geri dönüş tarihini belirleyin.",
    support: {
      kind: "yurtdisi",
      rows: [
        { list: "2027 bireysel", edition: "IN COSMETICS GLOBAL 2027 (Barselona), 06–08.04.2027", base: "19.350", target: "20.733", micro: "20.733" },
        { list: "2026 bireysel", edition: "IN COSMETICS GLOBAL 26 (Paris), 14–16.04.2026", base: "17.003", target: "18.217", micro: "18.217" },
      ],
    },
    practical: [
      SCHENGEN("İspanya"),
      ["Ulaşım", "Barselona El Prat Havalimanı (BCN) Gran Via fuar alanına yaklaşık 15 dakika; metro L9 Sud hattı."],
      ["Konaklama", "L'Hospitalet ve Gran Via çevresi otelleri fuara en yakın seçenekler."],
    ],
    faqs: [
      { q: "in-cosmetics Global 2027 ne zaman ve nerede?", a: "6–8 Nisan 2027'de Barselona'da, Fira Gran Via fuar alanında." },
      { q: "in-cosmetics bitmiş kozmetik ürünü satmak için uygun mu?", a: "Ana odak hammadde, formülasyon ve teknik tedarik. Bitmiş ürünün perakende dağıtımı için Cosmoprof gibi bir fuar daha uygun olabilir." },
      { q: "in-cosmetics her yıl aynı şehirde mi?", a: "Hayır. 2025 Amsterdam, 2026 Paris, 2027 Barselona." },
      { q: "Fuar ne kadar büyük?", a: "2026'da Paris'te yaklaşık 1.070 katılımcı ve 12.559 tekil ziyaretçi." },
      { q: "Devlet desteğinden yararlanır mı?", a: "Evet, 2027 bireysel katılım listesinde (m² başına 19.350 TL; hedef ülke/sektör ve mikro-küçük için 20.733 TL)." },
    ],
    related: ["cosmoprof-bologna", "beautyistanbul", "cosmoprof-north-america"],
    sources: [
      { label: "in-cosmetics Global: kapsam ve tarih", url: "https://www.in-cosmetics.com/global/en-gb.html" },
      { label: "in-cosmetics Global: mekân ve ulaşım", url: "https://www.in-cosmetics.com/global/en-gb/visit/venue-and-travel.html" },
      { label: "in-cosmetics Global 2026: en büyük edisyon", url: "https://www.in-cosmetics.com/group/en-gb/blog/press-releases/in-cosmetics-global-largest-edition-to-date.html" },
    ],
  },
  {
    slug: "beautyistanbul",
    name: "BEAUTYISTANBUL",
    aka: ["Beauty İstanbul", "Beauty Istanbul"],
    sector: "kozmetik",
    calendarSector: "Kozmetik",
    title: "BEAUTYISTANBUL 2027: TÜYAP Kozmetik Fuarı, Tarih ve Katılım",
    description:
      "BEAUTYISTANBUL 2027, 3–5 Haziran'da TÜYAP'ta. 2026'da 61 ülkeden 1.374 katılımcı ve 167 ülkeden 26.596 ziyaretçi; hosted buyer programı ve yurt içi destek.",
    h1: "BEAUTYISTANBUL 2027: Kozmetik ve Güzellik Fuarı",
    answer:
      "BEAUTYISTANBUL, kozmetik, kişisel bakım, kuaför, temizlik ürünleri ve fason üretimi bir araya getiren uluslararası bir İstanbul fuarıdır. 8. edisyon 3–5 Haziran 2027'de TÜYAP'ta yapılacak. 2026'da 61 ülkeden 1.374 katılımcı ve 167 ülkeden 26.596 ziyaretçi ağırladı; ziyaretçilerin yaklaşık yarısı yabancıydı.",
    next: { start: "2027-06-03", end: "2027-06-05", label: "3–5 Haziran 2027", status: "kesin", venue: "TÜYAP Fuar ve Kongre Merkezi, Büyükçekmece", city: "İstanbul", country: "Türkiye", countryCode: "TR" },
    facts: [
      ["Sıklık", "Yıllık"],
      ["Organizatör", "İpekyolu International Exhibitions"],
      ["Son edisyon", "7. edisyon: 7–9 Mayıs 2026, TÜYAP"],
      ["Ziyaret saatleri", "10.00–18.00"],
      ["Eş zamanlı", "PLI Private Label İstanbul"],
    ],
    website: "https://beauty-istanbul.com",
    scale: {
      title: "BEAUTYISTANBUL 2026 (organizatör)",
      items: [
        "11 salonda 61 ülkeden 1.374 katılımcı, 25 ülke pavyonu",
        "167 ülkeden 26.596 ticari ziyaretçi: 13.009 yabancı, 13.587 yerli",
        "123 ülkeden 655 seçilmiş alıcı (hosted buyer), 12.000'in üzerinde toplantı",
      ],
    },
    intro: [
      "BEAUTYISTANBUL'un en belirgin özelliği ziyaretçilerinin yaklaşık yarısının yurt dışından gelmesidir. Organizatörün alım heyeti programı, Türk kozmetik ve temizlik ürünü üreticilerini İstanbul'da yabancı distribütörlerle buluşturur; 2026'da alıcıların önemli kısmı Afrika, Amerika, Ortadoğu ve BDT'dendi.",
      "Fuar 2026'da Mayıs'ta yapıldı, 2027'de Haziran başına alındı. Ticaret Bakanlığı'nın prestijli yurt içi fuarları arasında yer alıyor.",
    ],
    products: [
      "Kozmetik ve kişisel bakım, parfüm ve kolonya",
      "Cilt ve saç bakımı, profesyonel güzellik ürünleri",
      "Kuaför ve güzellik salonu ekipmanları",
      "Temizlik ve hijyen ürünleri",
      "Private label (fason) üretim, ambalaj ve hammadde",
    ],
    audience:
      "Ortadoğu, Körfez, Afrika, BDT, Balkanlar ve Avrupa'dan distribütörler ve ithalatçılar ile Türkiye'deki alıcılar gelir. Yurt dışına çıkmadan yabancı distribütörle görüşmek isteyen Türk kozmetik, kişisel bakım, temizlik ürünü ve fason üreticiler için uygundur.",
    exhibit:
      "Katılımcı başvurusunda ürün grubunu ve hedef kanalları doğru seçin. Marka dağıtımı ile private label görüşmelerinde ayrı katalog ve fiyat bilgisi kullanın. Parfüm için tester düzeni, fason üretim için ambalaj ve formülasyon numunesi, ambalaj tedarikçisi için gerçek parçalar sergileyin.",
    visit:
      "Organizatörün çevrim içi iş platformunda markaları ve ürünleri arayın. Fuar randevusundan önce hedef ülke, ürün grubu ve talep edilen miktarı paylaşarak eşleşme niteliğini artırın. Yabancı alıcılar için kayıt ücretsiz; Türkiye'den ziyaretçiler için 2026'da kayıt ücreti uygulandı.",
    support: {
      kind: "yurtici",
      rows: [{ list: "2026 yurt içi (prestijli)", edition: "7. Beauty İstanbul (kozmetik, güzellik, kuaför, temizlik, private label, ambalaj), 07–09.05.2026", base: "12.600", org: "EİB" }],
    },
    practical: [
      ["Ulaşım", "TÜYAP Büyükçekmece'de; İstanbul Havalimanı'na yaklaşık 40–50 dakika."],
      ["Yabancı alıcı", "Alım heyeti dışındaki müşterileriniz için davet, otel ve transfer planını önceden yapın."],
    ],
    notice: ["Beauty Eurasia ayrı bir İstanbul kozmetik fuarıdır: farklı organizatör, Eylül'de İstanbul Fuar Merkezi'nde yapılır."],
    faqs: [
      { q: "BEAUTYISTANBUL 2027 ne zaman?", a: "3–5 Haziran 2027'de TÜYAP Fuar ve Kongre Merkezi'nde." },
      { q: "BEAUTYISTANBUL ne kadar büyük?", a: "2026'da 61 ülkeden 1.374 katılımcı ve 167 ülkeden 26.596 ziyaretçi." },
      { q: "BEAUTYISTANBUL ile Beauty Eurasia aynı fuar mı?", a: "Hayır. BEAUTYISTANBUL TÜYAP'ta, Beauty Eurasia İstanbul Fuar Merkezi'nde yapılır ve organizatörleri farklıdır." },
      { q: "Fason kozmetik üreticileri katılabiliyor mu?", a: "Evet, private label fuarın ana ürün grupları arasında; PLI Private Label İstanbul eş zamanlı yapılıyor." },
      { q: "BEAUTYISTANBUL devlet desteğinden yararlanır mı?", a: "2026 edisyonu yurt içi prestijli fuar listesindeydi (m² başına 12.600 TL, başvuru mercii EİB)." },
    ],
    related: ["beautyworld-dubai", "cosmoprof-bologna", "intercharm"],
    sources: [
      { label: "BEAUTYISTANBUL 2027: tarih, sektör ve başvuru", url: "https://beauty-istanbul.com/" },
      { label: "BEAUTYISTANBUL: 2026 rakamları", url: "https://beauty-istanbul.com/facts-and-figures/" },
      { label: "Ekonomist: 2026 ziyaretçi verileri", url: "https://www.ekonomist.com.tr/haberler/kuresel-kozmetik-sektoru-istanbul-da-bulustu-74505" },
      { label: "Ticaret Bakanlığı: 2026 yurt içi destekli fuarlar", url: "https://ticaret.gov.tr/ihracat/fuarlar/2026-yilinda-destek-kapsamina-alinan-sektorel-nitelikli-yurt-ici-fuarlar" },
    ],
  },
  {
    slug: "beauty-dusseldorf",
    name: "BEAUTY DÜSSELDORF",
    aka: ["Beauty Düsseldorf", "Beauty Dusseldorf"],
    sector: "kozmetik",
    calendarSector: "Kozmetik",
    title: "BEAUTY DÜSSELDORF 2027: Tarih, Salonlar ve Ziyaret",
    description:
      "BEAUTY DÜSSELDORF 2027, 9–11 Nisan'da Messe Düsseldorf Salon 10–12'de. 2026 rakamları, TOP HAIR, TÜRKEL milli katılımı ve m² başına devlet desteği.",
    h1: "BEAUTY DÜSSELDORF 2027: Profesyonel Güzellik Fuarı",
    answer:
      "BEAUTY DÜSSELDORF, profesyonel kozmetik, tırnak, ayak bakımı, spa ve wellness alanında Avrupa'nın önde gelen fuarıdır. 2027 edisyonu 9–11 Nisan 2027'de Messe Düsseldorf'un 10–12 numaralı salonlarında, kuaför fuarı TOP HAIR ile aynı dönemde yapılacak. 2026'da 68 ülkeden yaklaşık 45 bin profesyonel ziyaretçi katıldı.",
    next: { start: "2027-04-09", end: "2027-04-11", label: "9–11 Nisan 2027", status: "kesin", venue: "Messe Düsseldorf, Salon 10–12", city: "Düsseldorf", country: "Almanya", countryCode: "DE" },
    facts: [
      ["Sıklık", "Yıllık (Mart–Nisan)"],
      ["Organizatör", "Messe Düsseldorf GmbH"],
      ["Son edisyon", "20–22 Mart 2026"],
      ["Ziyaret", "Profesyonel ziyaretçi kaydı gerekli; 10.00–18.00"],
      ["Eş zamanlı", "TOP HAIR Düsseldorf (10–11 Nisan 2027)"],
    ],
    website: "https://www.beauty-duesseldorf.com",
    scale: {
      title: "BEAUTY DÜSSELDORF 2026 (Messe Düsseldorf)",
      items: ["68 ülkeden yaklaşık 45.000 profesyonel ziyaretçi", "Yaklaşık 1.200 katılımcı ve marka", "Altı sahnede eğitim ve sertifikalı kurs programı"],
    },
    intro: [
      "BEAUTY DÜSSELDORF, güzellik enstitüleri, kozmetisyenler, salon sahipleri, ayak bakım profesyonelleri ve spa yöneticileri için ürün ve eğitim fuarıdır.",
      "Profesyonel cilt bakım ürünleri, tırnak ürünleri, salon ekipmanı ve estetik cihaz üreten Türk firmalar için Almanya ve DACH pazarına giriş noktasıdır. Ev bakımı ürünüyle profesyonel kabin uygulamasını farklı ticari tekliflerle göstermek, ziyaretçinin doğru seriyi seçmesini kolaylaştırır.",
    ],
    products: [
      "Profesyonel kozmetik ve cilt bakımı",
      "Tırnak tasarımı ve tırnak ürünleri, kirpik ve kaş",
      "Ayak bakımı (podoloji)",
      "Spa ve wellness, estetik cihazlar ve medikal kozmetik",
      "Salon mobilyası ve ekipmanı, eğitim",
    ],
    audience:
      "Güzellik uzmanları, salon ve spa yöneticileri, ayak bakım profesyonelleri, ekipman dağıtıcıları ve eğitim sağlayıcıları gelir; ağırlık Almanya ve DACH bölgesindedir.",
    exhibit:
      "Ürünün uygulama süresi, seans başına tüketimi, eğitim desteği ve salon satış marjı için anlaşılır bir dosya hazırlayın. Ekipman sergiliyorsanız güç, alan ve uygulama şartlarının yanında servis ve eğitim kapsamını da gösterin.",
    visit:
      "Profesyonel ziyaretçi kaydını seyahatten önce tamamlayın. Bir cihaz veya bakım serisini karşılaştırırken kurulum, eğitim, sarf malzemesi ve satış sonrası destek maliyetlerini birlikte not edin.",
    turkey:
      "2026'da milli katılımı TÜRKEL düzenledi, başvuru mercii İMMİB'dir. 2027 edisyonu henüz Bakanlık listesinde yok.",
    support: {
      kind: "yurtdisi",
      rows: [
        { list: "2026 bireysel ve milli", edition: "BEAUTY DUSSELDORF 2026, 20–22.03.2026", base: "15.343", target: "16.439", micro: "16.439", org: "TÜRKEL / İMMİB" },
        { list: "2025 bireysel", edition: "BEAUTY DÜSSELDORF, 28–30.03.2025", base: "8.592", target: "9.206", micro: "9.206" },
      ],
    },
    practical: [
      SCHENGEN("Almanya"),
      ["Ulaşım", "Düsseldorf Havalimanı (DUS) fuar alanına yaklaşık 10 dakika; İstanbul'dan direkt uçuş var."],
      ["Konaklama", "Nisan başında Düsseldorf'ta otel bulmak büyük fuar haftalarına göre kolaydır; yine de erken rezervasyon önerilir."],
    ],
    faqs: [
      { q: "BEAUTY DÜSSELDORF 2027 ne zaman?", a: "9–11 Nisan 2027'de, günlük 10.00–18.00 arası." },
      { q: "Fuar genel ziyaretçiye açık mı?", a: "Hayır, organizatör profesyonel ziyaretçi kaydı istiyor. Tüketici etkinliği The Art of Beauty & Health ayrıdır." },
      { q: "Kuaförler için ayrı fuar var mı?", a: "Evet, TOP HAIR Düsseldorf aynı dönemde yapılır (2027'de 10–11 Nisan)." },
      { q: "Fuar ne kadar büyük?", a: "2026'da 68 ülkeden yaklaşık 45 bin profesyonel ziyaretçi ve yaklaşık 1.200 katılımcı ve marka." },
      { q: "Devlet desteğinden yararlanır mı?", a: "2026 edisyonu bireysel ve milli listelerdeydi (m² başına 15.343 TL)." },
    ],
    related: ["beauty-forum-munich", "salon-international", "cosmoprof-bologna"],
    guides: ["almanya-fuar-katilimi"],
    sources: [
      { label: "BEAUTY DÜSSELDORF: 2027 ziyaret tarih ve salonlar", url: "https://www.beauty-duesseldorf.com/en/Visit/Preparation/Opening_hours/At_a_glance" },
      { label: "Messe Düsseldorf: BEAUTY 2026 sonuçları", url: "https://www.messe-duesseldorf.com/en/News_Stories/Newsroom/BEAUTY_D%C3%BCsseldorf_2026_boasts_compelling_technical_expertise,_in-depth_exchange_and_new_perspectives" },
      { label: "Katılımcı bilgileri", url: "https://www.beauty-duesseldorf.com/en/Exhibit/Information/At_a_glance" },
    ],
  },
  {
    slug: "beauty-forum-munich",
    name: "BEAUTY FORUM Munich",
    aka: ["Beauty Forum München", "BEAUTY FORUM Festival"],
    sector: "kozmetik",
    calendarSector: "Kozmetik",
    title: "BEAUTY FORUM Munich 2027: Münih Güzellik Fuarı Rehberi",
    description:
      "BEAUTY FORUM Festival Munich 2027, 16–17 Ekim'de Messe München'de. Kapsam, profesyonel ziyaretçi formatı, katılım seçenekleri ve destek listesinde olmadığı bilgisi.",
    h1: "BEAUTY FORUM Festival Munich 2027",
    answer:
      "BEAUTY FORUM Festival Munich, Münih'te her yıl Ekim'de yapılan profesyonel kozmetik, tırnak ve estetik fuarıdır. 2027 edisyonu 16–17 Ekim 2027'de Messe München'de düzenlenecek. Fuar Ticaret Bakanlığı'nın 2025–2027 yurt dışı fuar destek listelerinde yer almıyor.",
    next: { start: "2027-10-16", end: "2027-10-17", label: "16–17 Ekim 2027", status: "kesin", venue: "Messe München", city: "Münih", country: "Almanya", countryCode: "DE" },
    facts: [
      ["Sıklık", "Yıllık (Ekim)"],
      ["Organizatör", "Health and Beauty Germany (Cosmoprof ağı)"],
      ["Son edisyon", "24–25 Ekim 2026, Messe München"],
      ["Ziyaret", "Organizatör güzellik profesyonellerine yönelik format duyuruyor"],
    ],
    website: "https://english.beauty-forum-festival.com/",
    scale: {
      title: "Ölçek",
      items: ["messen.de verisine göre yaklaşık 600 katılımcı ve yaklaşık 20.750 ziyaretçi (organizatörün resmî sonuç raporu bulunamadı)"],
    },
    intro: [
      "BEAUTY FORUM Festival, profesyonel güzellik uzmanlarına ve salon işletmelerine yönelik bir fuardır; ürün tanıtımını uygulama ve sektör içi eğitimle birleştirir. Güney Almanya, Avusturya ve İsviçre'deki güzellik salonlarına ve tırnak stüdyolarına ulaşmak isteyen markalar için bölgesel bir buluşmadır.",
      "Desteğe uygun bir Almanya fuarı arıyorsanız BEAUTY DÜSSELDORF daha uygun olabilir; BEAUTY FORUM ise DACH pazarında ikinci bir temas noktası olarak değerlendirilebilir.",
    ],
    products: [
      "Profesyonel kozmetik, cilt ve ayak bakımı",
      "Tırnak, kirpik ve kaş",
      "Salon cihazları ve estetik uygulamalar",
      "Eğitim ve uygulama programları",
    ],
    audience:
      "Küçük ve orta ölçekli güzellik salonları, tırnak stüdyoları ve kozmetisyenler gelir. Salonlarda ürün seçimi uygulayıcının bilgi düzeyi, tedarik sürekliliği ve eğitim maliyetiyle birlikte değerlendirilir.",
    exhibit:
      "Organizatörün 2027 başvuru formu kozmetik için sipariş odaklı ve doğrudan satışa ayrılmış seçenekler gösteriyor; hangi formatın ürününüze uygun olduğunu salon atamasından önce netleştirin. Almanca kısa eğitim kartı ve salon için örnek bir uygulama maliyeti hesabı hazırlayın.",
    visit:
      "Katalog taramasının yanında programdaki uygulama ve eğitimleri kontrol edin. Tedarikçiyle görüşürken deneme paketi, başlangıç eğitimi, kullanım süresi ve yeniden sipariş koşullarını ayrı sorun.",
    support: {
      kind: "yok",
      rows: [],
      note: "BEAUTY FORUM Munich, Ticaret Bakanlığı'nın 2025, 2026 ve 2027 bireysel ve milli katılım listelerinde yer almıyor. Almanya'da destek kapsamındaki profesyonel kozmetik fuarı BEAUTY DÜSSELDORF'tur.",
    },
    practical: [
      SCHENGEN("Almanya"),
      ["Ulaşım", "Münih Havalimanı (MUC) Messe München'e yaklaşık 30–40 dakika; İstanbul'dan direkt uçuş var."],
      ["Konaklama", "Ekim ortası Oktoberfest sonrasına denk geldiği için otel bulmak görece kolaydır."],
    ],
    faqs: [
      { q: "BEAUTY FORUM Munich 2027 ne zaman?", a: "16–17 Ekim 2027'de Messe München'de." },
      { q: "Beauty Forum München ile BEAUTY FORUM Festival aynı mı?", a: "Evet, fuar BEAUTY FORUM Festival adıyla tanıtılıyor." },
      { q: "Son kullanıcılar bilet alabilir mi?", a: "Organizatör festivalin güzellik profesyonellerine yönelik olduğunu duyuruyor; kayıt koşullarını güncel bilet sayfasından kontrol edin." },
      { q: "BEAUTY FORUM Munich devlet desteğinden yararlanır mı?", a: "Hayır. Fuar Bakanlık'ın 2025–2027 destek listelerinde yer almıyor." },
    ],
    related: ["beauty-dusseldorf", "salon-international", "cosmoprof-bologna"],
    guides: ["almanya-fuar-katilimi"],
    sources: [
      { label: "BEAUTY FORUM Festival Munich", url: "https://english.beauty-forum-festival.com/" },
      { label: "2027 katılımcı başvuru formu", url: "https://www.beauty-forum.com/sites/default/files/2026-11/687-26_BFF-Anmeldung_2027_Mail_beschreibbar_2seitig.pdf" },
      { label: "messen.de: BEAUTY FORUM Festival", url: "https://www.messen.de/de/8426/muenchen/beauty-forum-festival/info" },
    ],
  },
  {
    slug: "salon-international",
    name: "Salon International",
    aka: ["Salon International London", "Salon International ExCeL"],
    sector: "kozmetik",
    calendarSector: "Kozmetik",
    title: "Salon International 2027 Londra: Kuaförlük Fuarı Rehberi",
    description:
      "Salon International 2027, 10–11 Ekim'de ExCeL London'da. Saç, boya, şekillendirme ve berber ürünleri, sahne gösterileri, İngiltere vizesi ve destek bilgisi.",
    h1: "Salon International 2027: Londra Kuaförlük Fuarı",
    answer:
      "Salon International, Londra'da her yıl Ekim'de ExCeL London'da yapılan, kuaförlük sektörüne yönelik profesyonel bir fuardır. 2027 edisyonu 10–11 Ekim 2027'de Professional Beauty London ile aynı yerde düzenlenecek. Fuar 2026'da Bakanlık'ın bireysel katılım destek listesindeydi.",
    next: { start: "2027-10-10", end: "2027-10-11", label: "10–11 Ekim 2027", status: "kesin", venue: "ExCeL London", city: "Londra", country: "İngiltere", countryCode: "GB" },
    facts: [
      ["Sıklık", "Yıllık (Ekim)"],
      ["Organizatör", "Professional Beauty Group ve Hairdressers Journal (HJi)"],
      ["Son edisyon", "4–5 Ekim 2026, ExCeL London"],
      ["Eş zamanlı", "Professional Beauty London"],
    ],
    website: "https://hji.co.uk/salon-international",
    scale: {
      title: "Erişim",
      items: ["Organizatöre göre fuar 11.000'den fazla salon sahibine, 30.000 serbest ve evden çalışan kuaföre ve 6.000'den fazla uluslararası ziyaretçiye ulaşıyor (kesin ziyaretçi sayısı yayımlanmadı)"],
    },
    intro: [
      "Salon International, profesyonel kuaförlük, saç bakımı, boya, şekillendirme ve berberlik ürünlerini eğitim ve canlı sahne gösterileriyle buluşturur.",
      "Saç bakım, saç boyası, berber ürünleri ve kuaför ekipmanı üreten Türk firmalar için İngiliz pazarına giriş fırsatıdır. İngiltere'deki geniş berber kitlesi berber ürünleri için ayrıca ilgi çekici bir pazar oluşturur.",
    ],
    products: [
      "Saç bakım ve şekillendirme ürünleri, saç boyası",
      "Fön makinesi, maşa, düzleştirici gibi elektrikli aletler",
      "Makas, makine ve kuaför aletleri",
      "Salon mobilyası ve ekipmanı, peruk ve saç ekleme",
      "Berber ürünleri, eğitim ve sahne gösterileri",
    ],
    audience:
      "İngiltere ve İrlanda'daki salon sahipleri, kuaförler, berberler, stilistler, distribütörler ve eğitmenler gelir; ürünleri gerçek iş akışına göre değerlendirirler.",
    exhibit:
      "Saç bakım veya boya markası için uygulama saati, model düzeni, ışık ve ürün anlatımı stant akışını belirler. Sahne talebi ile stant içi demonstrasyonun başvuru süreçlerini organizatöre ayrı sorun. Eğitim ve tekrar sipariş planı, ürün listesini ticari bir teklife dönüştürür.",
    visit:
      "Sahne veya eğitim saatleriyle tedarikçi randevularını eşleştirin. Yeni bir saç serisini değerlendiriyorsanız uygulama başına tüketim, eğitim gereksinimi ve profesyonel destek konularında not alın.",
    support: {
      kind: "yurtdisi",
      rows: [{ list: "2026 bireysel", edition: "SALON INTERNATIONAL 2026 (Londra), 04–05.10.2026", base: "21.117", target: "22.625", micro: "22.625" }],
      note: "2027 edisyonu Bakanlık listesine eklendiğinde güncellenecek.",
    },
    practical: [
      UK_VISA,
      ["Ulaşım", "ExCeL London, London City Havalimanı'na çok yakın; Heathrow'dan Elizabeth Line ile Custom House istasyonuna doğrudan ulaşılır."],
      ["Konaklama", "Docklands ve Royal Victoria Dock otelleri fuara yürüme mesafesinde."],
    ],
    notice: [
      "Bakanlık listesindeki Paris'teki iç giyim fuarı “Salon International de la Lingerie” ve Tunus'taki “Salon International du Bâtiment” farklı fuarlardır.",
      "Professional Beauty Spring, Olympia'da yapılan ayrı bir etkinliktir.",
    ],
    faqs: [
      { q: "Salon International 2027 ne zaman?", a: "10–11 Ekim 2027'de ExCeL London'da." },
      { q: "Salon International 2027 Olympia'da mı?", a: "Hayır, Ekim 2027 edisyonu ExCeL London'da. Olympia'daki Professional Beauty Spring ayrı bir etkinlik." },
      { q: "Salon International kimlere hitap eder?", a: "Kuaför, berber, salon yöneticisi, stilist, eğitimci ve profesyonel saç ürünleri alıcılarına." },
      { q: "İngiltere için vize gerekir mi?", a: "Evet, Türk vatandaşları İngiltere vizesi almalıdır; Schengen vizesi geçerli değildir." },
      { q: "Devlet desteğinden yararlanır mı?", a: "2026 edisyonu bireysel katılım listesindeydi (m² başına 21.117 TL)." },
    ],
    related: ["beauty-dusseldorf", "beauty-forum-munich", "cosmoprof-bologna"],
    sources: [
      { label: "Hairdressers Journal: Salon International", url: "https://hji.co.uk/salon-international" },
      { label: "Professional Beauty: 2027 tarih duyurusu", url: "https://professionalbeauty.co.uk/professional-beauty-london-2026-highlights" },
      { label: "ExCeL London: Salon International", url: "https://www.excel.london/visitor/whats-on/salon-international" },
    ],
  },
  {
    slug: "intercharm",
    name: "InterCHARM",
    aka: ["Intercharm Moskova", "InterCHARM Moscow"],
    sector: "kozmetik",
    calendarSector: "Kozmetik",
    title: "InterCHARM Moskova 2027: Kozmetik ve Parfümeri Fuarı",
    description:
      "InterCHARM 2027, 13–16 Ekim'de Moskova Crocus Expo'da. 2026'da 30 ülkeden 1.700'ü aşkın şirket; İMMİB milli katılımı, EAC belgesi, vize ve destek bilgisi.",
    h1: "InterCHARM Moskova 2027: Kozmetik ve Parfümeri Fuarı",
    answer:
      "InterCHARM, Rusya ve BDT'nin en büyük parfüm ve kozmetik fuarıdır ve her yıl Ekim'de Moskova'da Crocus Expo'da yapılır. 2027 edisyonu 13–16 Ekim 2027'de düzenlenecek. Organizatör 2026'da 30 ülkeden 1.700'den fazla şirket ve 105.000'i aşan ziyaretçi açıkladı. Türkiye milli katılımını İMMİB düzenliyor.",
    next: { start: "2027-10-13", end: "2027-10-16", label: "13–16 Ekim 2027", status: "kesin", venue: "Crocus Expo, Pavyon 3", city: "Moskova", country: "Rusya", countryCode: "RU" },
    facts: [
      ["Sıklık", "Yıllık sonbahar edisyonu (Ekim)"],
      ["Organizatör", "ExpoVisionRus (Bakanlık 2026 listesinde Expo Fusion Rus)"],
      ["Son edisyon", "33. edisyon: 14–17 Ekim 2026"],
      ["Ziyaret saatleri (2027)", "13–15 Ekim 10.00–18.00, 16 Ekim 10.00–16.00"],
    ],
    website: "https://intercharm.ru",
    scale: {
      title: "InterCHARM 2026 (organizatör)",
      items: [
        "30 ülkeden 1.700'den fazla şirket; 600'ü aşkın uluslararası katılımcı",
        "105.000'i aşan ziyaretçi",
        "2025: 1.400'den fazla katılımcı, 96.000'den fazla ziyaretçi",
      ],
    },
    intro: [
      "InterCHARM, parfümeri, kozmetik, saç ve tırnak ürünleri, salon ekipmanı, ambalaj ve sözleşmeli üretim tedarikçilerini Rusya, Kazakistan ve Orta Asya'dan distribütörler ve perakende zincirleriyle buluşturur.",
      "Türk kozmetik ve kişisel bakım markaları için Rusya'da önemli bir pazar fırsatıdır. Vize gerekmemesi avantaj; ancak EAC belgesi ve ödeme kısıtları fuar öncesinde planlanmalıdır.",
    ],
    products: [
      "Parfümeri ve dekoratif kozmetik",
      "Cilt ve saç bakımı",
      "Profesyonel salon kozmetiği, tırnak",
      "Estetik cihazlar",
      "Hammadde, ambalaj ve fason üretim",
    ],
    audience:
      "Rusya ve BDT'den zincir mağazalar, bölgesel distribütörler, parfümeri mağazaları, salon tedarikçileri ve sözleşmeli üreticiler gelir. Parfümde koku ailesi ve fiyat segmenti, özel marka görüşmesinde formülasyon, ambalaj, parti ve termin bilgisi daha belirleyicidir.",
    exhibit:
      "Rusça kısa katalog ve ürün etiketi örneğiyle hazırlanın. Distribütör görüşmesinde kapsanan bölgeleri, depolama ve ithalatı kimin yöneteceğini ve satış kanallarını netleştirin. Rusya ve Avrasya Ekonomik Birliği'nde kozmetik ürünler için EAC uygunluk belgesi gerekir.",
    visit:
      "Dağıtıcı ve salon alıcısı görüşmelerini ürün gruplarına göre ayırın. Stant dışı randevularda Crocus Expo'nun pavyon ve giriş bilgisiyle ulaşım süresini de paylaşın.",
    turkey:
      "2026'da milli katılımı ve başvuru merciini İMMİB üstlendi. 2027 edisyonu henüz Bakanlık listesinde yok. LEYONEX, InterCHARM 2026 için Türk katılımcı ve ziyaretçilere Moskova'da otel konaklaması ve günlük Crocus Expo transferini kapsayan bir paket sundu; 2027 için de konaklama ve transfer planlaması yapılabilir.",
    support: {
      kind: "yurtdisi",
      rows: [
        { list: "2026 bireysel ve milli", edition: "INTERCHARM MOSCOW 2026, 14–17.10.2026", base: "30.058", target: "32.205", micro: "32.205", org: "İMMİB / İMMİB" },
        { list: "2025 bireysel", edition: "Intercharm 2025, 15–18.10.2025", base: "22.651", target: "24.269", micro: "24.269" },
      ],
    },
    practical: [
      ["Vize ve ödeme", "Türk vatandaşları Rusya'ya kısa süreli seyahatlerde vizesiz girebilir (güncel kalış süresini kontrol edin). Yurt dışında çıkarılmış Visa ve Mastercard kartlar Rusya'da çalışmıyor."],
      ["Ulaşım", "Crocus Expo, Krasnogorsk'ta; metro Myakinino istasyonuna bağlı."],
    ],
    notice: [
      "Mart ayında yapılan InterCHARM Professional ve BEAUNITY by InterCHARM etkinlikleri ayrıdır; bu sayfa Ekim'deki ana fuarı kapsar.",
      "Kiev'deki InterCHARM Ukraine farklı bir fuardır.",
    ],
    faqs: [
      { q: "InterCHARM 2027 ne zaman?", a: "13–16 Ekim 2027'de Moskova'da, Crocus Expo'da." },
      { q: "InterCHARM ne kadar büyük?", a: "Organizatöre göre 2026'da 30 ülkeden 1.700'den fazla şirket ve 105 binden fazla ziyaretçi." },
      { q: "InterCHARM Professional ile aynı fuar mı?", a: "Hayır. InterCHARM markası farklı etkinliklerde de kullanılıyor; ana fuar Ekim'de Crocus Expo'da yapılır." },
      { q: "Milli katılımı kim düzenliyor?", a: "2026'da İMMİB." },
      { q: "Devlet desteğinden yararlanır mı?", a: "2026 edisyonu bireysel ve milli listelerdeydi (m² başına 30.058 TL)." },
      { q: "Rusya'ya kozmetik ihracatında hangi belge gerekir?", a: "Avrasya Ekonomik Birliği'nin EAC uygunluk belgesi." },
    ],
    related: ["beautyworld-dubai", "cosmoprof-bologna", "beautyistanbul"],
    guides: ["rusya-moskova-fuar-katilimi"],
    sources: [
      { label: "InterCHARM: 2027 tarih ve yer", url: "https://intercharm.ru/about" },
      { label: "InterCHARM 2026 kapanış verileri", url: "https://intercharm.ru/news/tpost/gscs3cm8x1-15-glavnih-itogov-krupneishei-vistavki-i" },
      { label: "InterCHARM 2025 raporu", url: "https://en.intercharm.ru/tpost/4chgbflx71-intercharm-2025-the-unrivaled-epicenter" },
    ],
  },
];
