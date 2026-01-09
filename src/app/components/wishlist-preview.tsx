"use client";

import Image from "next/image";
import { useWishlist } from "@/app/contexts/wishlist-context";
import { useCart } from "@/app/contexts/cart-context";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { HeartCrack, ShoppingCart, Frown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function WishlistPreview() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (product) => {
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.name} is now in your cart.`,
    });
  };

  return (
    <div className="h-full flex flex-col">
      {wishlistItems.length === 0 ? (
        <div className="flex-grow flex flex-col items-center justify-center text-center text-muted-foreground">
          <Frown className="w-16 h-16 mb-4" />
          <h3 className="text-lg font-semibold">Your wishlist is empty</h3>
          <p className="text-sm">Add your favorite sneakers to keep track of them.</p>
        </div>
      ) : (
        <ScrollArea className="flex-grow pr-4 -mr-4 my-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {wishlistItems.map(product => (
              <div key={product.id} className="border rounded-lg p-2 flex flex-col">
                <div className="relative w-full aspect-square rounded-md overflow-hidden mb-2">
                  <Image
                    src={product.images[0].imageUrl}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 250px"
                    className="object-cover"
                    data-ai-hint={product.images[0].imageHint}
                  />
                </div>
                <h4 className="font-semibold text-sm flex-grow">{product.name}</h4>
                <p className="text-sm text-muted-foreground mb-2">${product.price.toFixed(2)}</p>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" className="w-full" onClick={() => handleAddToCart(product)}>
                    <ShoppingCart className="h-4 w-4 mr-2" /> Add
                  </Button>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => removeFromWishlist(product.id)}>
                    <HeartCrack className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      )}
    </div>
  );
}
