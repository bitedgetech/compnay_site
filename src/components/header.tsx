
"use client";

import Link from "next/link";
import { Menu, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetClose,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import React from "react";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

const features: { title: string; href: string; description: string }[] = [
    {
      title: "AI Tools",
      href: "#ai-tool",
      description: "Summarize complex data with our advanced AI summarization tool.",
    },
    {
      title: "AI News Summarizer",
      href: "#ai-news-summarizer",
      description: "Get the gist of any news article in seconds with AI-powered summaries.",
    },
    {
      title: "Tool Suggester",
      href: "#tool-suggester",
      description: "Describe your problem and let our AI recommend the perfect tool for the job.",
    },
    {
      title: "Tool Analytics",
      href: "#tool-analytics",
      description: "Visualize tool usage and engagement with our comprehensive analytics dashboard.",
    },
    {
      title: "Code Examples",
      href: "#code-examples",
      description: "Integrate our tools seamlessly with just a few lines of copy-paste code.",
    },
  ];
  
  const company: { title: string; href: string; description: string }[] = [
    {
      title: "About Us",
      href: "#about",
      description: "Learn about our mission, vision, and the team driving BitEdge Technologies.",
    },
    {
      title: "Testimonials",
      href: "#testimonials",
      description: "Read what our satisfied clients have to say about our innovative solutions.",
    },
    {
      title: "Featured In",
      href: "#media-wall",
      description: "See the leading publications and companies that have recognized our work.",
    },
    {
      title: "Events",
      href: "#events-calendar",
      description: "Join us for upcoming webinars, product launches, and community hackathons.",
    },
  ];

export default function Header() {
  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-border/40 bg-transparent backdrop-blur-sm"
    >
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold"
          prefetch={false}
        >
          <Wand2 className="h-6 w-6 text-primary" />
          <span className="text-xl">BitEdge</span>
        </Link>
        {/* Desktop Navigation */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Company</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                  {company.map((item) => (
                    <ListItem
                      key={item.title}
                      title={item.title}
                      href={item.href}
                    >
                      {item.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="#services">Services</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Features</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                  {features.map((feature) => (
                    <ListItem
                      key={feature.title}
                      title={feature.title}
                      href={feature.href}
                    >
                      {feature.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="#portfolio">Portfolio</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/courses">Courses</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="#ecosystem">Ecosystem</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild className="hidden md:inline-flex">
            <Link href="#contact">Contact Us</Link>
          </Button>
          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader className="border-b p-4">
                <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                <SheetDescription className="sr-only">
                  Navigate the site with these links.
                </SheetDescription>
                <div className="flex items-center justify-between">
                  <Link
                    href="#"
                    className="flex items-center gap-2 font-bold"
                    prefetch={false}
                  >
                    <Wand2 className="h-6 w-6 text-primary" />
                    <span className="text-xl">BitEdge</span>
                  </Link>
                  <SheetClose asChild>
                    <Button variant="ghost" size="icon">
                      <Menu />
                    </Button>
                  </SheetClose>
                </div>
              </SheetHeader>
              <div className="flex h-full flex-col">
                <div className="flex-1 overflow-y-auto">
                  <Accordion type="multiple" className="w-full">
                    <AccordionItem value="company">
                      <AccordionTrigger className="px-4 py-2 text-lg font-medium">Company</AccordionTrigger>
                      <AccordionContent>
                        <div className="flex flex-col space-y-1 pl-8">
                          {company.map((item) => (
                            <SheetClose key={item.href} asChild>
                              <Link href={item.href} className="block py-2 text-muted-foreground hover:text-foreground">{item.title}</Link>
                            </SheetClose>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    <SheetClose asChild>
                      <Link href="#services" className="block w-full px-4 py-2 text-left text-lg font-medium">Services</Link>
                    </SheetClose>
                    <AccordionItem value="features">
                      <AccordionTrigger className="px-4 py-2 text-lg font-medium">Features</AccordionTrigger>
                      <AccordionContent>
                        <div className="flex flex-col space-y-1 pl-8">
                          {features.map((item) => (
                            <SheetClose key={item.href} asChild>
                              <Link href={item.href} className="block py-2 text-muted-foreground hover:text-foreground">{item.title}</Link>
                            </SheetClose>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    <SheetClose asChild>
                      <Link href="#portfolio" className="block w-full px-4 py-2 text-left text-lg font-medium">Portfolio</Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link href="/courses" className="block w-full px-4 py-2 text-left text-lg font-medium">Courses</Link>
                    </SheetClose>
                     <SheetClose asChild>
                      <Link href="#ecosystem" className="block w-full px-4 py-2 text-left text-lg font-medium">Ecosystem</Link>
                    </SheetClose>
                  </Accordion>
                </div>
                <div className="border-t p-4">
                  <SheetClose asChild>
                    <Button asChild className="w-full">
                      <Link href="#contact">Contact Us</Link>
                    </Button>
                  </SheetClose>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={props.href || "#"}
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
