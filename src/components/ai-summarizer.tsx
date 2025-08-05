"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Wand2 } from "lucide-react";
import { Label } from "@/components/ui/label";
import type { summarizeSolutions } from "@/ai/flows/summarize-solutions";

interface AiSummarizerProps {
    summarizeSolutions: typeof summarizeSolutions;
}

export default function AiSummarizer({ summarizeSolutions }: AiSummarizerProps) {
  const [data, setData] = useState("");
  const [summary, setSummary] = useState("");
  const [isLoading, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!data.trim()) {
      toast({
        title: "Input required",
        description: "Please enter some data to summarize.",
        variant: "destructive",
      });
      return;
    }
    setSummary("");
    startTransition(async () => {
      try {
        const result = await summarizeSolutions({ data });
        setSummary(result.summary);
      } catch (error) {
        console.error(error);
        toast({
          title: "An error occurred",
          description: "Failed to generate summary. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  return (
    <section id="ai-tool" className="w-full bg-background py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-3xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary">AI Tool</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">AI Content Summarizer</h2>
                <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Paste in any data about medical or SEO solutions, and our AI will provide a concise, easy-to-read summary.
                </p>
            </div>
        </div>
        <Card className="mt-12 w-full border-border/60">
            <form onSubmit={handleSubmit}>
                <CardHeader>
                    <CardTitle>Summarize Your Data</CardTitle>
                    <CardDescription>Enter text below and let our AI do the work.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid w-full gap-1.5">
                        <Label htmlFor="data">Your Data</Label>
                        <Textarea
                            id="data"
                            placeholder="Paste your medical or SEO solution data here..."
                            value={data}
                            onChange={(e) => setData(e.target.value)}
                            rows={8}
                            disabled={isLoading}
                        />
                    </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                    <Button type="submit" disabled={isLoading || !data.trim()}>
                        {isLoading ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Wand2 className="mr-2 h-4 w-4" />
                        )}
                        {isLoading ? "Summarizing..." : "Summarize"}
                    </Button>
                </CardFooter>
            </form>
            {(isLoading || summary) && (
              <CardContent>
                <Card className="bg-background">
                  <CardHeader>
                    <CardTitle>Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {isLoading ? (
                      <div className="space-y-2">
                        <div className="h-4 w-full animate-pulse rounded-md bg-muted"></div>
                        <div className="h-4 w-full animate-pulse rounded-md bg-muted"></div>
                        <div className="h-4 w-3/4 animate-pulse rounded-md bg-muted"></div>
                      </div>
                    ) : (
                      <p className="whitespace-pre-wrap text-foreground/90">{summary}</p>
                    )}
                  </CardContent>
                </Card>
              </CardContent>
            )}
        </Card>
      </div>
    </section>
  );
}
