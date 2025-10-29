'use server';

import { generateProductRecommendations } from '@/ai/flows/personalized-product-recommendations';
import { getProducts } from '@/lib/data';

// In a real application, you would fetch this data based on the logged-in user.
const mockUserData = {
  userId: 'user-12345',
  browsingHistory: ['prod_2', 'prod_7', 'prod_5', 'prod_9'],
  purchaseHistory: ['prod_1', 'prod_3'],
};

export async function getRecommendations() {
  try {
    const allProducts = getProducts();
    const availableProductIds = allProducts.map(p => p.id);

    // Filter browsing history to only include available products
    const validBrowsingHistory = mockUserData.browsingHistory.filter(id => availableProductIds.includes(id));

    if (validBrowsingHistory.length === 0) {
      console.log("No valid browsing history to generate recommendations.");
      return [];
    }

    const recommendations = await generateProductRecommendations({
      ...mockUserData,
      browsingHistory: validBrowsingHistory,
    });
    
    return recommendations.recommendedProducts;
  } catch (error) {
    console.error('Error getting recommendations:', error);
    return [];
  }
}
