import type { Product, Category } from './types';

const categories: Category[] = [
  { id: 1, name: 'Textiles', slug: 'textiles', imageId: 'category-textiles' },
  { id: 2, name: 'Ceramics', slug: 'ceramics', imageId: 'category-ceramics' },
  { id: 3, name: 'Leather Goods', slug: 'leather-goods', imageId: 'category-leather' },
  { id: 4, name: 'Spices', slug: 'spices', imageId: 'category-spices' },
  { id: 5, name: 'Lanterns', slug: 'lanterns', imageId: 'category-lanterns' },
  { id: 6, name: 'Jewelry', slug: 'jewelry', imageId: 'category-jewelry' },
];

const products: Product[] = [
  { id: 'prod_1', name: 'Painted Ceramic Tagine', slug: 'painted-ceramic-tagine', description: 'A beautiful hand-painted ceramic tagine, perfect for slow-cooking flavorful stews. Adds an authentic touch to your kitchen.', categoryId: 2, price: 75.00, imageId: 'product-1', rating: 4.8, stock: 15 },
  { id: 'prod_2', name: 'Embroidered Leather Pouf', slug: 'embroidered-leather-pouf', description: 'Genuine leather pouf, hand-stitched with silk thread. A versatile piece for seating or as a footrest.', categoryId: 3, price: 120.00, imageId: 'product-2', rating: 4.9, stock: 8 },
  { id: 'prod_3', name: 'Moroccan Tea Glasses', slug: 'moroccan-tea-glasses', description: 'Set of six traditional Moroccan tea glasses with intricate gold patterns. Perfect for mint tea.', categoryId: 2, price: 45.00, imageId: 'product-3', rating: 4.7, stock: 30 },
  { id: 'prod_4', name: 'Ornate Serving Tray', slug: 'ornate-serving-tray', description: 'Silver-plated serving tray with detailed engravings and handles. Ideal for serving drinks and snacks.', categoryId: 5, price: 90.00, imageId: 'product-4', rating: 4.6, stock: 12 },
  { id: 'prod_5', name: 'Berber Wool Rug', slug: 'berber-wool-rug', description: 'Handwoven wool rug featuring traditional Berber symbols. Soft, durable, and a timeless addition to any room.', categoryId: 1, price: 350.00, imageId: 'product-5', rating: 4.9, stock: 5 },
  { id: 'prod_6', name: 'Pure Argan Oil Set', slug: 'pure-argan-oil-set', description: 'A set of cosmetic-grade pure argan oil for hair and skin, rich in vitamin E and antioxidants.', categoryId: 6, price: 55.00, imageId: 'product-6', rating: 4.8, stock: 25 },
  { id: 'prod_7', name: 'Babouche Slippers', slug: 'babouche-slippers', description: 'Comfortable and stylish handmade leather slippers. Perfect for indoor wear.', categoryId: 3, price: 40.00, imageId: 'product-7', rating: 4.5, stock: 40 },
  { id: 'prod_8', name: 'Zellige Mosaic Mirror', slug: 'zellige-mosaic-mirror', description: 'Wall mirror framed with hand-cut Zellige mosaic tiles. A stunning piece of art.', categoryId: 2, price: 180.00, imageId: 'product-8', rating: 4.9, stock: 7 },
  { id: 'prod_9', name: 'Hanging Metal Lantern', slug: 'hanging-metal-lantern', description: 'An intricately designed metal lantern with colored glass panels to cast a warm, ambient light.', categoryId: 5, price: 65.00, imageId: 'product-9', rating: 4.7, stock: 18 },
  { id: 'prod_10', name: 'Exotic Spice Collection', slug: 'exotic-spice-collection', description: 'A curated collection of 8 essential Moroccan spices, including Ras El Hanout, Cumin, and Turmeric.', categoryId: 4, price: 35.00, imageId: 'product-10', rating: 4.8, stock: 50 },
  { id: 'prod_11', name: 'Thuys Wood Jewelry Box', slug: 'thuya-wood-jewelry-box', description: 'Handcrafted from aromatic Thuya wood, this box is perfect for storing your precious jewelry.', categoryId: 6, price: 85.00, imageId: 'product-11', rating: 4.9, stock: 11 },
  { id: 'prod_12', name: 'Handwoven Silk Scarf', slug: 'handwoven-silk-scarf', description: 'A luxurious and vibrant silk scarf, handwoven by artisans. A perfect accessory for any outfit.', categoryId: 1, price: 60.00, imageId: 'product-12', rating: 4.6, stock: 22 },
];


export function getProducts() {
  return products;
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string) {
    return products.find((p) => p.id === id);
}

export function getFeaturedProducts(count: number) {
  return [...products].sort((a, b) => b.rating - a.rating).slice(0, count);
}

export function getCategories() {
  return categories;
}

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}
