"use client";

import Image from "next/image";
import { useCart } from "@/app/contexts/cart-context";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { Input } from "@/components/ui/input";

export function CartPreview() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, itemCount } = useCart();

  return (
    <div className="h-full flex flex-col">
      {itemCount === 0 ? (
        <div className="flex-grow flex flex-col items-center justify-center text-center text-muted-foreground">
          <ShoppingBag className="w-16 h-16 mb-4" />
          <h3 className="text-lg font-semibold">Your cart is empty</h3>
          <p className="text-sm">Add some sneakers to get started.</p>
        </div>
      ) : (
        <>
          <ScrollArea className="flex-grow pr-4 -mr-4 my-4">
            <div className="space-y-4">
              {cartItems.map(item => (
                <div key={item.product.id} className="flex items-start space-x-4">
                  <div className="relative w-24 h-24 rounded-md overflow-hidden">
                    <Image
                      src={item.product.images[0].imageUrl}
                      alt={item.product.name}
                      fill
                      sizes="100px"
                      className="object-cover"
                      data-ai-hint={item.product.images[0].imageHint}
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm">{item.product.name}</h4>
                    <p className="text-sm text-muted-foreground">${item.product.price.toFixed(2)}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>
                        <Minus className="h-4 w-4" />
                      </Button>
                      <Input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value) || 1)}
                        className="h-8 w-14 text-center"
                      />
                      <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => removeFromCart(item.product.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
          <div className="border-t pt-4">
            <div className="flex justify-between font-semibold">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">Shipping and taxes calculated at checkout.</p>
            <Button size="lg" className="w-full mt-4 bg-accent hover:bg-accent/90">
              Proceed to Checkout
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
