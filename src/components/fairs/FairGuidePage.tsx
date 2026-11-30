import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, ExternalLink, Mail, MapPin, Phone, RefreshCw } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Kicker, buttonClass } from "@/components/home/SectionHeading";
import { contact } from "@/components/home/content";
import { getBlogPostBySlug } from "@/lib/data";
import { COUNTRY_GUIDES } from "@/data/blog";
import { FAIR_GUIDES_UPDATED, getFairGuide, getSectorById, type FairGuide } from "@/data/fairGuides";

const BASE = "https://leyonex.com";
const sectionTitle = "font-display text-[24px] font-bold leading-snug text-lx-ink";
const statusText: Record<FairGuide["next"]["status"], string> = {
  kesin: "Organizatör teyitli",
  takvim: "Fuar takvimlerine göre, organizatör teyidi bekleniyor",
  aciklanmadi: "Tarih henüz açıklanmadı",
};

/** LEYONEX'in her fuar için sunabildiği hizmetler; hizmet sayfalarına bağlanır. */
const services: [string, string][] = [
  ["Stant tasarımı ve kurulum", "/hizmetler/stand-tasarimi"],
  ["Otel ve konaklama", "/hizmetler/otel-konaklama"],
  ["Ulaşım ve transfer", "/hizmetler/ulasim-shuttle"],
  ["Fuar öncesi davet ve randevu", "/hizmetler/fuar-davet-yonetimi"],
  ["Ziyaretçi kaydı (CReMa)", "/hizmetler/fuar-ziyaretci-kayit-sistemi"],
  ["Hostes ve stant personeli", "/hizmetler/hostes-personel"],
  ["Devlet desteği başvuru danışmanlığı", "/hizmetler/devlet-destegi-danismanligi"],
  ["Seyahat ve saha yönetimi", "/hizmetler/fuar-seyahat-ve-saha-yonetimi"],
];

