'use server';

import {
  personalizedRecommendations,
  type PersonalizedRecommendationsInput,
} from '@/ai/flows/personalized-recommendations';
import { z } from 'zod';

const GetRecommendationsInput = z.object({
  symptoms: z.string(),
  medicalHistory: z.string(),
});

export async function getRecommendations(
  input: PersonalizedRecommendationsInput
) {
  const validatedInput = GetRecommendationsInput.parse(input);
  try {
    const result = await personalizedRecommendations(validatedInput);
    return { recommendations: result.recommendations };
  } catch (error) {
    console.error(error);
    return {
      recommendations: 'Sorry, I encountered an error while generating recommendations. Please try again.',
    };
  }
}
