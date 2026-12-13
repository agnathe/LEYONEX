import type { Metadata } from "next";
import Image from "next/image";
import { velora } from "@/data/velora";

// Yarışma sayfasına yalnızca afiş ve QR ile gelinir: site içinden link verilmez, site haritasına
// eklenmez ve arama sonuçlarında görünmez. QR kodu değiştirilemediği için adres korunur.
// Başvurular kapatıldı (13 Ara 2026, kullanıcı kararı): sayfa yalnızca kapanış bildirimini gösterir,
// form ve analitik kaldırıldı; hiçbir veri toplanmaz. Önceki içerik git geçmişindedir (2e412c6).
export const metadata: Metadata = {
  title: "Velora Stant Tasarım Yarışması",
  description: "Velora Stant Tasarım Yarışması başvuruları kapanmıştır.",
  alternates: { canonical: velora.url },
  robots: { index: false, follow: false },
  openGraph: {
    title: "Velora Stant Tasarım Yarışması | LEYONEX",
    description: "Yarışma başvuruları kapanmıştır.",
    url: velora.url,
  },
};

export default function VeloraPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F1F0EA]">
      <header className="border-b border-[#d9d6cc]">
        <div className="mx-auto flex max-w-5xl items-center px-4 py-4 md:px-6">
          <Image src="/brand/leyonex-logo.png" alt="LEYONEX" width={960} height={140} className="h-5 w-auto" priority />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 items-center px-4 py-16 md:px-6">
        <div className="border-l-4 border-primary bg-white p-6 md:p-10">
          <p className="text-sm font-semibold text-primary">Velora Stant Tasarım Yarışması</p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-[#2d2d2d] md:text-5xl">
            Yarışma başvuruları kapanmıştır.
          </h1>
          <p className="mt-5 leading-relaxed text-[#444444]">
            Sorularınız için{" "}
            <a href={`mailto:${velora.email}`} className="font-semibold text-primary underline underline-offset-2">
              {velora.email}
            </a>{" "}
            adresine yazabilirsiniz.
          </p>
        </div>
      </main>
    </div>
  );
}
