/** @type {import('next').NextConfig} */

// Yıla bağlı eski fuar adresleri, kalıcı (yılsız) fuar rehberlerine yönlendirilir.
const fairGuideRedirects = {
  "npe-2027": "npe",
  "arabplast-2027": "arabplast",
  "fakuma-2026": "fakuma",
  "plast-eurasia-2026": "plast-eurasia",
  "plastik-fuari-istanbul-2026": "plast-eurasia",
  "worldfood-istanbul-2026": "worldfood-istanbul",
  "sial-paris-2026": "sial-paris",
  "beautyworld-middle-east-2026": "beautyworld-dubai",
  "intercharm-moskova-2026": "intercharm",
  "eif-2026": "eif",
  "adex-baku-2026": "adex",
  "idex-2027": "idex",
  "solarex-istanbul-2027": "solarex-istanbul",
  "intersolar-europe-2027": "intersolar-europe",
  "re-plus-2027": "re-plus",
  "paris-air-show-2027": "paris-air-show",
};

const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
  // Müşteriye özel sunumlar (public/cosmoprof2027/*.html): kısa adres, arama motorlarına kapalı.
  async rewrites() {
    return [
      { source: '/cosmoprof2027/uc', destination: '/cosmoprof2027/uc.html' },
      // Sanovo × Martı VIV Select Türkiye 2027 fiyat teklifi (public/sanmar/teklif.html)
      { source: '/sanmar', destination: '/sanmar/teklif.html' },
      // Pastavilla WorldFood 2026 değerlendirme sunumu (public/pastav/index.html)
      { source: '/pastav', destination: '/pastav/index.html' },
    ];
  },
  async headers() {
    const noindex = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }];
    return [
      { source: '/cosmoprof2027/:path*', headers: noindex },
      { source: '/sanmar', headers: noindex },
      { source: '/sanmar/:path*', headers: noindex },
      { source: '/pastav', headers: noindex },
      { source: '/pastav/:path*', headers: noindex },
    ];
  },
  async redirects() {
    return Object.entries(fairGuideRedirects).map(([from, to]) => ({
      source: `/fuarlar/${from}`,
      destination: `/fuarlar/${to}`,
      permanent: true,
    }));
  },
};

module.exports = nextConfig;
