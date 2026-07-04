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
import { JsonViewer } from "@/components/shared/json-viewer";
import { ArrowLeft, CheckCircle, XCircle } from "lucide-react";
import { formatDateTime } from "@/lib/format";
import type { SchemaDocument } from "@/lib/types/schema";
import { queryKeys } from "@/lib/query-keys";

export default function SchemaDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.schema.detail(id),
    queryFn: () => fetch(`/api/schema/${id}`).then(r => r.json()),
    enabled: !!id,
  });

  if (isLoading) return <DetailSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const schema: SchemaDocument = data?.data;
  if (!schema) return <ErrorState title="Not Found" />;

  return (
    <div>
      <PageHeader title={`${schema.type} Schema`}>
        <Button variant="outline" asChild><Link href="/schema"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card><CardHeader><CardTitle>JSON-LD</CardTitle></CardHeader><CardContent><JsonViewer data={schema.jsonLd} /></CardContent></Card>
        </div>
        <div className="space-y-4">
          <Card><CardContent className="pt-6 space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Type</span><Badge variant="secondary">{schema.type}</Badge></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Status</span>{schema.isValid ? <span className="flex items-center gap-1 text-green-600"><CheckCircle className="h-4 w-4" /> Valid</span> : <span className="flex items-center gap-1 text-red-600"><XCircle className="h-4 w-4" /> Invalid</span>}</div>
            <div className="flex justify-between"><span className="text-muted-foreground">Created</span><span>{formatDateTime(schema.createdAt)}</span></div>
          </CardContent></Card>
        </div>
      </div>
    </div>
  );
}
