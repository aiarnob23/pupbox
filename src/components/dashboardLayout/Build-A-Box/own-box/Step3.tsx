"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Success from "./SuccessPage";

interface CartItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  isNew?: boolean;
}

interface Step3Props {
  currentStep: number;
  totalSteps: number;
  handleNext: () => void;
  handleBack: () => void;
  items?: CartItem[];
  onRemove?: (id: string) => void;
}

const defaultItems: CartItem[] = [
  {
    id: "1",
    name: "Ultra Durable Rope Toy",
    description: "Durable rubber bone with squeaker",
    price: 70,
    image: "/dog.png",
    isNew: true,
  },
  {
    id: "2",
    name: "Ultra Durable Rope Toy",
    description: "Durable rubber bone with squeaker",
    price: 70,
    image: "/dog.png",
    isNew: true,
  },
  {
    id: "3",
    name: "Ultra Durable Rope Toy",
    description: "Durable rubber bone with squeaker",
    price: 70,
    image: "/dog.png",
    isNew: true,
  },
  {
    id: "4",
    name: "Ultra Durable Rope Toy",
    description: "Durable rubber bone with squeaker",
    price: 70,
    image: "/dog.png",
    isNew: true,
  },
  {
    id: "5",
    name: "Ultra Durable Rope Toy",
    description: "Durable rubber bone with squeaker",
    price: 70,
    image: "/dog.png",
    isNew: true,
  },
];

const Step3: React.FC<Step3Props> = ({
  currentStep,
  totalSteps,
  handleBack,
  items = defaultItems,
  onRemove,
}) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(items);
  const [showSuccess, setShowSuccess] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const total = subtotal;

  const handleRemove = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
    onRemove?.(id);
  };

  // Show Success page if Finish clicked
  if (showSuccess) return <Success />;

  return (
    <div className="mx-auto bg-white py-6">
      <CardHeader>
        <div className="bg-amber-100 border border-amber-200 rounded-lg p-4 mb-6">
          <CardTitle className="text-primary text-lg mb-2">
            Review your Custom Box
          </CardTitle>
          <CardDescription className="text-primary">
            Take a final look at your selections before confirming
          </CardDescription>
        </div>
      </CardHeader>

      {/* Header */}
      <div className="mb-6 px-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          Your Custom {cartItems.length} item Box
        </h1>
        <p className="text-gray-600">
          Select how many items you&apos;d like in your custom box
        </p>
      </div>

      {/* Cart Items */}
      <div className="space-y-4 px-6 mb-8">
        {cartItems.map(item => (
          <div
            key={item.id}
            className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg"
          >
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
                height={100}
                width={100}
              />
            </div>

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
      <div className="space-y-4 mb-8 px-6">
        <div className="text-sm text-gray-600">
          {cartItems.length} item{cartItems.length !== 1 ? "s" : ""}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Box Size Premium
          </label>
          <p className="text-sm text-gray-600">Custom {cartItems.length}-item selection</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Shipping
          </label>
          <p className="text-sm text-gray-600">Free shipping on orders over $50</p>
        </div>

        <div className="border-t pt-4">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-900">Total</span>
            <span className="font-bold text-lg text-gray-900">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-6 px-6">
        <Button
          variant="outline"
          onClick={handleBack}
          className="flex items-center gap-2"
        >
          ← Back
        </Button>
        <Button
          onClick={() => setShowSuccess(true)}
          disabled={cartItems.length === 0}
          className="flex items-center gap-2"
        >
          {currentStep === totalSteps ? "Finish" : "Next →"}
        </Button>
      </div>
    </div>
  );
};

export default Step3;
