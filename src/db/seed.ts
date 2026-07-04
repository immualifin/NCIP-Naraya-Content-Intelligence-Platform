/**
 * NCIP Database Seed Script
 *
 * Seeds the database with initial mock data for development.
 * Run with: npx tsx src/db/seed.ts
 *
 * Prerequisites:
 * - DATABASE_URL in .env must point to a running PostgreSQL instance
 * - Tables must already exist (run `npx drizzle-kit migrate` first)
 */

import "dotenv/config";
import { db } from "@/lib/db";
import { keyword } from "@/db/schema/keywords";
import { topic } from "@/db/schema/topics";
import { outline } from "@/db/schema/outlines";
import { knowledgeBaseEntry } from "@/db/schema/knowledge-base";
import { article } from "@/db/schema/articles";
import {
  geoResult,
  seoResult,
  schemaDocument,
  imageRecord,
} from "@/db/schema/optimization";
import { publishJob } from "@/db/schema/publishing";
import { analyticsTraffic, analyticsArticlePerformance } from "@/db/schema/analytics";

// ── UUID mapping (converts "kw-1" → random UUID) ──
const idMap = new Map<string, string>();
function uid(key: string): string {
  if (!idMap.has(key)) {
    idMap.set(key, crypto.randomUUID());
  }
  return idMap.get(key)!;
}

// ── Reference IDs ──
// Use null for userId — users are created via Better Auth at runtime
const USER_ID: string | null = null;

