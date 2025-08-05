/**
 * @fileOverview Type definitions for the tool suggestion flow.
 */

import {z} from 'genkit';

export const SuggestToolInputSchema = z.object({
  problemDescription: z.string().describe("The user's description of their problem or need."),
});
export type SuggestToolInput = z.infer<typeof SuggestToolInputSchema>;

export const SuggestToolOutputSchema = z.object({
  toolName: z.string().describe('The name of the suggested tool.'),
  reason: z.string().describe('The reason why this tool is a good fit for the user.'),
});
export type SuggestToolOutput = z.infer<typeof SuggestToolOutputSchema>;
