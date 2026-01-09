"use client";

import { useState } from "react";
import { personalizedProductRecommendations } from "@/ai/flows/personalized-product-recommendations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { ProductCardSkeleton } from "./product-card";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/products";

export function Recommendations() {
  const [preferences, setPreferences] = useState("Nike, lifestyle");
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<Product[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setRecommendations(null);

    try {
      const result = await personalizedProductRecommendations({
        browsingHistory: "1, 4, 7", // Simulated browsing history
        preferences,
        numberOfRecommendations: 5,
      });
      setRecommendations(result.recommendations);
    } catch (err) {
      setError("Failed to get recommendations. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container py-12 md:py-20">
      <div className="mb-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">Just For You</h2>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Tell us what you like, and our AI will find your next perfect pair.
        </p>
      </div>

      <Card className="max-w-2xl mx-auto mb-12 bg-secondary/30">
        <CardHeader>
          <CardTitle>Find Your Match</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-grow">
              <Label htmlFor="preferences" className="sr-only">Your Preferences</Label>
              <Input
                id="preferences"
                type="text"
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
                placeholder="e.g., Adidas, running, white"
                disabled={loading}
              />
              <p className="text-xs text-muted-foreground mt-1">
                Enter brands, styles, or colors you like, separated by commas.
              </p>
            </div>
            <Button type="submit" disabled={loading}>
              {loading ? "Thinking..." : "Get Recommendations"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {[...Array(5)].map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      )}

      {error && <p className="text-center text-destructive">{error}</p>}

      {recommendations && recommendations.length > 0 && (
        <Carousel opts={{ align: "start", loop: true }} className="w-full">
          <CarouselContent>
            {recommendations.map((rec) => (
              <CarouselItem key={rec.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                <div className="p-1">
                <Link href={`/product/${rec.id}`} className="block h-full">
                  <Card className="overflow-hidden h-full flex flex-col bg-secondary/30 hover:bg-secondary/50">
                    <div className="relative aspect-[4/3] w-full">
                      <Image
                        src={rec.images[0].imageUrl}
                        alt={rec.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover"
                        data-ai-hint={rec.images[0].imageHint}
                      />
                    </div>
                    <div className="p-4 flex-grow flex flex-col">
                      <h3 className="font-semibold text-lg truncate flex-grow">{rec.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 my-2">{rec.description}</p>
                      <div className="flex justify-between items-center mt-2">
                         <p className="font-bold text-lg">${rec.price.toFixed(2)}</p>
                         <Button asChild size="sm">
                           <Link href={`/product/${rec.id}`}>View</Link>
                         </Button>
                      </div>
                    </div>
                  </Card>
                </Link>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      )}
    </section>
  );
}
