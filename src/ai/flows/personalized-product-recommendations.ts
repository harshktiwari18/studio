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
import {products, type Product} from '@/lib/products';

const productList = products
  .map(p => `id: ${p.id}, name: ${p.name}, brand: ${p.brand}, style: ${p.style}, description: ${p.description}`)
  .join('\n');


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
    })
  ).describe('An array of personalized product recommendations.'),
});

export type PersonalizedProductRecommendationsOutput = z.infer<
  typeof PersonalizedProductRecommendationsOutputSchema
>;

export async function personalizedProductRecommendations(
  input: PersonalizedProductRecommendationsInput
): Promise<{ recommendations: Product[] }> {
  const result = await personalizedProductRecommendationsFlow(input);
  const recommendedProducts = result.recommendations
    .map(rec => products.find(p => p.id === rec.productId))
    .filter((p): p is Product => !!p);
  
  return { recommendations: recommendedProducts };
}

const prompt = ai.definePrompt({
  name: 'personalizedProductRecommendationsPrompt',
  input: {schema: PersonalizedProductRecommendationsInputSchema},
  output: {schema: PersonalizedProductRecommendationsOutputSchema},
  model: 'googleai/gemini-2.5-flash',
  prompt: `You are an expert e-commerce recommendation engine specializing in sneakers.

  Based on the user's browsing history and preferences, provide personalized product recommendations from the following list of available products.

  Available Products:
  ${productList}

  User's Browsing History (product IDs): {{{browsingHistory}}}
  User's Preferences: {{{preferences}}}

  Return at most {{numberOfRecommendations}} recommendations.

  Only return the 'productId' for each recommended product. Do not include any other details.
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
