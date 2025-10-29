import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Package, Twitter, Instagram, Facebook } from 'lucide-react';

function Footer() {
  return (
    <footer className="border-t bg-card text-card-foreground">
      <div className="container mx-auto grid grid-cols-1 gap-8 px-4 py-12 md:grid-cols-4">
        <div className="flex flex-col space-y-4">
          <Link href="/" className="flex items-center space-x-2">
            <Package className="h-6 w-6" />
            <span className="font-bold text-lg">Souk Online</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            Authentic goods from global artisans.
          </p>
          <div className="flex space-x-4">
            <Link href="#" aria-label="Twitter">
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-foreground" />
            </Link>
            <Link href="#" aria-label="Instagram">
              <Instagram className="h-5 w-5 text-muted-foreground hover:text-foreground" />
            </Link>
            <Link href="#" aria-label="Facebook">
              <Facebook className="h-5 w-5 text-muted-foreground hover:text-foreground" />
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Shop</h3>
          <ul className="space-y-2">
            <li><Link href="/products" className="text-sm text-muted-foreground hover:text-foreground">All Products</Link></li>
            <li><Link href="/products?category=textiles" className="text-sm text-muted-foreground hover:text-foreground">Textiles</Link></li>
            <li><Link href="/products?category=ceramics" className="text-sm text-muted-foreground hover:text-foreground">Ceramics</Link></li>
            <li><Link href="/products?category=jewelry" className="text-sm text-muted-foreground hover:text-foreground">Jewelry</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Support</h3>
          <ul className="space-y-2">
            <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Contact Us</Link></li>
            <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">FAQ</Link></li>
            <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Shipping & Returns</Link></li>
            <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Stay Connected</h3>
          <p className="mb-2 text-sm text-muted-foreground">Subscribe to our newsletter for updates and special offers.</p>
          <form className="flex space-x-2">
            <Input type="email" placeholder="Your email" className="max-w-xs flex-1" />
            <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">Subscribe</Button>
          </form>
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Souk Online. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
