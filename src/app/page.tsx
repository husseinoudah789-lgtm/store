import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { getCategories, getFeaturedProducts, getProducts } from '@/lib/data';
import ProductCard from '@/components/product-card';
import { ArrowRight } from 'lucide-react';
import RecommendedProducts from '@/components/recommended-products';

import placeholderImages from '@/lib/placeholder-images.json';

export default function Home() {
  const categories = getCategories();
  const featuredProducts = getFeaturedProducts(4);

  const heroImage = placeholderImages.placeholderImages.find(p => p.id === 'hero-souk');

  return (
    <div className="flex flex-col gap-12 md:gap-16 lg:gap-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
          <h1 className="font-headline text-4xl font-bold md:text-5xl lg:text-6xl">
            Welcome to Souk Online
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            Discover unique treasures and handcrafted goods from artisans around the world.
          </p>
          <Button asChild className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
            <Link href="/products">Shop Now</Link>
          </Button>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-headline text-2xl font-bold md:text-3xl">Shop by Category</h2>
          <Button variant="ghost" asChild>
            <Link href="/products">
              See All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const categoryImage = placeholderImages.placeholderImages.find(p => p.id === category.imageId);
            return (
              <Link href={`/products?category=${category.slug}`} key={category.id}>
                <Card className="overflow-hidden transition-transform hover:scale-105 hover:shadow-lg">
                  <CardContent className="relative h-48 p-0">
                    {categoryImage && (
                       <Image
                        src={categoryImage.imageUrl}
                        alt={category.name}
                        data-ai-hint={categoryImage.imageHint}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                      />
                    )}
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <h3 className="font-headline text-center font-bold text-white">
                        {category.name}
                      </h3>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
      
      {/* Featured Products Section */}
      <section className="container mx-auto px-4">
        <h2 className="font-headline text-2xl font-bold md:text-3xl mb-8">Featured Products</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Recommended for You Section */}
      <section className="container mx-auto px-4">
         <h2 className="font-headline text-2xl font-bold md:text-3xl mb-8">Just For You</h2>
        <RecommendedProducts />
      </section>
    </div>
  );
}
