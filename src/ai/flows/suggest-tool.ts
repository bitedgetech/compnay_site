'use server';
/**
 * @fileOverview A Genkit flow for suggesting tools based on user needs.
 *
 * - suggestTool - A function that suggests a tool.
 * - SuggestToolInput - The input type for the suggestTool function.
 * - SuggestToolOutput - The return type for the suggestTool function.
 */
import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {
  SuggestToolInputSchema,
  SuggestToolOutputSchema,
  SuggestToolInput,
  SuggestToolOutput,
} from '@/ai/types/suggest-tool';

export async function suggestTool(input: SuggestToolInput): Promise<SuggestToolOutput> {
  return suggestToolFlow(input);
}

const tools = [
  {
    name: 'Visionary View SEO',
    description:
      'An AI-powered SEO tool that provides deep insights into web traffic, keyword performance, and competitor analysis. Ideal for businesses looking to improve their online presence and search engine ranking.',
  },
  {
    name: 'MediScan AI',
    description:
      'A medical imaging analysis tool that assists radiologists in detecting anomalies with high accuracy using deep learning. Perfect for healthcare providers seeking to enhance diagnostic capabilities.',
  },
  {
    name: 'DevFlow Pro',
    description:
      'A custom software solution for project management, streamlining development workflows for tech teams. Best for software companies needing to optimize their development lifecycle.',
  },
  {
    name: 'Custom Web & App Solutions',
    description:
      'We build modern, responsive, and scalable web and mobile applications for a seamless user experience, tailored to your unique business needs.',
  },
];

const prompt = ai.definePrompt({
  name: 'suggestToolPrompt',
  model: googleAI.model('gemini-1.5-flash-latest'),
  input: {schema: SuggestToolInputSchema},
  output: {schema: SuggestToolOutputSchema},
  prompt: `You are an expert AI tool recommender for BitEdge Technologies. Your goal is to analyze a user's problem description and recommend the most suitable tool from the list provided.

Analyze the user's problem: '{{problemDescription}}'

Here is a list of available tools:
{{#each tools}}
- Name: {{name}}
  Description: {{description}}
{{/each}}

Based on the user's problem, identify the single best tool to solve it. Provide the name of the tool and a brief, compelling reason why it's the right choice for the user.
`,
});

const suggestToolFlow = ai.defineFlow(
  {
    name: 'suggestToolFlow',
    inputSchema: SuggestToolInputSchema,
    outputSchema: SuggestToolOutputSchema,
  },
  async (input) => {
    const {output} = await prompt({
      ...input,
      tools,
    });
    return output!;
  }
);
