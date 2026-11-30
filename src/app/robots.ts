import type { MetadataRoute } from 'next';

// Cloudflare, canlı robots.txt'nin başına kendi "Managed Content" bloğunu ekler ve model
// eğitimi botlarını (GPTBot, ClaudeBot, Google-Extended, CCBot, Bytespider…) orada engeller.
// Bu dosya yalnızca arama ve yanıt botlarına izin verir; eğitim botlarına ayrıca izin
// vermez, böylece iki blok birbiriyle çelişmez. Eğitim tercihi Cloudflare ayarında yönetilir.
const DISALLOW = ['/uye/', '/giris', '/kayit', '/api/'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Arama motorları ve yapay zekâ arama/yanıt botları
        userAgent: [
          'Googlebot',
          'Bingbot',
          'DuckDuckBot',
          'Applebot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'PerplexityBot',
          'Perplexity-User',
          'Claude-SearchBot',
          'Claude-User',
        ],
        allow: '/',
        disallow: DISALLOW,
      },
      {
        // Diğer tüm botlar (genel kural)
        userAgent: '*',
        allow: '/',
        disallow: DISALLOW,
      },
    ],
    sitemap: 'https://leyonex.com/sitemap.xml',
  };
}
