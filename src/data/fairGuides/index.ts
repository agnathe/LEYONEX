import type { FairGuide, FairSector, FairSectorId } from "./types";
import { plastikGuides } from "./plastik";
import { gidaGuides } from "./gida";
import { kozmetikGuides } from "./kozmetik";
import { sanayiGuides } from "./sanayi";
import { enerjiGuides } from "./enerji";
import { savunmaGuides } from "./savunma";

export type { FairGuide, FairSector, FairSectorId } from "./types";

/** Rehberlerin son kontrol tarihi (görünür metin ve şemada aynı). */
export const FAIR_GUIDES_UPDATED = "2026-11-30";

export const fairGuides: FairGuide[] = [
  ...plastikGuides,
  ...gidaGuides,
  ...kozmetikGuides,
  ...sanayiGuides,
  ...enerjiGuides,
  ...savunmaGuides,
];

export const fairSectors: FairSector[] = [
  {
    id: "plastik",
    slug: "plastik-fuarlari",
    name: "Plastik ve kauçuk",
    h1: "Plastik ve kauçuk fuarları 2026–2028",
    title: "Plastik Fuarları 2027: K, NPE, Fakuma, Plast Eurasia",
    description:
      "K, NPE, Fakuma, Plastpol, ArabPlast ve Plast Eurasia: tarihler, yerler, sıklık ve Ticaret Bakanlığı desteği tek tabloda. Hangi plastik fuarı kime uygun?",
    intro: [
      "Plastik sektörünün büyük fuarları farklı döngülerle yapılır. K üç yılda bir Düsseldorf'ta, NPE üç yılda bir Orlando'da düzenlenir. Fakuma K yılları dışında her yıl Friedrichshafen'de, Plastpol her yıl Kielce'de, Plast Eurasia her yıl Aralık'ta İstanbul'da yapılır. ArabPlast ise iki yılda bir Dubai'de toplanır.",
      "Fuar seçimi hedef pazara ve ürün tipine göre değişir. Makine ve kalıp üreticileri için K ve Fakuma, Amerika pazarı için NPE, Körfez ve Afrika için ArabPlast, Orta Avrupa için Plastpol, Türkiye ve çevre ülkelerden alıcı görmek için Plast Eurasia öne çıkar.",
    ],
    choose: [
      ["Küresel lansman ve geniş tedarik görünümü", "K Fuarı (2028)"],
      ["Enjeksiyon kalıplama, kalıp ve otomasyon", "Fakuma"],
      ["Kuzey ve Latin Amerika pazarı", "NPE (2027)"],
      ["Körfez, Afrika ve Güney Asya", "ArabPlast"],
      ["Orta ve Doğu Avrupa, daha düşük bütçe", "Plastpol"],
      ["Türkiye'de yabancı alıcıyla görüşme", "Plast Eurasia İstanbul"],
    ],
  },
  {
    id: "gida",
    slug: "gida-fuarlari",
    name: "Gıda ve içecek",
    h1: "Gıda ve içecek fuarları 2026–2028",
    title: "Gıda Fuarları 2027: Gulfood, Anuga, SIAL, Prodexpo",
    description:
      "Gulfood, Anuga, SIAL Paris, BIOFACH, Alimentaria, Prodexpo, WorldFood ve Foodist: tarihler, yerler, Türkiye milli katılımı ve m² başına devlet desteği.",
    intro: [
      "Gıda ihracatçılarının yıllık takvimi birkaç ana fuar etrafında kurulur. Anuga (Köln) tek yıllarda, SIAL Paris çift yıllarda yapılır; ikisi dönüşümlü olarak Avrupa perakendesinin ana buluşmasıdır. Gulfood her yıl Dubai'de Körfez, Afrika ve Asya alıcılarını toplar. Rusya pazarı için Prodexpo (Mart) ve WorldFood Moscow (Eylül), organik ürünler için BIOFACH (Şubat) öne çıkar.",
      "İstanbul'da 2026'dan itibaren iki ayrı büyük gıda fuarı var: TÜYAP'ta Eylül'de yapılan Foodist İstanbul ve İstanbul Fuar Merkezi'nde Aralık'ta yapılan WorldFood İstanbul.",
    ],
    choose: [
      ["Avrupa perakende zincirleri ve özel marka", "Anuga (2027) veya SIAL Paris (2028)"],
      ["Körfez, Ortadoğu ve Afrika ithalatçıları", "Gulfood"],
      ["Organik sertifikalı ürünler", "BIOFACH"],
      ["Rusya ve Avrasya pazarı", "Prodexpo ve WorldFood Moscow"],
      ["İspanya, Akdeniz ve Latin Amerika bağlantısı", "Alimentaria (2028)"],
      ["Türkiye'de yabancı alım heyetleri", "Foodist İstanbul ve WorldFood İstanbul"],
    ],
  },
  {
    id: "kozmetik",
    slug: "kozmetik-fuarlari",
    name: "Kozmetik ve güzellik",
    h1: "Kozmetik, parfüm ve güzellik fuarları 2027",
    title: "Kozmetik Fuarları 2027: Cosmoprof, Beautyworld, InterCHARM",
    description:
      "Cosmoprof Bologna, Beautyworld Dubai, Cosmoprof Las Vegas, in-cosmetics, BEAUTYISTANBUL, Beauty Düsseldorf ve diğerleri: tarih, yer, kapsam ve destek bilgisi.",
    intro: [
      "Kozmetik fuarları dört farklı ihtiyaca hizmet eder: bitmiş ürün ve distribütör (Cosmoprof Bologna, Beautyworld Dubai, InterCHARM, Cosmoprof North America), hammadde ve formülasyon (in-cosmetics Global), profesyonel salon ve güzellik enstitüsü (BEAUTY DÜSSELDORF, BEAUTY FORUM, Salon International) ve Türkiye'de alım heyetleri (BEAUTYISTANBUL).",
      "Fuarı seçmeden önce ürününüzün kime satılacağını netleştirin: perakende zinciri, distribütör, salon, fason üretim alıcısı ya da hammadde kullanan Ar-Ge ekibi.",
    ],
    choose: [
      ["Küresel distribütör ve marka görüşmeleri", "Cosmoprof Worldwide Bologna"],
      ["Körfez parfüm ve kişisel bakım pazarı", "Beautyworld Dubai"],
      ["ABD pazarı", "Cosmoprof North America (Las Vegas, Miami)"],
      ["Kozmetik hammaddesi ve aktif madde", "in-cosmetics Global"],
      ["Profesyonel salon ve güzellik enstitüsü", "BEAUTY DÜSSELDORF, BEAUTY FORUM, Salon International"],
      ["Rusya ve BDT", "InterCHARM"],
      ["İstanbul'da yabancı alıcıyla görüşme", "BEAUTYISTANBUL"],
    ],
  },
  {
    id: "sanayi",
    slug: "sanayi-fuarlari",
    name: "Otomotiv, yapı ve sanayi",
    h1: "Otomotiv, yapı ve sanayi fuarları 2027–2028",
    title: "Sanayi Fuarları: Automechanika, MosBuild, WIN, Tube Eurasia",
    description:
      "Automechanika Frankfurt ve İstanbul, MosBuild, Tube & wire Eurasia ve WIN EURASIA: tarihler, yerler, sektör kapsamı ve Ticaret Bakanlığı destek bilgisi.",
    intro: [
      "Bu grupta otomotiv satış sonrası (Automechanika), yapı malzemeleri (MosBuild), boru, tel ve kablo teknolojileri (Tube & wire Eurasia) ve endüstriyel otomasyon (WIN EURASIA) fuarları yer alır.",
      "Automechanika Frankfurt iki yılda bir yapılan ana fuardır; İstanbul edisyonu her yıl TÜYAP'ta düzenlenir. Türkiye'de yapılan fuarlarda katılımcılar yurt içi fuar desteğinden, yurt dışı fuarlarda ise Bakanlık listesine göre yurt dışı fuar desteğinden yararlanabilir.",
    ],
    choose: [
      ["Otomotiv yan sanayii, küresel alıcı", "Automechanika Frankfurt (2028)"],
      ["Otomotiv yan sanayii, bölge alıcısı", "Automechanika İstanbul"],
      ["Rusya'da yapı malzemesi satışı", "MosBuild"],
      ["Boru, profil, tel ve kablo", "Tube & wire Eurasia"],
      ["Otomasyon, elektrik ve metal işleme", "WIN EURASIA"],
    ],
  },
  {
    id: "enerji",
    slug: "enerji-fuarlari",
    name: "Enerji",
    h1: "Enerji ve güneş enerjisi fuarları 2027",
    title: "Enerji Fuarları 2027: Intersolar, SNEC, RE+, ADIPEC, Solarex",
    description:
      "Intersolar Europe, SNEC, RE+, ADIPEC, Enlit Europe, SolarEX İstanbul ve EIF: tarihler, yerler, kapsam ve hangi fuarın destek listesinde olduğu.",
    intro: [
      "Enerji fuarları iki ana gruba ayrılır: güneş, depolama ve şebeke (Intersolar Europe, SNEC, RE+, Enlit Europe, SolarEX İstanbul, EIF) ve petrol, gaz ve enerji dönüşümü (ADIPEC).",
      "Destek açısından fark büyüktür: RE+ ve ADIPEC Bakanlık listesinde yüksek m² tutarlarıyla yer alırken SNEC listede yoktur. Türkiye'deki SolarEX ve EIF yurt içi prestijli fuar listesindedir.",
    ],
    choose: [
      ["Avrupa güneş ve depolama pazarı", "Intersolar Europe / The smarter E"],
      ["Panel, hücre ve ekipman tedariki (Çin)", "SNEC"],
      ["ABD temiz enerji pazarı", "RE+"],
      ["Avrupa şebeke ve dağıtım şirketleri", "Enlit Europe"],
      ["Petrol, gaz ve Körfez enerji projeleri", "ADIPEC"],
      ["Türkiye güneş enerjisi pazarı", "SolarEX İstanbul ve EIF"],
    ],
  },
  {
    id: "savunma",
    slug: "savunma-havacilik-fuarlari",
    name: "Savunma, havacılık ve uzay",
    h1: "Savunma ve havacılık fuarları 2027–2028",
    title: "Savunma ve Havacılık Fuarları: IDEF, IDEX, DSEI, Paris Air Show",
    description:
      "IDEF, SAHA EXPO, IDEX, DSEI, Eurosatory, ADEX, Paris Air Show ve Farnborough: döngüler, sonraki tarihler, akreditasyon ve destek bilgisi tek sayfada.",
    intro: [
      "Savunma ve havacılık fuarlarının hemen hepsi iki yılda bir yapılır ve dönüşümlüdür: IDEF (İstanbul), IDEX (Abu Dabi), DSEI (Londra) ve Paris Air Show tek yıllarda; SAHA EXPO (İstanbul), Eurosatory (Paris), ADEX (Bakü) ve Farnborough çift yıllarda.",
      "Bu fuarlarda ziyaret ve katılım güvenlik onayına tabidir; resmî heyet görüşmeleri, ürün sergileme izinleri ve stant başvuruları diğer sektörlerden daha erken planlanmalıdır.",
    ],
    choose: [
      ["Türkiye'de resmî heyet ve ana yüklenici", "IDEF (2027) ve SAHA EXPO (2028)"],
      ["Körfez savunma pazarı", "IDEX (Ocak 2027)"],
      ["NATO ve İngiltere", "DSEI UK (2027)"],
      ["Kara savunma, Avrupa ve Afrika", "Eurosatory (2028)"],
      ["Kafkasya ve Orta Asya", "ADEX (2028)"],
      ["Havacılık tedarik zinciri", "Paris Air Show (2027) ve Farnborough (2028)"],
    ],
  },
];

export function getFairGuide(slug: string): FairGuide | undefined {
  return fairGuides.find((g) => g.slug === slug);
}

export function getFairSector(slug: string): FairSector | undefined {
  return fairSectors.find((s) => s.slug === slug);
}

export function getSectorById(id: FairSectorId): FairSector {
  return fairSectors.find((s) => s.id === id)!;
}

export function getGuidesBySector(id: FairSectorId): FairGuide[] {
  return fairGuides.filter((g) => g.sector === id);
}
