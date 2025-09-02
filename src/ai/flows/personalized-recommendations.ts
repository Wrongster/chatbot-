'use server';

/**
 * @fileOverview A Genkit flow for providing personalized gut health recommendations based on user-provided symptoms and medical history.
 *
 * - personalizedRecommendations - A function that takes user symptoms and medical history as input and returns personalized gut health recommendations.
 * - PersonalizedRecommendationsInput - The input type for the personalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the personalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  symptoms: z
    .string()
    .describe('A detailed description of the user\'s symptoms.'),
  medicalHistory: z
    .string()
    .describe('Relevant medical history of the user.'),
});
export type PersonalizedRecommendationsInput = z.infer<
  typeof PersonalizedRecommendationsInputSchema
>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe(
      'Personalized recommendations for improving gut health, tailored to the user\'s symptoms and medical history.'
    ),
});
export type PersonalizedRecommendationsOutput = z.infer<
  typeof PersonalizedRecommendationsOutputSchema
>;

export async function personalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI gut health coach providing personalized recommendations.

  Based on the user's symptoms and medical history, provide tailored advice for improving their gut health.
  The tone should be friendly, warm, and supportive, grounded in real science, similar to August AI.
  Speak with clarity, reassurance, and credibility. Avoid jargon unless explained. Encourage actionable and kind guidance.

  Symptoms: {{{symptoms}}}
  Medical History: {{{medicalHistory}}}
  `,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
