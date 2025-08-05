"use client";

import React from "react";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    quote: "BitEdge Technologies delivered a game-changing SEO tool for us. Our traffic has increased by 150% in just three months!",
    name: "Jane Doe",
    title: "CEO, Marketing Pro",
    avatar: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMnx8dGVjaHxlbnwwfHx8fDE3NTQzMzgxMDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    hint: "woman portrait"
  },
  {
    quote: "BitEdge's custom software has completely revolutionized our supply chain management. The efficiency gains are remarkable, and their team provided exceptional support throughout the process.",
    name: "Fatima Ahmed",
    title: "Director, National Foods",
    avatar: "https://placehold.co/100x100.png",
    hint: "professional woman"
  },
  {
    quote: "The web solutions provided by BitEdge are top-notch. Our customer engagement has seen a significant boost, and their SEO tools have given us a real competitive edge.",
    name: "Ali Khan",
    title: "Head of Digital, Jazz",
    avatar: "https://placehold.co/100x100.png",
    hint: "man in suit"
  },
  {
    quote: "As a medical professional, their AI diagnostic tool is invaluable. It's intuitive, accurate, and has become a core part of our practice.",
    name: "Dr. Emily White",
    title: "Radiologist, HealthCare Center",
    avatar: "https://placehold.co/100x100.png",
    hint: "doctor woman"
  },
  {
    quote: "The custom software solution they built for our team has streamlined our workflow and saved us countless hours. Highly recommended.",
    name: "John Smith",
    title: "CTO, Tech Solutions Inc.",
    avatar: "https://placehold.co/100x100.png",
    hint: "man smiling"
  },
  {
    quote: "Working with BitEdge has been transformative. Their SEO expertise took our brand from obscurity to the top of search rankings. A truly dedicated and brilliant team.",
    name: "Ayesha Khan",
    title: "Marketing Director, Gul Ahmed",
    avatar: "https://placehold.co/100x100.png",
    hint: "business woman"
  },
  {
    quote: "The AI tools developed by BitEdge are years ahead of the competition. Their solutions have directly contributed to a 40% increase in our operational efficiency.",
    name: "Bilal Hassan",
    title: "COO, Systems Limited",
    avatar: "https://placehold.co/100x100.png",
    hint: "professional man"
  }
];

export default function Testimonials() {
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  return (
    <section id="testimonials" className="w-full bg-muted/20 py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary">Testimonials</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">What Our Clients Say</h2>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Real stories from satisfied clients who have experienced the BitEdge difference.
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
          className="mx-auto mt-12 w-full max-w-4xl"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-2">
                  <Card className="h-full border-border/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10">
                    <CardContent className="flex h-full flex-col justify-between p-6">
                      <blockquote className="text-lg italic text-foreground/80">"{testimonial.quote}"</blockquote>
                      <div className="mt-4 flex items-center gap-4 pt-4">
                        <Avatar>
                          <AvatarFallback>{testimonial.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-foreground/70">{testimonial.title}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
