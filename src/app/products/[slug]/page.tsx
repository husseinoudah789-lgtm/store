'use client'; // This needs to be a client component for the AddToCartButton

import { notFound } from 'next/navigation';
import { getProductBySlug } from '@/lib/data';
import Image from 'next/image';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Star, Truck } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/hooks/use-cart';
import RecommendedProducts from '@/components/recommended-products';
import { Separator } from '@/components/ui/separator';
import placeholderImages from '@/lib/placeholder-images.json';
import type { Product } from '@/lib/types';

// This part would ideally be in a server component if not for the button
type AddToCartButtonProps = {
  product: Product;
};

function AddToCartButton({ product }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.imageId,
        slug: product.slug,
    }, quantity);
  };

  return (
    <div className="flex items-center gap-4">
      <Input
        type="number"
        min="1"
        max={product.stock}
        value={quantity}
        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
        className="h-12 w-20 text-center text-lg"
      />
      <Button size="lg" className="flex-1 text-lg" onClick={handleAddToCart} disabled={product.stock === 0}>
        Add to Cart
      </Button>
    </div>
  );
}


// Due to the limitation of not being able to have server actions in the same file as `use client`,
// we will make the whole page a client component.
export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  
  if (!product) {
    notFound();
  }

  const productImage = placeholderImages.placeholderImages.find(p => p.id === product.imageId);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
        {/* Product Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square w-full overflow-hidden rounded-lg shadow-lg">
            {productImage && (
                <Image
                    src={productImage.imageUrl}
                    alt={product.name}
                    data-ai-hint={productImage.imageHint}
                    fill
                    className="object-cover"
                    priority
                />
            )}
          </div>
          {/* Thumbnails could go here */}
        </div>

        {/* Product Details */}
        <div className="flex flex-col space-y-6">
          <h1 className="font-headline text-3xl font-bold md:text-4xl">{product.name}</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'text-primary fill-primary' : 'text-muted-foreground/50'}`} />
              ))}
            </div>
            <span className="text-muted-foreground">{product.rating} / 5.0</span>
          </div>
          <p className="text-3xl font-bold">{formatPrice(product.price)}</p>
          <p className="text-muted-foreground text-base leading-relaxed">{product.description}</p>
          
          <div className="rounded-lg border bg-card p-4">
             <div className="flex items-center gap-3">
                <Truck className="h-6 w-6 text-primary"/>
                <div>
                    <p className="font-semibold">Free Shipping</p>
                    <p className="text-sm text-muted-foreground">On all orders over $50</p>
                </div>
            </div>
          </div>

          <AddToCartButton product={product} />

          <p className="text-sm text-muted-foreground">
            {product.stock > 0 ? `In Stock: ${product.stock} items available` : 'Out of Stock'}
          </p>
        </div>
      </div>
      
      <Separator className="my-12" />

      {/* Recommended Products */}
       <section>
         <h2 className="font-headline text-2xl font-bold md:text-3xl mb-8">You Might Also Like</h2>
        <RecommendedProducts />
      </section>

    </div>
  );
}
