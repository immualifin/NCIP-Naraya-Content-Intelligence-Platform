"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { DetailSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Link2, ExternalLink } from "lucide-react";
import type { InternalLinkResult, LinkSuggestion } from "@/lib/types/internal-link";
import { queryKeys } from "@/lib/query-keys";

const typeColors: Record<string, string> = { article: "bg-blue-100 text-blue-700", service: "bg-purple-100 text-purple-700", faq: "bg-green-100 text-green-700", category: "bg-orange-100 text-orange-700" };

export default function InternalLinkDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.internalLinks.detail(id),
    queryFn: () => fetch(`/api/internal-links/${id}`).then(r => r.json()),
    enabled: !!id,
  });

  if (isLoading) return <DetailSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const result: InternalLinkResult = data?.data;
  if (!result) return <ErrorState title="Not Found" />;

  return (
    <div>
      <PageHeader title={result.articleTitle}>
        <Button variant="outline" asChild><Link href="/internal-links"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card><CardContent className="p-4 flex flex-col items-center"><span className="text-3xl font-bold text-green-600">{result.coveragePercent}%</span><span className="text-sm text-muted-foreground">Coverage</span></CardContent></Card>
        <Card><CardContent className="p-4 flex flex-col items-center"><span className="text-3xl font-bold">{result.totalLinks}</span><span className="text-sm text-muted-foreground">Total Links</span></CardContent></Card>
        <Card><CardContent className="p-4 flex flex-col items-center"><span className="text-3xl font-bold">{result.suggestions.length}</span><span className="text-sm text-muted-foreground">Suggestions</span></CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Link Suggestions</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {result.suggestions.map((s: LinkSuggestion) => (
            <div key={s.id} className="flex items-center gap-3 p-3 rounded-lg border">
              <Link2 className="h-5 w-5 text-muted-foreground shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-sm">{s.anchorText}</span>
                  <Badge className={typeColors[s.type]} variant="secondary">{s.type}</Badge>
                  <Badge variant="outline" className="text-[10px]">{s.position}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">Target: {s.targetTitle || "Unknown"}</p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-sm font-bold text-green-600">{s.relevance}%</span>
                <p className="text-[10px] text-muted-foreground">relevance</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
