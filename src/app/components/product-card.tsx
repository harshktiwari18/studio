"use client";

import Image from "next/image";
import type { Product } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, ShoppingCart, Eye } from "lucide-react";
import { useCart } from "@/app/contexts/cart-context";
import { useWishlist } from "@/app/contexts/wishlist-context";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();
  const { toast } = useToast();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    toast({
      title: "Added to cart!",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToWishlist(product);
    toast({
      title: inWishlist ? "Removed from wishlist" : "Added to wishlist",
      description: `${product.name} is ${inWishlist ? "no longer" : "now"} in your wishlist.`,
    });
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onQuickView(product);
  }

  return (
    <Link href={`/product/${product.id}`} className="block">
      <Card className="group overflow-hidden relative w-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full flex flex-col">
        <CardContent className="p-0 flex flex-col flex-grow">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src={product.images[0].imageUrl}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={product.images[0].imageHint}
            />
            <div className="absolute top-2 right-2 z-10">
              <Button
                size="icon"
                variant="secondary"
                className="rounded-full h-9 w-9 bg-background/70 backdrop-blur-sm hover:bg-background"
                onClick={handleWishlistToggle}
                aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart
                  className={cn(
                    "h-5 w-5 transition-all",
                    inWishlist
                      ? "fill-destructive text-destructive"
                      : "text-foreground"
                  )}
                />
              </Button>
            </div>
            <div className="absolute inset-x-0 bottom-0 z-10 p-4 flex justify-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
              <Button variant="secondary" onClick={handleQuickViewClick} className="flex-1">
                <Eye className="mr-2 h-4 w-4" /> Quick View
              </Button>
              <Button onClick={handleAddToCart} className="flex-1 bg-primary text-primary-foreground">
                <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
              </Button>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </div>
          <div className="p-4 flex flex-col flex-grow">
            <h3 className="font-semibold text-lg truncate flex-grow">{product.name}</h3>
            <p className="text-muted-foreground">{product.brand}</p>
            <p className="font-bold text-lg mt-1">${product.price.toFixed(2)}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export function ProductCardSkeleton() {
  return (
    <Card className="w-full">
      <CardContent className="p-0">
        <Skeleton className="aspect-[4/3] w-full" />
        <div className="p-4 space-y-2">
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-6 w-1/4 mt-2" />
        </div>
      </CardContent>
    </Card>
  );
}
