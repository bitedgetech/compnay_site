
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Landmark, Stethoscope, ShoppingCart, Factory, BookOpen, Handshake, ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";

type Industry = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const industries: Industry[] = [
  {
    icon: Landmark,
    title: "FinTech",
    description: "Secure and scalable financial applications.",
  },
  {
    icon: Stethoscope,
    title: "Healthcare",
    description: "HIPAA-compliant software and data solutions.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    description: "High-traffic, conversion-optimized retail platforms.",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description: "Process automation and supply chain optimization.",
  },
  {
    icon: BookOpen,
    title: "Education",
    description: "Engaging e-learning platforms and tools.",
  },
  {
    icon: Handshake,
    title: "Non-profit",
    description: "Technology to amplify social impact and outreach.",
  },
];

export default function Industries() {
  return (
    <section id="industries" className="w-full bg-background py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary">Industries We Serve</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Industries We Serve</h2>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Applying our technical expertise to solve challenges across diverse sectors.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <Card key={industry.title} className="flex flex-col text-center border-border/60 hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-col items-center">
                    <div className="mb-4 rounded-full bg-primary/10 p-4">
                        <industry.icon className="h-10 w-10 text-primary" />
                    </div>
                    <CardTitle>{industry.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                    <p className="text-foreground/70">{industry.description}</p>
                </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-16 flex justify-center">
            <Button asChild size="lg">
                <Link href="#portfolio">View Projects <ArrowRight className="ml-2" /></Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
