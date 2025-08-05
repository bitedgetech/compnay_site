"use client";

import { useState, useRef, useTransition } from "react";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Music, Loader2 } from "lucide-react";
import type { textToSpeech } from "@/ai/flows/tts";

interface AIAvatarProps {
    textToSpeech: typeof textToSpeech;
}

export default function AIAvatar({ textToSpeech }: AIAvatarProps) {
  const [isLoading, startTransition] = useTransition();
  const { toast } = useToast();
  const greetingAudioRef = useRef<HTMLAudioElement | null>(null);
  const musicAudioRef = useRef<HTMLAudioElement | null>(null);
  const [isAudioLoading, setIsAudioLoading] = useState(false);

  const handlePlayGreeting = () => {
    setIsAudioLoading(true);
    startTransition(async () => {
      try {
        const result = await textToSpeech({ text: "Hello! Welcome to BitEdge Technologies. How can I assist you today?" });
        
        if (result.media && greetingAudioRef.current && musicAudioRef.current) {
          greetingAudioRef.current.src = result.media;
          
          const playGreeting = () => {
            greetingAudioRef.current?.play();
            musicAudioRef.current?.play();
          };
          
          greetingAudioRef.current.oncanplaythrough = playGreeting;

          greetingAudioRef.current.onended = () => {
              musicAudioRef.current?.pause();
              if(musicAudioRef.current) musicAudioRef.current.currentTime = 0;
          };

        } else {
          throw new Error("Audio data not received.");
        }
      } catch (error) {
        console.error(error);
        toast({
          title: "An error occurred",
          description: "Failed to generate audio. Please try again.",
          variant: "destructive",
        });
        setIsAudioLoading(false);
      } finally {
        greetingAudioRef.current?.addEventListener('playing', () => setIsAudioLoading(false));
        greetingAudioRef.current?.addEventListener('error', () => setIsAudioLoading(false));
      }
    });
  };
  
  const isDisabled = isLoading || isAudioLoading;

  return (
    <section id="ai-avatar" className="w-full bg-muted/20 py-12 md:py-16">
        <div className="container mx-auto flex flex-col items-center justify-center gap-4 text-center md:flex-row md:gap-8">
            <Avatar className="h-24 w-24 border-4 border-primary/50">
                <AvatarImage src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxhdmF0YXJ8ZW58MHx8fHwxNzU0MjQ3NTc3fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="AI Avatar" data-ai-hint="robot face" />
                <AvatarFallback>AI</AvatarFallback>
            </Avatar>
            <div className="flex flex-col items-center gap-2 md:items-start">
                <p className="text-lg font-medium text-foreground">AI Voice Assistant</p>
                <Button onClick={handlePlayGreeting} disabled={isDisabled}>
                {isDisabled ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <Music className="mr-2 h-4 w-4" />
                )}
                {isDisabled ? "Generating..." : "Play Greeting"}
                </Button>
            </div>
            <audio ref={greetingAudioRef} className="hidden" />
            <audio ref={musicAudioRef} src="https://storage.googleapis.com/studioprod-52a6c.appspot.com/668ff40f5a7e58a75a74e508/instances/e8787f1e-f3b3-40e1-a083-f3630f9a764d_init.mp3" className="hidden" loop />
        </div>
    </section>
  );
}
