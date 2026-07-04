"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { FilterBar } from "@/components/shared/filter-bar";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { PageSkeleton } from "@/components/shared/loading-skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, BookOpen, Edit, Trash2, MoreHorizontal, Eye } from "lucide-react";
import { formatRelativeTime } from "@/lib/format";
import { KB_TYPE_LABELS } from "@/lib/types/knowledge-base";
import type { KnowledgeBaseEntry } from "@/lib/types/knowledge-base";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { queryKeys } from "@/lib/query-keys";

export default function KnowledgeBasePage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.knowledgeBase.list({ search, type: typeFilter }),
    queryFn: () => fetch(`/api/knowledge-base?search=${search}&type=${typeFilter}`).then((r) => r.json()),
  });

  return (
    <div>
      <PageHeader title="Knowledge Base" description="Sumber kebenaran seluruh AI. Kelola data perusahaan, layanan, dan informasi penting.">
        <Button asChild>
          <Link href="/knowledge-base/new">
            <Plus className="h-4 w-4 mr-1" />
            Add Entry
          </Link>
        </Button>
      </PageHeader>

      <FilterBar searchPlaceholder="Search entries..." searchValue={search} onSearchChange={setSearch}>
        <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v || "")}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Types</SelectItem>
            {Object.entries(KB_TYPE_LABELS).map(([key, label]) => (
              <SelectItem key={key} value={key}>{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FilterBar>

      {isLoading && <PageSkeleton />}
      {isError && <ErrorState onRetry={() => refetch()} />}
      {!isLoading && !isError && (!data?.data || data.data.length === 0) && (
        <EmptyState
          icon={<BookOpen className="h-8 w-8 text-muted-foreground" />}
          title="No entries found"
          description="Start building your knowledge base by adding company information."
          action={{ label: "Add Entry", href: "/knowledge-base/new" }}
        />
      )}
      {!isLoading && !isError && data?.data && data.data.length > 0 && (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Updated</TableHead>
                <TableHead className="w-[80px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.data.map((entry: KnowledgeBaseEntry) => (
                <TableRow key={entry.id}>
                  <TableCell>
                    <Link href={`/knowledge-base/${entry.id}`} className="font-medium hover:text-primary">
                      {entry.title}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{KB_TYPE_LABELS[entry.type] || entry.type}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">v{entry.version}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {formatRelativeTime(entry.updatedAt)}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/knowledge-base/${entry.id}`}>
                            <Eye className="h-4 w-4 mr-2" /> View
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/knowledge-base/${entry.id}/edit`}>
                            <Edit className="h-4 w-4 mr-2" /> Edit
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="h-4 w-4 mr-2" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
