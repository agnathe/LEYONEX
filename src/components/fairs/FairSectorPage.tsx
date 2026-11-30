import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Kicker, buttonClass } from "@/components/home/SectionHeading";
import { FAIR_GUIDES_UPDATED, fairSectors, getGuidesBySector, type FairGuide, type FairSector } from "@/data/fairGuides";

const BASE = "https://leyonex.com";
const sectionTitle = "font-display text-[24px] font-bold leading-snug text-lx-ink";

function frequency(g: FairGuide): string {
  return g.facts.find(([k]) => k === "Sıklık")?.[1] ?? "–";
}

function supportLabel(g: FairGuide): string {
  if (g.support.kind === "yok") return "Listede yok";
  const first = g.support.rows[0];
  return first ? `${first.list}: ${first.base} TL/m²` : "–";
}

/** Bir sektördeki fuar rehberlerini karşılaştırmalı tabloyla listeleyen özet sayfa. */
export default function FairSectorPage({ sector }: { sector: FairSector }) {
  const url = `${BASE}/fuarlar/${sector.slug}`;
  const guides = getGuidesBySector(sector.id).sort((a, b) =>
    (a.next.start ?? "9999").localeCompare(b.next.start ?? "9999"),
  );

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: sector.title,
      description: sector.description,
      inLanguage: "tr-TR",
      dateModified: FAIR_GUIDES_UPDATED,
      isPartOf: { "@id": `${BASE}/#website` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: guides.map((g, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: g.name,
          url: `${BASE}/fuarlar/${g.slug}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: BASE },
        { "@type": "ListItem", position: 2, name: "Fuar Takvimi", item: `${BASE}/fuarlar` },
        { "@type": "ListItem", position: 3, name: sector.name, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <main className="bg-lx-paper pt-16 md:pt-20">
        <section className="border-b border-lx-line bg-white py-14 lg:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <nav aria-label="Sayfa konumu" className="text-[13px] text-lx-grey1">
              <Link href="/" className="hover:text-lx-ink">Ana Sayfa</Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <Link href="/fuarlar" className="hover:text-lx-ink">Fuar Takvimi</Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <span className="text-lx-ink">{sector.name}</span>
            </nav>
            <div className="mt-8">
              <Kicker>Fuar rehberi</Kicker>
            </div>
            <h1 className="mt-6 max-w-[56rem] text-balance font-display text-[clamp(32px,3.8vw,52px)] font-bold leading-[1.08] tracking-[-0.02em] text-lx-ink">
              {sector.h1}
            </h1>
            <div className="mt-8 max-w-[56rem] space-y-4">
              {sector.intro.map((p) => (
                <p key={p.slice(0, 40)} className="text-[17px] leading-relaxed text-lx-grey1">{p}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="container mx-auto space-y-14 px-4 md:px-6">
            <div>
              <h2 className={sectionTitle}>Tarih, yer ve destek karşılaştırması</h2>
              <div className="mt-6 overflow-x-auto border border-lx-line bg-white">
                <table className="w-full min-w-[48rem] border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="border-b-2 border-lx-ink">
                      <th scope="col" className="px-4 py-3 font-semibold text-lx-ink">Fuar</th>
                      <th scope="col" className="px-4 py-3 font-semibold text-lx-ink">Sonraki edisyon</th>
                      <th scope="col" className="px-4 py-3 font-semibold text-lx-ink">Yer</th>
                      <th scope="col" className="px-4 py-3 font-semibold text-lx-ink">Sıklık</th>
                      <th scope="col" className="px-4 py-3 font-semibold text-lx-ink">Bakanlık desteği (son liste)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {guides.map((g) => (
                      <tr key={g.slug} className="border-b border-lx-line align-top">
                        <th scope="row" className="px-4 py-3">
                          <Link href={`/fuarlar/${g.slug}`} className="font-semibold text-lx-ink underline underline-offset-4 hover:text-lx-red">
                            {g.name}
                          </Link>
                        </th>
                        <td className="px-4 py-3 text-lx-ink">{g.next.label}</td>
                        <td className="px-4 py-3 text-lx-grey1">{g.next.city}, {g.next.country}</td>
                        <td className="px-4 py-3 text-lx-grey1">{frequency(g)}</td>
                        <td className="px-4 py-3 text-lx-grey1">{supportLabel(g)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[13px] text-lx-grey1">
                Destek tutarları Ticaret Bakanlığı listelerindeki m² başına desteğe esas tutardır. Bilgiler 30 Kasım 2026’da kontrol edildi.
              </p>
            </div>

            <div className="border border-lx-line bg-white p-6 sm:p-8">
              <h2 className={sectionTitle}>Hangi fuar kime uygun?</h2>
              <dl className="mt-5 border-t border-lx-line">
                {sector.choose.map(([need, fair]) => (
                  <div key={need} className="grid gap-1 border-b border-lx-line py-4 sm:grid-cols-[1fr_1fr] sm:gap-6">
                    <dt className="text-[15px] text-lx-grey1">{need}</dt>
                    <dd className="font-semibold text-lx-ink">{fair}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h2 className={sectionTitle}>Diğer sektörler</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {fairSectors
                  .filter((s) => s.id !== sector.id)
                  .map((s) => (
                    <li key={s.slug}>
                      <Link href={`/fuarlar/${s.slug}`} className="inline-flex border border-lx-line bg-white px-3 py-1.5 text-[14px] font-semibold text-lx-ink hover:border-lx-ink">
                        {s.name} fuarları
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href="/teklif-al" className={buttonClass.primary}>
                Fuar katılımınız için teklif alın
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/fuarlar" className={buttonClass.ghost}>
                Tüm fuar takvimi
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
