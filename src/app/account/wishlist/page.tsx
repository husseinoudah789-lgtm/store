import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart } from 'lucide-react';

export default function WishlistPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Wishlist</CardTitle>
        <CardDescription>Products you've saved for later.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex h-60 flex-col items-center justify-center rounded-lg border-2 border-dashed border-border text-center">
          <Heart className="h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-xl font-semibold">Your wishlist is empty</h3>
          <p className="mt-2 text-muted-foreground">
            Start adding products you love by clicking the heart icon.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
