"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { JsonViewer } from "@/components/shared/json-viewer";
import { Plus, Code2, Eye, CheckCircle } from "lucide-react";
import { formatRelativeTime } from "@/lib/format";
import type { SchemaDocument } from "@/lib/types/schema";
import { queryKeys } from "@/lib/query-keys";

export default function SchemaPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.schema.lists(),
    queryFn: () => fetch("/api/schema").then(r => r.json()),
  });

  if (isLoading) return <PageSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div>
      <PageHeader title="Schema Generator" description="Generate and manage Schema.org JSON-LD markup.">
        <Button asChild><Link href="/schema/new"><Plus className="h-4 w-4 mr-1" /> New Schema</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(data?.data || []).map((schema: SchemaDocument) => (
          <Card key={schema.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="secondary">{schema.type}</Badge>
                {schema.isValid ? <CheckCircle className="h-4 w-4 text-green-500" /> : <span className="text-xs text-red-500">Invalid</span>}
              </div>
              <span className="text-xs text-muted-foreground">{formatRelativeTime(schema.createdAt)}</span>
            </CardHeader>
            <CardContent>
              <JsonViewer data={schema.jsonLd} />
              <Button variant="outline" size="sm" className="w-full mt-3" asChild>
                <Link href={`/schema/${schema.id}`}><Eye className="h-4 w-4 mr-1" /> View</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
