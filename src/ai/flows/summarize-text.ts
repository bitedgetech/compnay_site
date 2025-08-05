'use server';
/**
 * @fileOverview This file contains the Genkit flow for summarizing text.
 *
 * - summarizeText - A function that handles the summarization process.
 */
import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {
  SummarizeTextInput,
  SummarizeTextInputSchema,
  SummarizeTextOutput,
  SummarizeTextOutputSchema,
} from '@/ai/types/summarize-text';


export async function summarizeText(input: SummarizeTextInput): Promise<SummarizeTextOutput> {
  return summarizeTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeTextPrompt',
  model: googleAI.model('gemini-1.5-flash-latest'),
  input: {schema: SummarizeTextInputSchema},
  output: {schema: SummarizeTextOutputSchema},
  prompt: `You are an AI assistant designed to summarize text.

  Please provide a concise, user-friendly summary of the following text, highlighting the key information:

  {{text}}
  `,
});

const summarizeTextFlow = ai.defineFlow(
  {
    name: 'summarizeTextFlow',
    inputSchema: SummarizeTextInputSchema,
    outputSchema: SummarizeTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
