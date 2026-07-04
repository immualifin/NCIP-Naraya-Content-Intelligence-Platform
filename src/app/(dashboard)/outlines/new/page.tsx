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
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Zap, Loader2, CheckCircle } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function NewOutlinePage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [topicId, setTopicId] = useState("topic-1");
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<any>(null);

  const handleGenerate = async () => {
    setGenerating(true);
    setStep(1);
    const interval = setInterval(() => setProgress(p => Math.min(p + 15, 90)), 400);
    await new Promise(r => setTimeout(r, 2500));
    clearInterval(interval);
    setProgress(100);
    setResult({
      id: `outline-${Date.now()}`,
      title: "Generated Outline Title",
      introduction: "This is an AI-generated introduction for the article outline.",
      sections: [
        { id: "s1", level: "h2", title: "Section 1: Introduction", keyPoints: ["Key point 1", "Key point 2"] },
        { id: "s2", level: "h2", title: "Section 2: Main Content", keyPoints: ["Key point 3", "Key point 4"] },
        { id: "s3", level: "h3", title: "Subsection 2.1", keyPoints: ["Detail 1"] },
        { id: "s4", level: "h2", title: "Section 3: Conclusion", keyPoints: ["Summary point"] },
      ],
      faq: ["FAQ Question 1?", "FAQ Question 2?"],
      summary: "This article covers...",
    });
    setStep(2);
    toast.success("Outline generated!");
  };

  return (
    <div>
      <PageHeader title="Generate Outline" description="AI-powered outline generation from topic.">
        <Button variant="outline" asChild><Link href="/outlines"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
      </PageHeader>

      {step === 0 && (
        <Card>
          <CardContent className="pt-6 space-y-4 max-w-xl">
            <div className="space-y-2"><Label>Select Topic</Label><Select value={topicId} onValueChange={(v) => setTopicId(v || "")}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{["topic-1","topic-2","topic-3","topic-9"].map(t => <SelectItem key={t} value={t}>{t === "topic-1" ? "Keamanan Jaringan Enterprise" : t === "topic-2" ? "Migrasi Cloud Enterprise" : t === "topic-3" ? "Transformasi Digital" : "Managed IT Services"}</SelectItem>)}</SelectContent></Select></div>
            <Button onClick={handleGenerate} size="lg"><Zap className="h-4 w-4 mr-2" />Generate Outline</Button>
          </CardContent>
        </Card>
      )}

      {step === 1 && (
        <Card><CardContent className="py-12 text-center"><Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" /><h3 className="text-lg font-semibold mb-2">Generating Outline...</h3><Progress value={progress} className="max-w-md mx-auto" /></CardContent></Card>
      )}

      {step === 2 && result && (
        <Card>
          <CardContent className="py-6 space-y-4">
            <div className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-green-500" /><span className="font-semibold">{result.title}</span></div>
            <p className="text-muted-foreground">{result.introduction}</p>
            <div className="space-y-2">{result.sections.map((s: any) => <div key={s.id} className={`pl-4 border-l-2 border-primary/30 ${s.level === "h3" ? "ml-4" : ""}`}><span className="font-medium">{s.title}</span></div>)}</div>
            <div className="flex gap-2">
              <Button onClick={() => router.push("/outlines")}>View All Outlines</Button>
              <Button variant="outline" onClick={() => setStep(0)}>Generate Another</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
