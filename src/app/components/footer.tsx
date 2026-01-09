import { Footprints, Twitter, Instagram, Facebook } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-secondary/20">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Footprints className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline text-xl text-primary">SneakPeak</span>
          </div>
          <div className="text-center md:text-left text-sm text-muted-foreground mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} SneakPeak. All Rights Reserved.
          </div>
          <div className="flex items-center space-x-2">
            <Button asChild variant="ghost" size="icon">
              <Link href="#" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="icon">
              <Link href="#" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="icon">
              <Link href="#" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
