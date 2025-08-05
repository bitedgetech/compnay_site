import Link from "next/link";
import { Button } from "@/components/ui/button";
import TypingEffect from "./typing-effect";
import TimeBasedGreeting from "./time-based-greeting";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-background py-24 md:py-32 lg:py-40">
      <div className="animated-gradient absolute inset-0 -z-10"></div>
      <div className="container mx-auto max-w-7xl px-4 text-center md:px-6">
        <div className="flex flex-col items-center space-y-6">
          <div className="text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl">
            <h1><TimeBasedGreeting /></h1>
            <TypingEffect
              texts={["AI Tools", "Medical Diagnostics", "SEO Analytics", "Software Solutions"]}
              className="text-primary"
            />
          </div>
          <p className="max-w-[700px] text-foreground/80 md:text-xl">
            BitEdge Technologies pioneers intelligent solutions, from advanced medical diagnostics to cutting-edge SEO analytics. We craft the future, one line of code at a time.
          </p>
          <div className="flex flex-col gap-4 min-[400px]:flex-row">
            <Button asChild size="lg">
              <Link href="#portfolio">Explore Our Products</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
