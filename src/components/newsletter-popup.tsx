"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Mail, Loader2 } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useDevMode } from "@/context/dev-mode-provider";

const NEWSLETTER_POPUP_KEY = "newsletter_popup_seen";

const formSchema = z.object({
    email: z.string().email("Please enter a valid email address."),
});

export default function NewsletterPopup() {
    const [isOpen, setIsOpen] = useState(false);
    const { toast } = useToast();
    const { isDevMode } = useDevMode();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
        },
    });

    useEffect(() => {
        const hasSeenPopup = localStorage.getItem(NEWSLETTER_POPUP_KEY);
        if (!hasSeenPopup) {
            const timer = setTimeout(() => {
                setIsOpen(true);
            }, 10000); // 10 seconds delay

            return () => clearTimeout(timer);
        }
    }, []);

    const handleClose = () => {
        setIsOpen(false);
        localStorage.setItem(NEWSLETTER_POPUP_KEY, "true");
    };

    function onSubmit(values: z.infer<typeof formSchema>) {
        setIsSubmitting(true);
        const whatsappNumber = "923106450020";

        if (isDevMode) {
            console.log("Newsletter Subscription (Dev Mode):", values.email);
        }

        const whatsappMessage = `*New Newsletter Subscription*\n\n*Email:* ${values.email}`;
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
        
        window.open(whatsappUrl, '_blank');
        
        toast({
            title: "Subscription Ready!",
            description: "Your subscription request is ready to be sent via WhatsApp.",
        });

        handleClose();
        form.reset();
        setIsSubmitting(false);
    }

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2"><Mail className="h-6 w-6 text-primary" /> Subscribe to Our Newsletter</DialogTitle>
                    <DialogDescription>
                        Stay up to date with the latest from BitEdge Technologies, including new products, special offers, and AI insights.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input placeholder="your.email@example.com" {...field} disabled={isSubmitting} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <DialogFooter>
                            <Button type="button" variant="outline" onClick={handleClose} disabled={isSubmitting}>
                                Close
                            </Button>
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                    <Mail className="mr-2 h-4 w-4" />
                                )}
                                {isSubmitting ? "Submitting..." : "Subscribe"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
