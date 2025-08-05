
"use client"

import React from "react";
import Autoplay from "embla-carousel-autoplay";

import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Award } from "lucide-react";

const logos = [
    { name: "TechCrunch" },
    { name: "Forbes" },
    { name: "Wired" },
    { name: "Trustpilot" },
    { name: "G2" },
    { name: "Jazz" },
    { name: "HBL" },
    { name: "Engro" },
    { name: "Systems Limited" },
    { name: "Fast Company" },
    { name: "VentureBeat" },
    { name: "The Verge" },
    { name: "Inc." },
];

export default function MediaWall() {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );

  return (
    <section id="media-wall" className="w-full bg-background py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary flex items-center gap-2">
                    <Award className="h-4 w-4" />
                    <span>Featured In</span>
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Trusted by Industry Leaders</h2>
                <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Our work has been recognized by leading publications and companies in the tech industry.
                </p>
            </div>
        </div>
        <Carousel
          plugins={[plugin.current]}
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
          opts={{
            align: "start",
            loop: true,
          }}
          className="mx-auto mt-12 w-full max-w-6xl"
        >
          <CarouselContent>
            {logos.map((logo, index) => (
              <CarouselItem key={index} className="basis-1/3 md:basis-1/4 lg:basis-1/5">
                <div className="p-4">
                  <div className="flex h-[60px] items-center justify-center p-2 opacity-60 transition-all duration-300 hover:opacity-100">
                    <span className="text-lg font-semibold text-foreground/80">{logo.name}</span>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
