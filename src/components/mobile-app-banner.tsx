"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Smartphone, X, Download } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const BANNER_SEEN_KEY = "mobile_app_banner_seen";

export default function MobileAppBanner() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const hasSeenBanner = localStorage.getItem(BANNER_SEEN_KEY);
        if (!hasSeenBanner) {
            setIsVisible(true);
        }
    }, []);

    const handleClose = () => {
        setIsVisible(false);
        localStorage.setItem(BANNER_SEEN_KEY, "true");
    };

    if (!isVisible) return null;

    return (
        <div className={cn(
            "fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border/40 shadow-lg p-4 transition-transform duration-500",
            isVisible ? "translate-y-0" : "translate-y-full"
        )}>
            <div className="container mx-auto max-w-7xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                        <Smartphone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h4 className="font-bold">Get the BitEdge App</h4>
                        <p className="text-sm text-foreground/70">Experience our AI tools on the go.</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button asChild>
                        <Link href="#">
                            <Download className="mr-2 h-4 w-4" />
                            Download
                        </Link>
                    </Button>
                    <Button variant="ghost" size="icon" onClick={handleClose} aria-label="Close banner">
                        <X className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
