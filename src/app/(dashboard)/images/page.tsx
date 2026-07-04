"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, ImageIcon } from "lucide-react";
import { formatRelativeTime } from "@/lib/format";
import type { ImageRecord } from "@/lib/types/image";
import { queryKeys } from "@/lib/query-keys";

const styleColors: Record<string, string> = { featured: "bg-blue-100 text-blue-700", infographic: "bg-purple-100 text-purple-700", illustration: "bg-green-100 text-green-700", thumbnail: "bg-orange-100 text-orange-700" };

export default function ImagesPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.images.lists(),
    queryFn: () => fetch("/api/images").then(r => r.json()),
  });

  if (isLoading) return <PageSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div>
      <PageHeader title="Image Generator" description="Generate AI-powered images for articles.">
        <Button asChild><Link href="/images/new"><Plus className="h-4 w-4 mr-1" /> Generate Image</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {(data?.data || []).map((img: ImageRecord) => (
          <Card key={img.id} className="overflow-hidden hover:shadow-md transition-shadow">
            <div className="aspect-video bg-muted flex items-center justify-center">
              <img src={img.imageUrl} alt={img.articleTitle} className="w-full h-full object-cover" loading="lazy" />
            </div>
            <CardContent className="p-3">
              <div className="flex items-center justify-between mb-1">
                <Badge className={styleColors[img.style]} variant="secondary">{img.style}</Badge>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-1 mb-1">{img.articleTitle}</p>
              <p className="text-[10px] text-muted-foreground">{formatRelativeTime(img.createdAt)}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
