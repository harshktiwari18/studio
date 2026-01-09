import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const imageMap = new Map(PlaceHolderImages.map(img => [img.id, img]));

export interface Product {
  id: string;
  name: string;
  brand: 'Nike' | 'Adidas' | 'Puma' | 'New Balance';
  style: 'Lifestyle' | 'Running' | 'Basketball' | 'Training';
  price: number;
  description: string;
  images: ImagePlaceholder[];
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Cosmic Glide',
    brand: 'Nike',
    style: 'Lifestyle',
    price: 120.00,
    description: 'Walk on clouds with the Cosmic Glide. Featuring a revolutionary cushioning system and a sleek, futuristic design.',
    images: [imageMap.get('sneaker1')!, imageMap.get('sneaker9_carousel1')!, imageMap.get('sneaker9_carousel2')!],
  },
  {
    id: '2',
    name: 'Apex Runner',
    brand: 'Adidas',
    style: 'Running',
    price: 150.00,
    description: 'Engineered for peak performance, the Apex Runner combines responsive Boost technology with a lightweight, breathable upper.',
    images: [imageMap.get('sneaker2')!, imageMap.get('sneaker9_carousel1')!, imageMap.get('sneaker9_carousel2')!],
  },
  {
    id: '3',
    name: 'Shadow High-Top',
    brand: 'Puma',
    style: 'Basketball',
    price: 110.00,
    description: 'Dominate the court with the Shadow High-Top. Offers superior ankle support and a high-traction sole for explosive moves.',
    images: [imageMap.get('sneaker3')!, imageMap.get('sneaker9_carousel1')!, imageMap.get('sneaker9_carousel2')!],
  },
  {
    id: '4',
    name: 'Pure White',
    brand: 'New Balance',
    style: 'Lifestyle',
    price: 90.00,
    description: 'A timeless classic. The Pure White offers exceptional comfort and a minimalist design that pairs with anything.',
    images: [imageMap.get('sneaker4')!, imageMap.get('sneaker9_carousel1')!, imageMap.get('sneaker9_carousel2')!],
  },
  {
    id: '5',
    name: 'Ignite Pro',
    brand: 'Puma',
    style: 'Training',
    price: 95.00,
    description: 'Power through your workouts. The Ignite Pro is built for stability and flexibility during high-intensity training.',
    images: [imageMap.get('sneaker5')!, imageMap.get('sneaker9_carousel1')!, imageMap.get('sneaker9_carousel2')!],
  },
  {
    id: '6',
    name: 'Velocity Trainer',
    brand: 'Adidas',
    style: 'Running',
    price: 130.00,
    description: 'Feel the speed. The Velocity Trainer features a lightweight frame and energy-returning midsole for your fastest runs yet.',
    images: [imageMap.get('sneaker6')!, imageMap.get('sneaker9_carousel1')!, imageMap.get('sneaker9_carousel2')!],
  },
  {
    id: '7',
    name: 'Aura Wave',
    brand: 'Nike',
    style: 'Lifestyle',
    price: 160.00,
    description: 'Make a statement with the Aura Wave. Its unique silhouette and bold colorways are sure to turn heads.',
    images: [imageMap.get('sneaker7')!, imageMap.get('sneaker9_carousel1')!, imageMap.get('sneaker9_carousel2')!],
  },
  {
    id: '8',
    name: 'Foundation Canvas',
    brand: 'New Balance',
    style: 'Lifestyle',
    price: 75.00,
    description: 'Back to basics. The Foundation Canvas is a durable, comfortable, and versatile sneaker for everyday wear.',
    images: [imageMap.get('sneaker8')!, imageMap.get('sneaker9_carousel1')!, imageMap.get('sneaker9_carousel2')!],
  },
];

export const brands = [...new Set(products.map(p => p.brand))];
export const styles = [...new Set(products.map(p => p.style))];
