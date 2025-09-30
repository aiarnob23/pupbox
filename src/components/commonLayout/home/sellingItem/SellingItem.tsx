"use client";

import React from "react";
import SellingItemCard, { Product } from "../../shared/ItemCards";

const dummyProducts: Product[] = [
  {
    id: 1,
    title: "Toys: Chew Toys, Fetch Balls...",
    price: 24.00,
    rating: 4.44,
    image: "/Images/pricingItems/Rectangle 1.jpg",
  },
  {
    id: 2,
    title: "Toys: Chew Toys, Fetch Balls...",
    price: 24.00,
    rating: 3.44,
    image: "/Images/pricingItems/Rectangle 2.jpg",
  },
  {
    id: 3,
    title: "Toys: Chew Toys, Fetch Balls...",
    price: 24.00,
    rating: 2.44,
    image: "/Images/pricingItems/Rectangle 3.jpg",
  },
  {
    id: 4,
    title: "Toys: Chew Toys, Fetch Balls...",
    price: 24.00,
    rating: 4.44,
    image: "/Images/pricingItems/Rectangle 4.jpg",
  },
];

const SellingItems: React.FC = () => {
  return (
    <section className="mt-32 py-12">
      <div className="container mx-auto px-4 lg:px-0">
        <h1 className="text-center text-foreground heading">
          Popular Selling Items
        </h1>
        <p className="subheading text-center">
          Top Favorites Chosen by Dog Lovers Like You
        </p>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
          {dummyProducts.map((product) => (
            <SellingItemCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SellingItems;
