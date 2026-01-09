'use server';

/**
 * @fileOverview Provides personalized product recommendations based on user browsing history and preferences.
 *
 * - personalizedProductRecommendations - A function that returns personalized product recommendations.
 * - PersonalizedProductRecommendationsInput - The input type for the personalizedProductRecommendations function.
 * - PersonalizedProductRecommendationsOutput - The return type for the personalizedProductRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedProductRecommendationsInputSchema = z.object({
  browsingHistory: z
    .string()
    .describe(
      'A comma-separated list of product IDs representing the user\'s browsing history.'
    ),
  preferences: z
    .string()
    .describe(
      'A comma-separated list of product categories or brands the user prefers.'
    ),
  numberOfRecommendations: z
    .number()
    .default(3)
    .describe('The maximum number of product recommendations to return.'),
});

export type PersonalizedProductRecommendationsInput = z.infer<
  typeof PersonalizedProductRecommendationsInputSchema
>;

const PersonalizedProductRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      productId: z.string().describe('The ID of the recommended product.'),
      productName: z.string().describe('The name of the recommended product.'),
      productDescription: z
        .string()
        .describe('A short description of the recommended product.'),
      imageUrl: z.string().describe('The URL of the product image.'),
      price: z.number().describe('The price of the product.'),
    })
  ).describe('An array of personalized product recommendations.'),
});

export type PersonalizedProductRecommendationsOutput = z.infer<
  typeof PersonalizedProductRecommendationsOutputSchema
>;

export async function personalizedProductRecommendations(
  input: PersonalizedProductRecommendationsInput
): Promise<PersonalizedProductRecommendationsOutput> {
  return personalizedProductRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedProductRecommendationsPrompt',
  input: {schema: PersonalizedProductRecommendationsInputSchema},
  output: {schema: PersonalizedProductRecommendationsOutputSchema},
  model: 'googleai/gemini-2.5-flash',
  prompt: `You are an expert e-commerce recommendation engine specializing in sneakers.

  Based on the user's browsing history and preferences, provide personalized product recommendations.

  Browsing History: {{{browsingHistory}}}
  Preferences: {{{preferences}}}

  Return at most {{numberOfRecommendations}} recommendations.

  Format the output as a JSON array of product recommendations, including productId, productName, productDescription, imageUrl, and price.
  `,
});

const personalizedProductRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedProductRecommendationsFlow',
    inputSchema: PersonalizedProductRecommendationsInputSchema,
    outputSchema: PersonalizedProductRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);