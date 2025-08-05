/**
 * @fileOverview Type definitions for the tech idea generation flow.
 */

import {z} from 'genkit';

export const GenerateTechIdeaInputSchema = z.object({
  interest: z.string().describe("The user's area of interest, like 'healthcare' or 'fintech'."),
});
export type GenerateTechIdeaInput = z.infer<typeof GenerateTechIdeaInputSchema>;

export const GenerateTechIdeaOutputSchema = z.object({
  ideaTitle: z.string().describe('The catchy title of the generated tech idea.'),
  ideaDescription: z.string().describe('A detailed description of the tech idea, including the problem, solution, and target audience.'),
});
export type GenerateTechIdeaOutput = z.infer<typeof GenerateTechIdeaOutputSchema>;
