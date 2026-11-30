import { getAllServices, getAllBlogPosts } from '@/lib/data';
import { coreBenefits, serviceGroups, servicesFaq } from '@/data/services';
import { solutions } from '@/data/solutions';
import { fairSectors, getGuidesBySector } from '@/data/fairGuides';

// llms.txt: hizmet verisinden üretilir; hizmetler değiştiğinde kendiliğinden güncel kalır.
export const dynamic = 'force-static';

const BASE = 'https://leyonex.com';

export function GET() {
  const services = getAllServices();
  const lines: string[] = [
    '# LEYONEX — A’dan Z’ye Fuar Süreç Yönetimi',
    '',
    '> LEYONEX, firmaların yurt içi ve yurt dışı fuar katılım süreçlerini stratejiden stant tasarımına, davetten saha operasyonuna ve fuar sonrası değerlendirmeye kadar tek merkezden planlayan ve koordine eden fuar süreç yönetimi firmasıdır. Operasyon yönetimi bu sürecin yalnızca bir parçasıdır. LEYONEX firmayla partner olarak çalışır. Merkez: İstanbul (Ataşehir), şube: Ankara (Çankaya). Kurucu: Burkay Kartal. İletişim: info@leyonex.com / +90 543 960 70 76.',
    '',
    '## Firmalara sunulan üç fayda',
    '',
    ...coreBenefits.map((b) => `- **${b.title}**: ${b.text}`),
    '',
    '## Hizmetler',
    '',
  ];
  for (const group of serviceGroups) {
    lines.push(`### ${group.title}`, '', group.summary, '');
    for (const s of services.filter((x) => x.group === group.id)) {
      const free = s.free ? ' (Birlikte çalışılan firmalara ücretsiz.)' : '';
      lines.push(`- [${s.title.tr}](${BASE}/hizmetler/${s.slug}): ${s.shortDescription.tr}${free}`);
    }
    lines.push('');
  }
  lines.push('## Uçtan uca çözümler', '');
  for (const sol of solutions) {
    lines.push(`### [${sol.h1}](${BASE}/hizmetler/${sol.slug})`, '', `**${sol.answer.question}** ${sol.answer.text}`, '');
  }
  // Fuar rehberleri: her fuarın sonraki edisyonu ve kısa cevabı (kontrol tarihi 30.11.2026).
  lines.push(
    '## Fuar rehberleri',
    '',
    'Tarih, yer, Türkiye milli katılımı ve Ticaret Bakanlığı m² başına destek bilgisi. Bilgiler 30 Kasım 2026’da kontrol edildi.',
    '',
  );
  for (const sector of fairSectors) {
    lines.push(`### [${sector.name} fuarları](${BASE}/fuarlar/${sector.slug})`, '');
    for (const g of getGuidesBySector(sector.id)) {
      lines.push(`- [${g.name}](${BASE}/fuarlar/${g.slug}) (${g.next.label}, ${g.next.city}): ${g.answer}`);
    }
    lines.push('');
  }
  // Görev paylaşımı: hangi işin LEYONEX'te, hangisinin katılımcı firmada kaldığı.
  const scoped = services.filter((s) => s.scope);
  if (scoped.length > 0) {
    lines.push('## Görev paylaşımı', '');
    for (const s of scoped) {
      const scope = s.scope!;
      lines.push(`### ${s.title.tr}: ${scope.title}`, '');
      lines.push(...scope.leyonex.map((x) => `- LEYONEX: ${x}`));
      if (scope.handover) lines.push(`- Teslim: ${scope.handover}`);
      lines.push(...scope.client.map((x) => `- Katılımcı firma: ${x}`));
      if (scope.note) lines.push('', scope.note);
      lines.push('');
    }
  }
  lines.push(
    '## Sıkça sorulanlar',
    '',
    ...servicesFaq.flatMap((f) => [`**${f.question}**`, f.answer, '']),
    '## Fuar katılım rehberleri',
    '',
    ...getAllBlogPosts().map((p) => `- [${p.title}](${BASE}/blog/${p.slug}): ${p.excerpt}`),
    '',
    '## Öne çıkan sayfalar',
    '',
    `- Ana sayfa: ${BASE}/`,
    `- Hizmetler ve çalışma modelleri: ${BASE}/hizmetler`,
    `- Projeler: ${BASE}/projeler`,
    `- Fuar takvimi ve fuar rehberleri: ${BASE}/fuarlar`,
    `- Fuar rehberi: ${BASE}/blog`,
    `- Hakkımızda: ${BASE}/hakkimizda`,
    `- Teklif al: ${BASE}/teklif-al`,
    ''
  );
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
