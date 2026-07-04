"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { DetailSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ImageIcon } from "lucide-react";
import type { ImageRecord } from "@/lib/types/image";
import { queryKeys } from "@/lib/query-keys";

const styleColors: Record<string, string> = { featured: "bg-blue-100 text-blue-700", infographic: "bg-purple-100 text-purple-700", illustration: "bg-green-100 text-green-700", thumbnail: "bg-orange-100 text-orange-700" };

export default function ArticleImagesPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.images.lists(),
    queryFn: () => fetch("/api/images").then(r => r.json()),
  });

  if (isLoading) return <DetailSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const images = (data?.data || []).filter((img: ImageRecord) => img.articleId === id);

  return (
    <div>
      <PageHeader title="Article Images"><Button variant="outline" asChild><Link href={`/articles/${id}`}><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button></PageHeader>
      {images.length === 0 ? (
        <Card><CardContent className="p-12 text-center text-muted-foreground"><ImageIcon className="h-12 w-12 mx-auto mb-4" /><p>No images generated yet.</p><Button className="mt-4">Generate Images</Button></CardContent></Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {images.map((img: ImageRecord) => (
            <Card key={img.id} className="overflow-hidden"><div className="aspect-video bg-muted"><img src={img.imageUrl} alt={img.articleTitle} className="w-full h-full object-cover" /></div><CardContent className="p-3"><div className="flex items-center justify-between mb-2"><Badge className={styleColors[img.style]} variant="secondary">{img.style}</Badge></div><p className="text-xs text-muted-foreground line-clamp-2">{img.prompt}</p></CardContent></Card>
          ))}
        </div>
      )}
    </div>
  );
}
