"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ImageIcon, Loader2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function NewImagePage() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("featured");
  const [generating, setGenerating] = useState(false);
  const [preview, setPreview] = useState("");

  const handleGenerate = async () => {
    setGenerating(true);
    await new Promise(r => setTimeout(r, 2000));
    setPreview(`https://picsum.photos/seed/${Date.now()}/800/400`);
    setGenerating(false);
    toast.success("Image generated!");
  };

  return (
    <div>
      <PageHeader title="Generate Image">
        <Button variant="outline" asChild><Link href="/images"><ArrowLeft className="h-4 w-4 mr-1" /> Back</Link></Button>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-2"><Label>Style</Label><Select value={style} onValueChange={(v) => setStyle(v || "")}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="featured">Featured Image</SelectItem><SelectItem value="infographic">Infographic</SelectItem><SelectItem value="illustration">Illustration</SelectItem><SelectItem value="thumbnail">Thumbnail</SelectItem></SelectContent></Select></div>
            <div className="space-y-2"><Label>Image Prompt</Label><Textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Describe the image you want to generate..." rows={5} /></div>
            <Button onClick={handleGenerate} disabled={generating || !prompt}>
              {generating ? <><Loader2 className="h-4 w-4 mr-1 animate-spin" /> Generating...</> : <><ImageIcon className="h-4 w-4 mr-1" /> Generate</>}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
              {preview ? <img src={preview} alt="Generated" className="w-full h-full object-cover rounded-lg" /> : <div className="text-center text-muted-foreground"><ImageIcon className="h-12 w-12 mx-auto mb-2" /><p>Generated image will appear here</p></div>}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
