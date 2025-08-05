"use client"

import * as React from "react"
import { Moon, Sun, Sparkles, Star, Snowflake } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function ThemeToggle() {
  const { setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          System
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("theme-diwali")}>
          <Sparkles className="mr-2 h-4 w-4 text-orange-500" />
          <span>Diwali</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("theme-eid")}>
          <Star className="mr-2 h-4 w-4 text-green-500" />
          <span>Eid</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("theme-christmas")}>
          <Snowflake className="mr-2 h-4 w-4 text-red-500" />
          <span>Christmas</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
