"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles } from "lucide-react";
import { Label } from "@/components/ui/label";
import type { GenerateTechIdeaOutput } from "@/ai/types/generate-tech-idea";
import type { generateTechIdea } from "@/ai/flows/generate-tech-idea";

interface TechIdeaGeneratorProps {
    generateTechIdea: typeof generateTechIdea;
}

export default function TechIdeaGenerator({ generateTechIdea }: TechIdeaGeneratorProps) {
  const [interest, setInterest] = useState("");
  const [idea, setIdea] = useState<GenerateTechIdeaOutput | null>(null);
  const [isLoading, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!interest.trim()) {
      toast({
        title: "Input required",
        description: "Please enter an area of interest to generate an idea.",
        variant: "destructive",
      });
      return;
    }
    setIdea(null);
    startTransition(async () => {
      try {
        const result = await generateTechIdea({ interest });
        setIdea(result);
      } catch (error) {
        console.error(error);
        toast({
          title: "An error occurred",
          description: "Failed to generate an idea. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  return (
    <section id="tech-idea-generator" className="w-full bg-muted/20 py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-3xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary">AI Innovation</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Tech Idea Generator</h2>
                <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Tell us your area of interest, and our AI will brainstorm a tech startup idea for you.
                </p>
            </div>
        </div>
        <Card className="mt-12 w-full border-border/60">
            <form onSubmit={handleSubmit}>
                <CardHeader>
                    <CardTitle>Generate a Tech Idea</CardTitle>
                    <CardDescription>What field are you passionate about?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid w-full gap-1.5">
                        <Label htmlFor="interest">Area of Interest</Label>
                        <Input
                            id="interest"
                            placeholder="e.g., 'sustainable energy', 'education', 'fintech'"
                            value={interest}
                            onChange={(e) => setInterest(e.target.value)}
                            disabled={isLoading}
                        />
                    </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                    <Button type="submit" disabled={isLoading || !interest.trim()}>
                        {isLoading ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Sparkles className="mr-2 h-4 w-4" />
                        )}
                        {isLoading ? "Generating..." : "Generate Idea"}
                    </Button>
                </CardFooter>
            </form>
            {(isLoading || idea) && (
              <CardContent>
                <Card className="bg-background">
                  <CardHeader>
                    <CardTitle>
                        {isLoading ? "Generating your brilliant idea..." : <>Your Tech Idea: <span className="text-primary">{idea?.ideaTitle}</span></>}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {isLoading ? (
                     <div className="space-y-2">
                       <div className="h-4 w-full animate-pulse rounded-md bg-muted"></div>
                       <div className="h-4 w-full animate-pulse rounded-md bg-muted"></div>
                       <div className="h-4 w-3/4 animate-pulse rounded-md bg-muted"></div>
                       <div className="h-4 w-full animate-pulse rounded-md bg-muted"></div>
                     </div>
                    ) : (
                      <p className="whitespace-pre-wrap text-foreground/90">{idea?.ideaDescription}</p>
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
