import type { FairGuide } from "./types";

const TUYAP_ACCESS: [string, string] = ["Ulaşım", "TÜYAP Büyükçekmece'de; İstanbul Havalimanı'na yaklaşık 40–50 dakika. Metrobüsle Beylikdüzü'ne, oradan servisle ulaşılır."];

export const sanayiGuides: FairGuide[] = [
  {
    slug: "automechanika-frankfurt",
    name: "Automechanika Frankfurt",
    aka: ["Automechanika", "Automechanika 2028"],
    sector: "sanayi",
    calendarSector: "Otomotiv, Mobilite ve Ulaşım",
    title: "Automechanika Frankfurt 2028: Tarih, Rakamlar, Milli Katılım",
    description:
      "Automechanika Frankfurt 2028, 5–9 Eylül'de. 2026'da 80 ülkeden 4.400 katılımcı ve 112 bin ziyaretçi; UİB milli katılımı, m² başına destek ve konaklama ipuçları.",
    h1: "Automechanika Frankfurt 2028: Otomotiv Satış Sonrası Fuarı",
    answer:
      "Automechanika Frankfurt, otomotiv satış sonrası (aftermarket) sektörünün dünyadaki en büyük fuarıdır ve iki yılda bir Eylül'de yapılır. Sonraki edisyon 5–9 Eylül 2028'de Messe Frankfurt'ta düzenlenecek. 2026'da 80 ülkeden 4.400 firma ve 173 ülkeden 112 binden fazla profesyonel ziyaretçi katıldı. Türkiye milli katılımını UİB düzenliyor.",
    next: { start: "2028-09-05", end: "2028-09-09", label: "5–9 Eylül 2028", status: "kesin", venue: "Messe Frankfurt", city: "Frankfurt", country: "Almanya", countryCode: "DE" },
    facts: [
      ["Sıklık", "İki yılda bir (çift yıllar); 2027'de yapılmaz"],
      ["Organizatör", "Messe Frankfurt Exhibition GmbH"],
      ["Son edisyon", "8–12 Eylül 2026"],
      ["Ziyaret saatleri (2028)", "5–8 Eylül 09.00–18.00, 9 Eylül 09.00–17.00"],
      ["Türkiye milli katılımı", "Uludağ İhracatçı Birlikleri (UİB)"],
    ],
    website: "https://automechanika.messefrankfurt.com/frankfurt/en.html",
    scale: {
      title: "Automechanika Frankfurt 2026 (organizatör)",
      items: [
        "80 ülkeden 4.400 katılımcı",
        "173 ülkeden 112.000'i aşan profesyonel ziyaretçi; ziyaretçi sayısı arttı",
        "Yeni bölüm: HighTech4Mobility (yazılım tanımlı araçlar, bağlantılı sistemler, dijital servisler)",
      ],
    },
    intro: [
      "Automechanika Frankfurt, yedek parça, servis ekipmanı, aksesuar ve dijital servis çözümlerini atölyeler, perakende ve sanayi için bir araya getirir. Türk otomotiv yan sanayii için Avrupa ve küresel alıcılara ulaşmanın en önemli platformlarından biridir.",
      "Fuar 2027'de yapılmaz; 2027'de Automechanika ailesinin İstanbul (Mart), Riyad (Ocak) ve diğer şehir edisyonları var. Organizatör 2028 katılım bilgilerini 2027 baharından itibaren yayımlıyor.",
    ],
    products: [
      "Parçalar ve bileşenler: motor, şasi, elektrik ve elektronik",
      "Aksesuar ve özelleştirme",
      "Tamir ve bakım ekipmanı, arıza teşhis",
      "Yağlar, kimyasallar, lastik ve jant",
      "Kaporta, boya ve araç yıkama",
      "Elektrikli araç servis teknolojileri, dijital servis ve yönetim çözümleri",
    ],
    audience:
      "Bağımsız parça distribütörleri, servis ağları, toptancılar, OEM satın alma ekipleri ve filo bakım firmaları gelir; ziyaretçilerin büyük kısmı Almanya dışından. Otomotiv yan sanayii üreticileri ve servis ekipmanı firmaları için en geniş alıcı kitlesine ulaşılan fuardır.",
    exhibit:
      "Ürünleri araç ve parça koduyla sorgulanabilir biçimde sunun; yüksek talep gören birkaç referansı elde incelenebilir örnekle gösterin. Distribütör görüşmesine bölge bazında fiyat, garanti, sipariş minimumu ve ürün kapsama listesiyle gidin. Milli katılım için UİB'in duyurularını izleyin; iyi salon konumu için başvuruyu erken yapın.",
    visit:
      "Ziyaretten önce ürün grubuna göre tedarikçi listesi oluşturun. Aynı parçayı farklı firmalarda incelerken referans kodunu, test ve garanti belgelerini ve teslim süresini tek tabloda karşılaştırın.",
    turkey:
      "Automechanika Frankfurt 2026, Bakanlık'ın bireysel ve milli katılım listelerindeydi; milli katılımı ve başvuru merciini UİB üstlendi. 2028 listesi henüz yayımlanmadı.",
    support: {
      kind: "yurtdisi",
      rows: [{ list: "2026 bireysel ve milli", edition: "AUTOMECHANIKA FRANKFURT 2026, 08–12.09.2026", base: "22.969", target: "24.610", micro: "24.610", org: "UİB / UİB" }],
    },
    practical: [
      ["Vize", "Türk vatandaşları Almanya için Schengen vizesi alır; fuar dönemi yoğun olduğundan 3–6 ay önceden planlayın."],
      ["Ulaşım", "Frankfurt Havalimanı (FRA) fuar alanına trenle yaklaşık 15 dakika; İstanbul'dan direkt uçuş var."],
      ["Konaklama", "Fuar haftasında Frankfurt otelleri pahalanır; Offenbach, Mainz, Wiesbaden ve Darmstadt alternatif."],
    ],
    notice: ["Automechanika İstanbul ayrı bir edisyondur: her yıl TÜYAP'ta yapılır, 2027'de 24–27 Mart."],
    faqs: [
      { q: "Automechanika Frankfurt 2028 ne zaman?", a: "5–9 Eylül 2028'de Messe Frankfurt'ta." },
      { q: "Automechanika Frankfurt 2027'de yapılıyor mu?", a: "Hayır. Fuar iki yılda bir, çift yıllarda yapılır; son edisyon Eylül 2026'daydı." },
      { q: "Automechanika Frankfurt ne kadar büyük?", a: "2026'da 80 ülkeden 4.400 katılımcı ve 173 ülkeden 112 binden fazla ziyaretçi." },
      { q: "Milli katılımı kim düzenliyor?", a: "Uludağ İhracatçı Birlikleri (UİB)." },
      { q: "Devlet desteğinden yararlanır mı?", a: "2026 edisyonu bireysel ve milli listelerdeydi (m² başına 22.969 TL). 2028 listesi henüz yayımlanmadı." },
      { q: "Automechanika Frankfurt ile İstanbul aynı fuar mı?", a: "Aynı marka ailesine ait ayrı şehir edisyonlarıdır. Frankfurt iki yılda bir, İstanbul her yıl yapılır." },
    ],
    related: ["automechanika-istanbul", "win-eurasia", "k-fuari"],
    guides: ["almanya-fuar-katilimi"],
    sources: [
      { label: "Automechanika Frankfurt: save the date 2028", url: "https://automechanika.messefrankfurt.com/frankfurt/en/planning-preparation/landing/save-the-date.html" },
      { label: "Automechanika Frankfurt: planlama ve ziyaret saatleri", url: "https://automechanika.messefrankfurt.com/frankfurt/en/planning-preparation.html" },
      { label: "Automechanika 2026 sonuçları (Motor India)", url: "https://www.motorindiaonline.in/more-exhibitors-and-visitors-at-automechanika-frankfurt-2026/" },
    ],
  },
  {
    slug: "automechanika-istanbul",
    name: "Automechanika İstanbul",
    aka: ["Automechanika Istanbul"],
    sector: "sanayi",
    calendarSector: "Otomotiv, Mobilite ve Ulaşım",
    title: "Automechanika İstanbul 2027: Tarih, TÜYAP ve Katılım",
    description:
      "Automechanika İstanbul 2027, 24–27 Mart'ta TÜYAP'ta. 2026'da 41 ülkeden 1.400 katılımcı ve 51.127 ziyaretçi; ürün grupları ve yurt içi prestijli fuar desteği.",
    h1: "Automechanika İstanbul 2027: Otomotiv Satış Sonrası Fuarı",
    answer:
      "Automechanika İstanbul, otomotiv satış sonrası pazarına yönelik yedek parça, servis ve bakım çözümlerini bir araya getiren yıllık fuardır. 26. edisyon 24–27 Mart 2027'de TÜYAP'ta düzenlenecek. Organizatör 2026'da 41 ülkeden yaklaşık 1.400 katılımcı ve 130 ülkeden 51.127 ziyaretçi bildirdi.",
    next: { start: "2027-03-24", end: "2027-03-27", label: "24–27 Mart 2027", status: "kesin", venue: "TÜYAP Fuar ve Kongre Merkezi, Büyükçekmece", city: "İstanbul", country: "Türkiye", countryCode: "TR" },
    facts: [
      ["Sıklık", "Yıllık"],
      ["Organizatör", "Messe Frankfurt İstanbul, Hannover Fairs Turkey iş birliğiyle"],
      ["Son edisyon", "25. edisyon: 19–22 Mayıs 2026"],
      ["Ziyaret saatleri", "10.00–18.00, son gün 17.00'ye kadar"],
    ],
    website: "https://automechanika-istanbul.tr.messefrankfurt.com",
    scale: {
      title: "Son iki edisyon (organizatör)",
      items: [
        "2026: 41 ülkeden yaklaşık 1.400 katılımcı, 130 ülkeden 51.127 ziyaretçi",
        "2025: 40 ülkeden 1.500 katılımcı, 145 ülkeden 57.748 profesyonel ziyaretçi",
      ],
    },
    intro: [
      "Automechanika İstanbul, Türkiye'deki servis ağlarını, distribütörleri ve yedek parça perakendecilerini Ortadoğu, Kuzey Afrika, Balkanlar, Kafkasya ve Orta Asya'dan gelen alıcılarla buluşturur. Yabancı firmalar için Türkiye ve çevre pazarlara giriş fuarı, Türk üreticiler için evde ihracat fuarıdır.",
      "Fuar 2026'da Mayıs'ta yapıldı, 2027'de Mart sonuna alındı. Ticaret Bakanlığı'nın prestijli yurt içi fuarları arasında yer alıyor.",
    ],
    products: [
      "Motor ve yürüyen aksam parçaları",
      "Elektrik ve elektronik, arıza teşhis",
      "Aksesuar ve özelleştirme",
      "Atölye ekipmanı, bakım ve onarım çözümleri",
      "Lastik, yağ ve kimyasallar, araç yıkama",
    ],
    audience:
      "Bağımsız parça distribütörleri, servis ağları, toptancılar ve filo bakım firmaları gelir. Bir parça markası için araca uyum, stok bulunabilirliği ve iade koşulu ürün görseli kadar önemlidir.",
    exhibit:
      "Ürünleri araç ve parça koduyla sorgulanabilir biçimde sunun; yüksek talep gören birkaç referansı elde incelenebilir örnekle gösterin. Distribütör görüşmesine bölge bazında fiyat, garanti, sipariş minimumu ve ürün kapsama listesiyle gidin. Servis ekipmanı için gerçekçi bir atölye akışı üzerinden demo planlayın.",
    visit:
      "Ziyaretten önce ürün grubuna göre tedarikçi listesi oluşturun. Aynı parçayı farklı firmalarda incelerken referans kodunu, test ve garanti belgelerini ve teslim süresini tek tabloda karşılaştırın.",
    support: {
      kind: "yurtici",
      rows: [{ list: "2026 yurt içi (prestijli)", edition: "Automechanika İstanbul, 19–22.05.2026", base: "11.692", org: "UİB" }],
    },
    practical: [TUYAP_ACCESS, ["Konaklama", "Beylikdüzü ve Büyükçekmece otelleri fuara en yakın; yabancı misafirleriniz için erken rezervasyon yapın."]],
    notice: ["Automechanika Frankfurt ana fuardır ve iki yılda bir yapılır; sonraki edisyon 5–9 Eylül 2028."],
    faqs: [
      { q: "Automechanika İstanbul 2027 ne zaman?", a: "24–27 Mart 2027'de TÜYAP Fuar ve Kongre Merkezi'nde." },
      { q: "Automechanika İstanbul ne kadar büyük?", a: "2026'da 41 ülkeden yaklaşık 1.400 katılımcı ve 130 ülkeden 51.127 ziyaretçi." },
      { q: "Automechanika Frankfurt ve İstanbul aynı fuar mı?", a: "Aynı uluslararası marka ailesine ait ayrı şehir edisyonlarıdır." },
      { q: "Automechanika İstanbul'u kim düzenliyor?", a: "Messe Frankfurt İstanbul, Hannover Fairs Turkey iş birliğiyle." },
      { q: "Devlet desteğinden yararlanır mı?", a: "Evet. 2026 yurt içi prestijli fuar listesinde; desteğe esas tutar m² başına 11.692 TL, başvuru mercii UİB." },
    ],
    related: ["automechanika-frankfurt", "win-eurasia", "tube-wire-eurasia"],
    sources: [
      { label: "Automechanika İstanbul: planlama ve tarih", url: "https://automechanika-istanbul.tr.messefrankfurt.com/istanbul/en/planning-preparation.html" },
      { label: "Automechanika İstanbul 2026 kapanış", url: "https://automechanika-istanbul.tr.messefrankfurt.com/istanbul/en/press/press-releases/2026/2026-06-02-EN.html" },
      { label: "TÜYAP: Automechanika İstanbul", url: "https://tuyap.com.tr/fuarlar/automechanika-istanbul" },
    ],
  },
  {
    slug: "mosbuild",
    name: "MosBuild",
    aka: ["MosBuild Moskova", "Moskova yapı fuarı"],
    sector: "sanayi",
    calendarSector: "İnşaat, Yapı ve Altyapı",
    title: "MosBuild 2027 Moskova: Yapı Fuarı, Milli Katılım, Destek",
    description:
      "MosBuild 2027, 30 Mart–2 Nisan'da Moskova Crocus Expo'da. 2026'da 50 ülkeden 1.250 firma; EXPOTİM milli katılımı, 39.024 TL/m² destek, vize ve EAC bilgisi.",
    h1: "MosBuild 2027: Moskova Yapı ve İç Mekân Fuarı",
    answer:
      "MosBuild, Rusya ve Avrasya'nın en büyük yapı malzemeleri ve iç mimari fuarıdır. 32. edisyon 30 Mart–2 Nisan 2027'de Moskova'da Crocus Expo'da yapılacak. 2026'da 50 ülkeden 1.250 firma ve 68 binden fazla sektör ziyaretçisi katıldı. Türkiye milli katılımını EXPOTİM düzenliyor; fuar Bakanlık listesindeki en yüksek tutarlardan birine sahip.",
    next: { start: "2027-03-30", end: "2027-04-02", label: "30 Mart–2 Nisan 2027", status: "kesin", venue: "Crocus Expo", city: "Moskova", country: "Rusya", countryCode: "RU" },
    facts: [
      ["Sıklık", "Yıllık (Mart sonu–Nisan başı)"],
      ["Organizatör", "ITE Group (ITE Eurasian Exhibitions)"],
      ["Son edisyon", "31. MosBuild: 31 Mart–3 Nisan 2026"],
      ["Türkiye milli katılımı", "EXPOTİM, başvuru mercii İİB"],
    ],
    website: "https://mosbuild.com",
    scale: {
      title: "Son iki edisyon",
      items: [
        "2026: 50 ülkeden 1.250 firma; organizatöre göre 68.000'i aşan sektör ziyaretçisi (68.750 tekil, 87.995 toplam ziyaret)",
        "2025: 1.300 katılımcı, 51 ülke, 80.748 tekil ziyaretçi (ITE)",
      ],
    },
    intro: [
      "MosBuild, yapı malzemeleri ve iç mekân ürünlerini mimarlar, iç mimarlar, proje ve inşaat şirketleri, distribütörler ve yapı market zincirleriyle buluşturur.",
      "Seramik, vitrifiye, kapı-pencere, boya ve aydınlatma ihraç eden Türk firmalar için Rusya pazarının ana fuarıdır. 2027 pavyon planı organizatör tarafından yayımlandı.",
    ],
    products: [
      "Seramik, banyo ve sıhhi tesisat",
      "Zemin ve duvar kaplamaları, boya ve yapı kimyasalları",
      "Kapı, pencere ve profil sistemleri",
      "Aydınlatma, ısıtma-soğutma-havalandırma, elektrik tesisatı",
      "Doğal taş, tasarım ve iç mimari ürünleri",
    ],
    audience:
      "Rusya ve BDT'den yapı market zincirleri, distribütörler, müteahhitler, mimar ve iç mimarlar gelir. İmalat ve ilk sipariş kararında numunenin yanında bitmiş yüzey, montaj koşulu ve seri üretim toleransı önem taşır.",
    exhibit:
      "Uygulama örneği ve gerçek ölçüde numune kullanın. Proje müşterisine teknik çizim ve bakım koşullarını, distribütöre koleksiyon ve stok planını gösterin. Kapı, pencere veya büyük panel sergileyecekseniz ağırlık ve taşıma ölçülerini tasarım başlamadan belirleyin. Yapı ürünlerinde EAC uygunluk belgesini distribütörle önceden netleştirin.",
    visit:
      "2027 pavyon planına göre mimarlık, bayi ve proje görüşmelerini ayrı salon rotalarına yerleştirin. Düşük adet numune, proje bazlı fiyat ve seri sipariş teslim sürelerini ayrı isteyin.",
    turkey:
      "MosBuild, Bakanlık'ın 2026 ve 2027 bireysel ve milli katılım listelerinde yer alıyor.",
    support: {
      kind: "yurtdisi",
      rows: [
        { list: "2027 bireysel ve milli", edition: "MOSBUILD, 30.03–02.04.2027", base: "39.024", target: "41.811", micro: "41.811", org: "EXPOTİM / İİB" },
        { list: "2026 bireysel ve milli", edition: "MOSBUILD 2026, 31.03–03.04.2026", base: "32.275", target: "34.580", micro: "34.580", org: "EXPOTİM / İİB" },
      ],
    },
    practical: [
      ["Vize ve ödeme", "Türk vatandaşları Rusya'ya kısa süreli seyahatlerde vizesiz girebilir (güncel kalış süresini kontrol edin). Yurt dışında çıkarılmış Visa ve Mastercard kartlar Rusya'da çalışmıyor."],
      ["Ulaşım", "Crocus Expo, Krasnogorsk'ta; metro Myakinino istasyonuna bağlı. Şeremetyevo Havalimanı'na yaklaşık 30–40 dakika."],
    ],
    faqs: [
      { q: "MosBuild 2027 ne zaman ve nerede?", a: "30 Mart–2 Nisan 2027'de Moskova'da, Crocus Expo'da." },
      { q: "MosBuild ne kadar büyük?", a: "2026'da 50 ülkeden 1.250 firma ve 68 binden fazla sektör ziyaretçisi." },
      { q: "MosBuild mimarlara yönelik mi?", a: "Mimarlık ve tasarım ekipleri önemli ziyaretçi gruplarından biri; inşaat, dağıtım ve perakende ekipleri de fuara katılıyor." },
      { q: "Milli katılımı kim düzenliyor?", a: "EXPOTİM; destek başvuru mercii İİB." },
      { q: "Devlet desteği ne kadar?", a: "2027 listesinde desteğe esas tutar m² başına 39.024 TL (hedef ülke/sektör ve mikro-küçük için 41.811 TL); tutarlar revize edilebilir." },
    ],
    related: ["automechanika-istanbul", "win-eurasia", "prodexpo"],
    guides: ["rusya-moskova-fuar-katilimi"],
    sources: [
      { label: "MosBuild 2027: organizatör bilgileri", url: "https://mosbuild.com/exhibition/" },
      { label: "MosBuild 2027 pavyon planı", url: "https://storage.yandexcloud.net/media.ite.group/mosbuild.com/files/MB27_planhall.pdf" },
      { label: "MosBuild 2026 ziyaretçi profili", url: "https://mosbuild.com/articles/ot-stroitelnyh-materialov-do-keramiki-chem-interesovalis-posetiteli-mos-build-2026/" },
      { label: "Ticaret Bakanlığı: yurt dışı destek listeleri", url: "https://ticaret.gov.tr/ihracat/fuarlar/2026-2027-yillarinda-destek-kapsamina-alinan-yurtdisi-fuarlar" },
    ],
  },
  {
    slug: "tube-wire-eurasia",
    name: "Tube & wire Eurasia",
    aka: ["Tube Eurasia", "wire Eurasia", "Tube and Wire Eurasia"],
    sector: "sanayi",
    calendarSector: "Metal, Demir-Çelik, Madencilik ve İşleme",
    title: "Tube & wire Eurasia 2027 İstanbul: Boru, Tel ve Kablo Fuarı",
    description:
      "wire Eurasia ve Tube Eurasia 2027, 7–10 Nisan'da TÜYAP'ta. 2025'te 30 ülkeden 467 katılımcı; tel, kablo, boru ve profil teknolojileri ve katılım rehberi.",
    h1: "Tube & wire Eurasia 2027: Boru, Tel ve Kablo Fuarı",
    answer:
      "Tube Eurasia ve wire Eurasia, Messe Düsseldorf'un boru, profil, tel ve kablo teknolojileri fuarlarının İstanbul edisyonlarıdır ve iki yılda bir TÜYAP'ta birlikte düzenlenir. 2027 edisyonu 7–10 Nisan 2027'de yapılacak. Organizatör 2025 için 30 ülkeden 467 katılımcı bildirdi.",
    next: { start: "2027-04-07", end: "2027-04-10", label: "7–10 Nisan 2027", status: "kesin", venue: "TÜYAP Fuar ve Kongre Merkezi, Büyükçekmece", city: "İstanbul", country: "Türkiye", countryCode: "TR" },
    facts: [
      ["Sıklık", "İki yılda bir (tek yıllar)"],
      ["Organizatör", "Messe Düsseldorf, TÜYAP iş birliğiyle (ÇEBİD desteğiyle)"],
      ["Son edisyon", "9–12 Nisan 2025, TÜYAP"],
      ["Ana fuar", "wire ve Tube Düsseldorf (iki yılda bir, sonraki 2028)"],
    ],
    website: "https://www.wire-eurasia.com",
    scale: {
      title: "2025 edisyonu (organizatör)",
      items: ["wire Eurasia ve Tube Eurasia toplamında 30 ülkeden 467 katılımcı"],
    },
    intro: [
      "Birbirini tamamlayan iki fuar, tel ve kablo üretimi ile boru, profil ve boru işleme teknolojilerini aynı tarihte ve aynı tesiste bir araya getirir. Türkiye, çelik boru, profil ve kablo üretiminde bölgenin önde gelen ülkelerinden biridir.",
      "Fuar, Düsseldorf'taki dünya fuarlarının yapılmadığı yıllarda sektörün İstanbul'daki ana buluşmasıdır; Ortadoğu, Afrika ve Orta Asya'dan alıcıları da çeker.",
    ],
    products: [
      "wire: tel çekme, kablo üretim makineleri, bağlantı ve yay imalatı",
      "wire: malzemeler, fiber optik, ölçüm sistemleri",
      "Tube: boru ve profil, üretim hatları",
      "Tube: bükme, kesme ve kaynak makineleri, işleme ekipmanı",
      "Kalite kontrol, test ve ölçüm",
    ],
    audience:
      "Üretim, bakım ve mühendislik ekiplerinden distribütörlere kadar uzanan bir ziyaretçi kitlesi gelir: Türkiye'deki boru, profil, tel ve kablo üreticileri ile bölge ülkelerinden alıcılar.",
    exhibit:
      "İlk adım baskın ürün grubunu belirlemek; boru lazeri ile tel çekme hattı sergileyen iki firma farklı ziyaretçi rotalarında yer alabilir. Çalışır makine, ağır profil veya büyük bobin sergileniyorsa bağlantı, zemin ve indirme ayrıntılarını TÜYAP ve organizatörle önceden çözün.",
    visit:
      "Tel ve boru görüşmelerini iki ayrı listeye alın. Makine tedarikçisiyle çap, et kalınlığı veya malzeme sınıfı gibi iş parçası verilerini paylaşın; sarf malzemesi, servis ve kurulum maliyetini teklifte ayrı isteyin.",
    support: {
      kind: "yurtici",
      rows: [],
      note: "Fuar 2026'da yapılmadığı için 2026 yurt içi listesinde yer almıyor; 2027 yurt içi listesi yayımlandığında kontrol edin. Düsseldorf'taki ana fuar wire & Tube 2026, yurt dışı listede 18.430 TL/m² ile yer almıştı (milli katılım TÜRKEL, başvuru mercii OAİB).",
    },
    practical: [TUYAP_ACCESS, ["Tarih notu", "Bazı takvimler farklı günler gösteriyor; organizatör 7–10 Nisan 2027 tarihini yayımlıyor."]],
    faqs: [
      { q: "Tube & wire Eurasia 2027 ne zaman?", a: "7–10 Nisan 2027'de TÜYAP Fuar ve Kongre Merkezi'nde." },
      { q: "wire ve Tube Eurasia aynı fuar mı?", a: "Farklı uzmanlık alanlarına sahip, aynı tarihte ve aynı tesiste düzenlenen iki bağlantılı fuar." },
      { q: "2027 edisyonu Düsseldorf'ta mı?", a: "Hayır. Eurasia edisyonu İstanbul TÜYAP'ta; Düsseldorf'taki wire ve Tube fuarları ayrıdır." },
      { q: "Fuar kaç yılda bir yapılır?", a: "İki yılda bir, tek yıllarda." },
      { q: "Fuar ne kadar büyük?", a: "Organizatöre göre 2025'te 30 ülkeden 467 katılımcı." },
    ],
    related: ["win-eurasia", "automechanika-istanbul", "plast-eurasia"],
    sources: [
      { label: "wire Eurasia: tarih, yer ve 2025 rakamları", url: "https://www.wire-eurasia.com/en/Exhibit/Facts_Figures" },
      { label: "German Pavilion: wire Eurasia / Tube Eurasia 2027", url: "https://www.german-pavilion.com/en/wire-eurasia-tube-eurasia-2027" },
      { label: "SteelRadar: Tube Eurasia 2025", url: "https://www.steelradar.com/en/innovations-in-the-steel-and-pipe-industry-at-tube-eurasia-2025/" },
    ],
  },
  {
    slug: "win-eurasia",
    name: "WIN EURASIA",
    aka: ["WIN Eurasia", "WIN fuarı"],
    sector: "sanayi",
    calendarSector: "Makine, Üretim ve Otomasyon",
    title: "WIN EURASIA 2027: İstanbul Otomasyon Fuarı, Tarih ve Destek",
    description:
      "WIN EURASIA 2027, 2–5 Haziran'da İstanbul Fuar Merkezi'nde. 2026 ve 2025 rakamları, otomasyon, robotik ve metal işleme kapsamı, yurt içi prestijli fuar desteği.",
    h1: "WIN EURASIA 2027: Otomasyon ve Makine Teknolojileri Fuarı",
    answer:
      "WIN EURASIA, Hannover Fairs Turkey'nin her yıl İstanbul'da düzenlediği endüstriyel otomasyon ve üretim teknolojileri fuarıdır. 2027 edisyonu 2–5 Haziran 2027'de İstanbul Fuar Merkezi'nde yapılacak. Organizatör 2026 için 16 ülkeden 613'ün üzerinde katılımcı ve 35.692 satın alma yetkilisi ziyaretçi bildirdi.",
    next: { start: "2027-06-02", end: "2027-06-05", label: "2–5 Haziran 2027", status: "kesin", venue: "İstanbul Fuar Merkezi (İFM), Yeşilköy", city: "İstanbul", country: "Türkiye", countryCode: "TR" },
    facts: [
      ["Sıklık", "Yıllık (Haziran)"],
      ["Organizatör", "Hannover Fairs Turkey (Deutsche Messe grubu)"],
      ["Son edisyon", "10–13 Haziran 2026, İFM"],
      ["Alan", "6 salon, yaklaşık 55.000 m²"],
    ],
    website: "https://www.win-eurasia.com",
    scale: {
      title: "Son iki edisyon (organizatör)",
      items: [
        "2026: 16 ülkeden 613'ün üzerinde katılımcı, 35.692 satın alma yetkilisi ziyaretçi",
        "2025: 15 ülkeden 702 katılımcı, 86 ülkeden 40.243 ziyaretçi, 25 ülkeden 200'ü aşkın VIP alıcı",
      ],
    },
    intro: [
      "WIN EURASIA, fabrikaları sistem entegratörleri ve makine tedarikçileriyle buluşturan bir sanayi fuarıdır. Otomasyon, elektrik-elektronik, akışkan gücü ve metal işleme teknolojilerini Türkiye ve bölge ülkelerinden gelen üreticilerle bir araya getirir.",
      "Fuar Ticaret Bakanlığı'nın 2026 prestijli yurt içi fuar listesinde yer aldı.",
    ],
    products: [
      "Fabrika ve süreç otomasyonu, robotik",
      "Endüstriyel elektrik ve elektronik, enerji dağıtımı",
      "Hidrolik ve pnömatik (akışkan gücü)",
      "Metal işleme, sac işleme ve kaynak teknolojileri",
      "Yüzey işlem, iç lojistik ve dijital fabrika sistemleri",
    ],
    audience:
      "Üretim müdürleri, bakım ekipleri, satın alma uzmanları ve sistem entegratörleri gelir. Üretim müdürü kapasite ve darboğazla, bakım ekibi erişim ve servisle, satın alma ekibi toplam maliyet ve terminle ilgilenir.",
    exhibit:
      "Robot veya üretim hücresi gösteriyorsanız hareket alanını ve ziyaretçi sınırını tasarımın başında belirleyin. Tek bir komponent tanıtacaksanız onu kullanan çalışma istasyonunu veya ölçülebilir bir vaka örneğini sunun. Görüşme formuna hattın mevcut kapasitesi ve yatırım aşaması için alan ekleyin.",
    visit:
      "Üretim, bakım ve bilgi teknolojileri ekiplerine ayrı görevler verin. Tedarikçiden demo koşulu, mevcut makinelerle entegrasyon ve satış sonrası destek kapsamını aynı formatta isteyin.",
    support: {
      kind: "yurtici",
      rows: [{ list: "2026 yurt içi (prestijli)", edition: "WIN Eurasia 2026, 10–13.06.2026", base: "7.852", org: "AKİB" }],
    },
    practical: [
      ["Ulaşım", "İFM Yeşilköy'de; metro ve Marmaray ile ulaşım kolay. İstanbul Havalimanı'na yaklaşık 35–45 dakika."],
      ["Konaklama", "Yeşilköy, Bakırköy ve Florya otelleri yakın."],
    ],
    faqs: [
      { q: "WIN EURASIA 2027 ne zaman ve nerede?", a: "2–5 Haziran 2027'de İstanbul Fuar Merkezi'nde." },
      { q: "WIN EURASIA ne kadar büyük?", a: "2026'da 16 ülkeden 613'ün üzerinde katılımcı ve 35.692 satın alma yetkilisi; 2025'te 702 katılımcı ve 40.243 ziyaretçi." },
      { q: "Robotik sistem tedarikçileri bulunuyor mu?", a: "Evet, robotik otomasyon ve kaynak teknolojileri fuarın kapsamında." },
      { q: "WIN EURASIA'yı kim düzenliyor?", a: "Hannover Fairs Turkey." },
      { q: "Devlet desteğinden yararlanır mı?", a: "Evet. 2026 yurt içi prestijli fuar listesinde; desteğe esas tutar m² başına 7.852 TL, başvuru mercii AKİB." },
    ],
    related: ["automechanika-istanbul", "tube-wire-eurasia", "plast-eurasia"],
    sources: [
      { label: "İFM: WIN EURASIA 2027", url: "https://ifm.com.tr/tr/fuarlar/win-eurasia-2027" },
      { label: "WIN EURASIA: rakamlarla 2026", url: "https://www.win-eurasia.com/tr/win-eurasia-hakkinda/rakamlarla-win-eurasia" },
      { label: "WIN EURASIA 2025 sonuç raporu", url: "https://www.hannovermesse.de/files/files/001/media/globale-bilder-downloads/presse/auslandsveranstaltungen/win-eurasia/win-eurasia-post-show-report.pdf" },
    ],
  },
];
