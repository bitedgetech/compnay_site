
"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, BrainCircuit, LineChart, Code } from "lucide-react";
import Link from "next/link";

const courses = [
    {
      title: "Introduction to Artificial Intelligence",
      icon: BrainCircuit,
      description: "Learn the fundamentals of AI, machine learning, and neural networks. No prior experience required.",
      link: "#contact"
    },
    {
      title: "Advanced SEO Strategies",
      icon: LineChart,
      description: "Master the art of SEO with advanced techniques for keyword research, on-page optimization, and analytics.",
      link: "#contact"
    },
    {
      title: "Full-Stack Web Development",
      icon: Code,
      description: "Become a full-stack developer with our comprehensive course on React, Node.js, and modern web technologies.",
      link: "#contact"
    },
    {
      title: "Data Science with Python",
      icon: BookOpen,
      description: "Dive into data science and learn how to analyze data, create visualizations, and build predictive models using Python.",
      link: "#contact"
    }
];

export default function CoursesPage() {
  return (
    <section id="courses" className="w-full bg-background py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                <span>Online Courses</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Unlock Your Potential</h2>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Enroll in our expert-led online courses and take your skills to the next level.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-2">
            {courses.map(course => (
                <Card key={course.title} className="flex flex-col border-border/60 hover:shadow-lg transition-shadow">
                    <CardHeader className="flex-row items-center gap-4">
                        <div className="rounded-full bg-primary/10 p-3">
                            <course.icon className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                            <CardTitle>{course.title}</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <CardDescription>{course.description}</CardDescription>
                    </CardContent>
                    <CardFooter>
                       <Button asChild>
                           <Link href={course.link}>Apply Now</Link>
                       </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
