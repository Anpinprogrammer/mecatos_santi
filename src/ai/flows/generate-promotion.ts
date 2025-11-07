// This file is machine-generated - edit with caution!
'use server';
/**
 * @fileOverview AI agent to generate promotional offers based on specific criteria.
 *
 * - generatePromotion - A function that handles the generation of promotional offers.
 * - GeneratePromotionInput - The input type for the generatePromotion function.
 * - GeneratePromotionOutput - The return type for the generatePromotion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePromotionInputSchema = z.object({
  criteria: z
    .string()
    .describe(
      'Specific criteria for generating the promotion, such as slow-moving items, time of day, or customer purchase history.'
    ),
});
export type GeneratePromotionInput = z.infer<typeof GeneratePromotionInputSchema>;

const GeneratePromotionOutputSchema = z.object({
  promotionText: z
    .string()
    .describe('The generated promotional offer text based on the criteria.'),
});
export type GeneratePromotionOutput = z.infer<typeof GeneratePromotionOutputSchema>;

export async function generatePromotion(input: GeneratePromotionInput): Promise<GeneratePromotionOutput> {
  return generatePromotionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePromotionPrompt',
  input: {schema: GeneratePromotionInputSchema},
  output: {schema: GeneratePromotionOutputSchema},
  prompt: `You are a marketing expert. Generate a promotional offer based on the following criteria: {{{criteria}}}`,
});

const generatePromotionFlow = ai.defineFlow(
  {
    name: 'generatePromotionFlow',
    inputSchema: GeneratePromotionInputSchema,
    outputSchema: GeneratePromotionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
