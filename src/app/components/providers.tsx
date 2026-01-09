"use client";

import type { ReactNode } from 'react';
import { CartProvider } from '@/app/contexts/cart-context';
import { WishlistProvider } from '@/app/contexts/wishlist-context';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <WishlistProvider>
        {children}
      </WishlistProvider>
    </CartProvider>
  );
}
