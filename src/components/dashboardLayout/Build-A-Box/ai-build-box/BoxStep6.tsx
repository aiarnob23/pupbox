'use client';

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

interface CartItem {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    isNew?: boolean;
}

interface ShoppingCartProps {
    items?: CartItem[];
    onPrev?: () => void;
    onNext?: () => void;
    onRemove?: (id: string) => void;
}

const defaultItems: CartItem[] = [
    {
        id: '1',
        name: 'Ultra Durable Rope Toy',
        description: 'Durable rubber bone with squeaker',
        price: 70,
        image: '/dog.png',
        isNew: true,
    },
    {
        id: '2',
        name: 'Ultra Durable Rope Toy',
        description: 'Durable rubber bone with squeaker',
        price: 70,
        image: '/dog.png',
        isNew: true,
    },
    {
        id: '3',
        name: 'Ultra Durable Rope Toy',
        description: 'Durable rubber bone with squeaker',
        price: 70,
        image: '/dog.png',
        isNew: true,
    },
    {
        id: '4',
        name: 'Ultra Durable Rope Toy',
        description: 'Durable rubber bone with squeaker',
        price: 70,
        image: '/dog.png',
        isNew: true,
    },
    {
        id: '5',
        name: 'Ultra Durable Rope Toy',
        description: 'Durable rubber bone with squeaker',
        price: 70,
        image: '/dog.png',
        isNew: true,
    },
];

export default function BoxStep6({
    items = defaultItems,
    onPrev,
    onNext,
    onRemove,
}: ShoppingCartProps) {
    const subtotal = items.reduce((sum, item) => sum + item.price, 0);
    const total = subtotal;

    const handleRemove = (id: string) => {
        onRemove?.(id);
    };

    return (
        <div className=" mx-auto p-6 rounded-2xl bg-white">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-semibold text-gray-900 mb-2">Your cart</h1>
            </div>

            {/* Cart Items */}
            <div className="space-y-4 mb-8">
                {items.map(item => (
                    <div
                        key={item.id}
                        className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg"
                    >
                        {/* Product Image */}
                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                            <Image
                                src={item.image}
                                alt={item.name}
                                className="w-full  h-full object-cover"
                                height={100}
                                width={100}
                            />
                        </div>

                        {/* Product Details */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-medium text-gray-900 text-sm">{item.name}</h3>
                                {item.isNew && (
                                    <span className="px-2 py-1 text-xs font-medium text-white bg-[#0D4F5B] rounded-xl">
                                        New
                                    </span>
                                )}
                            </div>
                            <p className="text-xs text-gray-500 mb-2">{item.description}</p>
                            <p className="font-semibold text-gray-900">${item.price} USD</p>
                        </div>

                        {/* Remove Button */}
                        <button
                            onClick={() => handleRemove(item.id)}
                            className="text-red-500 hover:text-red-700 text-sm font-medium flex-shrink-0"
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </div>

            {/* Summary Section */}
            <div className="space-y-4 mb-8">
                <div className="text-sm text-gray-600">
                    {items.length} item{items.length !== 1 ? 's' : ''}
                </div>

                {/* Promo Code */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Box Size premium
                    </label>
                    {/* <div className="flex gap-2">
            <input
              type="text"
              value={promoCode}
              onChange={e => setPromoCode(e.target.value)}
              className="flex-1 px-3 py-2 border border-teal-500 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              placeholder="Enter promo code"
            />
          </div> */}
                </div>

                {/* Shipping */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Shipping</label>
                </div>

                {/* Total */}
                <div className="border-t pt-4">
                    <div className="flex justify-between items-center">
                        <span className="font-semibold text-gray-900">Total</span>
                        <span className="font-bold text-lg text-gray-900">${total.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            {/* Navigation Buttons */}
            {/* <div className="flex justify-between items-center">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <button
          onClick={onNext}
          className="px-6 py-2 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-md transition-colors flex items-center gap-2"
        >
          Next
          <span>→</span>
        </button>
      </div> */}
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
        </div>
    );
}
