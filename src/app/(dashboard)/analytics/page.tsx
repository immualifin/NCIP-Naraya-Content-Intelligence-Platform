"use client";

import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, TrendingUp, FileText, Globe, ArrowUp, ArrowDown, ExternalLink } from "lucide-react";
import { formatCompactNumber } from "@/lib/format";
import Link from "next/link";
import { queryKeys } from "@/lib/query-keys";
import type { ArticlePerformance } from "@/lib/types/analytics";

export default function AnalyticsPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.analytics.overview(),
    queryFn: () => fetch("/api/analytics").then(r => r.json()),
  });

  if (isLoading) return <PageSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const overview = data?.data?.overview;

  return (
    <div>
      <PageHeader title="Analytics" description="Pantau performa artikel dan traffic organik.">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" asChild><Link href="/analytics/articles">Articles</Link></Button>
          <Button variant="outline" size="sm" asChild><Link href="/analytics/keywords">Keywords</Link></Button>
          <Button variant="outline" size="sm" asChild><Link href="/analytics/citations">Citations</Link></Button>
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Traffic", value: formatCompactNumber(overview?.totalTraffic || 0), trend: overview?.trafficTrend, icon: BarChart3 },
          { label: "Total Articles", value: overview?.totalArticles || 0, trend: overview?.publishedThisMonth, icon: FileText },
          { label: "Avg GEO Score", value: overview?.avgGeoScore || 0, trend: overview?.geoScoreTrend, icon: TrendingUp },
          { label: "AI Citations", value: overview?.totalCitations || 0, trend: overview?.citationTrend, icon: Globe },
        ].map(s => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <s.icon className="h-5 w-5 text-muted-foreground" />
                {s.trend !== undefined && <span className={`flex items-center text-xs ${s.trend >= 0 ? "text-green-600" : "text-red-600"}`}>{s.trend >= 0 ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}{Math.abs(s.trend)}%</span>}
              </div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Traffic Overview</CardTitle></CardHeader>
          <CardContent className="h-64 flex items-center justify-center text-muted-foreground">
            <BarChart3 className="h-8 w-8 mr-2" /> Traffic chart renders with Recharts
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Top Articles</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {(data?.data?.topArticles || []).slice(0, 5).map((a: ArticlePerformance) => (
              <div key={a.articleId} className="flex items-center justify-between text-sm">
                <span className="truncate flex-1 mr-2">{a.articleTitle}</span>
                <span className="font-medium">{formatCompactNumber(a.traffic)} visits</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
