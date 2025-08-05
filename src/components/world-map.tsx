"use client";

import { motion } from "framer-motion";
import { Globe } from "lucide-react";

const locations = [
    // North America
    { name: "New York", x: 280, y: 220 },
    { name: "Toronto", x: 260, y: 192.5 },
    // Europe
    { name: "London", x: 490, y: 176 },
    { name: "Berlin", x: 530, y: 170.5 },
    // Asia
    { name: "Dubai", x: 640, y: 264 },
    { name: "Lahore", x: 690, y: 242 },
    { name: "Singapore", x: 770, y: 341 },
    { name: "Tokyo", x: 880, y: 220 },
    // South America
    { name: "São Paulo", x: 380, y: 385 },
    // Africa
    { name: "Johannesburg", x: 570, y: 396 },
    // Oceania
    { name: "Sydney", x: 920, y: 412.5 },
];

const headquarters = locations.find(loc => loc.name === "Lahore")!;

export default function WorldMap() {
  return (
    <section id="global-presence" className="w-full bg-background py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary flex items-center gap-2">
                <Globe className="h-4 w-4" />
                <span>Global Presence</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Reach Across the World</h2>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We have a global footprint, with teams and clients in major technology hubs worldwide.
            </p>
          </div>
        </div>
        <div className="relative mt-12 mx-auto w-full max-w-6xl">
            <svg viewBox="0 0 1000 550" className="w-full h-auto">
                <image href="https://storage.googleapis.com/studioprod-52a6c.appspot.com/669818815a7e58a75a74e50d/instances/f8a37914-41b9-4a4b-88a9-968b209e7c3e_init.svg" width="1000" height="550" className="opacity-60 dark:opacity-80"/>
                
                {/* Connection Lines */}
                <g>
                    {locations.map((loc, i) => (
                        <motion.line
                            key={`line-${i}`}
                            x1={headquarters.x}
                            y1={headquarters.y}
                            x2={loc.x}
                            y2={loc.y}
                            stroke="hsl(var(--primary) / 0.7)"
                            strokeWidth="1.5"
                            className="map-line"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ delay: i * 0.1, duration: 1, ease: "easeInOut" }}
                        />
                    ))}
                </g>
                
                {/* Locations */}
                {locations.map((loc, i) => (
                    <g key={i}>
                        <motion.circle
                            cx={loc.x}
                            cy={loc.y}
                            r="6"
                            fill="hsl(var(--primary))"
                            stroke="hsl(var(--background))"
                            strokeWidth="2"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: i * 0.1 + 0.5, duration: 0.5 }}
                        >
                            <title>{loc.name}</title>
                        </motion.circle>
                        <motion.circle
                            cx={loc.x}
                            cy={loc.y}
                            r="8"
                            fill="hsl(var(--primary))"
                            className="map-pulse"
                            initial={{ scale: 1, opacity: 0.7 }}
                            animate={{ scale: 2.5, opacity: 0 }}
                            transition={{
                                delay: i * 0.1 + 0.5,
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        />
                    </g>
                ))}
            </svg>
        </div>
      </div>
    </section>
  );
}
