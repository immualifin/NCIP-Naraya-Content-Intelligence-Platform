# NCIP — Naraya Content Intelligence Platform

**AI GEO Article Automation System untuk PT. Naraya Telematika**

Platform berbasis AI untuk otomatisasi content marketing end-to-end: mulai dari riset keyword, perencanaan topik, penulisan artikel, optimasi GEO/SEO, fact-checking, internal linking, schema generation, hingga publishing ke CMS.

---

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Runtime** | React 19 + TypeScript 5 |
| **Styling** | Tailwind CSS 4 + shadcn/ui |
| **Database** | PostgreSQL (Neon) + Drizzle ORM |
| **Vector Search** | pgvector (1536-dim embeddings) |
| **Auth** | Better Auth (email/password) |
| **Data Fetching** | TanStack React Query |
| **Forms / Validation** | react-hook-form + zod |
| **Charts** | recharts |
| **Hosting** | Vercel |

---

## Architecture

```
┌──────────────────────────────────────────────────────┐
│  Browser (React 19 + shadcn/ui + TanStack Query)     │
├──────────────────────────────────────────────────────┤
│  proxy.ts — Route protection                         │
│  ├─ /api/auth/*    → public                          │
│  └─ /api/*         → session required (401 JSON)     │
├──────────────────────────────────────────────────────┤
│  API Route Handlers (14 modules, 26 routes)          │
│  ├─ GET/POST/PUT/DELETE → Drizzle ORM queries        │
│  └─ /api/auth/[...all]  → Better Auth handler        │
├──────────────────────────────────────────────────────┤
│  DAL — Session verification + role guards            │
├──────────────────────────────────────────────────────┤
│  Drizzle ORM (postgres.js driver)                    │
├──────────────────────────────────────────────────────┤
│  PostgreSQL (Neon) + pgvector                        │
└──────────────────────────────────────────────────────┘
```

### AI Pipeline (planned)

```
Scheduler → Discover Keywords → Cluster → Prioritize
→ Generate Outline → Generate Article → Optimize GEO
→ Fact Check → SEO → Internal Links → Schema → Publish
```

---

## Database — 21 Tables

### Auth (Better Auth)
| Table | Deskripsi |
|-------|-----------|
| `user` | Pengguna dengan role (admin, content_manager, marketing, ai_agent) |
| `session` | Session token dengan expiry |
| `account` | Provider account (email/password) |
| `verification` | Email verification tokens |

### Core Content
| Table | Deskripsi |
|-------|-----------|
| `keyword` | Keyword research (volume, difficulty, intent, trend) |
| `topic` | Rencana topik konten |
| `outline` | Outline artikel (sections, FAQ) |
| `article` | Artikel lengkap dengan meta, FAQ, schema |
| `article_version` | Versioning konten artikel |
| `knowledge_base_entry` | Basis pengetahuan perusahaan (RAG source) |
| `kb_version` | Versioning knowledge base |

### Optimization
| Table | Deskripsi |
|-------|-----------|
| `geo_result` | Skor GEO + checklist + saran perbaikan |
| `fact_check_result` | Klaim yang diperiksa + status |
| `seo_result` | Skor SEO + meta + SERP preview |
| `internal_link_result` | Saran internal link + coverage |
| `schema_document` | Schema.org JSON-LD |
| `image_record` | Prompt + URL gambar |

### Operations
| Table | Deskripsi |
|-------|-----------|
| `publish_job` | Status publish ke WordPress/Laravel/Markdown/HTML |
| `analytics_traffic` | Data traffic harian |
| `analytics_article_performance` | Performa per artikel (traffic, CTR, posisi) |
| `analytics_citation` | AI citation tracking |

---

## API Endpoints — 14 Modules

