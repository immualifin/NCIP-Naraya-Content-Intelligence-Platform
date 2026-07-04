import type { FactCheckResult } from "@/lib/types";

export const mockFactChecks: FactCheckResult[] = [
  {
    id: "fc-1",
    articleId: "art-1",
    articleTitle: "Panduan Lengkap Keamanan Jaringan untuk Enterprise di Indonesia",
    claims: [
      { id: "claim-1", claim: "370 juta serangan siber di Indonesia sepanjang 2025", source: "BSSN", status: "passed", explanation: "Data terverifikasi dari laporan tahunan BSSN 2025", location: "Paragraf 2" },
      { id: "claim-2", claim: "Biaya data breach di Indonesia mencapai Rp 8,7 miliar", source: "IBM Cost of Data Breach Report", status: "passed", explanation: "Angka sesuai laporan IBM 2025", location: "Paragraf 4" },
      { id: "claim-3", claim: "Naraya memiliki 200+ klien enterprise", source: "Knowledge Base", status: "passed", explanation: "Terverifikasi dari data internal", location: "Kesimpulan" },
      { id: "claim-4", claim: "Kekurangan talenta cybersecurity global 3,4 juta orang", source: "ISC2 Cybersecurity Workforce Study", status: "passed", explanation: "Data sesuai ISC2 2025", location: "Paragraf Managed Services" },
      { id: "claim-5", claim: "Insider threat menyumbang 34% insiden", source: "Verizon DBIR", status: "need_review", explanation: "Persentase mungkin berbeda tergantung tahun laporan. Perlu update ke data terbaru", location: "Paragraf 3" },
    ],
    passedCount: 4,
    needReviewCount: 1,
    warningCount: 0,
    overallStatus: "passed",
    checkedAt: "2026-06-25T09:00:00Z",
  },
  {
    id: "fc-2",
    articleId: "art-2",
    articleTitle: "Strategi Migrasi Cloud untuk Enterprise: Panduan Step-by-Step",
    claims: [
      { id: "claim-6", claim: "Belanja cloud Indonesia USD 2,8 miliar 2026", source: "IDC", status: "passed", explanation: "Data sesuai proyeksi IDC", location: "Pendahuluan" },
      { id: "claim-7", claim: "Reserved Instances diskon 30-60%", source: "AWS Pricing", status: "passed", explanation: "Angka sesuai range diskon AWS dan GCP", location: "Optimasi Biaya" },
      { id: "claim-8", claim: "Spot Instances diskon hingga 90%", source: "AWS Documentation", status: "passed", explanation: "Benar untuk AWS Spot Instances", location: "Optimasi Biaya" },
      { id: "claim-9", claim: "Pertumbuhan cloud 25% dari tahun sebelumnya", source: "IDC", status: "need_review", explanation: "Angka pastinya perlu dikonfirmasi dengan laporan terbaru", location: "Pendahuluan" },
    ],
    passedCount: 3,
    needReviewCount: 1,
    warningCount: 0,
    overallStatus: "passed",
    checkedAt: "2026-06-26T08:00:00Z",
  },
  {
    id: "fc-3",
    articleId: "art-6",
    articleTitle: "Implementasi AI dan Machine Learning untuk Bisnis di Indonesia",
    claims: [
      { id: "claim-10", claim: "Kontribusi AI terhadap PDB Indonesia USD 366 miliar 2030", source: "Google-Temasek-Bain e-Conomy SEA", status: "warning", explanation: "Angka ini untuk ekonomi digital secara keseluruhan, bukan AI spesifik. Perlu koreksi", correction: "Ubah menjadi: 'ekonomi digital Indonesia diproyeksikan mencapai USD 366 miliar pada 2030, dengan AI sebagai kontributor signifikan'", location: "Pendahuluan" },
      { id: "claim-11", claim: "Naraya menawarkan layanan AI/ML Consulting", source: "Knowledge Base", status: "passed", explanation: "Terverifikasi dari data layanan perusahaan", location: "Kesimpulan" },
    ],
    passedCount: 1,
    needReviewCount: 0,
    warningCount: 1,
    overallStatus: "warning",
    checkedAt: "2026-06-27T11:00:00Z",
  },
];
