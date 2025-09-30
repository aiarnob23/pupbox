'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { RefreshCcw } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
}

interface BoxStep5Props {
  products?: Product[];
  onNext: () => void;
  onPrev?: () => void;
  onReplace?: (id: string) => void;
}

const defaultProducts: Product[] = [
  {
    id: '1',
    name: 'Ultra Durable Rope Toy',
    description: 'Perfect for moderate chewers like your pup!',
    price: '$12.99',
    image: '/dog.png', // change to your toy image path
  },
  {
    id: '2',
    name: 'Ultra Durable Rope Toy',
    description: 'Perfect for moderate chewers like your pup!',
    price: '$12.99',
    image: '/dog.png',
  },
  {
    id: '3',
    name: 'Ultra Durable Rope Toy',
    description: 'Perfect for moderate chewers like your pup!',
    price: '$12.99',
    image: '/dog.png',
  },
  {
    id: '4',
    name: 'Ultra Durable Rope Toy',
    description: 'Perfect for moderate chewers like your pup!',
    price: '$12.99',
    image: '/dog.png',
  },
  {
    id: '5',
    name: 'Ultra Durable Rope Toy',
    description: 'Perfect for moderate chewers like your pup!',
    price: '$12.99',
    image: '/dog.png',
  },
];
export default function BoxStep5({
  products = defaultProducts,
  onNext,
  onPrev,
  onReplace,
}: BoxStep5Props) {
  return (
    <Card className="p-6 w-full">
      {/* Title */}
      <h2 className="text-xl font-semibold">Your AI-Generated Box</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Personalized for your large aggressive chewer
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-4 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {products.map(product => (
          <Card key={product.id} className="p-3 flex flex-col">
            <Image
              src={product.image}
              alt={product.name}
              className="rounded-lg mb-3 w-full h-48 object-cover"
              width={200}
              height={100}
            />
            <div className="flex flex-col flex-1">
              <h3 className="font-medium">{product.name}</h3>
              <p className="text-sm text-muted-foreground mb-2">{product.description}</p>
              <div className="mt-auto flex items-center justify-between">
                <span className="font-semibold">{product.price}</span>
                <Button size="sm" onClick={() => onReplace?.(product.id)}>
                  <RefreshCcw /> Replace
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        {onPrev && (
          <Button type="button" variant="outline" onClick={onPrev}>
            ← Back
          </Button>
        )}
        <Button type="button" className="ml-auto" onClick={onNext}>
          Next →
        </Button>
      </div>
    </Card>
  );
}
