"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Lightbulb } from "lucide-react";
import { Label } from "@/components/ui/label";
import type { SuggestToolOutput } from "@/ai/types/suggest-tool";
import type { suggestTool } from "@/ai/flows/suggest-tool";

interface ToolSuggesterProps {
    suggestTool: typeof suggestTool;
}

export default function ToolSuggester({ suggestTool }: ToolSuggesterProps) {
  const [problem, setProblem] = useState("");
  const [suggestion, setSuggestion] = useState<SuggestToolOutput | null>(null);
  const [isLoading, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!problem.trim()) {
      toast({
        title: "Input required",
        description: "Please describe your problem to get a suggestion.",
        variant: "destructive",
      });
      return;
    }
    setSuggestion(null);
    startTransition(async () => {
      try {
        const result = await suggestTool({ problemDescription: problem });
        setSuggestion(result);
      } catch (error) {
        console.error(error);
        toast({
          title: "An error occurred",
          description: "Failed to generate suggestion. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  return (
    <section id="tool-suggester" className="w-full bg-muted/20 py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-3xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary">AI Recommender</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Find the Right Tool</h2>
                <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Describe a problem you're facing, and our AI will suggest the best BitEdge tool to solve it.
                </p>
            </div>
        </div>
        <Card className="mt-12 w-full border-border/60">
            <form onSubmit={handleSubmit}>
                <CardHeader>
                    <CardTitle>Describe Your Problem</CardTitle>
                    <CardDescription>What challenge are you trying to overcome?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid w-full gap-1.5">
                        <Label htmlFor="problem">Your Problem</Label>
                        <Textarea
                            id="problem"
                            placeholder="e.g., 'My website traffic is low and I don't know why' or 'I need to analyze medical scans more efficiently.'"
                            value={problem}
                            onChange={(e) => setProblem(e.target.value)}
                            rows={6}
                            disabled={isLoading}
                        />
                    </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                    <Button type="submit" disabled={isLoading || !problem.trim()}>
                        {isLoading ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Lightbulb className="mr-2 h-4 w-4" />
                        )}
                        {isLoading ? "Analyzing..." : "Get Suggestion"}
                    </Button>
                </CardFooter>
            </form>
            {(isLoading || suggestion) && (
              <CardContent>
                <Card className="bg-background">
                  <CardHeader>
                    <CardTitle>
                        {isLoading ? "Analyzing your request..." : <>Our Recommendation: <span className="text-primary">{suggestion?.toolName}</span></>}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {isLoading ? (
                     <div className="space-y-2">
                       <div className="h-4 w-full animate-pulse rounded-md bg-muted"></div>
                       <div className="h-4 w-full animate-pulse rounded-md bg-muted"></div>
                       <div className="h-4 w-3/4 animate-pulse rounded-md bg-muted"></div>
                     </div>
                    ) : (
                      <p className="whitespace-pre-wrap text-foreground/90">{suggestion?.reason}</p>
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
