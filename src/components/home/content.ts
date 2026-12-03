// Ana sayfa metinleri ve sahne yapılandırması.
// Görsel kurgu LEYONEX_3D_Web_Tasarim_ve_Gelistirme_Brifi.md, metin yoğunluğu
// LEYONEX_Web_Icerik_Sadelestirme_Brifi.md esas alınır: her bölümde tek ana mesaj,
// sahne başına bir başlık ve tek cümle; iç yöntemler ve prosedürler yayımlanmaz.

export type HighlightKey =
  | "display"
  | "meeting"
  | "flow"
  | "hotel"
  | "transfer"
  | "reception"
  | "catering"
  | "print";

export type Phase = "Fuar öncesi" | "Fuar zamanı" | "Fuar sonrası";

export interface StageCopy {
  id: string;
  number: string;
  phase: Phase;
  name: string;
  title: string;
  text: string;
  dark?: boolean;
}

export const hero = {
  /** Sayfanın H1'i: aranabilir konu başlığı (slogan görsel başlık olarak kalır). */
  heading: "Kurumsal firmalar için fuar süreç yönetimi",
  titleLines: ["Önce hedef.", "Sonra fuar."],
  /** Başlıkta kırmızı vurgulanan tek kelime (tasarım sistemi: bir vurgu, bir kelime). */
  accent: "hedef.",
  text: "Fuar katılımınızı stratejiden saha yönetimine kadar tek merkezden planlıyor ve koordine ediyoruz. Siz müşterilerinize odaklanırken hazırlık ve operasyon süreçlerini biz yönetiyoruz.",
  primary: { label: "Fuarınızı birlikte planlayalım", href: "/teklif-al" },
  secondary: { label: "Süreci keşfedin", href: "#surec-hedef" },
};

export const stages: StageCopy[] = [
  {
    id: "surec-hedef",
    number: "01",
    phase: "Fuar öncesi",
    name: "Hedef ve strateji",
    title: "Her karar hedefinizden başlar.",
    text: "Katılım amacınızı ve önceliklerinizi birlikte belirliyor, planı bunlara göre kuruyoruz.",
  },
  {
    id: "surec-tasarim",
    number: "02",
    phase: "Fuar öncesi",
    name: "Stant ve marka",
    title: "Markanız, doğru alana dönüşür.",
    text: "Markanıza ve fuar hedeflerinize uygun stant tasarım sürecini yönetiyoruz.",
  },
  {
    id: "surec-hizmetler",
    number: "03",
    phase: "Fuar öncesi",
    name: "Hizmet koordinasyonu",
    title: "Bütün detaylar aynı plana bağlanır.",
    text: "Farklı hizmet ve tedarikçileri tek iletişim noktası üzerinden koordine ediyoruz.",
  },
  {
    id: "surec-saha",
    number: "04",
    phase: "Fuar zamanı",
    name: "Saha yönetimi",
    title: "Fuar boyunca sahadayız.",
    text: "Kurulumdan karşılamaya, sahadaki hizmetlerin akışını takip ediyoruz.",
    dark: true,
  },
  {
    id: "surec-degerlendirme",
    number: "05",
    phase: "Fuar sonrası",
    name: "Değerlendirme",
    title: "Her katılım, bir sonrakine hazırlık.",
    text: "Hazırlık ve sahadan öğrendiklerimizi sonraki fuar için önerilere dönüştürüyoruz.",
  },
];

export const phaseLinks: { phase: Phase; href: string; stage: number }[] = [
  { phase: "Fuar öncesi", href: "#surec-hedef", stage: 1 },
  { phase: "Fuar zamanı", href: "#surec-saha", stage: 4 },
  { phase: "Fuar sonrası", href: "#surec-degerlendirme", stage: 5 },
];

export const workload = {
  title: "İş yükünüzü azaltın. Kontrolü koruyun.",
  text: "Kararlar sizde kalır; hazırlığın koordinasyonunu biz üstleniriz.",
  lanes: ["Tasarım", "Tedarik", "Onay", "Uygulama"],
};

export const servicesIntro = {
  title: "Operasyon sürecin bir parçası. Biz sürecin tamamını yönetiyoruz.",
  text: "Stratejiden değerlendirmeye kadar ihtiyacınız olan hizmetleri tek plan içinde yönetiyoruz.",
};

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
}

export interface ReferenceImage extends ProjectImage {
  alt: string;
}

