# Product Requirements Document (PRD)

## Naraya Content Intelligence Platform (NCIP)

### AI GEO Article Automation System untuk PT. Naraya Telematika

----------

# 1. Ringkasan Produk

## Nama Produk

**Naraya Content Intelligence Platform (NCIP)**

## Tujuan

Membangun platform berbasis AI yang mampu melakukan seluruh proses content marketing secara otomatis, mulai dari menemukan ide artikel, membuat outline, menghasilkan artikel yang mendukung GEO (Generative Engine Optimization), melakukan optimasi, hingga mempublikasikannya ke website PT. Naraya Telematika.

Target akhirnya bukan hanya menghasilkan artikel, tetapi membuat **knowledge base perusahaan yang mudah dipahami oleh AI Search Engine** seperti ChatGPT, Gemini, Claude, Copilot, Perplexity, Google AI Overview, dan mesin pencari modern lainnya.

----------

# 2. Problem Statement

Saat ini proses pembuatan artikel memiliki beberapa kendala:

-   membutuhkan waktu lama
    
-   kualitas artikel tidak konsisten
    
-   sering terjadi keyword stuffing
    
-   tidak ada standarisasi SEO maupun GEO
    
-   sulit membuat ratusan artikel dengan kualitas tinggi
    
-   informasi perusahaan sering berubah
    
-   artikel tidak saling terhubung
    
-   AI sering melakukan hallucination mengenai perusahaan
    

----------

# 3. Goal

### Business Goal

-   meningkatkan organic traffic
    
-   meningkatkan AI Citation
    
-   meningkatkan authority website
    
-   meningkatkan lead generation
    
-   membangun knowledge graph perusahaan
    

----------

### Product Goal

Platform mampu:

✔ menemukan keyword

✔ menentukan prioritas

✔ membuat outline

✔ menulis artikel

✔ membuat FAQ

✔ membuat Schema

✔ membuat internal link

✔ membuat meta description

✔ membuat featured snippet

✔ melakukan GEO Optimization

✔ publish otomatis

----------

# 4. Success Metrics

Metric

Target

Article Generated

>100/bulan

Average GEO Score

>90

Human Editing

<15%

AI Citation Rate

meningkat

Publish Time

<5 menit/artikel

Duplicate Content

<3%

Internal Link Coverage

>95%

Schema Coverage

100%

----------

# 5. User Persona

## Admin

Mengelola knowledge perusahaan.

----------

## Content Manager

Review artikel sebelum publish.

----------

## Marketing

Melihat performa artikel.

----------

## AI Agent

Menghasilkan artikel secara otomatis.

----------

# 6. Scope

## In Scope

Knowledge Base

Keyword Discovery

Topic Clustering

AI Writing

FAQ

Schema

SEO

GEO

Publishing

Analytics

----------

## Out of Scope (Phase 1)

Social Media

Video Generator

Email Marketing

Ads

----------

# 7. High Level Architecture

```
Knowledge Base
        │
        ▼
Retriever (RAG)
        │
        ▼
Topic Discovery
        │
        ▼
Topic Planner
        │
        ▼
Outline Generator
        │
        ▼
Article Generator
        │
        ▼
GEO Optimizer
        │
        ▼
Fact Checker
        │
        ▼
SEO Optimizer
        │
        ▼
Internal Link Builder
        │
        ▼
Schema Builder
        │
        ▼
CMS Publisher

```

----------

# 8. Module

----------

## Module 1

Company Knowledge Base

### Tujuan

Menjadi sumber kebenaran seluruh AI.

### Data

Company

History

Vision

Mission

Services

Portfolio

Clients

FAQ

Coverage Area

Technologies

Partners

Pricing (optional)

Case Study

Certification

Contact

Office

Team

----------

### Feature

CRUD

Markdown Editor

Versioning

Embedding

Vector Search

Auto Reindex

----------

# Module 2

Keyword Discovery

### Input

Google Suggest

Google Trends

People Also Ask

Google Search Console

Competitor

Reddit

News

----------

### Output

```
Keyword

Volume

Intent

Difficulty

Trend

Priority

Cluster

```

----------

# Module 3

Topic Planner

Input

Keyword

Knowledge Base

Competitor

Output

```
Title

Slug

Primary Keyword

Secondary Keyword

Intent

Target Audience

Reading Time

CTA

```

----------

# Module 4

Outline Generator

AI membuat

```
Title

Introduction

H2

H3

FAQ

Summary

```

----------

# Module 5

Article Generator

Input

Outline

Knowledge Base

Prompt Template

Target Length

Output

Markdown

HTML

Rich Text

----------

## Rules

Minimum 1500 kata

Natural Language

No keyword stuffing

Professional

Readable

Human-like

----------

# Module 6

GEO Optimizer

Ini modul paling penting.

Checklist

Definition First

Question Answer

Entity Rich

Lists

Tables

FAQ

Summary

Examples

Statistics

Natural Language

Conversational

Chunking

Semantic Heading

Entity Coverage

Knowledge Citation

AI Friendly

----------

Output

```
GEO Score

Suggestions

Fixed Version

```

----------

# Module 7

Fact Checker

Cross Check

Knowledge Base

Website

Service

Product

Location

Contact

Hallucination Detection

----------

Output

```
Passed

Need Review

Warning

```

----------

# Module 8

SEO Optimizer

Generate

Meta Title

Meta Description

Slug

Alt Image

Canonical

OpenGraph

Twitter Card

----------

# Module 9

Internal Link Engine

Mendeteksi

Related Articles

Related Services

Related FAQ

Related Category

Output

```
Link

Anchor Text

Position

```

----------

# Module 10

Schema Generator

Generate

Organization

Article

FAQ

Service

