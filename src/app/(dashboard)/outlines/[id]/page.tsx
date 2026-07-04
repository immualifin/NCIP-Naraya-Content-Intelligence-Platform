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
import { ArrowLeft, Edit, ListTree, FileText, HelpCircle } from "lucide-react";
import type { Outline } from "@/lib/types/outline";
import { queryKeys } from "@/lib/query-keys";

const statusColors: Record<string, string> = { in_use: "bg-green-100 text-green-700", approved: "bg-blue-100 text-blue-700", draft: "bg-gray-100 text-gray-700" };

export default function OutlineDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.outlines.detail(id),
    queryFn: () => fetch(`/api/outlines/${id}`).then(r => r.json()),
    enabled: !!id,
  });

  if (isLoading) return <DetailSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const outline: Outline = data?.data;
  if (!outline) return <ErrorState title="Not Found" />;

  const h2Sections = outline.sections.filter(s => s.level === "h2");
  const h3Sections = outline.sections.filter(s => s.level === "h3");

  return (
    <div>
      <PageHeader title={outline.title}>
        <div className="flex gap-2">
          <Button variant="outline" asChild><Link href="/outlines"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
          <Button variant="outline" asChild><Link href={`/outlines/${outline.id}/edit`}><Edit className="h-4 w-4 mr-1" /> Edit</Link></Button>
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><FileText className="h-4 w-4" /> Introduction</CardTitle></CardHeader>
            <CardContent><p className="text-muted-foreground">{outline.introduction}</p></CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><ListTree className="h-4 w-4" /> Sections</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {outline.sections.map(section => (
                <div key={section.id} className="pl-4 border-l-2 border-primary/30">
                  <h3 className={`font-semibold ${section.level === "h2" ? "text-base" : "text-sm text-muted-foreground pl-4"}`}>{section.title}</h3>
                  <ul className="mt-1 space-y-1 pl-4">
                    {section.keyPoints.map((point, i) => (
                      <li key={i} className="text-sm text-muted-foreground list-disc">{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </CardContent>
          </Card>

          {outline.faq.length > 0 && (
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><HelpCircle className="h-4 w-4" /> FAQ</CardTitle></CardHeader>
              <CardContent>
                <ul className="space-y-2">{outline.faq.map((q, i) => <li key={i} className="text-sm text-muted-foreground">• {q}</li>)}</ul>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><FileText className="h-4 w-4" /> Summary</CardTitle></CardHeader>
            <CardContent><p className="text-muted-foreground">{outline.summary}</p></CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader><CardTitle className="text-base">Info</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Status</span><Badge className={statusColors[outline.status]} variant="secondary">{outline.status.replace("_", " ")}</Badge></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Sections</span><span>{outline.sections.length}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">H2</span><span>{h2Sections.length}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">H3</span><span>{h3Sections.length}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">FAQ Items</span><span>{outline.faq.length}</span></div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