function Bullets({ items, muted = false }: { items: string[]; muted?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-lx-ink">
          <span aria-hidden="true" className={`mt-[11px] h-[2px] w-3 shrink-0 ${muted ? "bg-lx-grey3" : "bg-lx-red"}`} />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function FairGuidePage({ guide }: { guide: FairGuide }) {
  const url = `${BASE}/fuarlar/${guide.slug}`;
  const sector = getSectorById(guide.sector);
  const related = guide.related.map(getFairGuide).filter((g): g is FairGuide => Boolean(g));
  const countryGuide = COUNTRY_GUIDES[guide.next.country];
  const guideSlugs = Array.from(
    new Set([
      ...(countryGuide ? [countryGuide] : []),
      ...(guide.support.kind !== "yok" ? ["devlet-fuar-destekleri-2026"] : []),
      ...(guide.guides ?? []),
      "fuar-hazirlik-kontrol-listesi",
    ]),
  );
  const guides = guideSlugs.map(getBlogPostBySlug).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const hasEvent = guide.next.status === "kesin" && guide.next.start && guide.next.end;

  const schema: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: guide.title,
      description: guide.description,
      inLanguage: "tr-TR",
      dateModified: FAIR_GUIDES_UPDATED,
      isPartOf: { "@id": `${BASE}/#website` },
      publisher: { "@id": `${BASE}/#organization` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      ...(hasEvent ? { about: { "@id": `${url}#event` } } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: BASE },
        { "@type": "ListItem", position: 2, name: "Fuar Takvimi", item: `${BASE}/fuarlar` },
        { "@type": "ListItem", position: 3, name: sector.name, item: `${BASE}/fuarlar/${sector.slug}` },
        { "@type": "ListItem", position: 4, name: guide.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
  if (hasEvent) {
    schema.push({
      "@context": "https://schema.org",
      "@type": "BusinessEvent",
      "@id": `${url}#event`,
      name: `${guide.name} ${guide.next.start!.slice(0, 4)}`,
      description: guide.answer,
      startDate: guide.next.start,
      endDate: guide.next.end,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@type": "Place",
        name: guide.next.venue,
        address: {
          "@type": "PostalAddress",
          addressLocality: guide.next.city,
          addressCountry: guide.next.countryCode,
        },
      },
      ...(guide.website ? { sameAs: guide.website } : {}),
      url,
    });
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <main className="bg-lx-paper pt-16 md:pt-20">
        {/* Açılış */}
        <section className="border-b border-lx-line bg-white py-14 lg:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <nav aria-label="Sayfa konumu" className="text-[13px] text-lx-grey1">
              <Link href="/" className="hover:text-lx-ink">Ana Sayfa</Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <Link href="/fuarlar" className="hover:text-lx-ink">Fuar Takvimi</Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <Link href={`/fuarlar/${sector.slug}`} className="hover:text-lx-ink">{sector.name}</Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <span className="text-lx-ink">{guide.name}</span>
            </nav>
            <div className="mt-8">
              <Kicker>{sector.name} fuarı</Kicker>
            </div>
            <h1 className="mt-6 max-w-[56rem] text-balance font-display text-[clamp(32px,3.8vw,52px)] font-bold leading-[1.08] tracking-[-0.02em] text-lx-ink">
              {guide.h1}
            </h1>
            {guide.aka && guide.aka.length > 0 && (
              <p className="mt-4 text-[14px] text-lx-grey1">Diğer adları: {guide.aka.join(", ")}</p>
            )}

            <dl className="mt-8 grid max-w-[56rem] gap-px border border-lx-line bg-lx-line sm:grid-cols-2">
              <div className="flex gap-3 bg-white p-5">
                <CalendarDays size={20} className="mt-0.5 shrink-0 text-lx-red" aria-hidden="true" />
                <div>
                  <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-lx-grey1">Sonraki edisyon</dt>
                  <dd className="mt-1 font-display text-[19px] font-bold text-lx-ink">{guide.next.label}</dd>
                  <dd className="mt-1 text-[13px] text-lx-grey1">{statusText[guide.next.status]}</dd>
                </div>
              </div>
              <div className="flex gap-3 bg-white p-5">
                <MapPin size={20} className="mt-0.5 shrink-0 text-lx-red" aria-hidden="true" />
                <div>
                  <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-lx-grey1">Yer</dt>
                  <dd className="mt-1 font-display text-[19px] font-bold text-lx-ink">
                    {guide.next.city}, {guide.next.country}
                  </dd>
                  <dd className="mt-1 text-[13px] text-lx-grey1">{guide.next.venue}</dd>
                </div>
              </div>
            </dl>

            <div className="mt-8 max-w-[56rem] border-l-[3px] border-lx-red bg-lx-paper p-6 sm:p-8">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-lx-red">Kısaca</p>
              <p className="mt-3 text-[17px] leading-relaxed text-lx-ink">{guide.answer}</p>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href="/teklif-al" className={buttonClass.primary}>
                Bu fuar için teklif alın
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              {guide.website && (
                <a href={guide.website} target="_blank" rel="noopener noreferrer" className={buttonClass.ghost}>
                  Fuarın resmî sitesi
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="container mx-auto grid gap-12 px-4 md:px-6 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-14 lg:col-span-8">
              {/* Künye */}
              <div>
                <h2 className={sectionTitle}>{guide.name} fuar künyesi</h2>
                <div className="mt-6 overflow-x-auto">
                  <table className="w-full min-w-[30rem] border-collapse text-left text-[15px]">
                    <tbody>
                      <tr className="border-b border-lx-line align-top">
                        <th scope="row" className="w-[34%] py-3.5 pr-4 font-semibold text-lx-ink">Sonraki edisyon</th>
                        <td className="py-3.5 leading-relaxed text-lx-grey1">
                          {guide.next.label}, {guide.next.venue}, {guide.next.city}
                        </td>
                      </tr>
                      {guide.facts.map(([k, v]) => (
                        <tr key={k} className="border-b border-lx-line align-top">
                          <th scope="row" className="w-[34%] py-3.5 pr-4 font-semibold text-lx-ink">{k}</th>
                          <td className="py-3.5 leading-relaxed text-lx-grey1">{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Fuar hakkında */}
              <div>
                <h2 className={sectionTitle}>{guide.name} hakkında</h2>
                <div className="mt-4 space-y-4">
                  {guide.intro.map((p) => (
                    <p key={p.slice(0, 40)} className="text-[16px] leading-relaxed text-lx-grey1">{p}</p>
                  ))}
                </div>
              </div>

              {guide.scale && (
                <div className="border border-lx-line bg-white p-6 sm:p-8">
                  <h2 className={sectionTitle}>{guide.scale.title}</h2>
                  <div className="mt-5">
                    <Bullets items={guide.scale.items} />
                  </div>
                </div>
              )}

              {/* Ürün grupları ve alıcı profili */}
              <div>
                <h2 className={sectionTitle}>Ürün grupları ve ziyaretçi profili</h2>
                <div className="mt-5">
                  <Bullets items={guide.products} />
                </div>
                <p className="mt-5 text-[16px] leading-relaxed text-lx-grey1">{guide.audience}</p>
              </div>

              {/* Katılım */}
              <div className="grid gap-px border border-lx-line bg-lx-line md:grid-cols-2">
                <div className="bg-white p-6">
                  <h2 className="font-display text-[19px] font-bold leading-snug text-lx-ink">Stantla katılım</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-lx-grey1">{guide.exhibit}</p>
                </div>
                <div className="bg-white p-6">
                  <h2 className="font-display text-[19px] font-bold leading-snug text-lx-ink">Ziyaret planı</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-lx-grey1">{guide.visit}</p>
                </div>
              </div>

              {/* Türkiye ve destek */}
              <div>
                <h2 className={sectionTitle}>Türkiye’den katılım ve devlet desteği</h2>
                {guide.turkey && <p className="mt-4 text-[16px] leading-relaxed text-lx-grey1">{guide.turkey}</p>}
                {guide.support.rows.length > 0 && (
                  <div className="mt-6 overflow-x-auto">
                    <table className="w-full min-w-[40rem] border-collapse text-left text-[14px]">
                      <caption className="mb-3 text-left text-[13px] text-lx-grey1">
                        Ticaret Bakanlığı listesi, m² başına desteğe esas tutar (TL)
                      </caption>
                      <thead>
                        <tr className="border-b-2 border-lx-ink">
                          <th scope="col" className="py-3 pr-3 font-semibold text-lx-ink">Liste</th>
                          <th scope="col" className="py-3 pr-3 font-semibold text-lx-ink">Edisyon</th>
                          <th scope="col" className="py-3 pr-3 font-semibold text-lx-ink">Desteğe esas</th>
                          {guide.support.kind === "yurtdisi" && (
                            <>
                              <th scope="col" className="py-3 pr-3 font-semibold text-lx-ink">Hedef ülke/sektör</th>
                              <th scope="col" className="py-3 pr-3 font-semibold text-lx-ink">Mikro-küçük</th>
                            </>
                          )}
                          <th scope="col" className="py-3 font-semibold text-lx-ink">
                            {guide.support.kind === "yurtici" ? "Başvuru mercii" : "Milli katılım / mercii"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {guide.support.rows.map((r) => (
                          <tr key={r.list + r.edition} className="border-b border-lx-line align-top">
                            <td className="py-3 pr-3 font-semibold text-lx-ink">{r.list}</td>
                            <td className="py-3 pr-3 text-lx-grey1">{r.edition}</td>
                            <td className="py-3 pr-3 tabular-nums text-lx-ink">{r.base}</td>
                            {guide.support.kind === "yurtdisi" && (
                              <>
                                <td className="py-3 pr-3 tabular-nums text-lx-ink">{r.target ?? "–"}</td>
                                <td className="py-3 pr-3 tabular-nums text-lx-ink">{r.micro ?? "–"}</td>
                              </>
                            )}
                            <td className="py-3 text-lx-grey1">{r.org ?? "–"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {guide.support.note && (
                  <p className="mt-4 text-[15px] leading-relaxed text-lx-ink">{guide.support.note}</p>
                )}
                <p className="mt-4 text-[14px] leading-relaxed text-lx-grey1">
                  {guide.support.kind === "yurtici"
                    ? "Yurt içi fuarlarda destek oranı %50'dir. 2026 için katılımcı desteği üst limiti 392.446 TL, Bakanlık listesindeki prestijli fuarlarda (DYS başvurusunda ayrıca talep edilirse) 1.292.800 TL'dir. Başvuru fuarın bitiminden itibaren 3 ay içinde DYS üzerinden yapılır."
                    : guide.support.kind === "yurtdisi"
                      ? "Destek tutarı, stant alanı (m²) ile desteğe esas tutarın çarpımına destek oranı uygulanarak hesaplanır: genel oran %50; hedef ülke veya hedef sektörde %70; hedef ülke ve hedef sektör birlikte ya da mikro ve küçük işletmelerde %75. Fuar başına üst limit uygulanır. Başvuru fuarın bitiminden itibaren 3 ay içinde DYS üzerinden yapılır. 2027 listelerindeki tutarlar Bakanlık notuna göre hedef ülkelere göre revize edilecektir."
                      : "Listede olmayan sektörel bir fuar için katılımcı, fuardan önce Bakanlığa listeye eklenme talebinde bulunabilir; talep yapılmadan katılım desteklenmez."}{" "}
                  <Link href="/blog/devlet-fuar-destekleri-2026" className="font-semibold text-lx-ink underline underline-offset-4 hover:text-lx-red">
                    2026 fuar destekleri rehberi
                  </Link>
                </p>
              </div>

              {/* Pratik bilgiler */}
              <div>
                <h2 className={sectionTitle}>Seyahat ve pratik bilgiler</h2>
                <dl className="mt-4 border-t border-lx-line">
                  {guide.practical.map(([k, v]) => (
                    <div key={k} className="grid gap-1 border-b border-lx-line py-4 sm:grid-cols-[11rem_1fr] sm:gap-4">
                      <dt className="font-semibold text-lx-ink">{k}</dt>
                      <dd className="text-[15px] leading-relaxed text-lx-grey1">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {guide.notice && guide.notice.length > 0 && (
                <div className="border border-lx-line bg-white p-6 sm:p-8">
                  <h2 className={sectionTitle}>Karıştırılmaması gerekenler</h2>
                  <div className="mt-5">
                    <Bullets items={guide.notice} muted />
                  </div>
                </div>
              )}

              {/* LEYONEX */}
              <div>
                <h2 className={sectionTitle}>{guide.name} için LEYONEX ne yapar?</h2>
                <p className="mt-4 text-[16px] leading-relaxed text-lx-grey1">
                  LEYONEX, {guide.name} katılımınızı stant tasarımından konaklamaya, fuar öncesi davetten ziyaretçi kaydına
                  kadar tek merkezden planlar. Hizmetleri tek tek ya da birlikte alabilirsiniz; hangi işin LEYONEX’te, hangisinin
                  sizin ekibinizde kalacağı teklif aşamasında netleştirilir.
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {services.map(([label, href]) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="inline-flex items-center gap-1 border border-lx-line bg-white px-3 py-1.5 text-[14px] font-semibold text-lx-ink hover:border-lx-ink"
                      >
                        {label}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* SSS */}
              <div>
                <h2 className={sectionTitle}>{guide.name} hakkında sık sorulanlar</h2>
                <dl className="mt-4 border-t border-lx-line">
                  {guide.faqs.map((f) => (
                    <div key={f.q} className="border-b border-lx-line py-5">
                      <dt className="font-display text-[17px] font-bold leading-snug text-lx-ink">{f.q}</dt>
                      <dd className="mt-2 text-[16px] leading-relaxed text-lx-grey1">{f.a}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Benzer fuarlar */}
              {related.length > 0 && (
                <div>
                  <h2 className={sectionTitle}>Benzer fuarlar</h2>
                  <ul className="mt-6 grid gap-px border border-lx-line bg-lx-line sm:grid-cols-2">
                    {related.map((r) => (
                      <li key={r.slug}>
                        <Link href={`/fuarlar/${r.slug}`} className="group flex h-full flex-col bg-white p-5 hover:bg-lx-paper">
                          <span className="font-display text-[17px] font-bold text-lx-ink group-hover:text-lx-red">{r.name}</span>
                          <span className="mt-1 text-[14px] text-lx-grey1">
                            {r.next.label} · {r.next.city}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[15px]">
                    <Link href={`/fuarlar/${sector.slug}`} className="font-semibold text-lx-ink underline underline-offset-4 hover:text-lx-red">
                      Tüm {sector.name.toLocaleLowerCase("tr")} fuarları
                    </Link>
                  </p>
                </div>
              )}

              {/* Rehberler */}
              {guides.length > 0 && (
                <div>
                  <h2 className={sectionTitle}>Hazırlık rehberleri</h2>
                  <ul className="mt-6 grid gap-px border border-lx-line bg-lx-line">
                    {guides.map((g) => (
                      <li key={g.slug}>
                        <Link href={`/blog/${g.slug}`} className="group flex items-start justify-between gap-4 bg-white p-5 hover:bg-lx-paper">
                          <span>
                            <span className="block font-medium text-lx-ink group-hover:text-lx-red">{g.title}</span>
                            <span className="mt-1 block text-[14px] leading-relaxed text-lx-grey1">{g.excerpt}</span>
                          </span>
                          <ArrowUpRight size={18} className="mt-1 shrink-0 text-lx-grey3 group-hover:text-lx-red" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Kaynaklar */}
              <div className="border-t border-lx-line pt-8">
                <h2 className="font-display text-[18px] font-bold text-lx-ink">Kaynaklar</h2>
                <ul className="mt-3 space-y-1.5 text-[14px]">
                  {guide.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-lx-grey1 underline underline-offset-4 hover:text-lx-ink">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex items-center gap-2 text-[13px] text-lx-grey1">
                  <RefreshCw size={14} aria-hidden="true" />
                  Bilgiler 30 Kasım 2026’da kontrol edildi. Tarih ve tutarlar organizatör ve Bakanlık duyurularıyla değişebilir.
                </p>
              </div>
            </div>

            {/* Yan sütun */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 border border-lx-line bg-white p-7">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-lx-red">{guide.name}</p>
                <h2 className="mt-2 font-display text-[19px] font-bold leading-snug text-lx-ink">
                  Bu fuara katılımınızı birlikte planlayalım
                </h2>
                <p className="mt-2 text-[15px] text-lx-grey1">
                  Stant, konaklama, ulaşım ve davet için tek teklif alın.
                </p>
                <Link href="/teklif-al" className={`${buttonClass.primary} mt-6 w-full`}>
                  Teklif alın
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <div className="mt-6 space-y-3 border-t border-lx-line pt-6 text-[15px]">
                  <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-lx-ink hover:text-lx-red">
                    <Mail size={16} className="text-lx-red" aria-hidden="true" />
                    {contact.email}
                  </a>
                  <a href={contact.phoneHref} className="flex items-center gap-3 text-lx-ink hover:text-lx-red">
                    <Phone size={16} className="text-lx-red" aria-hidden="true" />
                    {contact.phone}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