export interface ReferenceProject {
  /** Bağlantı ve görsel dosya adı için kullanılır: /projeler#referans-<slug> */
  slug: string;
  client: string;
  title: string;
  /** İlk görsel büyük gösterilir; her firmadan üç görsel. */
  images: [ReferenceImage, ReferenceImage, ReferenceImage];
}

const ref = (
  name: string,
  alt: string,
  width = 1600,
  height = 900
): ReferenceImage => ({
  src: `/images/referanslar/${name}.webp`,
  width,
  height,
  alt,
});

// Referanslar: her firmadan üç görsel.
// Kaynak: "LEYONEX-calisma-dosyalari/diğer projeler/Projelerin gösterimi".
// Ana sayfada ilk dört firma gösterilir; /projeler sayfasında tamamı.
export const referenceProjects: ReferenceProject[] = [
  {
    slug: "elsis",
    client: "Elsis",
    title: "Koyu zemin, kırmızı ışık hattı",
    images: [
      ref("elsis-1", "Elsis standı: koyu zemin, kırmızı ışık hattı ve yeşil duvarla çevrili ürün kaideleri"),
      ref("elsis-2", "Elsis standı: siyah cephe, kırmızı vurgular ve yeşil duvar, yan açıdan"),
      ref("elsis-3", "Elsis standı fuarda: Elsis ekibi stant önünde", 1600, 719),
    ],
  },
  {
    slug: "ankara-un",
    client: "Ankara Un",
    title: "Buğday motifli kavisli tavan, ürün galerisi",
    images: [
      ref("ankara-un-1", "Ankara Un standı: buğday motifli kavisli tavan ve ürün galerisi"),
      ref("ankara-un-2", "Ankara Un standı: yeşil bitkili giriş ve ışıklı ürün panoları"),
      ref("ankara-un-3", "Ankara Un standı: L biçimli ada, kuşbakışı"),
    ],
  },
  {
    slug: "fmk-havacilik",
    client: "FMK Havacılık",
    title: "İki katlı, ahşap ve ışık çizgili mimari",
    images: [
      ref("fmk-havacilik-1", "FMK Havacılık standı: iki katlı yapı, ahşap kaplama ve dikey ışık çizgileri"),
      ref("fmk-havacilik-2", "FMK Havacılık standı fuar alanında, köşeden görünüm", 1600, 899),
      ref("fmk-havacilik-3", "FMK Havacılık standı fuar alanında, ışıklı cephe ve ürün sergileme alanı", 1600, 899),
    ],
  },
  {
    slug: "keskinoglu-yorsan",
    client: "Keskinoğlu · Yörsan",
    title: "İki marka, tek standda iki kimlik",
    images: [
      ref("keskinoglu-yorsan-1", "Keskinoğlu ve Yörsan ortak standı: kırmızı ve yeşil marka bölümleri, önden"),
      ref("keskinoglu-yorsan-2", "Keskinoğlu ve Yörsan ortak standı: yeşil ışıklı kanopi ve LED ekran, köşeden"),
      ref("keskinoglu-yorsan-3", "Keskinoğlu ve Yörsan ortak standı, kuşbakışı"),
    ],
  },
  {
    slug: "savronik",
    client: "Savronik",
    title: "Uzun cephe, kesintisiz mavi ışık",
    images: [
      ref("savronik-1", "Savronik standı: mavi ışık hattıyla çerçevelenen cephe ve LED ekran"),
      ref("savronik-2", "Savronik standı: karşılama bankosu ve görüşme alanı, önden"),
      ref("savronik-3", "Savronik standı, kuşbakışı"),
    ],
  },
  {
    slug: "buhler",
    client: "Bühler",
    title: "Ahşap, yeşil duvar ve dalgalı bir arka plan",
    images: [
      ref("buhler-1", "Bühler standı: ahşap kolon, yeşil duvar ve dalgalı beyaz arka plan", 1536, 1024),
      ref("buhler-2", "Bühler standı fuarda: karşılama bankosu ve ürün sergileme alanı", 1600, 1200),
      ref("buhler-3", "Bühler standı fuarda: Bühler ekibi stant önünde", 1600, 1199),
    ],
  },
  {
    slug: "netzr",
    client: "Netzr",
    title: "Kavisli kanopi, LED cephe",
    images: [
      ref("netzr-1", "Netzr standı: iki girişi birleştiren kavisli kanopi, önden"),
      ref("netzr-2", "Netzr standı: LED kaplı cephe ve kavisli kanopi, yan açıdan"),
      ref("netzr-3", "Netzr standı: görüşme masaları ve yeşil alan, kuşbakışı"),
    ],
  },
  {
    slug: "kale",
    client: "Kale",
    title: "Beyaz yüzeyler, mavi ışık hattı",
    images: [
      ref("kale-1", "Kale standı: beyaz cephe, mavi ışık hattı ve dokunmatik ekranlar, önden"),
      ref("kale-2", "Kale standı: köşe girişi ve karşılama bankosu"),
      ref("kale-3", "Kale standı: yan cephe ve görüşme alanı"),
    ],
  },
  {
    slug: "arti-elektronik",
    client: "Artı Elektronik",
    title: "Kırmızı ve koyu gri, kompakt bir dil",
    images: [
      ref("arti-elektronik-1", "Artı Elektronik standı: kırmızı ve koyu gri tonlarda, görüşme alanı öne alınmış kompakt tasarım, önden", 1000, 647),
      ref("arti-elektronik-2", "Artı Elektronik standı: ürün kaideleri ve dikey çıta bölücü, köşeden", 1000, 647),
      ref("arti-elektronik-3", "Artı Elektronik standı: oturma alanı ve ürün kaideleri, üstten", 1000, 647),
    ],
  },
];

