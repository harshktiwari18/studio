import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

export function HeroSection() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero');

  return (
    <section className="relative h-[60vh] md:h-[80vh] w-full flex items-center justify-center text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          priority
          className="object-cover object-top"
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
      <div className="relative z-10 max-w-4xl px-4 mt-20">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-headline tracking-tighter mb-4 text-shadow-lg animate-fade-in-down text-foreground">
          Find Your Perfect Pair
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl mb-8 text-muted-foreground animate-fade-in-up">
          Discover the latest trends and timeless classics. The ultimate destination for sneaker enthusiasts.
        </p>
        <Link href="#products">
          <Button size="lg" className="text-lg px-8 py-6 animate-fade-in">
            Shop Now
          </Button>
        </Link>
      </div>
    </section>
  );
}

// Simple CSS for text-shadow and animations
const styles = `
  .text-shadow-lg {
    text-shadow: 0 4px 10px rgba(0, 0, 0, 0.5);
  }

  @keyframes fade-in-down {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fade-in-up {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .animate-fade-in-down {
    animation: fade-in-down 0.8s ease-out forwards;
  }
  .animate-fade-in-up {
    animation: fade-in-up 0.8s ease-out 0.2s forwards;
    opacity: 0;
  }
  .animate-fade-in {
    animation: fade-in 0.8s ease-out 0.4s forwards;
    opacity: 0;
  }
`;

// Inject styles into the head
if (typeof window !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}
