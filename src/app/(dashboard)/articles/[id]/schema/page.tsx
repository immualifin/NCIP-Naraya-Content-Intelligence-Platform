"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { DetailSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { JsonViewer } from "@/components/shared/json-viewer";
import { ArrowLeft, Code2 } from "lucide-react";
import type { SchemaDocument } from "@/lib/types/schema";
import { queryKeys } from "@/lib/query-keys";

export default function ArticleSchemaPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.schema.lists(),
    queryFn: () => fetch("/api/schema").then(r => r.json()),
  });

  if (isLoading) return <DetailSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const schemas = (data?.data || []).filter((s: SchemaDocument) => s.articleId === id);

  return (
    <div>
      <PageHeader title="Schema Markup"><Button variant="outline" asChild><Link href={`/articles/${id}`}><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button></PageHeader>
      {schemas.length === 0 ? (
        <Card><CardContent className="p-12 text-center text-muted-foreground"><Code2 className="h-12 w-12 mx-auto mb-4" /><p>No schema generated yet.</p><Button className="mt-4">Generate Schema</Button></CardContent></Card>
      ) : (
        <div className="space-y-4">
          {schemas.map((schema: SchemaDocument) => (
            <Card key={schema.id}><CardHeader><CardTitle className="text-base">{schema.type}</CardTitle></CardHeader><CardContent><JsonViewer data={schema.jsonLd} /></CardContent></Card>
          ))}
        </div>
      )}
    </div>
  );
}
