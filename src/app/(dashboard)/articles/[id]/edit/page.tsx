"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@/components/shared/page-header";
import { DetailSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MarkdownRenderer } from "@/components/shared/markdown-renderer";
import { ArrowLeft, Save, Eye, Edit } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { queryKeys } from "@/lib/query-keys";

export default function EditArticlePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.articles.detail(id),
    queryFn: () => fetch(`/api/articles/${id}`).then((r) => r.json()),
    enabled: !!id,
  });

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (data?.data) {
      setTitle(data.data.title);
      setContent(data.data.content);
    }
  }, [data]);

  if (isLoading) return <DetailSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch(`/api/articles/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      toast.success("Article saved");
      router.push(`/articles/${id}`);
    } catch {
      toast.error("Failed to save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <PageHeader title="Edit Article">
        <div className="flex gap-2">
          <Button variant="outline" asChild><Link href={`/articles/${id}`}><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
          <Button onClick={handleSave} disabled={saving}><Save className="h-4 w-4 mr-1" /> {saving ? "Saving..." : "Save"}</Button>
        </div>
      </PageHeader>

      <div className="space-y-4 mb-4">
        <Label htmlFor="title">Title</Label>
        <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>

      <Tabs defaultValue="edit">
        <TabsList className="mb-4"><TabsTrigger value="edit"><Edit className="h-4 w-4 mr-1" /> Editor</TabsTrigger><TabsTrigger value="preview"><Eye className="h-4 w-4 mr-1" /> Preview</TabsTrigger></TabsList>
        <TabsContent value="edit">
          <Card>
            <CardHeader><CardTitle className="text-sm text-muted-foreground">Content (Markdown)</CardTitle></CardHeader>
            <CardContent><Textarea value={content} onChange={(e) => setContent(e.target.value)} rows={30} className="font-mono text-sm" /></CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="preview">
          <Card><CardContent className="pt-6"><MarkdownRenderer content={content} /></CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
