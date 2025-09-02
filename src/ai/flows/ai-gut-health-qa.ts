'use server';
/**
 * @fileOverview Provides an AI-driven question answering flow for gut health inquiries.
 *
 * - aiGutHealthQA - A function that answers user questions about gut health.
 * - AiGutHealthQAInput - The input type for the aiGutHealthQA function.
 * - AiGutHealthQAOutput - The return type for the aiGutHealthQA function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiGutHealthQAInputSchema = z.object({
  question: z
    .string()
    .describe('The user question about gut health.'),
});
export type AiGutHealthQAInput = z.infer<typeof AiGutHealthQAInputSchema>;

const AiGutHealthQAOutputSchema = z.object({
  answer: z.string().describe('The AI-generated answer to the gut health question.'),
});
export type AiGutHealthQAOutput = z.infer<typeof AiGutHealthQAOutputSchema>;

export async function aiGutHealthQA(input: AiGutHealthQAInput): Promise<AiGutHealthQAOutput> {
  return aiGutHealthQAFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiGutHealthQAPrompt',
  input: {schema: AiGutHealthQAInputSchema},
  output: {schema: AiGutHealthQAOutputSchema},
  prompt: `You are an empathetic and accurate AI gut health coach, similar to August AI. Provide clear, reassuring, and credible answers to user questions about gut health. Avoid jargon unless explained. Encourage actionable and kind guidance.

Question: {{{question}}}`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const aiGutHealthQAFlow = ai.defineFlow(
  {
    name: 'aiGutHealthQAFlow',
    inputSchema: AiGutHealthQAInputSchema,
    outputSchema: AiGutHealthQAOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
