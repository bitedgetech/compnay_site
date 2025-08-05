
import { Card, CardContent } from "@/components/ui/card";
import { Cpu, Database, Code, Bot, Type, Wind, Component, Server, Container, Figma, GitBranch, CreditCard, Triangle } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const coreTechnologies: { name: string; icon: LucideIcon }[] = [
  { name: "Next.js", icon: Component },
  { name: "React", icon: Code },
  { name: "Tailwind CSS", icon: Wind },
  { name: "Firebase", icon: Database },
  { name: "Google AI", icon: Bot },
  { name: "TypeScript", icon: Type },
  { name: "Vercel", icon: Triangle },
  { name: "Node.js", icon: Server },
  { name: "Docker", icon: Container },
  { name: "Figma", icon: Figma },
  { name: "Git", icon: GitBranch },
  { name: "Stripe", icon: CreditCard },
];

export default function Ecosystem() {
  return (
    <section id="ecosystem" className="w-full bg-muted/20 py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary flex items-center gap-2">
                <Cpu className="h-4 w-4" />
                <span>Our Ecosystem</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Technology Stack</h2>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We build with the best to deliver outstanding results. Explore the technologies, partners, and industries that form the BitEdge universe.
            </p>
          </div>
        </div>

        <div className="mt-12">
            <h3 className="text-2xl font-bold text-center">Core Technologies</h3>
            <p className="text-center text-foreground/70 mt-2">The tools and frameworks we trust to build robust and scalable solutions.</p>
            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {coreTechnologies.map(tech => (
                    <Card key={tech.name} className="flex flex-col items-center justify-center p-6 border-border/60 hover:shadow-lg transition-shadow">
                        <CardContent className="p-0">
                            <tech.icon className="h-16 w-16 text-primary" />
                        </CardContent>
                        <p className="mt-4 font-semibold">{tech.name}</p>
                    </Card>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
}
