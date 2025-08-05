"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Pie, PieChart } from "recharts"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart"

const barChartData = [
  { month: "January", "Visionary View SEO": 186, "MediScan AI": 80, "DevFlow Pro": 120 },
  { month: "February", "Visionary View SEO": 305, "MediScan AI": 200, "DevFlow Pro": 150 },
  { month: "March", "Visionary View SEO": 237, "MediScan AI": 120, "DevFlow Pro": 180 },
  { month: "April", "Visionary View SEO": 73, "MediScan AI": 190, "DevFlow Pro": 210 },
  { month: "May", "Visionary View SEO": 209, "MediScan AI": 130, "DevFlow Pro": 250 },
  { month: "June", "Visionary View SEO": 214, "MediScan AI": 140, "DevFlow Pro": 280 },
]

const barChartConfig = {
  "Visionary View SEO": {
    label: "Visionary View SEO",
    color: "hsl(var(--chart-1))",
  },
  "MediScan AI": {
    label: "MediScan AI",
    color: "hsl(var(--chart-2))",
  },
    "DevFlow Pro": {
    label: "DevFlow Pro",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig

const pieChartData = [
    { name: "SEO", value: 1224, fill: "var(--color-seo)" },
    { name: "Healthcare", value: 860, fill: "var(--color-healthcare)" },
    { name: "Software", value: 1190, fill: "var(--color-software)" },
  ]
  
  const pieChartConfig = {
    seo: {
      label: "SEO",
      color: "hsl(var(--chart-1))",
    },
    healthcare: {
      label: "Healthcare",
      color: "hsl(var(--chart-2))",
    },
    software: {
      label: "Software",
      color: "hsl(var(--chart-3))",
    },
  } satisfies ChartConfig

export default function ToolAnalytics() {
  return (
     <section id="tool-analytics" className="w-full bg-background py-12 md:py-24 lg:py-32">
        <div className="container mx-auto max-w-7xl px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-2">
                    <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary">Analytics</div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">AI-Driven Usage Analytics</h2>
                    <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Visualizing the engagement and popularity of our flagship AI tools over time and by category.
                    </p>
                </div>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-1 lg:grid-cols-5">
                <Card className="lg:col-span-3 border-border/60">
                    <CardHeader>
                    <CardTitle>Monthly Tool Usage</CardTitle>
                    <CardDescription>January - June 2024</CardDescription>
                    </CardHeader>
                    <CardContent>
                    <ChartContainer config={barChartConfig} className="min-h-[300px] w-full">
                        <BarChart data={barChartData} accessibilityLayer>
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="month"
                                tickLine={false}
                                tickMargin={10}
                                axisLine={false}
                            />
                            <YAxis />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Bar dataKey="Visionary View SEO" fill="var(--color-Visionary View SEO)" radius={4} />
                            <Bar dataKey="MediScan AI" fill="var(--color-MediScan AI)" radius={4} />
                            <Bar dataKey="DevFlow Pro" fill="var(--color-DevFlow Pro)" radius={4} />
                        </BarChart>
                    </ChartContainer>
                    </CardContent>
                </Card>
                <Card className="lg:col-span-2 border-border/60">
                    <CardHeader>
                        <CardTitle>Usage by Category</CardTitle>
                        <CardDescription>An overview of tool usage broken down by industry category.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center">
                        <ChartContainer config={pieChartConfig} className="min-h-[300px] w-full max-w-[250px]">
                            <PieChart accessibilityLayer>
                                <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
                                <Pie data={pieChartData} dataKey="value" nameKey="name" />
                            </PieChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
     </section>
  )
}
