"use client";

import Link from "next/link";
import { Heart, ShoppingCart, Footprints } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/app/contexts/cart-context";
import { useWishlist } from "@/app/contexts/wishlist-context";
import { CartPreview } from "./cart-preview";
import { WishlistPreview } from "./wishlist-preview";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

export function Header() {
  const { itemCount } = useCart();
  const { wishlistItems } = useWishlist();
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Footprints className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-xl text-primary">SneakPeak</span>
        </Link>
        <nav className="flex-1">
          {/* Add nav links here if needed */}
        </nav>
        <div className="flex items-center space-x-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open wishlist">
                <Heart className={cn("h-5 w-5", wishlistItems.length > 0 && "fill-destructive text-destructive")} />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[400px] sm:w-[540px]">
              <SheetHeader>
                <SheetTitle>My Wishlist</SheetTitle>
              </SheetHeader>
              <WishlistPreview />
            </SheetContent>
          </Sheet>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative" aria-label="Open cart">
                <ShoppingCart className="h-5 w-5" />
                {isClient && itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {itemCount}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[400px] sm:w-[540px]">
              <SheetHeader>
                <SheetTitle>My Cart</SheetTitle>
              </SheetHeader>
              <CartPreview />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
