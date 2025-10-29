'use server';
/**
 * @fileOverview Flow for generating personalized product recommendations based on user history.
 *
 * - generateProductRecommendations - A function that generates product recommendations.
 * - ProductRecommendationInput - The input type for the generateProductRecommendations function.
 * - ProductRecommendationOutput - The return type for the generateProductRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductRecommendationInputSchema = z.object({
  userId: z.string().describe('The ID of the user to generate recommendations for.'),
  browsingHistory: z.array(z.string()).describe('The user browsing history, each element is a product ID.'),
  purchaseHistory: z.array(z.string()).describe('The user purchase history, each element is a product ID.'),
});
export type ProductRecommendationInput = z.infer<typeof ProductRecommendationInputSchema>;

const ProductRecommendationOutputSchema = z.object({
  recommendedProducts: z.array(z.string()).describe('A list of product IDs recommended for the user.'),
});
export type ProductRecommendationOutput = z.infer<typeof ProductRecommendationOutputSchema>;

export async function generateProductRecommendations(input: ProductRecommendationInput): Promise<ProductRecommendationOutput> {
  return productRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'productRecommendationPrompt',
  input: {schema: ProductRecommendationInputSchema},
  output: {schema: ProductRecommendationOutputSchema},
  prompt: `You are an expert product recommendation system.\n
  Given the following user ID: {{{userId}}}\n  Browsing History: {{#each browsingHistory}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}\n  Purchase History: {{#each purchaseHistory}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}\n
  Recommend a list of product IDs that the user is likely to be interested in. Do not include products the user has already purchased.\n  Return only a JSON array of product IDs. Do not include any other explanation or text.\n  Make sure to only return productIDs that exist in the browsing history.\n  `,
});

const productRecommendationFlow = ai.defineFlow(
  {
    name: 'productRecommendationFlow',
    inputSchema: ProductRecommendationInputSchema,
    outputSchema: ProductRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
