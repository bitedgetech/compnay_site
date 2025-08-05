'use server';
/**
 * @fileOverview A Genkit flow for generating tech startup ideas.
 *
 * - generateTechIdea - A function that generates a tech idea.
 * - GenerateTechIdeaInput - The input type for the generateTechIdea function.
 * - GenerateTechIdeaOutput - The return type for the generateTechIdea function.
 */
import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {
  GenerateTechIdeaInputSchema,
  GenerateTechIdeaOutputSchema,
  GenerateTechIdeaInput,
  GenerateTechIdeaOutput,
} from '@/ai/types/generate-tech-idea';

export async function generateTechIdea(input: GenerateTechIdeaInput): Promise<GenerateTechIdeaOutput> {
  return generateTechIdeaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTechIdeaPrompt',
  model: googleAI.model('gemini-1.5-flash-latest'),
  input: {schema: GenerateTechIdeaInputSchema},
  output: {schema: GenerateTechIdeaOutputSchema},
  prompt: `You are an expert tech entrepreneur and startup incubator. Your goal is to generate an innovative tech startup idea based on a user's area of interest.

Analyze the user's interest: '{{interest}}'

Based on this interest, brainstorm a unique and compelling tech idea. Provide a catchy title for the idea and a detailed description. The description should cover the problem it solves, the target audience, and its core features.
`,
});

const generateTechIdeaFlow = ai.defineFlow(
  {
    name: 'generateTechIdeaFlow',
    inputSchema: GenerateTechIdeaInputSchema,
    outputSchema: GenerateTechIdeaOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
