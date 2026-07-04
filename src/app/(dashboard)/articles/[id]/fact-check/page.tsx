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
import { ArrowLeft, CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import { CLAIM_STATUS_LABELS, CLAIM_STATUS_COLORS } from "@/lib/constants";
import type { FactCheckResult, FactClaim } from "@/lib/types/fact-check";
import { queryKeys } from "@/lib/query-keys";

const statusIcons: Record<string, React.ReactNode> = { passed: <CheckCircle className="h-5 w-5 text-green-500" />, need_review: <AlertTriangle className="h-5 w-5 text-yellow-500" />, warning: <XCircle className="h-5 w-5 text-red-500" />, failed: <XCircle className="h-5 w-5 text-red-500" /> };

export default function ArticleFactCheckPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.factCheck.lists(),
    queryFn: () => fetch("/api/fact-check").then(r => r.json()),
  });

  if (isLoading) return <DetailSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const result = (data?.data || []).find((r: FactCheckResult) => r.articleId === id);

  if (!result) {
    return (
      <div>
        <PageHeader title="Fact Check"><Button variant="outline" asChild><Link href={`/articles/${id}`}><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button></PageHeader>
        <Card><CardContent className="p-12 text-center text-muted-foreground"><p>No fact check yet.</p><Button className="mt-4">Run Fact Check</Button></CardContent></Card>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Fact Check"><Button variant="outline" asChild><Link href={`/articles/${id}`}><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button></PageHeader>
      <Card><CardHeader><CardTitle>Claims ({result.claims.length})</CardTitle></CardHeader><CardContent className="space-y-4">
        {result.claims.map((claim: FactClaim) => (
          <div key={claim.id} className="flex items-start gap-3 p-4 rounded-lg border">
            {statusIcons[claim.status]}<div className="flex-1"><div className="flex items-center gap-2 mb-1"><span className="font-medium text-sm">&quot;{claim.claim}&quot;</span><Badge className={CLAIM_STATUS_COLORS[claim.status]} variant="secondary">{CLAIM_STATUS_LABELS[claim.status]}</Badge></div><p className="text-xs text-muted-foreground">Source: {claim.source} • {claim.location}</p><p className="text-sm mt-2">{claim.explanation}</p>{claim.correction && <p className="text-sm mt-1 bg-red-50 dark:bg-red-900/20 p-2 rounded italic">{claim.correction}</p>}</div>
          </div>
        ))}
      </CardContent></Card>
    </div>
  );
}
