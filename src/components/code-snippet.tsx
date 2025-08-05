"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface CodeSnippetProps {
  codeSnippets: {
    language: string;
    code: string;
  }[];
}

export default function CodeSnippet({ codeSnippets }: CodeSnippetProps) {
  const [hasCopied, setHasCopied] = useState(false);
  const { toast } = useToast();
  const [currentCode, setCurrentCode] = useState(codeSnippets[0].code);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(currentCode).then(() => {
      setHasCopied(true);
      toast({ title: "Copied to clipboard!" });
      setTimeout(() => {
        setHasCopied(false);
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
      toast({ title: "Failed to copy", variant: "destructive" });
    });
  };

  return (
    <div className="relative rounded-lg bg-muted/50 font-mono text-sm">
      <Tabs defaultValue={codeSnippets[0].language} onValueChange={(value) => {
        const snippet = codeSnippets.find(s => s.language === value);
        if (snippet) setCurrentCode(snippet.code);
      }}>
        <div className="flex items-center justify-between p-2 pr-12">
            <TabsList>
                {codeSnippets.map(snippet => (
                    <TabsTrigger key={snippet.language} value={snippet.language}>{snippet.language}</TabsTrigger>
                ))}
            </TabsList>
        </div>
        <Button
            size="icon"
            variant="ghost"
            className="absolute right-2 top-2 h-8 w-8"
            onClick={copyToClipboard}
        >
            {hasCopied ? (
            <Check className="h-4 w-4 text-green-500" />
            ) : (
            <Copy className="h-4 w-4" />
            )}
            <span className="sr-only">Copy</span>
        </Button>
        {codeSnippets.map(snippet => (
            <TabsContent key={snippet.language} value={snippet.language} className="p-4 pt-0">
                <pre>
                    <code>{snippet.code}</code>
                </pre>
            </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
