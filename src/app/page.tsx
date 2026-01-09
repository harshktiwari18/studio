import { HeroSection } from '@/app/components/hero-section';
import { ProductView } from '@/app/components/product-view';
import { Recommendations } from '@/app/components/recommendations';
import { products } from '@/lib/products';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProductView allProducts={products} />
      <Recommendations />
    </>
  );
}
