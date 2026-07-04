"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function NewTopicPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    keywordId: "kw-1",
    keywordName: "",
    title: "",
    primaryKeyword: "",
    secondaryKeywords: "",
    intent: "informational",
    targetAudience: "",
    cta: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await fetch("/api/topics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          secondaryKeywords: form.secondaryKeywords.split(",").map(s => s.trim()).filter(Boolean),
          slug: form.title.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-"),
          status: "planned",
          readingTime: 10,
        }),
      });
      toast.success("Topic created");
      router.push("/topics");
    } catch {
      toast.error("Failed to create topic");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <PageHeader title="New Topic">
        <Button variant="outline" asChild><Link href="/topics"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
      </PageHeader>

      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
            <div className="space-y-2"><Label>Title</Label><Input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Article title..." required /></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Primary Keyword</Label><Input value={form.primaryKeyword} onChange={e => setForm({...form, primaryKeyword: e.target.value})} placeholder="Main keyword" required /></div>
              <div className="space-y-2"><Label>Intent</Label><Select value={form.intent} onValueChange={(v) => setForm({...form, intent: v || ""})}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="informational">Informational</SelectItem><SelectItem value="commercial">Commercial</SelectItem><SelectItem value="navigational">Navigational</SelectItem><SelectItem value="transactional">Transactional</SelectItem></SelectContent></Select></div>
            </div>
            <div className="space-y-2"><Label>Secondary Keywords (comma separated)</Label><Input value={form.secondaryKeywords} onChange={e => setForm({...form, secondaryKeywords: e.target.value})} placeholder="keyword1, keyword2, ..." /></div>
            <div className="space-y-2"><Label>Target Audience</Label><Input value={form.targetAudience} onChange={e => setForm({...form, targetAudience: e.target.value})} placeholder="e.g. IT Manager, CTO" /></div>
            <div className="space-y-2"><Label>Call to Action</Label><Input value={form.cta} onChange={e => setForm({...form, cta: e.target.value})} placeholder="e.g. Konsultasi Gratis" /></div>
            <Button type="submit" disabled={saving}><Save className="h-4 w-4 mr-1" />{saving ? "Saving..." : "Create Topic"}</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
