
"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Handshake, DollarSign, Target, Loader2 } from "lucide-react";
import React, { useState } from "react";
import { useDevMode } from "@/context/dev-mode-provider";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  website: z.string().url("Please enter a valid URL.").optional().or(z.literal('')),
});

const benefits = [
    {
      icon: DollarSign,
      title: "Competitive Commissions",
      description: "Earn a generous commission for every new customer you refer to our services.",
    },
    {
      icon: Target,
      title: "Marketing Assets",
      description: "Access a library of high-quality banners, logos, and promotional materials to help you succeed.",
    },
    {
      icon: Handshake,
      title: "Dedicated Support",
      description: "Our affiliate management team is here to support you with any questions or needs you may have.",
    },
];

export default function AffiliatePage() {
  const { toast } = useToast();
  const { isDevMode } = useDevMode();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      website: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    const whatsappNumber = "923106450020";
    
    if (isDevMode) {
      console.log("Affiliate Application Submission (Dev Mode):", values);
    }

    const whatsappMessage = `
*New Affiliate Program Application*

*Name:* ${values.name}
*Email:* ${values.email}
*Website/Social:* ${values.website || 'N/A'}
    `.trim();

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappUrl, '_blank');

    toast({
      title: "Application Ready!",
      description: "Your affiliate application is ready to be sent in WhatsApp.",
    });

    form.reset();
    setIsSubmitting(false);
  }

  return (
    <section id="affiliate" className="w-full bg-background py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary flex items-center gap-2">
                <Handshake className="h-4 w-4" />
                <span>Partner with Us</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Join Our Affiliate Program</h2>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Promote our cutting-edge AI tools and earn commissions for every successful referral.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
            <div className="space-y-8">
                <h3 className="text-2xl font-bold">Affiliate Benefits</h3>
                {benefits.map(benefit => (
                    <div key={benefit.title} className="flex items-start gap-4">
                        <div className="rounded-full bg-primary/10 p-3">
                           <benefit.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <h4 className="font-bold text-lg">{benefit.title}</h4>
                            <p className="text-foreground/70">{benefit.description}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div id="application-form" className="space-y-8">
                <h3 className="text-2xl font-bold">Become an Affiliate</h3>
                <Card className="border-border/60">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)}>
                        <CardHeader>
                            <CardTitle>Application Form</CardTitle>
                            <CardDescription>Fill out the form below to get started.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Full Name</FormLabel>
                                    <FormControl>
                                    <Input placeholder="Your Name" {...field} disabled={isSubmitting} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                    <Input placeholder="your.email@example.com" {...field} disabled={isSubmitting} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="website"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Website or Social Media</FormLabel>
                                    <FormControl>
                                    <Input placeholder="https://your-website.com" {...field} disabled={isSubmitting} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                        </CardContent>
                        <CardFooter className="flex justify-end">
                            <Button type="submit" className="w-full" disabled={isSubmitting}>
                                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                {isSubmitting ? "Submitting..." : "Join Now"}
                            </Button>
                        </CardFooter>
                        </form>
                    </Form>
                </Card>
            </div>
        </div>
      </div>
    </section>
  );
}
