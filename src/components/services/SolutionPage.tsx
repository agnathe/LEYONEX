import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, Phone } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Kicker, buttonClass } from "@/components/home/SectionHeading";
import { contact } from "@/components/home/content";
import { getBlogPostBySlug } from "@/lib/data";
import { whyLeyonex } from "@/data/services";
import type { Solution } from "@/data/solutions";

const BASE = "https://leyonex.com";
const sectionTitle = "font-display text-[24px] font-bold leading-snug text-lx-ink";

/** Birden fazla hizmeti tek soruya cevap verecek şekilde toplayan çözüm sayfası. */
export default function SolutionPage({ solution }: { solution: Solution }) {
  const url = `${BASE}/hizmetler/${solution.slug}`;
  const guides = solution.guides
    .map(getBlogPostBySlug)
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const faqs = [{ question: solution.answer.question, answer: solution.answer.text }, ...solution.faqs];

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: solution.seoTitle,
      description: solution.metaDescription,
      inLanguage: "tr-TR",
      isPartOf: { "@id": `${BASE}/#website` },
      about: { "@id": `${url}#service` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: solution.h1,
      description: solution.metaDescription,
      url,
      provider: { "@id": `${BASE}/#organization` },
      areaServed: [
        { "@type": "Country", name: "Türkiye" },
        { "@type": "Place", name: "Yurt dışı fuarlar" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: BASE },
        { "@type": "ListItem", position: 2, name: "Hizmetler", item: `${BASE}/hizmetler` },
        { "@type": "ListItem", position: 3, name: solution.kicker, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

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
              <Link href="/hizmetler" className="hover:text-lx-ink">Hizmetler</Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <span className="text-lx-ink">{solution.kicker}</span>
            </nav>
            <div className="mt-8">
              <Kicker>{solution.kicker}</Kicker>
            </div>
            <h1 className="mt-6 max-w-[52rem] text-balance font-display text-[clamp(32px,3.8vw,52px)] font-bold leading-[1.08] tracking-[-0.02em] text-lx-ink">
              {solution.h1}
            </h1>
            <div className="mt-10 max-w-[52rem] border-l-[3px] border-lx-red bg-lx-paper p-6 sm:p-8">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-lx-red">Kısaca</p>
              <h2 className="mt-3 font-display text-[22px] font-bold leading-snug text-lx-ink">
                {solution.answer.question}
              </h2>
              <p className="mt-3 text-[17px] leading-relaxed text-lx-grey1">{solution.answer.text}</p>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href="/teklif-al" className={buttonClass.primary}>
                Görüşme talep edin
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/hizmetler#calisma-modelleri" className={buttonClass.ghost}>
                Çalışma modellerini inceleyin
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="container mx-auto grid gap-12 px-4 md:px-6 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-14 lg:col-span-8">
              {/* Adımlar */}
              <div>
                <h2 className={sectionTitle}>{solution.stepsTitle}</h2>
                <ol className="mt-6 grid gap-px border border-lx-line bg-lx-line">
                  {solution.steps.map((step, i) => (
                    <li key={step.title} className="flex gap-5 bg-white p-6">
                      <span className="text-[13px] font-semibold tabular-nums text-lx-red">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-display text-[18px] font-bold leading-snug text-lx-ink">{step.title}</h3>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-lx-grey1">{step.text}</p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {step.links.map((l) => (
                            <li key={l.href}>
                              <Link
                                href={l.href}
                                className="inline-flex items-center gap-1 border border-lx-line px-2.5 py-1 text-[13px] font-semibold text-lx-ink hover:border-lx-ink"
                              >
                                {l.label}
                                <ArrowUpRight size={13} aria-hidden="true" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Esneklik / plan listesi */}
              <div className="border border-lx-line bg-white p-6 sm:p-8">
                <h2 className={sectionTitle}>{solution.flexible.title}</h2>
                <p className="mt-3 text-[16px] leading-relaxed text-lx-grey1">{solution.flexible.text}</p>
                <ul className="mt-5 space-y-3">
                  {solution.flexible.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-lx-ink">
                      <span aria-hidden="true" className="mt-[11px] h-[2px] w-3 shrink-0 bg-lx-red" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Görev paylaşımı */}
              <div>
                <h2 className={sectionTitle}>{solution.scope.title}</h2>
                <div className="mt-6 grid gap-px border border-lx-line bg-lx-line md:grid-cols-2">
                  <div className="bg-white p-6">
                    <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-lx-red">LEYONEX</h3>
                    <ul className="mt-4 space-y-3">
                      {solution.scope.leyonex.map((item) => (
                        <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-lx-ink">
                          <span aria-hidden="true" className="mt-[11px] h-[2px] w-3 shrink-0 bg-lx-red" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white p-6">
                    <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-lx-grey1">Firmanızın ekibi</h3>
                    <ul className="mt-4 space-y-3">
                      {solution.scope.client.map((item) => (
                        <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-lx-ink">
                          <span aria-hidden="true" className="mt-[11px] h-[2px] w-3 shrink-0 bg-lx-grey3" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {solution.scope.handover && (
                    <p className="flex items-center gap-3 bg-lx-ink px-6 py-4 text-[15px] font-semibold text-white md:col-span-2">
                      <ArrowRight size={16} className="shrink-0 text-lx-red" aria-hidden="true" />
                      {solution.scope.handover}
                    </p>
                  )}
                </div>
                {solution.scope.note && (
                  <p className="mt-4 text-[15px] leading-relaxed text-lx-grey1">{solution.scope.note}</p>
                )}
              </div>

              {/* Neden tek koordinasyon */}
              <div>
                <h2 className={sectionTitle}>Ayrı tedarikçiler mi, tek koordinasyon mu?</h2>
                <div className="mt-6 overflow-x-auto">
                  <table className="w-full min-w-[34rem] border-collapse text-left text-[15px]">
                    <thead>
                      <tr className="border-b-2 border-lx-ink">
                        <th scope="col" className="py-3 pr-4 font-semibold text-lx-ink">Konu</th>
                        <th scope="col" className="py-3 pr-4 font-semibold text-lx-grey1">Ayrı tedarikçilerle</th>
                        <th scope="col" className="py-3 font-semibold text-lx-red">LEYONEX ile</th>
                      </tr>
                    </thead>
                    <tbody>
                      {whyLeyonex.map((r) => (
                        <tr key={r.topic} className="border-b border-lx-line align-top">
                          <th scope="row" className="py-4 pr-4 font-semibold text-lx-ink">{r.topic}</th>
                          <td className="py-4 pr-4 leading-relaxed text-lx-grey1">{r.separate}</td>
                          <td className="py-4 leading-relaxed text-lx-ink">{r.withLeyonex}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* SSS */}
              <div>
                <h2 className={sectionTitle}>Sık sorulanlar</h2>
                <dl className="mt-4 border-t border-lx-line">
                  {solution.faqs.map((f) => (
                    <div key={f.question} className="border-b border-lx-line py-5">
                      <dt className="font-display text-[17px] font-bold leading-snug text-lx-ink">{f.question}</dt>
                      <dd className="mt-2 text-[16px] leading-relaxed text-lx-grey1">{f.answer}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Rehberler */}
              {guides.length > 0 && (
                <div>
                  <h2 className={sectionTitle}>İlgili rehberler</h2>
                  <ul className="mt-6 grid gap-px border border-lx-line bg-lx-line">
                    {guides.map((g) => (
                      <li key={g.slug}>
                        <Link
                          href={`/blog/${g.slug}`}
                          className="group flex items-start justify-between gap-4 bg-white p-5 hover:bg-lx-paper"
                        >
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
            </div>

            {/* Yan sütun */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 border border-lx-line bg-white p-7">
                <h2 className="font-display text-[19px] font-bold leading-snug text-lx-ink">{solution.cta}</h2>
                <p className="mt-2 text-[15px] text-lx-grey1">
                  İletişim bilgilerinizi bırakın, fuar planınızı birlikte değerlendirelim.
                </p>
                <Link href="/teklif-al" className={`${buttonClass.primary} mt-6 w-full`}>
                  Görüşme talep edin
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
