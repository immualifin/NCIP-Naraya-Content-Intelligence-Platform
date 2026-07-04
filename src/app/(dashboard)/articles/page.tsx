"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { FilterBar } from "@/components/shared/filter-bar";
import { ErrorState } from "@/components/shared/error-state";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, FileText, Eye, Edit, MoreHorizontal, Star, TrendingUp } from "lucide-react";
import { formatRelativeTime, formatReadingTime } from "@/lib/format";
import { ARTICLE_STATUS_LABELS, ARTICLE_STATUS_COLORS } from "@/lib/constants";
import type { Article } from "@/lib/types/article";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { queryKeys } from "@/lib/query-keys";
import { EmptyState } from "@/components/shared/empty-state";

export default function ArticlesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.articles.list({ search, status: statusFilter }),
    queryFn: () => fetch(`/api/articles?search=${search}&status=${statusFilter}`).then((r) => r.json()),
  });

  return (
    <div>
      <PageHeader title="Articles" description="Kelola semua artikel AI-generated.">
        <Button asChild><Link href="/articles/new"><Plus className="h-4 w-4 mr-1" /> Generate Article</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[ {label: "Total", value: 8, color: ""}, {label: "Published", value: 3, color: "text-green-600"}, {label: "In Review", value: 2, color: "text-yellow-600"}, {label: "Drafts", value: 3, color: "text-gray-600"} ].map(s => (
          <Card key={s.label}><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">{s.label}</CardTitle></CardHeader><CardContent><p className={`text-2xl font-bold ${s.color}`}>{s.value}</p></CardContent></Card>
        ))}
      </div>

      <FilterBar searchPlaceholder="Search articles..." searchValue={search} onSearchChange={setSearch}>
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v || "")}>
          <SelectTrigger className="w-[150px]"><SelectValue placeholder="All Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Status</SelectItem>
            {Object.entries(ARTICLE_STATUS_LABELS).map(([k, v]) => (
              <SelectItem key={k} value={k}>{v}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FilterBar>

      {isLoading && <PageSkeleton />}
      {isError && <ErrorState onRetry={() => refetch()} />}
      {!isLoading && !isError && data?.data && (
        <div className="rounded-md border">
          <table className="w-full">
            <thead><tr className="border-b bg-muted/50"><th className="text-left px-4 py-3 text-sm font-medium">Title</th><th className="text-left px-4 py-3 text-sm font-medium">Status</th><th className="text-center px-4 py-3 text-sm font-medium">GEO</th><th className="text-center px-4 py-3 text-sm font-medium">SEO</th><th className="text-center px-4 py-3 text-sm font-medium">Words</th><th className="text-left px-4 py-3 text-sm font-medium">Updated</th><th className="w-[80px] px-4 py-3"></th></tr></thead>
            <tbody>
              {data.data.map((article: Article) => (
                <tr key={article.id} className="border-b hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <Link href={`/articles/${article.id}`} className="font-medium text-sm hover:text-primary line-clamp-1">{article.title}</Link>
                  </td>
                  <td className="px-4 py-3"><Badge className={ARTICLE_STATUS_COLORS[article.status]} variant="secondary">{ARTICLE_STATUS_LABELS[article.status]}</Badge></td>
                  <td className="px-4 py-3 text-center"><span className={`text-sm font-bold ${article.geoScore >= 90 ? "text-green-600" : article.geoScore >= 70 ? "text-blue-600" : "text-yellow-600"}`}>{article.geoScore}</span></td>
                  <td className="px-4 py-3 text-center"><span className="text-sm text-muted-foreground">{article.seoScore || "-"}</span></td>
                  <td className="px-4 py-3 text-center text-sm text-muted-foreground">{article.wordCount}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{formatRelativeTime(article.updatedAt)}</td>
                  <td className="px-4 py-3">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="h-8 w-8" asChild><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild><Link href={`/articles/${article.id}`}><Eye className="h-4 w-4 mr-2" /> View</Link></DropdownMenuItem>
                        <DropdownMenuItem asChild><Link href={`/articles/${article.id}/edit`}><Edit className="h-4 w-4 mr-2" /> Edit</Link></DropdownMenuItem>
                        <DropdownMenuItem asChild><Link href={`/articles/${article.id}/geo`}><TrendingUp className="h-4 w-4 mr-2" /> GEO Optimize</Link></DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