Breadcrumb

LocalBusiness

Person

WebSite

SearchAction

JSON-LD

----------

# Module 11

Image Generator

Generate

Featured Image Prompt

Infographic Prompt

Illustration Prompt

Thumbnail Prompt

----------

# Module 12

Publishing

Support

WordPress

Laravel

Markdown

HTML

API

----------

# Module 13

Analytics

Dashboard

Top Article

Traffic

Keyword

CTR

Publish History

AI Citation

----------

# 9. Database

## Company

```
id
name
description
vision
mission
history

```

----------

## Services

```
id
name
slug
description
faq

```

----------

## Keywords

```
id
keyword
cluster
volume
difficulty
intent
priority

```

----------

## Topics

```
id
keyword_id
title
status

```

----------

## Outlines

```
id
topic_id
json

```

----------

## Articles

```
id
title
slug
content
meta
faq
schema
status
score

```

----------

## Knowledge

```
id
type
title
content
embedding

```

----------

# 10. AI Pipeline

```
Scheduler

↓

Discover Keywords

↓

Cluster

↓

Prioritize

↓

Generate Outline

↓

Generate Article

↓

Optimize GEO

↓

Fact Check

↓

SEO Optimization

↓

Internal Link

↓

Schema

↓

Image Prompt

↓

Save Draft

↓

Review

↓

Publish

```

----------

# 11. AI Prompt Library

Prompt terpisah untuk:

Outline Generator

Article Generator

Fact Checker

SEO

GEO

FAQ

Schema

Meta

Summary

Internal Link

Image Prompt

CTA

----------

# 12. GEO Checklist

Artikel dianggap selesai jika:

☑ Definisi muncul pada 100 kata pertama

☑ Menjawab intent pengguna di awal artikel

☑ Memiliki FAQ yang relevan

☑ Memiliki struktur heading yang semantik (H1-H3)

☑ Menyertakan tabel atau daftar bila sesuai

☑ Menyebut entitas penting yang berkaitan dengan topik

☑ Memuat contoh nyata atau studi kasus jika tersedia

☑ Menggunakan bahasa yang natural dan mudah dipahami

☑ Memiliki tautan internal ke artikel atau layanan terkait

☑ Menghasilkan Schema.org JSON-LD yang valid

☑ Lulus pemeriksaan fakta terhadap Knowledge Base

☑ Tidak terdeteksi sebagai konten duplikat

----------

# 13. Tech Stack

## Core

| Layer | Teknologi |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| Runtime | React 19 + TypeScript 5 |
| Styling | Tailwind CSS 4 |
| Font | Geist (Sans + Mono) |

## UI & UX

| Layer | Teknologi |
| --- | --- |
| Component Library | shadcn/ui |
| Primitives | Radix UI + Base UI |
| Forms | react-hook-form + zod |
| Charts | recharts |
| Icons | lucide-react |
| Toast | sonner |
| Theming | next-themes (dark/light) |
| Markdown | react-markdown + remark-gfm |

## Data & State

| Layer | Teknologi |
| --- | --- |
| Data Fetching | TanStack React Query |
| Validation | zod |
| API | Next.js API Routes |

## Database & Storage (planned)

| Layer | Teknologi |
| --- | --- |
| Database | PostgreSQL + pgvector |
| ORM | Prisma / Drizzle |
| Vector Search | pgvector |
| Object Storage | Vercel Blob / S3 |
| Cache | Redis / Vercel KV |

## AI & Automation

| Layer | Teknologi |
| --- | --- |
| AI Provider | OpenAI GPT-5.5 (utama), Gemini (opsional), Claude (opsional) |
| Embedding | OpenAI Embeddings / text-embedding-3-small |
| RAG | Custom RAG pipeline |
| Crawler | Firecrawl + Playwright |
| Scheduler | Vercel Cron Jobs / Trigger.dev |

## DevOps & Monitoring

| Layer | Teknologi |
| --- | --- |
| Hosting | Vercel |
| CI/CD | GitHub Actions |
| Monitoring | Vercel Analytics + Sentry |
| Linting | ESLint 9 |
| Auth (planned) | NextAuth.js / Better Auth |
| Publishing | WordPress REST API, Laravel API, Markdown, HTML |

----------

# 14. Roadmap

### MVP (4–6 minggu)

-   Knowledge Base
    
-   RAG
    
-   Keyword Discovery
    
-   Outline Generator
    
-   Article Generator
    
-   GEO Optimizer dasar
    
-   SEO Metadata
    
-   Internal Linking
    
-   Draft Publisher
    

### Phase 2

-   Competitor Analysis
    
-   Content Cluster Builder
    
-   AI Citation Tracking
    
-   Multi-model AI
    
-   Analytics Dashboard
    
-   Auto Refresh Artikel Lama
    

### Phase 3

-   Multi-bahasa
    
-   Agentic Workflow (AI yang merencanakan sendiri topik berikutnya)
    
-   Otomasi pembuatan ilustrasi
    
-   Integrasi Google Search Console & Google Analytics
    
-   Prediksi performa artikel sebelum dipublikasikan
    

## Catatan Arsitektur

Saya menyarankan sistem ini dibangun sebagai **platform berbasis AI Agent**, bukan sekadar rangkaian prompt. Setiap modul (Keyword Discovery, Topic Planner, Article Writer, GEO Optimizer, Fact Checker, dan Publisher) menjadi **agent** yang memiliki tanggung jawab spesifik dan saling berkomunikasi melalui antrean (queue). Pendekatan ini membuat sistem lebih mudah dikembangkan, diuji, dan diskalakan saat kebutuhan bertambah, misalnya untuk menghasilkan ribuan artikel atau mendukung beberapa website sekaligus.
