'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import React, { useState } from 'react';
import Image from 'next/image';

const products = [
    {
        id: 1,
        name: 'Dog plush toys Bell',
        image: '/dog.png',
        description: 'Durable rubber bone with squeaker',
        price: 12.99,
        category: 'Regular Toys',
    },
    {
        id: 2,
        name: 'Dog plush toys Bell',
        image: '/dog.png',
        description: 'Durable rubber bone with squeaker',
        price: 15.99,
        category: 'Premium Toys',
        popular: true,
    },
    {
        id: 3,
        name: 'Dog plush toys Bell',
        image: '/dog.png',
        description: 'Durable rubber bone with squeaker',
        price: 18.99,
        category: 'Regular Toys',
    },
    {
        id: 4,
        name: 'Dog plush toys Bell',
        image: '/dog.png',
        description: 'Durable rubber bone with squeaker',
        price: 14.99,
        category: 'Regular Toys',
    },
    {
        id: 5,
        name: 'Dog plush toys Bell',
        image: '/dog.png',
        description: 'Durable rubber bone with squeaker',
        price: 16.99,
        category: 'Premium Toys',
    },
    {
        id: 6,
        name: 'Dog plush toys Bell',
        image: '/dog.png',
        description: 'Durable rubber bone with squeaker',
        price: 13.99,
        category: 'Regular Toys',
    },
];

interface Step2Props {
    currentStep: number;
    totalSteps: number;
    handleNext: () => void;
    handleBack: () => void;
}

const Step2: React.FC<Step2Props> = ({ currentStep, totalSteps, handleNext, handleBack }) => {
    const [selectedProducts, setSelectedProducts] = useState<number[]>([]);
    const [activeFilter, setActiveFilter] = useState<string>('Regular Toys');

    const maxItems = 5;
    const filteredProducts = products.filter(
        product => activeFilter === 'All' || product.category === activeFilter
    );

    const toggleProduct = (productId: number) => {
        setSelectedProducts(prev => {
            if (prev.includes(productId)) {
                return prev.filter(id => id !== productId);
            } else if (prev.length < maxItems) {
                return [...prev, productId];
            }
            return prev;
        });
    };

    const isProductSelected = (productId: number) => {
        return selectedProducts.includes(productId);
    };

    return (
        <Card className="p-6">
            <CardHeader>
                <div className="bg-amber-100 border border-amber-200 rounded-lg p-4 mb-6">
                    <CardTitle className="text-primary text-lg mb-2">
                        Select Your Products
                    </CardTitle>
                    <CardDescription className="text-primary">
                        Choose {maxItems} items for your custom box
                    </CardDescription>
                    <div className="mt-2">
                        <Badge variant="secondary" className="bg-primary text-white">
                            {selectedProducts.length}/{maxItems} items selected
                        </Badge>
                    </div>
                </div>
            </CardHeader>

            <CardContent>
                <div className="mb-6">
                    <CardTitle className="mb-4">Choose Your Box</CardTitle>
                    <CardDescription className="mb-4">
                        Select how many items you&apos;d like in your custom box
                    </CardDescription>

                    {/* Filter Buttons */}
                    <div className="flex gap-2 mb-6">
                        <Button
                            variant={activeFilter === 'Regular Toys' ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setActiveFilter('Regular Toys')}
                            className=""
                        >
                            Regular Toys
                        </Button>
                        <Button
                            variant={activeFilter === 'Premium Toys' ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setActiveFilter('Premium Toys')}
                            className=""
                        >
                            Premium Toys
                        </Button>
                    </div>

                    {/* Products Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        {filteredProducts.map(product => (
                            <Card
                                key={product.id}
                                className={`relative cursor-pointer transition-all ${
                                    isProductSelected(product.id)
                                        ? 'ring-2 ring-primary/40 shadow-lg'
                                        : 'hover:shadow-md'
                                }`}
                                onClick={() => toggleProduct(product.id)}
                            >
                                <CardContent className="p-4">
                                    <div className="aspect-square bg-gray-100 rounded-lg mb-4 overflow-hidden">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    <h3 className="font-semibold text-base mb-2">{product.name}</h3>
                                    <p className="text-sm text-gray-600 mb-4">
                                        {product.description}
                                    </p>

                                    <Button
                                        className={`w-full ${
                                            isProductSelected(product.id) ? '' : ''
                                        }`}
                                        onClick={e => {
                                            e.stopPropagation();
                                            toggleProduct(product.id);
                                        }}
                                        disabled={
                                            !isProductSelected(product.id) &&
                                            selectedProducts.length >= maxItems
                                        }
                                    >
                                        {isProductSelected(product.id)
                                            ? 'Remove from cart'
                                            : 'Add to cart'}
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex justify-between mt-6">
                    <Button
                        variant="outline"
                        onClick={handleBack}
                        className="flex items-center gap-2"
                    >
                        ← Back
                    </Button>
                    <Button
                        onClick={handleNext}
                        disabled={selectedProducts.length === 0}
                        className="flex items-center gap-2"
                    >
                        {currentStep === totalSteps ? 'Finish' : 'Next →'}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
};

export default Step2;
