"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScoreGauge } from "@/components/shared/score-gauge";
import { ArrowLeft, BarChart3 } from "lucide-react";
import { formatCompactNumber } from "@/lib/format";
import type { ArticlePerformance } from "@/lib/types/analytics";
import { queryKeys } from "@/lib/query-keys";

export default function ArticleAnalyticsPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.analytics.articles(),
    queryFn: () => fetch("/api/analytics").then(r => r.json()),
  });

  if (isLoading) return <PageSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const articles: ArticlePerformance[] = data?.data?.topArticles || [];

  return (
    <div>
      <PageHeader title="Article Performance">
        <Button variant="outline" asChild><Link href="/analytics"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
      </PageHeader>

      <div className="rounded-md border">
        <table className="w-full">
          <thead><tr className="border-b bg-muted/50"><th className="text-left px-4 py-3 text-sm font-medium">#</th><th className="text-left px-4 py-3 text-sm font-medium">Article</th><th className="text-right px-4 py-3 text-sm font-medium">Traffic</th><th className="text-right px-4 py-3 text-sm font-medium">Avg Position</th><th className="text-right px-4 py-3 text-sm font-medium">CTR</th><th className="text-center px-4 py-3 text-sm font-medium">GEO Score</th><th className="text-right px-4 py-3 text-sm font-medium">Citations</th></tr></thead>
          <tbody>
            {articles.map((a, i) => (
              <tr key={a.articleId} className="border-b hover:bg-muted/30">
                <td className="px-4 py-3 text-sm text-muted-foreground">{i + 1}</td>
                <td className="px-4 py-3 text-sm font-medium max-w-xs truncate">{a.articleTitle}</td>
                <td className="px-4 py-3 text-sm text-right">{formatCompactNumber(a.traffic)}</td>
                <td className="px-4 py-3 text-sm text-right">{a.avgPosition}</td>
                <td className="px-4 py-3 text-sm text-right">{a.ctr}%</td>
                <td className="px-4 py-3 text-center"><Badge variant="secondary">{a.geoScore}</Badge></td>
                <td className="px-4 py-3 text-sm text-right">{a.citations}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
