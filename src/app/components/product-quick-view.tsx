"use client";

import Image from "next/image";
import type { Product } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/app/contexts/cart-context";
import { useToast } from "@/hooks/use-toast";

interface ProductQuickViewProps {
  product: Product | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductQuickView({ product, isOpen, onOpenChange }: ProductQuickViewProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: "Added to cart!",
      description: `${product.name} has been added to your cart.`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl p-0">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-4 md:p-0">
            <Carousel className="w-full">
              <CarouselContent>
                {product.images.map((img, index) => (
                  <CarouselItem key={index}>
                    <div className="aspect-square relative w-full overflow-hidden md:rounded-l-lg">
                      <Image
                        src={img.imageUrl}
                        alt={`${product.name} image ${index + 1}`}
                        fill
                        className="object-cover"
                        data-ai-hint={img.imageHint}
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>
          </div>
          <div className="p-6 flex flex-col justify-center">
            <DialogHeader>
              <DialogTitle className="text-3xl font-headline font-bold mb-2">{product.name}</DialogTitle>
              <DialogDescription className="text-base">
                <span className="font-semibold text-muted-foreground">{product.brand} - {product.style}</span>
              </DialogDescription>
            </DialogHeader>
            <p className="text-muted-foreground my-4">{product.description}</p>
            <div className="flex items-baseline space-x-2 my-4">
              <span className="text-3xl font-bold">${product.price.toFixed(2)}</span>
            </div>
            <Button size="lg" onClick={handleAddToCart} className="w-full bg-accent hover:bg-accent/90">
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
