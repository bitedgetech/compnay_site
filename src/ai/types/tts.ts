/**
 * @fileOverview Type definitions for the text-to-speech flow.
 *
 * - TextToSpeechInputSchema - Zod schema for the textToSpeech function input.
 * - TextToSpeechInput - The input type for the textToSpeech function.
 * - TextToSpeechOutputSchema - Zod schema for the textToSpeech function output.
 * - TextToSpeechOutput - The return type for the textToSpeech function.
 */

import { z } from 'genkit';

export const TextToSpeechInputSchema = z.object({
    text: z.string().describe('The text to be converted to speech.'),
});
export type TextToSpeechInput = z.infer<typeof TextToSpeechInputSchema>;

export const TextToSpeechOutputSchema = z.object({
    media: z.string().optional().describe("The generated audio as a data URI. Format: 'data:audio/wav;base64,<encoded_data>'"),
});
export type TextToSpeechOutput = z.infer<typeof TextToSpeechOutputSchema>;
