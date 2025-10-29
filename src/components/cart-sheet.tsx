'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import { formatPrice } from '@/lib/utils';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Input } from './ui/input';
import { Trash2 } from 'lucide-react';
import { useCartSheet } from '@/context/cart-context';
import placeholderImages from '@/lib/placeholder-images.json';

function CartSheet() {
  const { items, updateQuantity, removeFromCart } = useCart();
  const { isOpen, setOpen } = useCartSheet();

  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
        <SheetHeader className="px-6">
          <SheetTitle>Shopping Cart</SheetTitle>
        </SheetHeader>
        <Separator />
        {items.length > 0 ? (
          <>
            <ScrollArea className="flex-1">
              <div className="flex flex-col gap-6 p-6">
                {items.map((item) => {
                  const itemImage = placeholderImages.placeholderImages.find(p => p.id === item.image);
                  return (
                  <div key={item.id} className="flex items-start gap-4">
                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md">
                     {itemImage && (
                        <Image
                            src={itemImage.imageUrl}
                            alt={item.name}
                            data-ai-hint={itemImage.imageHint}
                            fill
                            className="object-cover"
                        />
                     )}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="font-medium">{formatPrice(item.price)}</p>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <Input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(item.id, parseInt(e.target.value))
                          }
                          className="h-8 w-16"
                          aria-label={`${item.name} quantity`}
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4 text-muted-foreground" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )})}
              </div>
            </ScrollArea>
            <Separator />
            <SheetFooter className="bg-background p-6">
              <div className="flex w-full flex-col gap-4">
                <div className="flex justify-between text-lg font-semibold">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <p className="text-sm text-muted-foreground">Shipping and taxes will be calculated at checkout.</p>
                <div className="flex flex-col gap-2">
                    <Button asChild size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                        <Link href="/checkout" onClick={() => setOpen(false)}>Checkout</Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="w-full">
                        <Link href="/cart" onClick={() => setOpen(false)}>View Cart</Link>
                    </Button>
                </div>
              </div>
            </SheetFooter>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <h3 className="text-xl font-semibold">Your cart is empty</h3>
            <p className="text-muted-foreground">Add some products to get started.</p>
            <Button asChild onClick={() => setOpen(false)}>
              <Link href="/products">Continue Shopping</Link>
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

export default CartSheet;