| Module | Endpoint | Methods |
|--------|----------|---------|
| **Keywords** | `/api/keywords` | GET, POST |
| | `/api/keywords/[id]` | GET, PUT, DELETE |
| **Topics** | `/api/topics` | GET, POST |
| | `/api/topics/[id]` | GET, PUT, DELETE |
| **Outlines** | `/api/outlines` | GET, POST |
| | `/api/outlines/[id]` | GET, PUT, DELETE |
| **Knowledge Base** | `/api/knowledge-base` | GET, POST |
| | `/api/knowledge-base/[id]` | GET, PUT, DELETE |
| **Articles** | `/api/articles` | GET, POST |
| | `/api/articles/[id]` | GET, PUT, DELETE |
| **GEO** | `/api/geo` | GET, POST |
| | `/api/geo/[id]` | GET |
| **Fact Check** | `/api/fact-check` | GET, POST |
| | `/api/fact-check/[id]` | GET |
| **SEO** | `/api/seo` | GET, POST |
| | `/api/seo/[id]` | GET |
| **Internal Links** | `/api/internal-links` | GET |
| | `/api/internal-links/[id]` | GET |
| **Schema** | `/api/schema` | GET, POST |
| | `/api/schema/[id]` | GET, PUT, DELETE |
| **Images** | `/api/images` | GET, POST |
| | `/api/images/[id]` | GET, DELETE |
| **Publishing** | `/api/publishing` | GET, POST |
| | `/api/publishing/[id]` | GET, PUT, DELETE |
| **Dashboard** | `/api/dashboard` | GET |
| **Analytics** | `/api/analytics` | GET |
| **Auth** | `/api/auth/[...all]` | GET, POST |

Semua endpoint (kecuali auth) memerlukan session. Response format:
```json
{
  "status": "success",
  "data": [...],
  "pagination": { "page": 1, "pageSize": 10, "total": 15, "totalPages": 2 },
  "timestamp": "2026-07-04T00:00:00.000Z"
}
```

---

## Project Structure

```
src/
├── app/
│   ├── (dashboard)/          # Halaman dashboard (protected)
│   │   ├── articles/         # CRUD artikel + GEO/SEO/links subpages
│   │   ├── keywords/         # Keyword discovery & management
│   │   ├── topics/           # Topic planning
│   │   ├── outlines/         # Outline generation
│   │   ├── knowledge-base/   # Company knowledge management
│   │   ├── geo/              # GEO optimization results
│   │   ├── fact-checker/     # Fact check results
│   │   ├── seo/              # SEO analysis
│   │   ├── internal-links/   # Internal link suggestions
│   │   ├── schema/           # Schema.org documents
│   │   ├── images/           # Image prompts
│   │   ├── publishing/       # CMS publishing jobs
│   │   └── analytics/        # Traffic & citation analytics
│   ├── login/                # Login page
│   ├── register/             # Registration page
│   └── api/                  # API route handlers (14 modules)
│       └── auth/[...all]/    # Better Auth handler
├── components/
│   ├── ui/                   # shadcn/ui components (29 components)
│   ├── layout/               # App shell (sidebar, header, breadcrumb)
│   ├── shared/               # Reusable components (data-table, filter-bar, etc.)
│   └── dashboard/            # Dashboard widgets
├── db/
│   ├── schema/               # Drizzle ORM schema (10 files)
│   ├── migrations/           # SQL migration files
│   └── seed.ts               # Database seeder
├── lib/
│   ├── auth.ts               # Better Auth server config
│   ├── auth-client.ts        # Better Auth client hooks
│   ├── dal.ts                # Data Access Layer (session, role guards)
│   ├── db.ts                 # Drizzle + postgres.js connection
│   ├── api-helpers.ts        # Pagination, response formatting
│   ├── api-client.ts         # Client-side fetch wrapper
│   ├── validators.ts         # Zod validation schemas
│   ├── format.ts             # Date/number formatters (id-ID locale)
│   ├── constants.ts          # App config, nav, status labels
│   ├── query-keys.ts         # TanStack Query key factory
│   ├── types/                # TypeScript type definitions (17 modules)
│   └── mock-data/            # Legacy mock data (for seed reference)
├── providers/                # React context providers
│   ├── app-providers.tsx     # Provider composition
│   ├── theme-provider.tsx    # Dark/light mode
│   ├── query-provider.tsx    # React Query client
│   └── persona-provider.tsx  # User role context
└── proxy.ts                  # Route protection (Next.js 16)
```

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 20
- **PostgreSQL** database (local or cloud)

