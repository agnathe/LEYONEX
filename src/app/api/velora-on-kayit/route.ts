import { NextResponse } from 'next/server';

// Velora yarışması ön kayıt formu kapatıldı (13 Ara 2026, kullanıcı kararı: başvurular kapandı).
// İstek gövdesi okunmaz, e-posta gönderilmez, hiçbir veri saklanmaz. Önceki sürüm git geçmişindedir (2e412c6).
export function POST() {
  return NextResponse.json(
    { success: false, message: 'Yarışma başvuruları kapanmıştır.' },
    { status: 410 },
  );
}
