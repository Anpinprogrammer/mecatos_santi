'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { MinusCircle, PlusCircle, Trash2, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const products = [
  { id: 'taco-al-pastor', name: 'Tacos al Pastor', price: 2.5 },
  { id: 'burrito-carne-asada', name: 'Burrito (Asada)', price: 8.0 },
  { id: 'quesadilla-cheese', name: 'Quesadilla', price: 6.5 },
  { id: 'nachos-supreme', name: 'Nachos Supreme', price: 9.0 },
  { id: 'horchata-drink', name: 'Horchata', price: 3.0 },
  { id: 'guacamole-chips', name: 'Guac & Chips', price: 5.5 },
  { id: 'taco-fish', name: 'Fish Taco', price: 3.5 },
  { id: 'jarritos-soda', name: 'Jarritos Soda', price: 2.5 },
];

type OrderItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export default function POSPage() {
  const [order, setOrder] = useState<OrderItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const addToOrder = (product: typeof products[0]) => {
    setOrder((currentOrder) => {
      const existingItem = currentOrder.find((item) => item.id === product.id);
      if (existingItem) {
        return currentOrder.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...currentOrder, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setOrder((currentOrder) => {
      return currentOrder
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0);
    });
  };

  const removeFromOrder = (id: string) => {
    setOrder((currentOrder) => currentOrder.filter((item) => item.id !== id));
  };
  
  const getImageForProduct = (id: string) => {
    return PlaceHolderImages.find((img) => img.id === id);
  }

  const handleCheckout = () => {
    toast({
        title: "Order Placed!",
        description: `Total: $${total.toFixed(2)}`,
    });
    setOrder([]);
  }

  const subtotal = order.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-theme(spacing.28))]">
      <div className="lg:col-span-2">
        <Card className="h-full flex flex-col">
          <CardHeader>
            <Input 
              placeholder="Search for products..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </CardHeader>
          <ScrollArea className="flex-1">
            <div className="p-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredProducts.map((product) => {
                const img = getImageForProduct(product.id);
                return (
                  <Card
                    key={product.id}
                    className="cursor-pointer hover:shadow-lg transition-shadow overflow-hidden"
                    onClick={() => addToOrder(product)}
                  >
                    {img && (
                        <Image
                            src={img.imageUrl}
                            alt={img.description}
                            data-ai-hint={img.imageHint}
                            width={400}
                            height={300}
                            className="object-cover aspect-[4/3]"
                        />
                    )}
                    <CardFooter className="p-3 flex-col items-start">
                      <p className="font-semibold text-sm">{product.name}</p>
                      <p className="text-sm text-muted-foreground">${product.price.toFixed(2)}</p>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </ScrollArea>
        </Card>
      </div>

      <div className="lg:col-span-1">
        <Card className="h-full flex flex-col">
          <CardHeader>
            <CardTitle>Current Order</CardTitle>
          </CardHeader>
          <ScrollArea className="flex-1">
            <CardContent className="space-y-4">
              {order.length === 0 ? (
                <p className="text-muted-foreground text-center py-10">
                  No items in order.
                </p>
              ) : (
                order.map((item) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.id, -1)}>
                        <MinusCircle className="h-4 w-4" />
                      </Button>
                      <span className="font-medium w-4 text-center">{item.quantity}</span>
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.id, 1)}>
                        <PlusCircle className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="w-16 text-right font-medium">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive/80 hover:text-destructive" onClick={() => removeFromOrder(item.id)}>
                      <XCircle className="h-4 w-4" />
                    </Button>
                  </div>
                ))
              )}
            </CardContent>
          </ScrollArea>
          {order.length > 0 && (
            <CardFooter className="flex-col !p-0">
                <div className="w-full p-4 space-y-2">
                    <Separator />
                    <div className="flex justify-between text-sm">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span>Tax (8%)</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                </div>
              <div className="grid grid-cols-2 gap-2 w-full p-4 border-t bg-muted/20">
                <Button variant="outline" onClick={() => setOrder([])}>
                  <Trash2 className="mr-2 h-4 w-4"/>
                  Clear
                </Button>
                <Button onClick={handleCheckout}>Checkout</Button>
              </div>
            </CardFooter>
          )}
        </Card>
      </div>
    </div>
  );
}