### 1. Clone & install

```bash
git clone <repo-url>
cd article-generator
npm install
```

### 2. Database setup

Buat database PostgreSQL, lalu buat file `.env`:

```env
DATABASE_URL=postgresql://user:password@host:5432/ncip?sslmode=require
BETTER_AUTH_SECRET=your-64-char-random-secret
BETTER_AUTH_URL=http://localhost:3000
```

> **Rekomendasi:** Pakai [Neon](https://neon.tech) untuk PostgreSQL serverless gratis dengan pgvector.

### 3. Enable pgvector & migrate

```bash
# Enable pgvector extension (jika belum)
node -e "require('dotenv/config'); const p=require('postgres'); const s=p(process.env.DATABASE_URL); s\`CREATE EXTENSION IF NOT EXISTS vector\`.then(()=>{console.log('OK');s.end()})"

# Generate & push schema
npm run db:push

# Seed data awal
npm run db:seed
```

### 4. Run

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) → register akun → login.

### 5. Credentials default (dari seed)

| Email | Password | Role |
|-------|----------|------|
| — (register sendiri) | — | admin/content_manager |

> Seed data mencakup 15 keywords, 5 knowledge base entries, 5 topics, 1 outline, 5 articles, data analytics 31 hari, dan optimization samples.

---

## Scripts

| Command | Deskripsi |
|---------|-----------|
| `npm run dev` | Start development server (Turbopack) |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate migration SQL dari schema |
| `npm run db:migrate` | Apply migrations ke database |
| `npm run db:push` | Push schema langsung (skip migrations) |
| `npm run db:studio` | Buka Drizzle Studio GUI |
| `npm run db:seed` | Seed database dengan data awal |

---

## Authentication

Better Auth menyediakan:

- **Sign-up**: `POST /api/auth/sign-up/email`
- **Sign-in**: `POST /api/auth/sign-in/email`
- **Sign-out**: `POST /api/auth/sign-out`
- **Session**: `GET /api/auth/session`

Role-based access:
| Role | Akses |
|------|-------|
| `admin` | Semua (kelola knowledge base, review, publish) |
| `content_manager` | CRUD konten, review artikel |
| `marketing` | View analytics, keyword research |
| `ai_agent` | API-only access untuk automasi |

Route protection via `src/proxy.ts` — API routes return 401 JSON, page routes redirect ke `/login`.

---

## Status

| Fitur | Status |
|-------|--------|
| Database schema (21 tables) | ✅ Complete |
| Authentication (Better Auth) | ✅ Complete |
| API routes (14 modules) | ✅ Complete |
| Dashboard UI | ✅ Complete |
| Knowledge Base CRUD | ✅ Complete |
| Keywords CRUD | ✅ Complete |
| Topics & Outlines | ✅ Complete |
| Articles CRUD | ✅ Complete |
| GEO / SEO / Fact Check UI | ✅ Complete |
| Internal Links UI | ✅ Complete |
| Schema Generator UI | ✅ Complete |
| Image Prompts UI | ✅ Complete |
| Publishing UI | ✅ Complete |
| Analytics Dashboard | ✅ Complete |
| AI Article Generation | ⏳ Phase 2 |
| AI GEO Optimization | ⏳ Phase 2 |
| AI Fact Checking | ⏳ Phase 2 |
| AI Image Generation | ⏳ Phase 3 |
| Multi-language | ⏳ Phase 3 |
| Agentic Workflow | ⏳ Phase 3 |

---

## Related Documents

- [PRD AI ARTICLE.md](./PRD%20AI%20ARTICLE.md) — Full product requirements document
- [AGENTS.md](./AGENTS.md) — Next.js 16 migration notes
- [CLAUDE.md](./CLAUDE.md) — Project instructions
