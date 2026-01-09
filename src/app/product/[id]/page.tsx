'use client';

import { useParams } from 'next/navigation';
import { products, type Product } from '@/lib/products';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '@/app/contexts/cart-context';
import { useWishlist } from '@/app/contexts/wishlist-context';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { ProductCard } from '@/app/components/product-card';
import { useState } from 'react';
import { ProductQuickView } from '@/app/components/product-quick-view';

export default function ProductPage() {
  const params = useParams();
  const { id } = params;
  const product = products.find((p) => p.id === id);

  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();
  const { toast } = useToast();
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);


  if (!product) {
    return (
      <div className="container py-12 md:py-20 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <p className="text-muted-foreground">The product you are looking for does not exist.</p>
      </div>
    );
  }
  
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: 'Added to cart!',
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleWishlistToggle = () => {
    addToWishlist(product);
    toast({
      title: inWishlist ? 'Removed from wishlist' : 'Added to wishlist',
      description: `${product.name} is ${inWishlist ? 'no longer' : 'now'} in your wishlist.`,
    });
  };
  
  const relatedProducts = products.filter(p => p.style === product.style && p.id !== product.id).slice(0, 4);
  
  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
  };


  return (
    <div className="container py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <Carousel className="w-full">
            <CarouselContent>
              {product.images.map((img, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-square relative w-full overflow-hidden rounded-lg border">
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
        <div>
          <h1 className="text-4xl font-bold font-headline mb-2">{product.name}</h1>
          <p className="text-xl text-muted-foreground font-semibold mb-4">{product.brand} - {product.style}</p>
          <p className="text-4xl font-bold mb-6">${product.price.toFixed(2)}</p>
          <p className="text-muted-foreground mb-8 leading-relaxed">{product.description}</p>
          
          <div className="flex items-center gap-4">
            <Button size="lg" onClick={handleAddToCart} className="flex-1 bg-accent hover:bg-accent/90">
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
            <Button size="lg" variant="outline" onClick={handleWishlistToggle} aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}>
              <Heart className={cn("h-6 w-6", inWishlist ? "fill-destructive text-destructive" : "")} />
            </Button>
          </div>
        </div>
      </div>
      
      {relatedProducts.length > 0 && (
        <div className="mt-20">
          <h2 className="text-3xl font-bold font-headline mb-8 text-center">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} onQuickView={handleQuickView} />
            ))}
          </div>
        </div>
      )}
      
      <ProductQuickView
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onOpenChange={(open) => !open && setSelectedProduct(null)}
      />
    </div>
  );
}
