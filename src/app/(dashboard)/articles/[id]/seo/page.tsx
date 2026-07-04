"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { DetailSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScoreGauge } from "@/components/shared/score-gauge";
import { ArrowLeft } from "lucide-react";
import type { SeoResult } from "@/lib/types/seo";
import { queryKeys } from "@/lib/query-keys";

export default function ArticleSeoPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.seo.lists(),
    queryFn: () => fetch("/api/seo").then(r => r.json()),
  });

  if (isLoading) return <DetailSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const result = (data?.data || []).find((r: SeoResult) => r.articleId === id);

  if (!result) {
    return (
      <div>
        <PageHeader title="SEO Optimization"><Button variant="outline" asChild><Link href={`/articles/${id}`}><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button></PageHeader>
        <Card><CardContent className="p-12 text-center text-muted-foreground"><p>No SEO optimization yet.</p><Button className="mt-4">Run SEO Optimization</Button></CardContent></Card>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="SEO Optimization"><Button variant="outline" asChild><Link href={`/articles/${id}`}><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button></PageHeader>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card><CardHeader><CardTitle>SERP Preview</CardTitle></CardHeader><CardContent><div className="border rounded-lg p-4 space-y-1"><p className="text-blue-600 text-xl">{result.serpPreview.title}</p><p className="text-green-700 text-sm">{result.serpPreview.url}</p><p className="text-sm text-muted-foreground">{result.serpPreview.description}</p></div></CardContent></Card>
          <Card><CardHeader><CardTitle>Meta Data</CardTitle></CardHeader><CardContent className="space-y-3 text-sm">{Object.entries(result.meta).map(([k, v]) => <div key={k} className="flex justify-between"><span className="text-muted-foreground">{k}</span><span className="font-mono">{String(v || "-")}</span></div>)}</CardContent></Card>
        </div>
        <div><Card><CardContent className="pt-6 flex flex-col items-center"><ScoreGauge score={result.score} size="lg" label="SEO Score" /></CardContent></Card></div>
      </div>
    </div>
  );
}
