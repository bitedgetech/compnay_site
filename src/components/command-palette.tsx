"use client"

import * as React from "react"
import {
  Calendar,
  Code,
  FileCode,
  Globe,
  HeartPulse,
  Home,
  Newspaper,
  PenSquare,
  Search,
  User,
  Wand2,
  Activity,
  Award,
} from "lucide-react"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"

const navLinks = [
    { href: "#", icon: Home, label: "Home" },
    { href: "#services", icon: Wand2, label: "Services" },
    { href: "#live-counters", icon: Activity, label: "Impact" },
    { href: "#portfolio", icon: Globe, label: "Portfolio" },
    { href: "#about", icon: User, label: "About" },
    { href: "#testimonials", icon: HeartPulse, label: "Testimonials" },
    { href: "#media-wall", icon: Award, label: "Featured In"},
    { href: "#pricing", icon: PenSquare, label: "Pricing" },
    { href: "#events-calendar", icon: Calendar, label: "Events" },
    { href: "#code-examples", icon: FileCode, label: "Examples" },
    { href: "#ai-tool", icon: Code, label: "AI Tools" },
    { href: "#ai-news-summarizer", icon: Newspaper, label: "Summarizer" },
    { href: "#tool-analytics", icon: Search, label: "Analytics" },
  ];
  

export default function CommandPalette() {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const runCommand = (command: () => void) => {
    setOpen(false)
    command()
  }

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigation">
          {navLinks.map((link) => (
            <CommandItem
              key={link.href}
              onSelect={() => runCommand(() => (window.location.href = link.href))}
            >
              <link.icon className="mr-2 h-4 w-4" />
              <span>{link.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        {/* Add more groups for actions, etc. */}
      </CommandList>
    </CommandDialog>
  )
}
