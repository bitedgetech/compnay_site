import CodeSnippet from "./code-snippet";

const sampleCode = [
  {
    language: "JavaScript",
    code: `import { Bitedge } from 'bitedge-sdk';

const bitedge = new Bitedge({
  apiKey: 'YOUR_API_KEY',
});

async function analyzeSeo(url) {
  const results = await bitedge.seo.analyze({
    url: 'https://example.com',
  });
  console.log(results);
}

analyzeSeo();`
  },
  {
    language: "Python",
    code: `from bitedge_sdk import Bitedge

bitedge = Bitedge(api_key='YOUR_API_KEY')

def analyze_seo(url):
    results = bitedge.seo.analyze(url='https://example.com')
    print(results)

analyze_seo()`
  },
  {
    language: "Bash",
    code: `curl -X POST https://api.bitedge.dev/v1/seo/analyze \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "https://example.com"
  }'`
  }
];

export default function CodeExamples() {
  return (
    <section id="code-examples" className="w-full bg-background py-12 md:py-24 lg:py-32">
      <div className="container mx-auto max-w-3xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-secondary">Developers</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Easy to Integrate</h2>
                <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Start using our powerful AI tools with just a few lines of code.
                </p>
            </div>
        </div>
        <div className="mt-12 w-full">
            <CodeSnippet codeSnippets={sampleCode} />
        </div>
      </div>
    </section>
  );
}
