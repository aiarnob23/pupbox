import React from 'react';
import SellingItemCard from '../shared/ItemCards';

export type Product = {
    id: number;
    title: string;
    price: number;
    rating: number;
    image: string;
};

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


const RelatedProducts = () => {
    return (
        <div>
            {/* Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
                {dummyProducts.map((product) => (
                    <SellingItemCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default RelatedProducts;