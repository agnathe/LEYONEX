// Fuar rehberi sayfaları için veri tipleri.
// Kaynak: Claude, ChatGPT ve Gemini araştırmalarının birleşimi (30.11.2026).
// Destek tutarları yalnızca Ticaret Bakanlığı Excel listelerinden alınır.

export type FairSectorId = "plastik" | "gida" | "kozmetik" | "sanayi" | "enerji" | "savunma";

export type EditionStatus =
  /** Organizatör veya resmî kurum tarihi yayımladı. */
  | "kesin"
  /** Tarih fuar takvimlerinde ve ikincil kaynaklarda var, organizatör sayfası teyit edilmedi. */
  | "takvim"
  /** Tarih henüz açıklanmadı. */
  | "aciklanmadi";

export interface FairSupportRow {
  /** Örn. "2027 bireysel", "2026 milli", "2026 yurt içi" */
  list: string;
  /** Bakanlık listesindeki fuar adı ve tarihi */
  edition: string;
  /** m² başına desteğe esas tutar (TL) */
  base: string;
  /** Hedef ülke / hedef sektör tutarı */
  target?: string;
  /** Mikro ve küçük işletme tutarı */
  micro?: string;
  /** Milli katılım organizatörü / başvuru mercii */
  org?: string;
}

export interface FairGuide {
  /** Yılsız, kalıcı adres: /fuarlar/<slug> */
  slug: string;
  name: string;
  /** Aramada kullanılan diğer adlar */
  aka?: string[];
  sector: FairSectorId;
  /** Takvim tablosundaki sektör etiketi (fairs.ts ile aynı) */
  calendarSector: string;
  /** <title> (marka eki şablondan gelir) */
  title: string;
  description: string;
  h1: string;
  /** "Kısaca" bloğu: 40–60 kelimelik doğrudan cevap */
  answer: string;
  next: {
    start?: string; // YYYY-MM-DD
    end?: string;
    label: string; // "15–19 Mart 2027"
    status: EditionStatus;
    venue: string;
    city: string;
    country: string; // fairs.ts ile aynı Türkçe ülke adı
    countryCode: string; // ISO, Event şeması için
  };
  /** Künye satırları: [etiket, değer] */
  facts: [string, string][];
  website?: string;
  /** Son edisyon rakamları (yılı ve kaynağıyla) */
  scale?: { title: string; items: string[] };
  intro: string[];
  products: string[];
  audience: string;
  exhibit: string;
  visit: string;
  turkey?: string;
  support: {
    kind: "yurtdisi" | "yurtici" | "yok";
    rows: FairSupportRow[];
    note?: string;
  };
  practical: [string, string][];
  notice?: string[];
  faqs: { q: string; a: string }[];
  related: string[];
  guides?: string[];
  sources: { label: string; url: string }[];
}

export interface FairSector {
  id: FairSectorId;
  slug: string;
  name: string;
  h1: string;
  title: string;
  description: string;
  intro: string[];
  choose: [string, string][];
}
