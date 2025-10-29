'use client';

import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';

const checkoutSchema = z.object({
  email: z.string().email(),
  shippingName: z.string().min(2, 'Name is too short'),
  shippingAddress: z.string().min(5, 'Address is too short'),
  shippingCity: z.string().min(2, 'City is too short'),
  shippingState: z.string().min(2, 'State is too short'),
  shippingZip: z.string().min(5, 'Zip code is too short'),
  cardName: z.string().min(2, 'Name on card is required'),
  cardNumber: z.string().length(16, 'Card number must be 16 digits'),
  cardExpiry: z.string().regex(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/, 'Invalid expiry date (MM/YY)'),
  cardCvc: z.string().length(3, 'CVC must be 3 digits'),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { items, clearCart } = useCart();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: '',
      shippingName: '',
      shippingAddress: '',
      shippingCity: '',
      shippingState: '',
      shippingZip: '',
      cardName: '',
      cardNumber: '',
      cardExpiry: '',
      cardCvc: '',
    },
  });

  if (items.length === 0) {
    // This could be a redirect in a useEffect, but for simplicity:
    return (
        <div className="container mx-auto px-4 py-16 text-center">
            <h1 className="text-3xl font-bold">Your Cart is Empty</h1>
            <p className="mt-4 text-muted-foreground">You can't checkout with an empty cart.</p>
            <Button asChild className="mt-8">
                <Link href="/products">Go Shopping</Link>
            </Button>
        </div>
    );
  }

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 10;
  const total = subtotal + shipping;

  const onSubmit = (data: CheckoutFormValues) => {
    console.log('Order submitted:', data);
    toast({
      title: 'Order Placed!',
      description: 'Thank you for your purchase.',
    });
    clearCart();
    router.push('/order-confirmation');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping Information */}
            <Card>
              <CardHeader><CardTitle>Shipping Information</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField name="email" render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Email</FormLabel>
                    <FormControl><Input {...field} placeholder="you@example.com" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField name="shippingName" render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Full Name</FormLabel>
                    <FormControl><Input {...field} placeholder="John Doe" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField name="shippingAddress" render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Address</FormLabel>
                    <FormControl><Input {...field} placeholder="123 Main St" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField name="shippingCity" render={({ field }) => (
                  <FormItem>
                    <FormLabel>City</FormLabel>
                    <FormControl><Input {...field} placeholder="Anytown" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField name="shippingState" render={({ field }) => (
                  <FormItem>
                    <FormLabel>State</FormLabel>
                    <FormControl><Input {...field} placeholder="CA" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField name="shippingZip" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Zip Code</FormLabel>
                    <FormControl><Input {...field} placeholder="12345" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </CardContent>
            </Card>

            {/* Payment Information */}
            <Card>
              <CardHeader><CardTitle>Payment Details</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <FormField name="cardName" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name on Card</FormLabel>
                    <FormControl><Input {...field} placeholder="John M Doe" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField name="cardNumber" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Card Number</FormLabel>
                    <FormControl><Input {...field} placeholder="1111222233334444" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="grid grid-cols-2 gap-4">
                  <FormField name="cardExpiry" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Expiry (MM/YY)</FormLabel>
                      <FormControl><Input {...field} placeholder="05/28" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField name="cardCvc" render={({ field }) => (
                    <FormItem>
                      <FormLabel>CVC</FormLabel>
                      <FormControl><Input {...field} placeholder="123" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader><CardTitle>Order Summary</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {items.map(item => {
                  const itemImage = placeholderImages.placeholderImages.find(p => p.id === item.image);
                  return (
                    <div key={item.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="relative h-12 w-12 rounded-md overflow-hidden">
                                {itemImage && <Image src={itemImage.imageUrl} alt={item.name} data-ai-hint={itemImage.imageHint} fill className="object-cover" />}
                                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">{item.quantity}</span>
                            </div>
                            <span className="text-sm font-medium">{item.name}</span>
                        </div>
                        <span className="text-sm">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                )})}
                <Separator />
                <div className="flex justify-between text-sm"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between text-sm"><span>Shipping</span><span>{shipping > 0 ? formatPrice(shipping) : 'Free'}</span></div>
                <Separator />
                <div className="flex justify-between font-bold text-lg"><span>Total</span><span>{formatPrice(total)}</span></div>
              </CardContent>
              <CardFooter>
                <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  Place Order
                </Button>
              </CardFooter>
            </Card>
          </div>
        </form>
      </FormProvider>
    </div>
  );
}
