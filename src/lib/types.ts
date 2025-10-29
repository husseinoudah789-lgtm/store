export type Category = {
  id: number;
  name: string;
  slug: string;
  imageId: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  categoryId: number;
  imageId: string;
  rating: number;
  stock: number;
};

export type CartItem = {
  id: string;
  name:string;
  price: number;
  quantity: number;
  image: string;
  slug: string;
};

export type Order = {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered';
};
