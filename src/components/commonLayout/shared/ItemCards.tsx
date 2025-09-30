"use client";

import React from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Rating, RatingButton } from "@/components/ui/shadcn-io/rating";

export type Product = {
  id: number;
  title: string;
  price: number;
  rating: number;
  image: string;
};

interface SellingItemCardProps {
  product: Product;
}

const SellingItemCard: React.FC<SellingItemCardProps> = ({ product }) => {

  return (
    <Card className="w-full max-w-sm overflow-hidden flex flex-col p-4 text-heading">
      {/* Product Image */}
      <div className="relative w-full h-60 rounded-md overflow-hidden">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Content & Footer wrapper */}
      <div className="flex-1 flex flex-col justify-between mt-4">
        <div>
          <CardHeader className="p-0">
            <CardTitle className="text-base font-medium line-clamp-2">
              {product.title}
            </CardTitle>
          </CardHeader>

          <CardContent className="p-0">
            {/* Rating stars */}
            <Rating value={product.rating} readOnly>
              {Array.from({ length: 5 }).map((_, index) => (
                <RatingButton className="text-yellow-500" key={index} />
              ))}
            </Rating>

            {/* Price */}
            <p className="text-lg font-semibold text-foreground">
              ${product.price.toFixed(2)}
            </p>
          </CardContent>
        </div>

        <CardFooter className="p-0 mt-4">
          <Button className="w-full py-6 font-bold bg-primary" variant="default">
            Add to Cart
          </Button>
        </CardFooter>
      </div>
    </Card>
  );
};

export default SellingItemCard;
