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
import { ArrowLeft, Lightbulb } from "lucide-react";
import type { SeoResult } from "@/lib/types/seo";
import { queryKeys } from "@/lib/query-keys";

export default function SeoDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.seo.detail(id),
    queryFn: () => fetch(`/api/seo/${id}`).then(r => r.json()),
    enabled: !!id,
  });

  if (isLoading) return <DetailSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const result: SeoResult = data?.data;
  if (!result) return <ErrorState title="Not Found" />;

  return (
    <div>
      <PageHeader title={result.articleTitle}>
        <Button variant="outline" asChild><Link href="/seo"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader><CardTitle>SERP Preview</CardTitle></CardHeader>
            <CardContent>
              <div className="border rounded-lg p-4 space-y-1">
                <p className="text-blue-600 text-xl hover:underline cursor-pointer">{result.serpPreview.title}</p>
                <p className="text-green-700 text-sm">{result.serpPreview.url}</p>
                <p className="text-sm text-muted-foreground">{result.serpPreview.description}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Meta Data</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              {Object.entries(result.meta).map(([key, value]) => (
                <div key={key} className="flex justify-between"><span className="text-muted-foreground capitalize">{key.replace(/([A-Z])/g, " $1")}</span><span className="font-mono">{String(value || "-")}</span></div>
              ))}
            </CardContent>
          </Card>
          {result.suggestions.length > 0 && (
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Lightbulb className="h-4 w-4" /> Suggestions</CardTitle></CardHeader>
              <CardContent><ul className="space-y-2">{result.suggestions.map((s, i) => <li key={i} className="text-sm flex items-start gap-2"><Lightbulb className="h-4 w-4 text-yellow-500 shrink-0 mt-0.5" />{s}</li>)}</ul></CardContent>
            </Card>
          )}
        </div>
        <div><Card><CardContent className="pt-6 flex flex-col items-center"><ScoreGauge score={result.score} size="lg" label="SEO Score" /></CardContent></Card></div>
      </div>
    </div>
  );
}
