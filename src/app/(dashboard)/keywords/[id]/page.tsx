"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { DetailSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, TrendingUp, BarChart3 } from "lucide-react";
import { formatCompactNumber } from "@/lib/format";
import type { Keyword } from "@/lib/types/keyword";
import { queryKeys } from "@/lib/query-keys";

export default function KeywordDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.keywords.detail(id),
    queryFn: () => fetch(`/api/keywords/${id}`).then((r) => r.json()),
    enabled: !!id,
  });

  if (isLoading) return <DetailSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const kw: Keyword = data?.data;
  if (!kw) return <ErrorState title="Not Found" message="Keyword not found." />;

  return (
    <div>
      <PageHeader title={kw.keyword}>
        <Button variant="outline" asChild>
          <Link href="/keywords"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link>
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Volume</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">{formatCompactNumber(kw.volume)}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Difficulty</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">{kw.difficulty}/100</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Intent</CardTitle></CardHeader><CardContent><Badge variant="secondary">{kw.intent}</Badge></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Trend</CardTitle></CardHeader><CardContent><Badge variant="secondary" className={kw.trend === "up" ? "bg-green-100 text-green-700" : ""}>{kw.trend}</Badge></CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><BarChart3 className="h-4 w-4" /> Trend Data</CardTitle></CardHeader>
        <CardContent className="h-48 flex items-center justify-center text-muted-foreground">
          <TrendingUp className="h-8 w-8 mr-2" /> Trend chart would render here with Recharts
        </CardContent>
      </Card>
    </div>
  );
}
