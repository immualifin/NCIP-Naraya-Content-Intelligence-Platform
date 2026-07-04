"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Zap, Loader2, FileText, CheckCircle } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

const STEPS = ["Configure", "Generating", "Complete"];

export default function NewArticlePage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    topicId: "topic-1",
    outlineId: "outline-1",
    targetLength: 1500,
    includeFaq: true,
    includeTables: true,
    tone: "professional",
  });
  const [progress, setProgress] = useState(0);
  const [generatedId, setGeneratedId] = useState("");

  const handleGenerate = async () => {
    setStep(1);
    const interval = setInterval(() => setProgress(p => Math.min(p + 10, 90)), 300);

    try {
      await new Promise(r => setTimeout(r, 3000));
      clearInterval(interval);
      setProgress(100);

      const response = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "Generated Article Title",
          content: `# Generated Article\n\nThis is a simulated AI-generated article content.\n\n## Section 1\n\nContent for section 1...\n\n## Section 2\n\nContent for section 2...\n\n## FAQ\n\n**Q: First question?**\n\nA: Answer here.`,
          slug: "generated-article",
          meta: { title: "", description: "", slug: "" },
          faq: [{ question: "First question?", answer: "Answer here." }],
          topicId: form.topicId,
          outlineId: form.outlineId,
          keywords: [],
          wordCount: 1500,
          readingTime: 12,
        }),
      }).then(r => r.json());

      setGeneratedId(response.data.id);
      setStep(2);
      toast.success("Article generated successfully!");
    } catch {
      toast.error("Generation failed");
      setStep(0);
    }
  };

  return (
    <div>
      <PageHeader title="Generate Article" description="AI-powered article generation wizard.">
        <Button variant="outline" asChild><Link href="/articles"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
      </PageHeader>

      <div className="flex items-center gap-4 mb-8">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${i <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{i + 1}</div>
            <span className={`text-sm ${i <= step ? "font-medium" : "text-muted-foreground"}`}>{s}</span>
            {i < STEPS.length - 1 && <div className="w-12 h-0.5 bg-border mx-2" />}
          </div>
        ))}
      </div>

      {step === 0 && (
        <Card>
          <CardHeader><CardTitle>Configuration</CardTitle></CardHeader>
          <CardContent className="space-y-4 max-w-xl">
            <div className="space-y-2"><Label>Topic</Label><Select value={form.topicId} onValueChange={(v) => setForm({...form, topicId: v || ""})}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{["topic-1","topic-2","topic-3","topic-9"].map(t => <SelectItem key={t} value={t}>{t === "topic-1" ? "Keamanan Jaringan Enterprise" : t === "topic-2" ? "Migrasi Cloud Enterprise" : t === "topic-3" ? "Transformasi Digital" : "Managed IT Services"}</SelectItem>)}</SelectContent></Select></div>
            <div className="space-y-2"><Label>Outline</Label><Select value={form.outlineId} onValueChange={(v) => setForm({...form, outlineId: v || ""})}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{["outline-1","outline-2","outline-7"].map(o => <SelectItem key={o} value={o}>{o === "outline-1" ? "Keamanan Jaringan" : o === "outline-2" ? "Migrasi Cloud" : "Managed IT Services"}</SelectItem>)}</SelectContent></Select></div>
            <div className="space-y-2"><Label>Target Word Count: {form.targetLength}</Label><Input type="range" min={500} max={3000} step={100} value={form.targetLength} onChange={e => setForm({...form, targetLength: parseInt(e.target.value)})} /></div>
            <div className="flex items-center justify-between"><Label>Include FAQ</Label><Switch checked={form.includeFaq} onCheckedChange={v => setForm({...form, includeFaq: v})} /></div>
            <div className="flex items-center justify-between"><Label>Include Tables</Label><Switch checked={form.includeTables} onCheckedChange={v => setForm({...form, includeTables: v})} /></div>
            <Button onClick={handleGenerate} size="lg" className="mt-4"><Zap className="h-4 w-4 mr-2" /> Generate Article</Button>
          </CardContent>
        </Card>
      )}

      {step === 1 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Generating Article...</h3>
            <p className="text-muted-foreground mb-6">AI is crafting your article with GEO optimization</p>
            <Progress value={progress} className="max-w-md mx-auto" />
            <p className="text-xs text-muted-foreground mt-2">{progress}%</p>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardContent className="py-12 text-center">
            <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Article Generated!</h3>
            <p className="text-muted-foreground mb-6">Your article is ready for review and optimization.</p>
            <div className="flex gap-2 justify-center">
              <Button asChild><Link href={`/articles/${generatedId}`}>View Article</Link></Button>
              <Button variant="outline" asChild><Link href={`/articles/${generatedId}/edit`}>Edit Article</Link></Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
