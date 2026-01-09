"use client";

import type { Product } from "@/lib/products";
import { useState, useMemo, useEffect } from "react";
import { ProductCard, ProductCardSkeleton } from "./product-card";
import { ProductQuickView } from "./product-quick-view";
import { Filters, type FilterState } from "./filters";

interface ProductViewProps {
  allProducts: Product[];
}

export function ProductView({ allProducts }: ProductViewProps) {
  const [filters, setFilters] = useState<FilterState>({
    brands: [],
    styles: [],
    priceRange: [0, 200],
    sortBy: 'price-asc',
  });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredAndSortedProducts = useMemo(() => {
    let products = [...allProducts];

    // Filter by brand
    if (filters.brands.length > 0) {
      products = products.filter(p => filters.brands.includes(p.brand));
    }

    // Filter by style
    if (filters.styles.length > 0) {
      products = products.filter(p => filters.styles.includes(p.style));
    }

    // Filter by price
    products = products.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);

    // Sort
    switch (filters.sortBy) {
      case 'price-asc':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        products.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        products.sort((a, b) => b.name.localeCompare(a.name));
        break;
    }

    return products;
  }, [allProducts, filters]);

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
  };

  return (
    <section id="products" className="container py-12 md:py-20">
      <div className="mb-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">Explore Our Collection</h2>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Hand-picked selection of the finest sneakers. Filter by brand, style, and price to find your next favorite pair.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <Filters onFilterChange={setFilters} />
        </div>
        <div className="lg:col-span-3">
          {filteredAndSortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredAndSortedProducts.map(product => (
                <ProductCard key={product.id} product={product} onQuickView={handleQuickView} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-20 bg-card rounded-lg">
              <h3 className="text-xl font-semibold">No Products Found</h3>
              <p className="text-muted-foreground mt-2">Try adjusting your filters.</p>
            </div>
          )}
        </div>
      </div>
      
      {isClient && (
        <ProductQuickView
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onOpenChange={(open) => !open && setSelectedProduct(null)}
        />
      )}
    </section>
  );
}
