import Image from "next/image";
import Timeline from "./timeline";

export default function About() {
  return (
    <section id="about" className="w-full bg-background py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col items-center justify-center space-y-4 text-center md:items-start md:text-left">
            <Image
              src="https://images.unsplash.com/photo-1696862761045-0a65acbede8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxOXx8YXJzbGFufGVufDB8fHx8MTc1NDMzODA2Mnww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Arslan, Founder of BitEdge"
              width={200}
              height={200}
              className="rounded-full border-4 border-primary/50 object-cover"
              data-ai-hint="portrait man"
            />
            <div className="space-y-1">
              <h3 className="text-2xl font-bold">Arslan</h3>
              <p className="text-primary">Founder & CEO</p>
            </div>
            <p className="max-w-md text-foreground/70">
              Arslan is a visionary entrepreneur with a deep-seated passion for leveraging artificial intelligence to solve complex, real-world problems. With an extensive background in software engineering and machine learning, he founded BitEdge Technologies to build a new generation of impactful and innovative tools that push the boundaries of what's possible.
            </p>
          </div>
          <div className="space-y-8">
            <div>
              <h4 className="text-2xl font-bold">Our Mission & Vision</h4>
              <p className="mt-2 text-foreground/70">
                Our mission is to democratize access to powerful AI technologies, making them intuitive and available to all. We envision a future where intelligent software empowers businesses and individuals to achieve their full potential, fostering a new era of creativity and productivity. We are deeply committed to ethical AI and human-centric design in every product we create.
              </p>
            </div>
            <div>
              <h4 className="text-2xl font-bold">The Story of BitEdge</h4>
              <p className="mt-2 text-foreground/70">
                BitEdge Technologies began in a small garage with a big idea: to build AI that is not only powerful but also accessible and genuinely useful. From our very first line of code to our current suite of sophisticated products, our journey has been fueled by a relentless pursuit of innovation and an unwavering commitment to excellence.
              </p>
            </div>
          </div>
        </div>
        <Timeline />
      </div>
    </section>
  );
}
