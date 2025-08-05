
const timelineEvents = [
    {
      year: "2021",
      title: "The Genesis",
      description: "BitEdge Technologies was founded in a small garage with a big idea: to build AI that is not only smart but also accessible and useful.",
    },
    {
      year: "2022",
      title: "First Breakthrough",
      description: "Launched our first major product, Visionary View SEO, revolutionizing how businesses approach search engine optimization with AI.",
    },
    {
      year: "2023",
      title: "Entering Healthcare",
      description: "Unveiled MediScan AI, an advanced medical imaging tool, marking our successful entry into the healthcare technology sector.",
    },
    {
      year: "2024",
      title: "Expanding Horizons",
      description: "Secured Series A funding and expanded our team, setting the stage for developing a new generation of AI-powered solutions.",
    },
  ];
  
  export default function Timeline() {
    return (
      <div className="mt-16">
        <h3 className="text-center text-3xl font-bold tracking-tighter sm:text-4xl">Our Journey</h3>
        <div className="relative mt-12 space-y-12 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-primary/50 before:to-transparent">
          {timelineEvents.map((event, index) => (
            <div key={index} className="relative flex items-start">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background font-bold text-primary">
                {event.year}
              </div>
              <div className="ml-6 flex-grow">
                <h4 className="text-xl font-bold">{event.title}</h4>
                <p className="mt-1 text-foreground/70">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  
