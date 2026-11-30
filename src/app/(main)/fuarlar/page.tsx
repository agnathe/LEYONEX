import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FairsTable from "@/components/sections/FairsTable";
import { getUpcomingFairs } from "@/lib/data";
import { fairSectors, getGuidesBySector } from "@/data/fairGuides";

export const metadata = {
  title: "Fuar Takvimi 2026–2027 ve Fuar Rehberleri",
  description:
    "2026–2027 yurt içi ve yurt dışı fuar takvimi: ülke, şehir ve sektör filtreli liste. Gulfood, Anuga, K, Cosmoprof, IDEF gibi 44 fuar için tarih, yer, destek ve katılım rehberleri.",
  alternates: { canonical: "https://leyonex.com/fuarlar" },
};

export default function FuarlarPage() {
  const fairs = getUpcomingFairs();
  return (
    <>
      <Header />
      <main className="min-h-screen pt-20 bg-[#f5f5f5]">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-primary font-bold">Fuar Takvimi</span>
              <br />
              <span className="text-[#2d2d2d]">2026–2027 ve Fuar Rehberleri</span>
            </h1>
            <p className="text-[#555555] text-lg">
              Yaklaşan uluslararası fuarlar; tarih, yer, sektör ve Ticaret Bakanlığı destek bilgisiyle.
            </p>
          </div>
          <FairsTable fairs={fairs} />

          <section aria-labelledby="fuar-rehberleri" className="mt-20">
            <h2 id="fuar-rehberleri" className="text-3xl font-bold text-[#2d2d2d]">
              Sektörlere göre fuar rehberleri
            </h2>
            <p className="mt-3 max-w-3xl text-[#555555]">
              Her rehberde sonraki edisyonun tarihi ve yeri, son edisyon rakamları, ürün grupları, Türkiye milli katılımı,
              m² başına devlet desteği, vize ve konaklama bilgisi yer alır. Bilgiler 30 Kasım 2026’da kontrol edildi.
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {fairSectors.map((sector) => (
                <div key={sector.id} className="border border-[#eaecf0] bg-white p-6">
                  <h3 className="text-xl font-bold text-[#2d2d2d]">
                    <Link href={`/fuarlar/${sector.slug}`} className="hover:text-primary">
                      {sector.name} fuarları
                    </Link>
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {getGuidesBySector(sector.id).map((g) => (
                      <li key={g.slug} className="flex items-baseline justify-between gap-3 text-[15px]">
                        <Link href={`/fuarlar/${g.slug}`} className="font-medium text-[#2d2d2d] hover:text-primary">
                          {g.name}
                        </Link>
                        <span className="shrink-0 text-[13px] text-[#555555]">{g.next.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
