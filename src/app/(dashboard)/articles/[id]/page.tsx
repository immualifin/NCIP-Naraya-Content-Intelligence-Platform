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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScoreGauge } from "@/components/shared/score-gauge";
import { MarkdownRenderer } from "@/components/shared/markdown-renderer";
import { ARTICLE_STATUS_LABELS, ARTICLE_STATUS_COLORS } from "@/lib/constants";
import { formatDateTime, formatReadingTime } from "@/lib/format";
import type { Article } from "@/lib/types/article";
import { ArrowLeft, Edit, TrendingUp, ShieldCheck, SearchCheck, Link2, Code2, ImageIcon, Send } from "lucide-react";
import { queryKeys } from "@/lib/query-keys";

export default function ArticleDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.articles.detail(id),
    queryFn: () => fetch(`/api/articles/${id}`).then((r) => r.json()),
    enabled: !!id,
  });

  if (isLoading) return <DetailSkeleton />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const article: Article = data?.data;
  if (!article) return <ErrorState title="Not Found" message="Article not found." />;

  return (
    <div>
      <PageHeader title={article.title} description={`${article.wordCount} words • ${formatReadingTime(article.readingTime)}`}>
        <div className="flex gap-2">
          <Button variant="outline" asChild><Link href="/articles"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
          <Button asChild><Link href={`/articles/${article.id}/edit`}><Edit className="h-4 w-4 mr-1" /> Edit</Link></Button>
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card><CardContent className="p-4 flex items-center gap-3"><ScoreGauge score={article.geoScore} size="sm" /><div><p className="text-xs text-muted-foreground">GEO Score</p><p className="font-bold">{article.geoScore}</p></div></CardContent></Card>
        <Card><CardContent className="p-4 flex items-center gap-3"><ScoreGauge score={article.seoScore || 0} size="sm" /><div><p className="text-xs text-muted-foreground">SEO Score</p><p className="font-bold">{article.seoScore || "-"}</p></div></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Status</p><Badge className={ARTICLE_STATUS_COLORS[article.status]} variant="secondary">{ARTICLE_STATUS_LABELS[article.status]}</Badge></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Internal Links</p><p className="font-bold">{article.internalLinks}</p></CardContent></Card>
      </div>

      <Tabs defaultValue="content">
        <TabsList className="mb-4">
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="geo">GEO</TabsTrigger>
          <TabsTrigger value="fact-check">Fact Check</TabsTrigger>
          <TabsTrigger value="seo">SEO</TabsTrigger>
          <TabsTrigger value="links">Links</TabsTrigger>
          <TabsTrigger value="schema">Schema</TabsTrigger>
          <TabsTrigger value="images">Images</TabsTrigger>
        </TabsList>
        <TabsContent value="content">
          <Card><CardContent className="pt-6"><MarkdownRenderer content={article.content} /></CardContent></Card>
        </TabsContent>
        <TabsContent value="geo">
          <Card><CardContent className="p-6 text-center">
            <TrendingUp className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">GEO Score: <span className="font-bold text-foreground">{article.geoScore}</span></p>
            <Button asChild><Link href={`/articles/${article.id}/geo`}>View GEO Analysis</Link></Button>
          </CardContent></Card>
        </TabsContent>
        <TabsContent value="fact-check">
          <Card><CardContent className="p-6 text-center">
            <ShieldCheck className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">Fact check results for this article</p>
            <Button asChild variant="outline"><Link href={`/articles/${article.id}/fact-check`}>View Fact Check</Link></Button>
          </CardContent></Card>
        </TabsContent>
        <TabsContent value="seo">
          <Card><CardContent className="p-6 text-center">
            <SearchCheck className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">SEO Score: <span className="font-bold text-foreground">{article.seoScore || "-"}</span></p>
            <Button asChild variant="outline"><Link href={`/articles/${article.id}/seo`}>View SEO Details</Link></Button>
          </CardContent></Card>
        </TabsContent>
        <TabsContent value="links">
          <Card><CardContent className="p-6 text-center">
            <Link2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-2">{article.internalLinks} internal links</p>
            <Button asChild variant="outline"><Link href={`/articles/${article.id}/links`}>View Links</Link></Button>
          </CardContent></Card>
        </TabsContent>
        <TabsContent value="schema">
          <Card><CardContent className="p-6 text-center">
            <Code2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-2">{article.schema ? "Schema available" : "No schema generated yet"}</p>
            <Button asChild variant="outline"><Link href={`/articles/${article.id}/schema`}>Manage Schema</Link></Button>
          </CardContent></Card>
        </TabsContent>
        <TabsContent value="images">
          <Card><CardContent className="p-6 text-center">
            <ImageIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">Generated images for this article</p>
            <Button asChild variant="outline"><Link href={`/articles/${article.id}/images`}>View Images</Link></Button>
          </CardContent></Card>
        </TabsContent>
      </Tabs>

      {article.faq && article.faq.length > 0 && (
        <Card className="mt-6">
          <CardHeader><CardTitle className="text-lg">FAQ</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {article.faq.map((item, i) => (
              <div key={i}>
                <p className="font-semibold text-sm">Q: {item.question}</p>
                <p className="text-muted-foreground text-sm mt-1">A: {item.answer}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Card className="mt-6">
        <CardHeader><CardTitle className="text-lg">Metadata</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div><span className="text-muted-foreground">Slug:</span> <span className="font-mono text-xs">{article.slug}</span></div>
          <div><span className="text-muted-foreground">Created:</span> <span>{formatDateTime(article.createdAt)}</span></div>
          <div><span className="text-muted-foreground">Published:</span> <span>{article.publishedAt ? formatDateTime(article.publishedAt) : "-"}</span></div>
          <div><span className="text-muted-foreground">Keywords:</span> <span>{article.keywords.join(", ")}</span></div>
          <div><span className="text-muted-foreground">Reading Time:</span> <span>{formatReadingTime(article.readingTime)}</span></div>
          <div><span className="text-muted-foreground">Word Count:</span> <span>{article.wordCount}</span></div>
        </CardContent>
      </Card>
    </div>
  );
}
