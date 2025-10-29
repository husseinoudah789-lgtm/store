'use client';

import { useEffect, useState } from 'react';
import { getProductById } from '@/lib/data';
import type { Product } from '@/lib/types';
import { getRecommendations } from '@/app/actions';
import ProductCard from './product-card';
import { Skeleton } from './ui/skeleton';

function RecommendedProducts() {
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecommendations() {
      try {
        const productIds = await getRecommendations();
        if (productIds) {
          const products = productIds
            .map(id => getProductById(id))
            .filter((p): p is Product => p !== undefined);
          setRecommendedProducts(products);
        }
      } catch (error) {
        console.error('Failed to fetch recommendations:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchRecommendations();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex flex-col space-y-3">
            <Skeleton className="h-[250px] w-full rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (recommendedProducts.length === 0) {
    return null; // Don't render the section if there are no recommendations
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {recommendedProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default RecommendedProducts;
