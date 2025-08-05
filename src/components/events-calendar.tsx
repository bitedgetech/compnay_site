
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Users, Mic } from "lucide-react";

const events = [
  {
    title: "Webinar: AI in Modern SEO",
    date: "October 25, 2024",
    type: "Virtual Webinar",
    icon: Mic,
    description: "Join our experts as they discuss the transformative impact of artificial intelligence on search engine optimization strategies.",
  },
  {
    title: "DevFlow Pro Launch Event",
    date: "November 15, 2024",
    type: "Product Launch",
    icon: Calendar,
    description: "Be the first to experience our next-generation project management tool, DevFlow Pro, designed for elite development teams.",
  },
  {
    title: "AI Innovators Hackathon",
    date: "December 5-7, 2024",
    type: "Hackathon",
    icon: Users,
    description: "Compete with the brightest minds to build innovative AI solutions and win exciting prizes. Hosted at our headquarters.",
  },
];

export default function EventsCalendar() {
  return (
    <section id="events-calendar" className="w-full bg-background py-12 md:py-24 lg:py-32 perspective-1000">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary">Events</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Upcoming Events</h2>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Join us for our upcoming webinars, product launches, and community hackathons.
            </p>
          </div>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Card key={event.title} className="transform-gpu flex flex-col border-border/60 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-3">
                    <event.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle>{event.title}</CardTitle>
                    <CardDescription>{event.type}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow pb-6">
                <div className="flex items-center gap-2 text-sm text-foreground/70">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date}</span>
                </div>
                <p className="mt-4 text-foreground/80">{event.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
