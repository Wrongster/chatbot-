'use server';

import { aiGutHealthQA } from '@/ai/flows/ai-gut-health-qa';
import { z } from 'zod';

const AskQuestionInput = z.object({
  question: z.string(),
});

export async function askQuestion(input: z.infer<typeof AskQuestionInput>) {
  const validatedInput = AskQuestionInput.parse(input);
  try {
    const result = await aiGutHealthQA({ question: validatedInput.question });
    return { answer: result.answer };
  } catch (error) {
    console.error(error);
    return { answer: 'Sorry, I encountered an error. Please try again.' };
  }
}
