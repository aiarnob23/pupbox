'use client';
import React, { useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Input } from '@/components/ui/input';
import SvgSearch from '@/components/ui/icons/Search';
import SellingItemCard from '../../shared/ItemCards';

type Product = {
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
        {
        id: 5,
        title: "Toys: Chew Toys, Fetch Balls...",
        price: 24.00,
        rating: 4.44,
        image: "/Images/pricingItems/Rectangle 1.jpg",
    },
    {
        id: 6,
        title: "Toys: Chew Toys, Fetch Balls...",
        price: 24.00,
        rating: 3.44,
        image: "/Images/pricingItems/Rectangle 2.jpg",
    },

];


const Products = () => {
    const [priceRange, setPriceRange] = useState([0, 1000000]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedColors, setSelectedColors] = useState<string[]>([]);
    const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
    const [selectedAvailability, setSelectedAvailability] = useState<string[]>([]);
    const [selectedLocation, setSelectedLocation] = useState('');
    const [expandedSections, setExpandedSections] = useState({
        category: true,
        color: true,
        sizes: true,
        location: true,
        availability: true
    });

    const toggleSection = (section: keyof typeof expandedSections) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const clearAllFilters = () => {
        setPriceRange([0, 1000000]);
        setSelectedCategories([]);
        setSelectedColors([]);
        setSelectedSizes([]);
        setSelectedAvailability([]);
        setSelectedLocation('');
    };

    const resetPriceRange = () => {
        setPriceRange([0, 1000000]);
    };

    const handleCheckboxChange = (value: string, type: 'category' | 'color' | 'size' | 'availability') => {
        const setState = {
            category: setSelectedCategories,
            color: setSelectedColors,
            size: setSelectedSizes,
            availability: setSelectedAvailability
        }[type];

        setState((prev: string[]) =>
            prev.includes(value)
                ? prev.filter((item: string) => item !== value)
                : [...prev, value]
        );
    };

    const isChecked = (value: string, type: 'category' | 'color' | 'size' | 'availability') => {
        const state = {
            category: selectedCategories,
            color: selectedColors,
            size: selectedSizes,
            availability: selectedAvailability
        }[type];

        return state.includes(value);
    };

    const formatPrice = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value);
    };

    return (
        <div className="mt-25 container mx-auto p-4">
            <div className="flex flex-col lg:flex-row gap-6">
                {/* Filter Sidebar */}
                <div className="w-full lg:w-80 bg-primary/10 rounded-lg p-6 h-fit">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-semibold">Filters</h2>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-sm text-muted-foreground hover:text-foreground"
                            onClick={clearAllFilters}
                        >
                            Clear all
                        </Button>
                    </div>

                    {/* Category Section */}
                    <div className="mb-6 border p-3 rounded-2xl border-white">
                        <button
                            onClick={() => toggleSection('category')}
                            className="flex items-center justify-between w-full mb-3"
                        >
                            <span className="font-medium">Category</span>
                            {expandedSections.category ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                        {expandedSections.category && (
                            <div className="space-y-3">
                                {['Men', 'Women', 'Accessories', 'Gadgets', 'Construction Tools'].map((item) => (
                                    <div key={item} className="flex items-center space-x-2">
                                        <Checkbox
                                            id={item}
                                            checked={isChecked(item, 'category')}
                                            onCheckedChange={() => handleCheckboxChange(item, 'category')}
                                            className="border-primary data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                        />
                                        <label htmlFor={item} className="text-sm cursor-pointer">
                                            {item}
                                        </label>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Price Range Section */}
                    <div className="mb-6 border p-3 rounded-2xl border-white">
                        <h3 className="font-medium mb-3">Price Range</h3>
                        <div className="px-2">
                            <Slider
                                value={priceRange}
                                onValueChange={setPriceRange}
                                max={1000000}
                                min={0}
                                step={1000}
                                className="mb-4"
                            />
                            <div className="flex items-center justify-between text-sm text-muted-foreground">
                                <span>{formatPrice(priceRange[0])}</span>
                                <span>{formatPrice(priceRange[1])}</span>
                            </div>
                        </div>
                        <Button
                            variant="outline"
                            size="sm"
                            className="mt-3 w-full"
                            onClick={resetPriceRange}
                        >
                            Reset
                        </Button>
                    </div>

                    {/* Color Section */}
                    <div className="mb-6 border p-3 rounded-2xl border-white">
                        <button
                            onClick={() => toggleSection('color')}
                            className="flex items-center justify-between w-full mb-3"
                        >
                            <span className="font-medium">Color</span>
                            {expandedSections.color ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                        {expandedSections.color && (
                            <div className="space-y-3">
                                {['Blue', 'White', 'Yellow', 'Black', 'Gold', 'Rose'].map((color) => (
                                    <div key={color} className="flex items-center space-x-2">
                                        <Checkbox
                                            id={color}
                                            checked={isChecked(color, 'color')}
                                            onCheckedChange={() => handleCheckboxChange(color, 'color')}
                                            className="border-primary data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                        />
                                        <label htmlFor={color} className="text-sm cursor-pointer">
                                            {color}
                                        </label>
                                    </div>
                                ))}
                                <Button variant="ghost" size="sm" className="text-xs text-muted-foreground p-0 h-auto">
                                    Show more
                                </Button>
                            </div>
                        )}
                    </div>

                    {/* Sizes Section */}
                    <div className="mb-6 border p-3 rounded-2xl border-white">
                        <button
                            onClick={() => toggleSection('sizes')}
                            className="flex items-center justify-between w-full mb-3"
                        >
                            <span className="font-medium">Sizes</span>
                            {expandedSections.sizes ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                        {expandedSections.sizes && (
                            <div className="space-y-3">
                                {['S', 'M', 'L', 'XL'].map((size) => (
                                    <div key={size} className="flex items-center space-x-2">
                                        <Checkbox
                                            id={size}
                                            checked={isChecked(size, 'size')}
                                            onCheckedChange={() => handleCheckboxChange(size, 'size')}
                                            className="border-primary data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                        />
                                        <label htmlFor={size} className="text-sm cursor-pointer">
                                            {size}
                                        </label>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Location Section */}
                    <div className="mb-6">
                        <button
                            onClick={() => toggleSection('location')}
                            className="flex items-center justify-between w-full mb-3"
                        >
                            <span className="font-medium">Location</span>
                            {expandedSections.location ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                        {expandedSections.location && (
                            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select Location" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="new-york">New York</SelectItem>
                                    <SelectItem value="los-angeles">Los Angeles</SelectItem>
                                    <SelectItem value="chicago">Chicago</SelectItem>
                                    <SelectItem value="houston">Houston</SelectItem>
                                    <SelectItem value="miami">Miami</SelectItem>
                                </SelectContent>
                            </Select>
                        )}
                    </div>

                    {/* Availability Section */}
                    <div className="mb-6">
                        <button
                            onClick={() => toggleSection('availability')}
                            className="flex items-center justify-between w-full mb-3"
                        >
                            <span className="font-medium">Availability</span>
                            {expandedSections.availability ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                        {expandedSections.availability && (
                            <div className="space-y-3">
                                {['In Stock', 'Out of Stock'].map((status) => (
                                    <div key={status} className="flex items-center space-x-2">
                                        <Checkbox
                                            id={status}
                                            checked={isChecked(status, 'availability')}
                                            onCheckedChange={() => handleCheckboxChange(status, 'availability')}
                                            className="border-primary data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                        />
                                        <label htmlFor={status} className="text-sm cursor-pointer">
                                            {status}
                                        </label>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Products Section */}
                <div className="flex-1 bg-white rounded-lg  min-h-screen">
                    <div className="">
                        <h1 className='heading text-center'>Shop the Best for Your Pup</h1>
                        <p className='subheading mt-6 text-center'>Browse our wide selection of toys, treats, and grooming products.</p>
                    </div>
                    <div className='my-8 relative '>
                        <Input
                            placeholder='Search for any product'
                            className='bg-primary/10 h-12'
                        />
                        <div className='absolute right-4 top-3'>
                            <SvgSearch />
                        </div>
                    </div>
                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-20 gap-6">
                        {dummyProducts.map((product) => (
                            <SellingItemCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Products;
