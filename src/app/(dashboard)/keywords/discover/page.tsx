"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Search, Loader2, TrendingUp } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { formatCompactNumber } from "@/lib/format";

const SOURCES = [
  { id: "google_suggest", label: "Google Suggest", icon: Search },
  { id: "google_trends", label: "Google Trends", icon: TrendingUp },
  { id: "people_also_ask", label: "People Also Ask", icon: Search },
  { id: "search_console", label: "Google Search Console", icon: Search },
  { id: "competitor", label: "Competitor Analysis", icon: Search },
  { id: "reddit", label: "Reddit", icon: Search },
  { id: "news", label: "News", icon: Search },
];

export default function DiscoverKeywordsPage() {
  const [selectedSources, setSelectedSources] = useState<string[]>(["google_suggest", "google_trends"]);
  const [discovering, setDiscovering] = useState(false);
  const [results, setResults] = useState<{keyword: string; volume: number; source: string}[] | null>(null);

  const toggleSource = (id: string) => {
    setSelectedSources(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);
  };

  const handleDiscover = async () => {
    setDiscovering(true);
    await new Promise(r => setTimeout(r, 2500));
    setResults([
      { keyword: "keamanan cloud indonesia", volume: 1200, source: "google_suggest" },
      { keyword: "cyber security audit jakarta", volume: 880, source: "google_trends" },
      { keyword: "apa itu XDR security", volume: 650, source: "people_also_ask" },
      { keyword: "endpoint protection enterprise", volume: 2100, source: "competitor" },
      { keyword: "network monitoring tools 2026", volume: 1500, source: "reddit" },
      { keyword: "regulasi keamanan data terbaru", volume: 980, source: "news" },
      { keyword: "managed SOC indonesia", volume: 720, source: "google_suggest" },
      { keyword: "cloud security posture management", volume: 450, source: "google_trends" },
    ]);
    setDiscovering(false);
    toast.success("Keyword discovery complete!");
  };

  return (
    <div>
      <PageHeader title="Discover Keywords" description="Temukan keyword baru dari berbagai sumber.">
        <Button variant="outline" asChild>
          <Link href="/keywords"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link>
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Sources</CardTitle>
            <CardDescription>Select data sources for keyword discovery.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {SOURCES.map(source => (
              <div key={source.id} className="flex items-center gap-3">
                <Checkbox id={source.id} checked={selectedSources.includes(source.id)} onCheckedChange={() => toggleSource(source.id)} />
                <Label htmlFor={source.id} className="text-sm">{source.label}</Label>
              </div>
            ))}
            <Button className="w-full mt-4" onClick={handleDiscover} disabled={discovering || selectedSources.length === 0}>
              {discovering ? <><Loader2 className="h-4 w-4 mr-1 animate-spin" /> Discovering...</> : <><Search className="h-4 w-4 mr-1" /> Run Discovery</>}
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Results</CardTitle></CardHeader>
          <CardContent>
            {discovering ? (
              <div className="flex flex-col items-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                <p className="text-muted-foreground">Analyzing sources for new keywords...</p>
              </div>
            ) : results ? (
              <div className="rounded-md border">
                <table className="w-full">
                  <thead><tr className="border-b bg-muted/50"><th className="text-left px-4 py-3 text-sm font-medium">Keyword</th><th className="text-right px-4 py-3 text-sm font-medium">Volume</th><th className="text-left px-4 py-3 text-sm font-medium">Source</th></tr></thead>
                  <tbody>
                    {results.map((r, i) => (
                      <tr key={i} className="border-b hover:bg-muted/30">
                        <td className="px-4 py-3 text-sm font-medium">{r.keyword}</td>
                        <td className="px-4 py-3 text-sm text-right">{formatCompactNumber(r.volume)}</td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">{r.source}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="flex flex-col items-center py-12 text-muted-foreground">
                <Search className="h-8 w-8 mb-2" />
                <p>Select sources and run discovery to see results.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
