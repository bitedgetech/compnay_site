/**
 * @fileOverview This file contains the type definitions for the text summarization flow.
 *
 * - SummarizeTextInputSchema - Zod schema for the summarizeText function input.
 * - SummarizeTextInput - The input type for the summarizeText function.
 * - SummarizeTextOutputSchema - Zod schema for the summarizeText function output.
 * - SummarizeTextOutput - The return type for the summarizeText function.
 */

import {z} from 'genkit';

export const SummarizeTextInputSchema = z.object({
  text: z
    .string()
    .describe('The text to be summarized, which can be any kind of text like a news article.'),
});
export type SummarizeTextInput = z.infer<typeof SummarizeTextInputSchema>;

export const SummarizeTextOutputSchema = z.object({
  summary: z.string().describe('A concise, user-friendly summary of the input text.'),
});
export type SummarizeTextOutput = z.infer<typeof SummarizeTextOutputSchema>;
