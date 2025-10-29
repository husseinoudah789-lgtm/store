'use client';

import { createContext, useState, ReactNode, useContext } from 'react';
import type { CartItem } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import CartSheet from '@/components/cart-sheet';

type CartContextType = {
  cart: {
    items: CartItem[];
    addToCart: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
    removeFromCart: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
  };
  sheet: {
    isOpen: boolean;
    setOpen: (open: boolean) => void;
  };
};

export const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setOpen] = useState(false);
  const { toast } = useToast();

  const addToCart = (newItem: Omit<CartItem, 'quantity'>, quantity: number = 1) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === newItem.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === newItem.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { ...newItem, quantity }];
    });

    toast({
      title: 'Added to cart',
      description: quantity > 1
        ? `${quantity} x ${newItem.name} have been added to your cart.`
        : `${newItem.name} has been added to your cart.`,
    });
    setOpen(true);
  };

  const removeFromCart = (id: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  return (
    <CartContext.Provider value={{ cart: { items, addToCart, removeFromCart, updateQuantity, clearCart }, sheet: { isOpen, setOpen } }}>
      {children}
      <CartSheet />
    </CartContext.Provider>
  );
}

export const useCartSheet = () => {
    const context = useContext(CartContext);
    if(context === undefined) {
        throw new Error('useCartSheet must be used within a CartProvider');
    }
    return context.sheet;
}
