import type { Metadata } from "next";
import { Archivo, Instrument_Sans } from "next/font/google";
import { ClerkProvider } from '@clerk/nextjs';
import { trTR } from '@clerk/localizations';
import Script from 'next/script';
import GoogleTranslate from '@/components/GoogleTranslate';
import CookieConsent from '@/components/CookieConsent';
import "./globals.css";

const GA_ID = 'G-QMY8Q632RB';
const LI_PARTNER_ID = '9775924';
const CLARITY_ID = 'y13co04nmg';

// Tasarım sistemi: başlıklar Archivo, gövde ve arayüz Instrument Sans.
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://leyonex.com'),
  title: {
    template: '%s | LEYONEX',
    default: 'LEYONEX — Fuar Yönetimi ve Organizasyon Hizmetleri',
  },
  description:
    'Fuar stratejisinden stand tasarımına, saha operasyonundan raporlamaya — ' +
    'LEYONEX fuar sürecinizi uçtan uca yönetir. ' +
    'İstanbul merkezli, 10+ yıl sektör deneyimi.',
  keywords: [
    'fuar yönetimi', 'fuar organizasyonu', 'stand tasarımı', 'fuar danışmanlığı',
    'yurtdışı fuar', 'fuar operasyonu', 'exhibition management turkey',
    'fuar teşvik danışmanlığı', 'LEYONEX',
  ],
  authors: [{ name: 'Burkay Kartal', url: 'https://leyonex.com/hakkimizda' }],
  creator: 'LEYONEX Fuarcılık',
  publisher: 'LEYONEX Fuarcılık',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://leyonex.com',
    siteName: 'LEYONEX',
    title: 'LEYONEX — Fuar Yönetimi ve Organizasyon Hizmetleri',
    description:
      'Fuar stratejisinden stand tasarımına, saha operasyonundan raporlamaya — ' +
      'LEYONEX fuar sürecinizi uçtan uca yönetir.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LEYONEX — Fuar Yönetimi',
    description: 'Fuar sürecinizi uçtan uca yöneten ortağınız.',
  },
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': 'https://leyonex.com/#organization',
  name: 'LEYONEX Fuarcılık',
  url: 'https://leyonex.com',
  logo: 'https://leyonex.com/logo.png',
  description:
    'Firmaların fuar katılım süreçlerini stratejiden stant tasarımına, davetten saha operasyonuna ' +
    've fuar sonrası gelişim raporuna kadar A’dan Z’ye yöneten fuar süreç yönetimi firması.',
  knowsAbout: [
    'fuar süreç yönetimi',
    'fuar danışmanlığı',
    'fuar stand tasarımı',
    'fuar davet yönetimi',
    'fuar ziyaretçi kaydı',
    'fuar devlet destekleri',
  ],
  foundingDate: '2014',
  founder: { '@type': 'Person', name: 'Burkay Kartal' },
  telephone: '+90-543-960-70-76',
  email: 'info@leyonex.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Küçükbakkalköy Mah. Bakırcı Sk. Yusuf Bey Plaza No: 8A',
    addressLocality: 'Ataşehir',
    addressRegion: 'İstanbul',
    addressCountry: 'TR',
  },
  department: {
    '@type': 'ProfessionalService',
    name: 'LEYONEX Fuarcılık Ankara Şubesi',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Üniversiteler, 1597. Cd. Bilkent Center AVM No:3/127',
      addressLocality: 'Çankaya',
      addressRegion: 'Ankara',
      addressCountry: 'TR',
    },
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+90-543-960-70-76',
    email: 'info@leyonex.com',
    contactType: 'customer service',
    availableLanguage: ['Turkish', 'English'],
  },
  areaServed: ['TR', 'DE', 'RU', 'IT', 'AE'],
  sameAs: ['https://www.linkedin.com/company/leyonex-expo/'],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://leyonex.com/#website',
  name: 'LEYONEX',
  alternateName: 'LEYONEX Fuarcılık',
  url: 'https://leyonex.com',
  inLanguage: 'tr-TR',
  publisher: { '@id': 'https://leyonex.com/#organization' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider localization={trTR}>
      <html lang="tr">
        <body className={`${archivo.variable} ${instrumentSans.variable} font-sans`}>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify([orgSchema, websiteSchema]) }}
          />
          {/* Consent Mode v2 — varsayılan reddet, kullanıcı onayına kadar GA4 veri toplamaz */}
          <Script id="consent-default" strategy="beforeInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                analytics_storage: 'denied',
                functionality_cookie: 'denied',
                wait_for_update: 2000
              });
            `}
          </Script>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
            `}
          </Script>
          {/* Microsoft Clarity — sadece önceki oturumda onay verildiyse yüklenir */}
          <Script id="clarity-init" strategy="afterInteractive">
            {`
              (function() {
                try {
                  if (localStorage.getItem('leyonex-cookie-consent') !== 'granted') return;
                  (function(c,l,a,r,i,t,y){
                    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                  })(window,document,"clarity","script","${CLARITY_ID}");
                } catch(e){}
              })();
            `}
          </Script>
          {/* LinkedIn Insight Tag — sadece önceki oturumda onay verildiyse yüklenir */}
          <Script id="linkedin-insight" strategy="afterInteractive">
            {`
              (function() {
                try {
                  if (localStorage.getItem('leyonex-cookie-consent') !== 'granted') return;
                  window._linkedin_partner_id = "${LI_PARTNER_ID}";
                  window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
                  window._linkedin_data_partner_ids.push(window._linkedin_partner_id);
                  (function(l){
                    if(!l){window.lintrk=function(a,b){window.lintrk.q.push([a,b])};window.lintrk.q=[];}
                    var s=document.createElement('script');s.type='text/javascript';s.async=true;
                    s.src='https://snap.licdn.com/li.lms-analytics/insight.min.js';
                    var b=document.getElementsByTagName('script')[0];
                    b.parentNode.insertBefore(s,b);
                  })(window.lintrk);
                } catch(e){}
              })();
            `}
          </Script>
          <GoogleTranslate />
          {children}
          <CookieConsent />
        </body>
      </html>
    </ClerkProvider>
  );
}
