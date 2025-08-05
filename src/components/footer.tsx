import Link from "next/link";
import { Wand2, Linkedin, Instagram, MessageCircle } from "lucide-react";
import DevModeToggle from "./dev-mode-toggle";

export default function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-background py-6">
      <div className="container mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row md:px-6">
        <div className="flex items-center gap-2">
          <Wand2 className="h-6 w-6 text-primary" />
          <span className="font-semibold">BitEdge Technologies</span>
        </div>
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
          <p className="text-sm text-foreground/70">© {new Date().getFullYear()} BitEdge Technologies. All rights reserved.</p>
          <Link href="/dashboard" className="text-sm text-foreground/70 hover:text-foreground">Dashboard</Link>
          <Link href="/careers" className="text-sm text-foreground/70 hover:text-foreground">Careers</Link>
          <Link href="/courses" className="text-sm text-foreground/70 hover:text-foreground">Courses</Link>
          <Link href="/affiliate" className="text-sm text-foreground/70 hover:text-foreground">Affiliate Program</Link>
          <DevModeToggle />
        </div>
        <div className="flex items-center gap-4">
          <Link href="https://www.linkedin.com/in/debugdiariesitsolution" className="text-foreground/70 hover:text-foreground" prefetch={false}>
            <Linkedin className="h-5 w-5" />
          </Link>
          <Link href="https://www.instagram.com/bitedge_technologies?igsh=Y2VoYjU1Nmc0NXF1" className="text-foreground/70 hover:text-foreground" prefetch={false}>
            <Instagram className="h-5 w-5" />
          </Link>
          <Link href="https://wa.me/923106450020" className="text-foreground/70 hover:text-foreground" prefetch={false}>
            <MessageCircle className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
