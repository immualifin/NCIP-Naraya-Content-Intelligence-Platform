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
import { ArrowLeft, Link2 } from "lucide-react";
import type { InternalLinkResult, LinkSuggestion } from "@/lib/types/internal-link";
import { queryKeys } from "@/lib/query-keys";

const typeColors: Record<string, string> = { article: "bg-blue-100 text-blue-700", service: "bg-purple-100 text-purple-700", faq: "bg-green-100 text-green-700", category: "bg-orange-100 text-orange-700" };

export default function ArticleLinksPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.internalLinks.lists(),
    queryFn: () => fetch("/api/internal-links").then(r => r.json()),
  });

  if (isLoading) return <DetailSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const result = (data?.data || []).find((r: InternalLinkResult) => r.articleId === id);

  if (!result) {
    return (
      <div>
        <PageHeader title="Internal Links"><Button variant="outline" asChild><Link href={`/articles/${id}`}><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button></PageHeader>
        <Card><CardContent className="p-12 text-center text-muted-foreground"><p>No link analysis yet.</p><Button className="mt-4">Analyze Links</Button></CardContent></Card>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Internal Links"><Button variant="outline" asChild><Link href={`/articles/${id}`}><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button></PageHeader>
      <Card><CardHeader><CardTitle>Link Suggestions ({result.suggestions.length})</CardTitle></CardHeader><CardContent className="space-y-3">
        {result.suggestions.map((s: LinkSuggestion) => (
          <div key={s.id} className="flex items-center gap-3 p-3 rounded-lg border">
            <Link2 className="h-5 w-5 text-muted-foreground shrink-0" />
            <div className="flex-1"><div className="flex items-center gap-2 mb-1"><span className="font-medium text-sm">{s.anchorText}</span><Badge className={typeColors[s.type]} variant="secondary">{s.type}</Badge><Badge variant="outline" className="text-[10px]">{s.position}</Badge></div><p className="text-xs text-muted-foreground">Target: {s.targetTitle || "Unknown"}</p></div>
            <span className="text-sm font-bold text-green-600">{s.relevance}%</span>
          </div>
        ))}
      </CardContent></Card>
    </div>
  );
}
