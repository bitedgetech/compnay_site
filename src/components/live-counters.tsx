
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, BrainCircuit, Hourglass, Globe } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useCounter } from "@/hooks/use-counter";
import { useInView } from "react-intersection-observer";
import React from "react";
import { cn } from "@/lib/utils";

type CounterStat = {
  icon: LucideIcon;
  title: string;
  value: number;
  suffix?: string;
};

const stats: CounterStat[] = [
  {
    icon: Globe,
    title: "Global Users",
    value: 150000,
    suffix: "+",
  },
  {
    icon: Zap,
    title: "Tools Used",
    value: 78,
  },
  {
    icon: BrainCircuit,
    title: "Problems Solved",
    value: 8400,
  },
  {
    icon: Hourglass,
    title: "Hours Saved",
    value: 32000,
    suffix: "+",
  },
];

const Counter = ({ value, suffix }: { value: number, suffix?: string }) => {
    const count = useCounter(value);
    return (
        <span className="text-4xl font-bold tracking-tighter sm:text-5xl">
            {Math.floor(count).toLocaleString()}
            {suffix}
        </span>
    );
};

export default function LiveCounters() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="live-counters" ref={ref} className="w-full bg-muted/20 py-12 md:py-24 lg:py-32 perspective-1000">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary">Our Global Impact</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Global Impact in Real-Time</h2>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Witness the scale of our solutions as we empower users across the globe.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={stat.title} className={cn("transform-gpu border-border/60 text-center transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20", inView && "animate-pulse")} style={{animationDelay: `${index * 100}ms`}}>
              <CardHeader className="flex flex-col items-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4">
                  <stat.icon className="h-10 w-10 text-primary" />
                </div>
                <CardTitle>{stat.title}</CardTitle>
              </CardHeader>
              <CardContent>
                {inView && <Counter value={stat.value} suffix={stat.suffix} />}
                {!inView && <span className="text-4xl font-bold tracking-tighter sm:text-5xl">0</span>}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
