
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HeartPulse, Search, Code, Globe, ArrowRight, CloudCog, BarChart, Palette, ShoppingCart, Blocks, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const services: Service[] = [
  {
    icon: HeartPulse,
    title: "AI Medical Tools",
    description: "Intelligent diagnostic tools and software to assist medical professionals and enhance patient care.",
  },
  {
    icon: Search,
    title: "SEO Tools",
    description: "Boost your online presence with our suite of AI-powered SEO analytics and optimization tools.",
  },
  {
    icon: Code,
    title: "Custom Software",
    description: "Tailored software solutions designed to meet your unique business needs and drive growth.",
  },
  {
    icon: Globe,
    title: "Web & App Solutions",
    description: "Modern, responsive, and scalable web and mobile applications for a seamless user experience.",
  },
  {
    icon: CloudCog,
    title: "Cloud & DevOps",
    description: "Scalable cloud infrastructure, CI/CD pipelines, and automated workflows to accelerate your development.",
  },
  {
    icon: BarChart,
    title: "Data Analytics",
    description: "Transforming raw data into actionable insights with custom dashboards and data visualization.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Crafting intuitive, user-centric, and beautiful interfaces that enhance user engagement and satisfaction.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description: "Building robust, scalable, and secure online stores that drive sales and customer loyalty.",
  },
  {
    icon: Blocks,
    title: "Blockchain Development",
    description: "Decentralized applications, smart contracts, and custom blockchain solutions for enhanced security.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description: "Comprehensive testing services to ensure your software is reliable, secure, and bug-free.",
  }
];

export default function Services() {
  return (
    <section id="services" className="w-full bg-background py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary">Our Services</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">What We Offer</h2>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We provide a wide range of AI-powered services to help your business grow and succeed in the digital age.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-4">
          {services.map((service, index) => (
            <div key={service.title} className="group perspective-1000">
                <div style={{ animationDelay: `${index * 100}ms`}} className="relative h-[300px] w-full transition-transform duration-500 preserve-3d group-hover:rotate-y-180">
                    {/* Front */}
                    <Card className="absolute inset-0 h-full w-full backface-hidden flex flex-col transition-all duration-300">
                        <CardHeader className="flex flex-col items-center text-center">
                            <div className="mb-4 rounded-full bg-primary/10 p-4">
                            <service.icon className="h-10 w-10 text-primary" />
                            </div>
                            <CardTitle>{service.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="text-center text-foreground/70 flex-grow">
                            {service.description}
                        </CardContent>
                    </Card>
                    {/* Back */}
                    <Card className="absolute inset-0 h-full w-full rotate-y-180 backface-hidden">
                        <CardContent className="flex h-full flex-col items-center justify-center text-center">
                           <h3 className="text-xl font-bold">{service.title}</h3>
                           <p className="mt-2 text-sm text-foreground/70">Discover how our {service.title} can help you.</p>
                           <Button asChild className="mt-4">
                               <Link href="#contact">Learn More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                           </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
