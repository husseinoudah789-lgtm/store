import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';

export default function OrderConfirmationPage() {
  return (
    <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center text-center">
      <CheckCircle2 className="h-16 w-16 text-green-500" />
      <h1 className="mt-6 text-3xl font-bold md:text-4xl">Thank You for Your Order!</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Your order has been placed successfully. You will receive an email confirmation shortly with your order details.
      </p>
      <div className="mt-8 flex gap-4">
        <Button asChild>
          <Link href="/">Continue Shopping</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/account/orders">View Orders</Link>
        </Button>
      </div>
    </div>
  );
}
