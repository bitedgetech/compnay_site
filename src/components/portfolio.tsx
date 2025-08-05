import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Visionary View SEO",
    description: "An AI-powered SEO tool that provides deep insights into web traffic, keyword performance, and competitor analysis.",
    image: "https://images.unsplash.com/photo-1547263839-94846dc94c65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxOXx8VmlzaW9uYXJ5JTIwVmlldyUyMFNFT3xlbnwwfHx8fDE3NTQzMzc4Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    hint: "analytics dashboard",
    tags: ["AI", "SaaS", "SEO"],
    link: "#",
  },
  {
    title: "MediScan AI",
    description: "A medical imaging analysis tool that assists radiologists in detecting anomalies with high accuracy using deep learning.",
    image: "https://images.unsplash.com/photo-1582586730050-7f2ab868926c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxob3NwaXRhbCUyMGJ1aWxkaW5nfGVufDB8fHx8MTc1NDMzODAxMHww&ixlib=rb-4.1.0&q=80&w=1080",
    hint: "medical interface",
    tags: ["AI", "Healthcare", "Web App"],
    link: "#",
  },
  {
    title: "DevFlow Pro",
    description: "A custom software solution for project management, streamlining development workflows for tech teams.",
    image: "https://images.unsplash.com/photo-1526925539332-aa3b66e35444?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxEZXZGbG93fGVufDB8fHx8MTc1NDMzNzkzNnww&ixlib=rb-4.1.0&q=80&w=1080",
    hint: "project management",
    tags: ["Software", "Productivity"],
    link: "#",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="w-full bg-muted/20 py-12 md:py-24 lg:py-32 perspective-1000">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary">Our Portfolio</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Featured Projects</h2>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A glimpse into the innovative solutions we've built for our clients.
            </p>
          </div>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.title} className="transform-gpu overflow-hidden border-border/60 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20 hover:rotate-x-1 hover:rotate-y-1">
              <Image
                src={project.image}
                alt={project.title}
                width={600}
                height={400}
                className="h-auto w-full object-cover"
                data-ai-hint={project.hint}
              />
              <CardContent className="p-6">
                <div className="mb-2 flex gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                  ))}
                </div>
                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="mt-2 text-foreground/70">{project.description}</p>
                <Button asChild variant="link" className="mt-4 px-0">
                  <Link href={project.link}>View Project <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
