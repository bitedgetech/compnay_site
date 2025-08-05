
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const pricingTiers = [
  {
    name: "Starter",
    price: "$49",
    credits: "500 Credits",
    features: ["Access to all AI tools", "Basic analytics", "Email support"],
    isPopular: false,
  },
  {
    name: "Pro",
    price: "$99",
    credits: "2,000 Credits",
    features: ["Access to all AI tools", "Advanced analytics", "Priority email support", "API access"],
    isPopular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    credits: "Unlimited Credits",
    features: ["All Pro features", "Dedicated account manager", "Custom integrations", "24/7 support"],
    isPopular: false,
  },
];

export default function Pricing() {
    const handlePlanSelection = (tierName: string) => {
        const whatsappNumber = "923106450020";
        let message;
        if (tierName === "Enterprise") {
            message = `Hello! I'm interested in the "${tierName}" plan and would like to discuss custom pricing with your sales team.`;
        } else {
            message = `Hello! I'm interested in getting started with the "${tierName}" plan.`;
        }
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

  return (
    <section id="pricing" className="w-full bg-muted/20 py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary">Pricing</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Pay-As-You-Go Credits</h2>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Choose a credit package that fits your needs. Use credits for any of our powerful AI tools.
            </p>
          </div>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col border-border/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-primary/20 hover:shadow-lg ${tier.isPopular ? "border-primary/50 border-2" : ""}`}>
              {tier.isPopular && (
                <div className="bg-primary px-3 py-1 text-center text-sm font-semibold text-primary-foreground">
                  Most Popular
                </div>
              )}
              <CardHeader className="flex-grow-0">
                <CardTitle>{tier.name}</CardTitle>
                <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold">{tier.price}</span>
                    { tier.price !== "Custom" && <span className="text-foreground/70">/ month</span> }
                </div>
                <CardDescription>{tier.credits}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-primary" />
                      <span className="text-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                    className="w-full" 
                    variant={tier.isPopular ? "default" : "outline"}
                    onClick={() => handlePlanSelection(tier.name)}
                >
                  {tier.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