async function seed() {
  console.log("🌱 Seeding NCIP database...\n");

  // ── 1. Keywords ──
  console.log("  → Keywords...");
  const keywords = [
    { key: "kw-1", keyword: "keamanan jaringan enterprise", cluster: "Network Security", volume: 2400, difficulty: 65, intent: "commercial" as const, priority: "high" as const, trend: "up" as const, source: "google_suggest" as const, createdAt: "2026-06-01" },
    { key: "kw-2", keyword: "managed security services indonesia", cluster: "Network Security", volume: 1800, difficulty: 55, intent: "commercial" as const, priority: "high" as const, trend: "up" as const, source: "competitor" as const, createdAt: "2026-06-01" },
    { key: "kw-3", keyword: "soc security operations center", cluster: "Network Security", volume: 3200, difficulty: 70, intent: "informational" as const, priority: "high" as const, trend: "up" as const, source: "google_trends" as const, createdAt: "2026-06-02" },
    { key: "kw-4", keyword: "apa itu zero trust security", cluster: "Network Security", volume: 1200, difficulty: 40, intent: "informational" as const, priority: "medium" as const, trend: "up" as const, source: "people_also_ask" as const, createdAt: "2026-06-02" },
    { key: "kw-5", keyword: "firewall next generation indonesia", cluster: "Network Security", volume: 880, difficulty: 45, intent: "commercial" as const, priority: "medium" as const, trend: "stable" as const, source: "google_suggest" as const, createdAt: "2026-06-03" },
    { key: "kw-6", keyword: "cloud migration strategy enterprise", cluster: "Cloud Computing", volume: 2900, difficulty: 72, intent: "informational" as const, priority: "high" as const, trend: "up" as const, source: "google_trends" as const, createdAt: "2026-06-03" },
    { key: "kw-7", keyword: "hybrid cloud indonesia", cluster: "Cloud Computing", volume: 1600, difficulty: 50, intent: "informational" as const, priority: "high" as const, trend: "up" as const, source: "search_console" as const, createdAt: "2026-06-04" },
    { key: "kw-8", keyword: "cloud cost optimization", cluster: "Cloud Computing", volume: 2100, difficulty: 58, intent: "commercial" as const, priority: "high" as const, trend: "up" as const, source: "reddit" as const, createdAt: "2026-06-04" },
    { key: "kw-9", keyword: "perbedaan public private hybrid cloud", cluster: "Cloud Computing", volume: 950, difficulty: 35, intent: "informational" as const, priority: "medium" as const, trend: "stable" as const, source: "people_also_ask" as const, createdAt: "2026-06-05" },
    { key: "kw-10", keyword: "multi cloud management platform", cluster: "Cloud Computing", volume: 750, difficulty: 62, intent: "commercial" as const, priority: "low" as const, trend: "up" as const, source: "competitor" as const, createdAt: "2026-06-05" },
    { key: "kw-11", keyword: "transformasi digital bisnis", cluster: "Digital Transformation", volume: 4400, difficulty: 75, intent: "informational" as const, priority: "high" as const, trend: "up" as const, source: "google_trends" as const, createdAt: "2026-06-06" },
    { key: "kw-12", keyword: "digital transformation framework", cluster: "Digital Transformation", volume: 1900, difficulty: 68, intent: "informational" as const, priority: "high" as const, trend: "up" as const, source: "search_console" as const, createdAt: "2026-06-06" },
    { key: "kw-13", keyword: "konsultan transformasi digital jakarta", cluster: "Digital Transformation", volume: 1200, difficulty: 52, intent: "commercial" as const, priority: "high" as const, trend: "up" as const, source: "google_suggest" as const, createdAt: "2026-06-07" },
    { key: "kw-14", keyword: "business process automation indonesia", cluster: "Digital Transformation", volume: 650, difficulty: 42, intent: "commercial" as const, priority: "medium" as const, trend: "up" as const, source: "news" as const, createdAt: "2026-06-07" },
    { key: "kw-15", keyword: "ROI transformasi digital", cluster: "Digital Transformation", volume: 520, difficulty: 30, intent: "informational" as const, priority: "low" as const, trend: "stable" as const, source: "people_also_ask" as const, createdAt: "2026-06-08" },
  ];

  for (const kw of keywords) {
    const id = uid(kw.key);
    await db.insert(keyword).values({
      id,
      keyword: kw.keyword,
      cluster: kw.cluster,
      volume: kw.volume,
      difficulty: kw.difficulty,
      intent: kw.intent,
      priority: kw.priority,
      trend: kw.trend,
      source: kw.source,
      userId: USER_ID,
      createdAt: new Date(kw.createdAt),
    });
  }
  console.log(`     ✓ ${keywords.length} keywords seeded`);

  // ── 2. Knowledge Base ──
  console.log("  → Knowledge Base...");
  const kbEntries = [
    { key: "kb-1", type: "company" as const, title: "PT. Naraya Telematika", content: "PT. Naraya Telematika adalah perusahaan teknologi informasi yang berbasis di Jakarta, Indonesia. Didirikan pada tahun 2010, perusahaan ini telah berkembang menjadi salah satu penyedia solusi IT terkemuka di Indonesia.", createdBy: "Admin" },
    { key: "kb-2", type: "vision" as const, title: "Visi Perusahaan", content: "Menjadi mitra teknologi terdepan yang memberdayakan transformasi digital Indonesia melalui solusi inovatif dan berkelanjutan.", createdBy: "Admin" },
    { key: "kb-3", type: "mission" as const, title: "Misi Perusahaan", content: "1. Menyediakan solusi IT yang berkualitas dan terpercaya. 2. Membangun kemitraan jangka panjang dengan pelanggan. 3. Mengembangkan talenta IT Indonesia. 4. Berkontribusi pada kemajuan teknologi nasional.", createdBy: "Admin" },
    { key: "kb-4", type: "services" as const, title: "Layanan Kami", content: "PT. Naraya Telematika menyediakan berbagai layanan IT: Managed Security Services, Cloud Solutions, Network Infrastructure, Digital Transformation Consulting, Data Center Services, IoT Solutions, AI & Analytics, IT Managed Services, Cybersecurity Services.", createdBy: "Admin" },
    { key: "kb-5", type: "contact" as const, title: "Kontak Perusahaan", content: "Alamat: Jl. HR Rasuna Said, Kuningan, Jakarta Selatan 12940. Telepon: (021) 1234-5678. Email: info@naraya.co.id. Website: https://naraya.co.id", createdBy: "Admin" },
  ];

  for (const e of kbEntries) {
    await db.insert(knowledgeBaseEntry).values({
      id: uid(e.key),
      type: e.type,
      title: e.title,
      content: e.content,
      version: 1,
      createdBy: e.createdBy,
      userId: USER_ID,
    });
  }
  console.log(`     ✓ ${kbEntries.length} knowledge base entries seeded`);

  // ── 3. Topics ──
  console.log("  → Topics...");
  const topics = [
    { key: "tp-1", keywordId: "kw-1", keywordName: "keamanan jaringan enterprise", title: "Panduan Lengkap Keamanan Jaringan untuk Enterprise di Indonesia", slug: "panduan-keamanan-jaringan-enterprise-indonesia", primaryKeyword: "keamanan jaringan enterprise", secondaryKeywords: ["managed security services", "firewall enterprise"], intent: "informational", targetAudience: "IT Manager", readingTime: 15, cta: "Hubungi kami untuk konsultasi keamanan", status: "published" as const },
    { key: "tp-2", keywordId: "kw-6", keywordName: "cloud migration strategy enterprise", title: "Strategi Migrasi Cloud untuk Perusahaan Enterprise", slug: "strategi-migrasi-cloud-enterprise", primaryKeyword: "cloud migration strategy enterprise", secondaryKeywords: ["hybrid cloud", "cloud computing"], intent: "informational", targetAudience: "CTO", readingTime: 12, cta: "Konsultasi cloud gratis", status: "published" as const },
    { key: "tp-3", keywordId: "kw-11", keywordName: "transformasi digital bisnis", title: "Transformasi Digital: Panduan Lengkap untuk Bisnis di Indonesia", slug: "transformasi-digital-bisnis-indonesia", primaryKeyword: "transformasi digital bisnis", secondaryKeywords: ["digital transformation", "bisnis digital"], intent: "informational", targetAudience: "Business Owner", readingTime: 18, cta: "Mulai transformasi digital Anda", status: "published" as const },
    { key: "tp-4", keywordId: "kw-3", keywordName: "soc security operations center", title: "SOC: Pusat Operasi Keamanan untuk Perusahaan Modern", slug: "soc-security-operations-center", primaryKeyword: "soc security operations center", secondaryKeywords: ["managed security services", "cybersecurity"], intent: "informational", targetAudience: "Security Manager", readingTime: 12, cta: "Konsultasi SOC gratis", status: "drafted" as const },
    { key: "tp-5", keywordId: "kw-13", keywordName: "konsultan transformasi digital jakarta", title: "Memilih Konsultan Transformasi Digital Terbaik di Jakarta", slug: "konsultan-transformasi-digital-jakarta", primaryKeyword: "konsultan transformasi digital jakarta", secondaryKeywords: ["digital transformation", "konsultan IT"], intent: "commercial", targetAudience: "Business Owner", readingTime: 10, cta: "Hubungi konsultan kami", status: "in_progress" as const },
  ];

  for (const tp of topics) {
    await db.insert(topic).values({
      id: uid(tp.key),
      keywordId: uid(tp.keywordId),
      keywordName: tp.keywordName,
      title: tp.title,
      slug: tp.slug,
      primaryKeyword: tp.primaryKeyword,
      secondaryKeywords: tp.secondaryKeywords,
      intent: tp.intent,
      targetAudience: tp.targetAudience,
      readingTime: tp.readingTime,
      cta: tp.cta,
      status: tp.status,
      userId: USER_ID,
    });
  }
  console.log(`     ✓ ${topics.length} topics seeded`);

  // ── 4. Outline ──
  console.log("  → Outlines...");
  const outlines = [
    {
      key: "ol-1", topicId: "tp-1", topicTitle: "Panduan Lengkap Keamanan Jaringan untuk Enterprise di Indonesia",
      title: "Panduan Lengkap Keamanan Jaringan untuk Enterprise di Indonesia",
      introduction: "Di era digital yang semakin kompleks, keamanan jaringan telah menjadi prioritas utama bagi perusahaan enterprise di Indonesia.",
      sections: [
        { id: "sec-1", level: "h2" as const, title: "Mengapa Keamanan Jaringan Penting untuk Enterprise?", keyPoints: ["Statistik serangan siber Indonesia", "Dampak finansial", "Regulasi terkait"] },
        { id: "sec-2", level: "h2" as const, title: "Komponen Utama Keamanan Jaringan Enterprise", keyPoints: ["NGFW", "IDS/IPS", "SIEM", "EDR"] },
        { id: "sec-3", level: "h2" as const, title: "Network Segmentation dan Zero Trust", keyPoints: ["Prinsip Zero Trust", "Microsegmentation", "IAM"] },
        { id: "sec-4", level: "h2" as const, title: "Managed Security Services sebagai Solusi", keyPoints: ["Layanan Naraya", "SOC 24/7", "Compliance"] },
      ],
      faq: ["Apa itu NGFW?", "Berapa biaya managed security services?", "Apakah Zero Trust cocok untuk UKM?"],
      summary: "Keamanan jaringan adalah investasi penting bagi enterprise. Dengan pendekatan berlapis dan managed services, perusahaan dapat melindungi aset digitalnya.",
      status: "approved" as const,
    },
  ];

  for (const ol of outlines) {
    await db.insert(outline).values({
      id: uid(ol.key),
      topicId: uid(ol.topicId),
      topicTitle: ol.topicTitle,
      title: ol.title,
      introduction: ol.introduction,
      sections: ol.sections,
      faq: ol.faq,
      summary: ol.summary,
      status: ol.status,
      userId: USER_ID,
    });
  }
  console.log(`     ✓ ${outlines.length} outlines seeded`);

  // ── 5. Articles ──
  console.log("  → Articles...");
  const articles = [
    {
      key: "art-1", title: "Panduan Lengkap Keamanan Jaringan untuk Enterprise di Indonesia",
      slug: "panduan-keamanan-jaringan-enterprise-indonesia",
      content: "# Panduan Lengkap Keamanan Jaringan untuk Enterprise di Indonesia\n\n## Mengapa Keamanan Jaringan Penting?\n\nDi era digital yang semakin kompleks, keamanan jaringan telah menjadi prioritas utama bagi perusahaan enterprise di Indonesia. Data dari BSSN menunjukkan lebih dari 370 juta serangan siber sepanjang 2025.\n\nKeamanan jaringan enterprise modern terdiri dari beberapa lapisan pertahanan: NGFW, IDS/IPS, SIEM, dan EDR yang bekerja secara terintegrasi.",
      meta: { title: "Panduan Lengkap Keamanan Jaringan Enterprise di Indonesia (2026)", description: "Pelajari strategi keamanan jaringan enterprise terkini untuk melindungi bisnis Anda dari ancaman siber. Panduan lengkap dari PT. Naraya Telematika.", slug: "panduan-keamanan-jaringan-enterprise-indonesia" },
      faq: [{ question: "Apa itu NGFW?", answer: "Next-Generation Firewall adalah firewall modern yang mampu melakukan deep packet inspection dan application awareness." }],
      status: "published" as const, geoScore: 88, seoScore: 85, wordCount: 2500, readingTime: 15, topicId: "tp-1", outlineId: "ol-1",
      keywords: ["keamanan jaringan enterprise", "managed security services indonesia", "NGFW"],
      publishedAt: new Date("2026-06-20"),
    },
    {
      key: "art-2", title: "Strategi Migrasi Cloud untuk Perusahaan Enterprise",
      slug: "strategi-migrasi-cloud-enterprise",
      content: "# Strategi Migrasi Cloud untuk Perusahaan Enterprise\n\n## Pendahuluan\n\nMigrasi ke cloud telah menjadi langkah strategis bagi enterprise yang ingin meningkatkan skalabilitas, mengurangi biaya infrastruktur, dan mempercepat inovasi.",
      meta: { title: "Strategi Migrasi Cloud Enterprise: Panduan Lengkap 2026", description: "Temukan strategi migrasi cloud terbaik untuk enterprise. Konsultasi gratis dengan ahli cloud PT. Naraya Telematika.", slug: "strategi-migrasi-cloud-enterprise" },
      faq: [{ question: "Berapa lama migrasi cloud?", answer: "Migrasi cloud untuk enterprise biasanya memakan waktu 3-12 bulan tergantung kompleksitas." }],
      status: "published" as const, geoScore: 82, seoScore: 80, wordCount: 2200, readingTime: 12, topicId: "tp-2", outlineId: null,
      keywords: ["cloud migration strategy enterprise", "hybrid cloud indonesia"],
      publishedAt: new Date("2026-06-22"),
    },
    {
      key: "art-3", title: "Transformasi Digital: Panduan Lengkap untuk Bisnis di Indonesia",
      slug: "transformasi-digital-bisnis-indonesia",
      content: "# Transformasi Digital: Panduan Lengkap\n\n## Apa itu Transformasi Digital?\n\nTransformasi digital bukan sekadar mengadopsi teknologi baru, melainkan perubahan fundamental dalam cara bisnis beroperasi dan memberikan nilai kepada pelanggan.",
      meta: { title: "Transformasi Digital: Panduan Lengkap untuk Bisnis Indonesia 2026", description: "Pahami langkah-langkah transformasi digital untuk bisnis Anda. Konsultasi gratis dengan konsultan PT. Naraya Telematika.", slug: "transformasi-digital-bisnis-indonesia" },
      faq: [{ question: "Apa itu transformasi digital?", answer: "Transformasi digital adalah integrasi teknologi digital ke semua area bisnis." }],
      status: "published" as const, geoScore: 91, seoScore: 88, wordCount: 3200, readingTime: 18, topicId: "tp-3", outlineId: null,
      keywords: ["transformasi digital bisnis", "digital transformation framework", "konsultan transformasi digital jakarta"],
      publishedAt: new Date("2026-06-25"),
    },
    {
      key: "art-4", title: "SOC: Pusat Operasi Keamanan untuk Perusahaan Modern",
      slug: "soc-security-operations-center",
      content: "# SOC: Pusat Operasi Keamanan\n\nSecurity Operations Center (SOC) adalah fasilitas terpusat yang memonitor, mendeteksi, dan merespons ancaman keamanan siber secara real-time.",
      meta: { title: "SOC: Pusat Operasi Keamanan untuk Perusahaan Modern | Naraya", description: "Pelajari bagaimana SOC dapat melindungi bisnis Anda 24/7. Konsultasi gratis dengan tim keamanan PT. Naraya Telematika.", slug: "soc-security-operations-center" },
      faq: [{ question: "Apa itu SOC?", answer: "Security Operations Center adalah tim dan fasilitas yang memonitor keamanan jaringan 24/7." }],
      status: "draft" as const, geoScore: 0, seoScore: 0, wordCount: 2000, readingTime: 12, topicId: "tp-4", outlineId: null,
      keywords: ["soc security operations center", "managed security services indonesia"],
      publishedAt: null,
    },
    {
      key: "art-5", title: "Memilih Konsultan Transformasi Digital Terbaik di Jakarta",
      slug: "konsultan-transformasi-digital-jakarta",
      content: "# Memilih Konsultan Transformasi Digital di Jakarta\n\nTransformasi digital membutuhkan partner yang tepat. Jakarta memiliki banyak konsultan IT, tetapi tidak semua memiliki kapabilitas dan pengalaman yang dibutuhkan.",
      meta: { title: "Konsultan Transformasi Digital Jakarta: Panduan Memilih yang Tepat", description: "Cari konsultan transformasi digital terbaik di Jakarta? PT. Naraya Telematika siap membantu. Konsultasi gratis.", slug: "konsultan-transformasi-digital-jakarta" },
      faq: [],
      status: "review" as const, geoScore: 72, seoScore: 75, wordCount: 2100, readingTime: 12, topicId: "tp-5", outlineId: null,
      keywords: ["konsultan transformasi digital jakarta", "transformasi digital bisnis"],
      publishedAt: null,
    },
  ];

  for (const a of articles) {
    await db.insert(article).values({
      id: uid(a.key),
      title: a.title,
      slug: a.slug,
      content: a.content,
      meta: a.meta,
      faq: a.faq,
      status: a.status,
      geoScore: a.geoScore,
      seoScore: a.seoScore,
      wordCount: a.wordCount,
      readingTime: a.readingTime,
      topicId: uid(a.topicId),
      outlineId: a.outlineId ? uid(a.outlineId) : null,
      keywords: a.keywords,
      internalLinks: 3,
      publishedAt: a.publishedAt,
      userId: USER_ID,
    });
  }
  console.log(`     ✓ ${articles.length} articles seeded`);

  // ── 6. GEO Results ──
  console.log("  → Optimization data...");
  await db.insert(geoResult).values({
    articleId: uid("art-1"),
    articleTitle: "Panduan Lengkap Keamanan Jaringan untuk Enterprise di Indonesia",
    score: 88,
    checklist: [
      { id: "gcl-1", label: "Definition First", description: "Definisi muncul di 100 kata pertama", passed: true, category: "Structure" },
      { id: "gcl-2", label: "FAQ", description: "Memiliki FAQ yang relevan", passed: true, category: "Engagement" },
      { id: "gcl-3", label: "Semantic Heading", description: "Struktur heading semantik", passed: true, category: "Structure" },
      { id: "gcl-4", label: "Entity Rich", description: "Menyebut entitas penting", passed: true, category: "Knowledge" },
    ],
    suggestions: [
      { id: "gs-1", category: "Structure", title: "Tambahkan tabel perbandingan", description: "Tabel perbandingan solusi NGFW akan meningkatkan skor GEO", applied: false },
    ],
    analyzedAt: new Date("2026-06-21"),
  });

  await db.insert(seoResult).values({
    articleId: uid("art-1"),
    articleTitle: "Panduan Lengkap Keamanan Jaringan untuk Enterprise di Indonesia",
    score: 85,
    meta: {
      metaTitle: "Panduan Lengkap Keamanan Jaringan Enterprise di Indonesia (2026)",
      metaDescription: "Pelajari strategi keamanan jaringan enterprise terkini untuk melindungi bisnis Anda dari ancaman siber.",
      slug: "panduan-keamanan-jaringan-enterprise-indonesia",
      altText: "",
      canonical: "https://naraya.co.id/artikel/panduan-keamanan-jaringan-enterprise-indonesia",
      ogTitle: "",
      ogDescription: "",
      ogImage: "",
      twitterCard: "summary_large_image",
    },
    suggestions: ["Tambahkan alt text untuk gambar", "Optimalkan meta description"],
    serpPreview: { title: "Panduan Lengkap Keamanan Jaringan Enterprise | Naraya", url: "naraya.co.id/artikel/panduan-keamanan-jaringan-enterprise-indonesia", description: "Pelajari strategi keamanan jaringan..." },
    analyzedAt: new Date("2026-06-21"),
  });

  await db.insert(schemaDocument).values({
    type: "Organization",
    jsonLd: { "@type": "Organization", name: "PT. Naraya Telematika", url: "https://naraya.co.id" },
    isValid: true,
    userId: USER_ID,
  });

  await db.insert(imageRecord).values({
    articleId: uid("art-1"),
    articleTitle: "Panduan Lengkap Keamanan Jaringan untuk Enterprise di Indonesia",
    style: "featured",
    prompt: "Modern cybersecurity network illustration with Indonesian enterprise context, professional blue tones",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
    userId: USER_ID,
  });

  await db.insert(publishJob).values({
    articleId: uid("art-1"),
    articleTitle: "Panduan Lengkap Keamanan Jaringan untuk Enterprise di Indonesia",
    platform: "wordpress",
    status: "published",
    url: "https://naraya.co.id/artikel/panduan-keamanan-jaringan-enterprise-indonesia",
    publishedAt: new Date("2026-06-20"),
    userId: USER_ID,
  });

  console.log("     ✓ Optimization data seeded");

  // ── 7. Analytics ──
  console.log("  → Analytics...");
  const now = new Date();
  for (let i = 30; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    await db.insert(analyticsTraffic).values({
      date,
      visitors: Math.floor(500 + Math.random() * 1500),
      pageViews: Math.floor(1500 + Math.random() * 4000),
      avgTimeOnPage: Math.floor(120 + Math.random() * 300),
    });
  }
  console.log("     ✓ 31 days of traffic data seeded");

  await db.insert(analyticsArticlePerformance).values([
    { articleId: uid("art-1"), articleTitle: "Panduan Lengkap Keamanan Jaringan untuk Enterprise di Indonesia", traffic: 3450, avgPosition: 3, ctr: 450, geoScore: 88, citations: 12 },
    { articleId: uid("art-2"), articleTitle: "Strategi Migrasi Cloud untuk Perusahaan Enterprise", traffic: 2850, avgPosition: 5, ctr: 380, geoScore: 82, citations: 8 },
    { articleId: uid("art-3"), articleTitle: "Transformasi Digital: Panduan Lengkap untuk Bisnis di Indonesia", traffic: 5200, avgPosition: 2, ctr: 620, geoScore: 91, citations: 18 },
  ]);
  console.log("     ✓ Article performance seeded\n");

  console.log("✅ Seed complete!");
  console.log("   Run `npm run dev` and log in with your admin credentials.\n");
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