export const projectsIntro = {
  /** Başlık "<yıl> <title>" olarak gösterilir; yanında önceki yıllar silikleşerek durur. */
  year: 2026,
  title: "Referanslar",
  text: "2026'da stant tasarımını yaptığımız firmalar; her birinden üç görsel.",
  note: "Daha fazla örneği görüşmede paylaşıyoruz.",
  /** Stant görsellerinden önce gösterilir: paylaşılanın yalnızca tasarım tarafı olduğu. */
  disclosure: {
    title: "Burada gördüğünüz, çalışmamızın yalnızca stant tasarımı tarafı.",
    text: "Paylaşılan projeler stant tasarımına bakış açımızı gösterir. Her projenin arkasındaki çalışmanın tüm detayları yalnızca ilgili firmayla paylaşılır:",
    items: [
      "Firmanın ürünlerini incelediğimiz çalışmalar",
      "Rakip araştırmaları",
      "Markanın güçlü yönleri üzerine çalışmalar",
      "Standa ilgi oluşturacak özel attraction kurguları",
      "Pazarlama bakış açımız ve önerilerimiz",
    ],
  },
};

// Çalışma biçimi: kısa süreç özeti ve çalışma modelleri. Yöntem ayrıntısı yayımlanmaz.
export const method = {
  title: "Fuar öncesinden fuar sonrasına.",
  steps: [
    {
      title: "Fuar öncesi",
      text: "Hedeflerinizi netleştiriyor, hazırlık sürecinizi planlıyoruz.",
    },
    {
      title: "Fuar zamanı",
      text: "Sahadaki hizmetleri ve operasyon akışını koordine ediyoruz.",
    },
    {
      title: "Fuar sonrası",
      text: "Süreci değerlendiriyor, gelişim önerileri sunuyoruz.",
    },
  ],
  models: [
    { title: "Tek hizmet", text: "Örneğin yalnızca stant tasarımı." },
    {
      title: "Seçili hizmetler",
      text: "Örneğin stant, otel ve dijital kayıt.",
    },
    {
      title: "Uçtan uca yönetim",
      text: "Stratejiden fuar sonrası değerlendirmeye.",
    },
  ],
  modelsNote: "Kapsamı ve bütçeyi baştan birlikte netleştiririz.",
};

export const crema = {
  title: "Ziyaretçi kaydı, dijital düzende.",
  text: "CReMa, fuardaki ziyaretçi bilgilerinin dijital ortamda düzenli biçimde kaydedilmesini destekler. Birlikte çalıştığımız firmalara fuar süresince ücretsiz sunulur.",
  href: "/hizmetler/fuar-ziyaretci-kayit-sistemi",
};

export const contact = {
  title: "Bir sonraki fuarınızı birlikte planlayalım.",
  /** Form üzerindeki kısa açıklama (tüm ilk temas formlarında aynı). */
  formIntro: "İletişim bilgilerinizi bırakın, fuar planınızı birlikte değerlendirelim.",
  email: "info@leyonex.com",
  phone: "+90 543 960 70 76",
  phoneHref: "tel:+905439607076",
  linkedin: "https://www.linkedin.com/company/leyonex-expo/",
};
