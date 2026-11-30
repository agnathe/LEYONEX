import type { MetadataRoute } from "next";
import { getAllServices, getUpcomingFairs, getAllBlogPosts } from "@/lib/data";
import { solutions } from "@/data/solutions";
import { fairGuides, fairSectors, FAIR_GUIDES_UPDATED } from "@/data/fairGuides";

const BASE = "https://leyonex.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const services = getAllServices();
  // Geçmiş fuarların sayfaları açık kalır ama site haritasına ve fuar tablosuna girmez.
  const fairs = getUpcomingFairs();
  const blogPosts = getAllBlogPosts();
  // lastModified yalnızca gerçek içerik tarihi bilinen adreslerde verilir; her derlemede
  // yeni tarih üretmek arama motorlarına yanlış "güncellendi" sinyali gönderir.
  const latestPost = blogPosts
    .map((p) => p.updatedDate ?? p.publishDate)
    .sort()
    .at(-1);

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, changeFrequency: "weekly", priority: 1.0 },
    {
      url: `${BASE}/hizmetler`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE}/fuarlar`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE}/projeler`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE}/hakkimizda`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE}/iletisim`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE}/teklif-al`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE}/intercharm-2026`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE}/blog`,
      ...(latestPost ? { lastModified: new Date(latestPost) } : {}),
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${BASE}/hizmetler/${s.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const solutionPages: MetadataRoute.Sitemap = solutions.map((s) => ({
    url: `${BASE}/hizmetler/${s.slug}`,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  // Rehberi olan takvim kayıtları rehber adresine yönlendirildiği için ayrıca listelenmez.
  const fairPages: MetadataRoute.Sitemap = fairs
    .filter((f) => !f.guide)
    .map((f) => ({
      url: `${BASE}/fuarlar/${f.slug}`,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  // Kalıcı fuar rehberleri ve sektör özet sayfaları (içerik kontrol tarihiyle).
  const guidePages: MetadataRoute.Sitemap = [...fairSectors, ...fairGuides].map((g) => ({
    url: `${BASE}/fuarlar/${g.slug}`,
    lastModified: new Date(FAIR_GUIDES_UPDATED),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  // Proje detay sayfaları kaldırıldı (firma bilgisi yayınlanmıyor); /projeler referans galerisidir.

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: new Date(p.updatedDate ?? p.publishDate),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...solutionPages, ...servicePages, ...guidePages, ...fairPages, ...blogPages];
}
