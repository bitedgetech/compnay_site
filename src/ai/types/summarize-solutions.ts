/**
 * @fileOverview This file contains the type definitions for the summarization flow.
 *
 * - SummarizeSolutionsInputSchema - Zod schema for the summarizeSolutions function input.
 * - SummarizeSolutionsInput - The input type for the summarizeSolutions function.
 * - SummarizeSolutionsOutputSchema - Zod schema for the summarizeSolutions function output.
 * - SummarizeSolutionsOutput - The return type for the summarizeSolutions function.
 */

import {z} from 'genkit';

export const SummarizeSolutionsInputSchema = z.object({
  data: z
    .string()
    .describe('The data to be summarized, which can be related to medical or SEO solutions.'),
});
export type SummarizeSolutionsInput = z.infer<typeof SummarizeSolutionsInputSchema>;

export const SummarizeSolutionsOutputSchema = z.object({
  summary: z.string().describe('A concise, user-friendly summary of the input data.'),
});
export type SummarizeSolutionsOutput = z.infer<typeof SummarizeSolutionsOutputSchema>;
