import { NextRequest, NextResponse } from 'next/server';

// /pastav değerlendirme sunumundaki hizmet anketi ve yorum alanı buraya gönderir.
// Yanıt veritabanına yazılmaz; diğer formlar gibi e-postayla iletilir.

const MAX_BODY = 20_000; // karakter
const MAX_RATINGS = 30;
const MAX_SCORE = 10;

const escapeHtml = (v: string) =>
  v
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const text = (v: unknown, max: number) =>
  typeof v === 'string' ? v.trim().slice(0, max) : '';

const score = (v: unknown) => {
  const n = typeof v === 'number' ? v : Number(v);
  return Number.isInteger(n) && n >= 1 && n <= MAX_SCORE ? n : null;
};

const stars = (n: number) => '★'.repeat(n) + '☆'.repeat(MAX_SCORE - n);

function row(label: string, valueHtml: string) {
  return `
    <tr>
      <td style="padding:8px 12px;font-size:13px;color:#555;font-weight:600;width:260px;background:#fafafa;border-bottom:1px solid #e8e8e8">${label}</td>
      <td style="padding:8px 12px;font-size:13px;color:#1a1a1a;border-bottom:1px solid #e8e8e8">${valueHtml}</td>
    </tr>`;
}

function section(title: string) {
  return `
    <tr>
      <td colspan="2" style="padding:14px 12px 8px;font-size:11px;font-weight:700;letter-spacing:0.15em;color:#CB3234;background:#fff3f3;border-bottom:2px solid #CB3234">${title}</td>
    </tr>`;
}

export async function POST(request: NextRequest) {
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) {
      return NextResponse.json({ success: false, message: 'Gönderi çok uzun.' }, { status: 413 });
    }

    let body: Record<string, unknown>;
    try {
      body = JSON.parse(raw);
    } catch {
      return NextResponse.json({ success: false, message: 'Gönderi okunamadı.' }, { status: 400 });
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ success: false, message: 'Gönderi okunamadı.' }, { status: 400 });
    }

    // Bal küpü: gerçek ziyaretçi bu alanı görmez. Dolu geldiyse sessizce kabul et, gönderme.
    if (text(body.hp, 200)) {
      return NextResponse.json({ success: true, message: 'Teşekkür ederiz.' });
    }

    const ratings = (Array.isArray(body.ratings) ? body.ratings : [])
      .slice(0, MAX_RATINGS)
      .map((r) => {
        const item = (r ?? {}) as Record<string, unknown>;
        return { label: text(item.label, 160), score: score(item.score), note: text(item.note, 500) };
      })
      .filter((r) => Boolean(r.label) && (r.score !== null || Boolean(r.note)));

    const overall = score(body.overall);
    const overallNote = text(body.overallNote, 500);
    const improve = text(body.improve, 2000);
    const testimonial = text(body.testimonial, 1500);
    const name = text(body.name, 120);
    const title = text(body.title, 120);
    const allowPublish = body.allowPublish === true;

    if (!ratings.length && overall === null && !overallNote && !improve && !testimonial) {
      return NextResponse.json(
        { success: false, message: 'Lütfen en az bir puan verin ya da bir not yazın.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { success: false, message: 'Gönderim şu an yapılamıyor. Lütfen info@leyonex.com adresine yazın.' },
        { status: 500 }
      );
    }

    const scored = ratings.map((r) => r.score).filter((s): s is number => s !== null);
    const avg = scored.length ? (scored.reduce((s, v) => s + v, 0) / scored.length).toFixed(1) : null;

    const multiline = (v: string) => escapeHtml(v).replace(/\n/g, '<br>');
    const scoreHtml = (s: number | null, note: string) =>
      (s !== null
        ? `<span style="color:#CB3234;letter-spacing:1px">${stars(s)}</span> &nbsp;${s}/${MAX_SCORE}`
        : '<span style="color:#888">Puan verilmedi</span>') +
      (note ? `<br><span style="color:#555">Ek not: ${escapeHtml(note)}</span>` : '');

    let rows = '';
    if (name || title) {
      rows += section('YANITLAYAN');
      if (name) rows += row('Ad soyad', escapeHtml(name));
      if (title) rows += row('Unvan', escapeHtml(title));
    }
    if (ratings.length || overall !== null || overallNote) {
      rows += section('HİZMET PUANLARI');
      for (const r of ratings) {
        rows += row(escapeHtml(r.label), scoreHtml(r.score, r.note));
      }
      if (avg) rows += row('Kalemlerin ortalaması', `${avg}/${MAX_SCORE}`);
      if (overall !== null || overallNote) rows += row('Genel memnuniyet', scoreHtml(overall, overallNote));
    }
    if (improve) {
      rows += section('ÖNÜMÜZDEKİ YIL İÇİN NOTLAR');
      rows += row('Müşterinin notları', multiline(improve));
    }
    if (testimonial) {
      rows += section('YORUM');
      rows += row('Yorum', multiline(testimonial));
      rows += row('Referanslarda paylaşım izni', allowPublish ? 'EVET, adıyla paylaşılabilir' : 'Hayır (yalnız iç değerlendirme)');
    }

    const emailHtml = `<!DOCTYPE html>
<html><body style="margin:0;padding:24px;background:#f1f0ea;font-family:Arial,Helvetica,sans-serif">
  <table cellpadding="0" cellspacing="0" style="width:100%;max-width:720px;margin:0 auto;background:#ffffff;border:1px solid #e0e0e0;border-collapse:collapse">
    <tr><td colspan="2" style="padding:18px 12px;background:#4A4A4A;color:#ffffff;font-size:16px;font-weight:700">Pastavilla — WorldFood İstanbul 2026 hizmet anketi</td></tr>
    ${rows}
    <tr><td colspan="2" style="padding:12px;font-size:11px;color:#888">Bu e-posta leyonex.com/pastav sayfasındaki anketten otomatik gönderilmiştir.</td></tr>
  </table>
</body></html>`;

    const { Resend } = await import('resend');
    const resend = new Resend(apiKey);
    const who = name ? ` — ${name}` : '';
    const { error } = await resend.emails.send({
      from: 'Leyonex <noreply@crema.leyonex.com>',
      to: ['burkay@leyonex.com'],
      subject: `Pastavilla anketi${overall !== null ? ` (${overall}/${MAX_SCORE})` : ''}${who}`,
      html: emailHtml,
    });

    if (error) {
      console.error('PASTAV_ANKET_RESEND_ERROR:', JSON.stringify(error));
      return NextResponse.json(
        { success: false, message: 'Yanıtınız gönderilemedi. Lütfen birazdan yeniden deneyin.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, message: 'Teşekkür ederiz. Yanıtınız bize ulaştı.' });
  } catch (error) {
    console.error('PASTAV_ANKET_ERROR:', error);
    return NextResponse.json(
      { success: false, message: 'Beklenmeyen bir hata oluştu. Lütfen yeniden deneyin.' },
      { status: 500 }
    );
  }
}
