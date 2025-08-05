
"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Loader2 } from "lucide-react";
import React, { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDevMode } from "@/context/dev-mode-provider";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(10, "Please enter a valid phone number."),
  position: z.string().min(1, "Please select a position."),
  portfolio: z.string().url("Please enter a valid URL.").optional().or(z.literal('')),
  coverLetter: z.string().min(20, "Cover letter must be at least 20 characters."),
  resume: z.any().refine(files => files?.length === 1, "Resume is required."),
});

const jobOpenings = [
    {
      title: "Senior Frontend Developer",
      department: "Engineering",
      location: "Remote",
    },
    {
      title: "AI/ML Engineer",
      department: "Research & Development",
      location: "Lahore, Pakistan",
    },
    {
      title: "UX/UI Designer",
      department: "Product",
      location: "Remote",
    },
];

export default function CareersPage() {
  const { toast } = useToast();
  const { isDevMode } = useDevMode();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      position: "",
      portfolio: "",
      coverLetter: "",
      resume: undefined,
    },
  });

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    const whatsappNumber = "923106450020";
    let resumeData = "";
    if (values.resume && values.resume[0]) {
        try {
            resumeData = await fileToBase64(values.resume[0]);
        } catch (error) {
            toast({
                title: "Error reading file",
                description: "There was an issue processing your resume. Please try again.",
                variant: "destructive"
            });
            setIsSubmitting(false);
            return;
        }
    }
    
    const submissionData = {
        ...values,
        resume: resumeData.substring(0, 100) + "..." // Truncate for message
    };

    if (isDevMode) {
      console.log("Career Application Submission (Dev Mode):", submissionData);
    }

    const whatsappMessage = `
*New Job Application*

*Position:* ${submissionData.position}
*Name:* ${submissionData.name}
*Email:* ${submissionData.email}
*Phone:* ${submissionData.phone}
*Portfolio:* ${submissionData.portfolio || 'N/A'}

*Cover Letter:*
${submissionData.coverLetter}

*Resume:*
${submissionData.resume}
(Full resume attached in email to follow)
    `.trim();

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappUrl, '_blank');

    toast({
      title: "Application Ready!",
      description: "Your application is ready to be sent in WhatsApp. Please also send your resume via email.",
    });

    form.reset();
    setIsSubmitting(false);
  }

  return (
    <section id="careers" className="w-full bg-background py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary flex items-center gap-2">
                <Briefcase className="h-4 w-4" />
                <span>Join Our Team</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Careers at BitEdge</h2>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We're looking for passionate individuals to join us in building the future of AI.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-16 lg:grid-cols-2">
            <div className="space-y-8">
                <h3 className="text-2xl font-bold">Current Openings</h3>
                {jobOpenings.map(job => (
                    <Card key={job.title} className="border-border/60">
                        <CardHeader>
                            <CardTitle>{job.title}</CardTitle>
                            <CardDescription>{job.department} &middot; {job.location}</CardDescription>
                        </CardHeader>
                        <CardFooter>
                           <Button onClick={() => {
                               form.setValue('position', job.title);
                               document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
                           }}>Apply Now</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
            <div id="application-form" className="space-y-8">
                <h3 className="text-2xl font-bold">Application Form</h3>
                <Card className="border-border/60">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)}>
                        <CardContent className="pt-6 space-y-6">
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
                                name="phone"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Phone Number</FormLabel>
                                    <FormControl>
                                    <Input placeholder="+1 234 567 890" {...field} disabled={isSubmitting} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="position"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Position</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                                        <FormControl>
                                        <SelectTrigger disabled={isSubmitting}>
                                            <SelectValue placeholder="Select a position" />
                                        </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                        {jobOpenings.map(job => (
                                            <SelectItem key={job.title} value={job.title}>{job.title}</SelectItem>
                                        ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="portfolio"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Portfolio/Website Link</FormLabel>
                                    <FormControl>
                                    <Input placeholder="https://your-portfolio.com" {...field} disabled={isSubmitting} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="resume"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Resume/CV</FormLabel>
                                    <FormControl>
                                    <Input type="file" accept=".pdf,.doc,.docx" onChange={e => field.onChange(e.target.files)} disabled={isSubmitting} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="coverLetter"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Cover Letter</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Why are you a great fit for this role?" rows={6} {...field} disabled={isSubmitting} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                        </CardContent>
                        <CardFooter className="flex justify-end">
                            <Button type="submit" className="w-full" disabled={isSubmitting}>
                                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                {isSubmitting ? "Submitting..." : "Submit Application"}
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
