'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { getCategories, getProducts } from '@/lib/data';
import ProductCard from '@/components/product-card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { Search } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

const allProducts = getProducts();
const allCategories = getCategories();
const maxPrice = Math.ceil(Math.max(...allProducts.map(p => p.price)));

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearchTerm = searchParams.get('search') || '';

  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState([0, maxPrice]);

  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const categoryMatch =
        selectedCategory === 'all' || getCategories().find(c => c.id === product.categoryId)?.slug === selectedCategory;
      const searchMatch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
      return categoryMatch && searchMatch && priceMatch;
    });
  }, [searchTerm, selectedCategory, priceRange]);

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="font-headline text-4xl font-bold">Our Products</h1>
        <p className="text-muted-foreground mt-2">Explore our collection of handcrafted goods.</p>
      </header>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        {/* Filters Sidebar */}
        <aside className="md:col-span-1">
          <div className="sticky top-24 space-y-8">
            <div>
              <h3 className="mb-4 text-lg font-semibold">Search</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Separator />

            <div>
              <h3 className="mb-4 text-lg font-semibold">Categories</h3>
              <RadioGroup
                value={selectedCategory}
                onValueChange={setSelectedCategory}
                className="space-y-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="all" id="cat-all" />
                  <Label htmlFor="cat-all">All</Label>
                </div>
                {allCategories.map((category) => (
                  <div key={category.id} className="flex items-center space-x-2">
                    <RadioGroupItem value={category.slug} id={`cat-${category.slug}`} />
                    <Label htmlFor={`cat-${category.slug}`}>{category.name}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
            
            <Separator />
            
            <div>
              <h3 className="mb-4 text-lg font-semibold">Price Range</h3>
              <Slider
                min={0}
                max={maxPrice}
                step={10}
                value={priceRange}
                onValueChange={(value) => setPriceRange(value)}
                className="w-full"
              />
              <div className="mt-2 flex justify-between text-sm text-muted-foreground">
                <span>{formatPrice(priceRange[0])}</span>
                <span>{formatPrice(priceRange[1])}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <main className="md:col-span-3">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border h-96 text-center">
              <h3 className="text-2xl font-semibold">No Products Found</h3>
              <p className="mt-2 text-muted-foreground">
                Try adjusting your filters or search term.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
