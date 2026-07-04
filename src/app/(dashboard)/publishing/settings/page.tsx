"use client";

import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Globe, Database, FileCode, FileText, CheckCircle, XCircle } from "lucide-react";

const PLATFORMS = [
  { id: "wordpress", name: "WordPress", icon: Globe, url: "https://naraya.co.id", connected: true },
  { id: "laravel", name: "Laravel CMS", icon: Database, url: "https://cms.naraya.co.id", connected: true },
  { id: "markdown", name: "Markdown Export", icon: FileCode, url: "/exports/markdown", connected: true },
  { id: "html", name: "HTML Export", icon: FileText, url: "/exports/html", connected: true },
];

export default function PublishingSettingsPage() {
  return (
    <div>
      <PageHeader title="Platform Settings" description="Konfigurasi platform publishing.">
        <Button variant="outline" asChild><Link href="/publishing"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
        {PLATFORMS.map(p => (
          <Card key={p.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <p.icon className="h-5 w-5 text-primary" />
                  <div><CardTitle className="text-base">{p.name}</CardTitle><CardDescription className="text-xs">{p.url}</CardDescription></div>
                </div>
                {p.connected ? <Badge className="bg-green-100 text-green-700"><CheckCircle className="h-3 w-3 mr-1" /> Connected</Badge> : <Badge variant="secondary"><XCircle className="h-3 w-3 mr-1" /> Disconnected</Badge>}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1"><Label className="text-xs">API Key</Label><Input type="password" value="••••••••••••" readOnly /></div>
              <div className="space-y-1"><Label className="text-xs">URL</Label><Input value={p.url} readOnly /></div>
              <Button variant="outline" size="sm" disabled={!p.connected}>{p.connected ? "Test Connection" : "Connect"}</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
