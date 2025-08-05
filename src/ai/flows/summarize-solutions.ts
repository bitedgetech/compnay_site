'use server';
/**
 * @fileOverview This file contains the Genkit flow for summarizing medical and SEO solutions.
 *
 * - summarizeSolutions - A function that handles the summarization process.
 */
import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {
  SummarizeSolutionsInput,
  SummarizeSolutionsInputSchema,
  SummarizeSolutionsOutput,
  SummarizeSolutionsOutputSchema,
} from '@/ai/types/summarize-solutions';


export async function summarizeSolutions(input: SummarizeSolutionsInput): Promise<SummarizeSolutionsOutput> {
  return summarizeSolutionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeSolutionsPrompt',
  model: googleAI.model('gemini-1.5-flash-latest'),
  input: {schema: SummarizeSolutionsInputSchema},
  output: {schema: SummarizeSolutionsOutputSchema},
  prompt: `You are an AI chatbot designed to summarize data related to medical or SEO solutions.

  Please provide a concise, user-friendly summary of the following data, highlighting the key information and benefits:

  {{data}}
  `,
});

const summarizeSolutionsFlow = ai.defineFlow(
  {
    name: 'summarizeSolutionsFlow',
    inputSchema: SummarizeSolutionsInputSchema,
    outputSchema: SummarizeSolutionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
