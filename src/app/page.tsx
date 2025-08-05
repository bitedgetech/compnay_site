import Header from "@/components/header";
import Hero from "@/components/hero";
import Services from "@/components/services";
import Portfolio from "@/components/portfolio";
import About from "@/components/about";
import Testimonials from "@/components/testimonials";
import AiSummarizer from "@/components/ai-summarizer";
import ToolSuggester from "@/components/tool-suggester";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import AiNewsSummarizer from "@/components/ai-news-summarizer";
import ToolAnalytics from "@/components/tool-analytics";
import AIAvatar from "@/components/ai-avatar";
import CodeExamples from "@/components/code-examples";
import EventsCalendar from "@/components/events-calendar";
import LiveCounters from "@/components/live-counters";
import MediaWall from "@/components/media-wall";
import AnimatedSection from "@/components/animated-section";
import { textToSpeech } from "@/ai/flows/tts";
import { summarizeSolutions } from "@/ai/flows/summarize-solutions";
import { suggestTool } from "@/ai/flows/suggest-tool";
import { summarizeText } from "@/ai/flows/summarize-text";
import { generateTechIdea } from "@/ai/flows/generate-tech-idea";
import WorldMap from "@/components/world-map";
import Ecosystem from "@/components/ecosystem";
import Industries from "@/components/industries";
import Pricing from "@/components/pricing";
import TechIdeaGenerator from "@/components/tech-idea-generator";

export default function Home() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <AIAvatar textToSpeech={textToSpeech} />
        <Services />
        <LiveCounters />
        <WorldMap />
        <AnimatedSection>
          <Portfolio />
        </AnimatedSection>
        <Ecosystem />
        <Industries />
        <About />
        <Testimonials />
        <MediaWall />
        <AnimatedSection>
          <Pricing />
        </AnimatedSection>
        <AnimatedSection>
            <EventsCalendar />
        </AnimatedSection>
        <CodeExamples />
        <AiSummarizer summarizeSolutions={summarizeSolutions} />
        <ToolSuggester suggestTool={suggestTool} />
        <AiNewsSummarizer summarizeText={summarizeText} />
        <TechIdeaGenerator generateTechIdea={generateTechIdea} />
        <ToolAnalytics />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
