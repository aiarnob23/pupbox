"use client";
import RelatedProducts from '@/components/commonLayout/related-products/RelatedProduct';
import { Button } from '@/components/ui/button';
import { Rating, RatingButton } from '@/components/ui/shadcn-io/rating';
import Image from 'next/image';
import React, { useState } from 'react';

const product1 = {
    "title": "Toys: Chew Toys, Fetch Balls, Rope Toy",
    "rating": {
        "score": 4,
        "reviewCount": 1522
    },
    "price": {
        "current": "$90",
        "original": "$110"
    },
    "description": "Our pups are more than just pets – they are loyal companions, playful friends, and a part of the family. Each pup has its own personality, habits, and special needs. That's why we help you track their health, diet, training, and daily activities in one place, so you can give them the happiest life possible",
    "contactForPricing": true,
    "customerReview": {
        "reviewerName": "Abir Mahamud",
        "reviewText": "Experience premium sound quality with the SoundMax Pro X1 Wireless Headphones. Featuring advanced noise-cancelling technology, these headphones deliver crystal-clear audio and exceptional comfort for extended listening sessions."
    },
    "imageGallery": [
        {
            "thumbnailUrl": "/Images/shop/dog1.jpg",
            "altText": "A golden retriever holding a present."
        },
        {
            "thumbnailUrl": "/Images/shop/dog2.jpg",
            "altText": "A dog sitting with presents under a Christmas tree."
        },
        {
            "thumbnailUrl": "/Images/shop/dog3.jpg",
            "altText": "A dog with a present in its mouth."
        },
        {
            "thumbnailUrl": "/Images/shop/dog4.jpg",
            "altText": "A dog with a green present."
        },
        {
            "thumbnailUrl": "/Images/shop/dog5.jpg",
            "altText": "A dog with another present."
        }
    ]
}

const review1 = {
    "reviewerName": "Abir Mahamud",
    "rating": 4,
    "reviewText": "Experience premium sound quality with the SoundMax Pro X1 Wireless Headphones. Featuring advanced noise-cancelling technology, these headphones deliver crystal-clear audio and exceptional comfort for extended listening sessions."
}

const ProductDetails = () => {
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    return (
        <div className='min-h-screen container mx-auto mt-10'>
            {/*------------ product details -------------*/}
            <div className='flex flex-col lg:flex-row items-start justify-center gap-8'>
                <div className='flex-1'>
                    <Image
                        src={product1.imageGallery[selectedImageIndex].thumbnailUrl}
                        alt={product1.imageGallery[selectedImageIndex].altText}
                        width={500}
                        height={500}
                        className='w-full h-[300px] lg:h-[600px]'
                    />
                    <div className='flex gap-2 mt-4'>
                        {product1.imageGallery.map((image, index) => (
                            <Image
                                key={index}
                                src={image.thumbnailUrl}
                                alt={image.altText}
                                width={80}
                                height={80}
                                className={`flex-1 rounded-2xl object-cover cursor-pointer  ${
                                    selectedImageIndex === index ? '' : ''
                                }`}
                                onClick={() => setSelectedImageIndex(index)}
                            />
                        ))}
                    </div>
                </div>
                <div className='flex-1'>
                    <h1 className='heading2'>{product1.title}</h1>
                    <div className="flex mt-2 items-center gap-4 justify-start">
                        <Rating value={product1.rating.score} readOnly>
                            {Array.from({ length: 5 }).map((_, index) => (
                                <RatingButton className="text-yellow-500" key={index} />
                            ))}
                        </Rating>
                        <span className='text-subheading'>{product1.rating.score}</span>
                        <span className='text-subheading'>({product1.rating.reviewCount} reviews)</span>
                    </div>


                    <div className='mt-6'>
                        <span className='heading2'>{product1.price.current}</span>
                        <span className='text-subheading line-through ml-2'>{product1.price.original}</span>
                    </div>
                    <p className='text-heading mt-8 text-xl font-normal leading-7'>Descriptions</p>
                    <p className=' mt-3 text-subheading  text-[1rem] leading-6 '>{product1.description}</p>
                    <div>
                        <h5 className='text-heading my-6 text-xl font-normal leading-7'>Contact for Pricing</h5>
                        <div className='flex items-center gap-5 w-full '>
                            <Button className='flex-1 font-bold ' size={'lg'}>Add to Cart</Button>
                            <Button className='flex-1 font-bold text-primary' size={'lg'} variant='outline'>Buy Now</Button>
                        </div>
                    </div>
                    <div className='mt-8'>
                        <div className='border p-5 rounded-lg'>
                            <div className='flex items-center gap-4'>
                                <div>
                                    <h4 className='text-heading mb-2 text-xl font-normal leading-7'>{review1.reviewerName}</h4>
                                    <Rating value={review1.rating} readOnly>
                                        {Array.from({ length: 5 }).map((_, index) => (
                                            <RatingButton className="text-yellow-500" key={index} />
                                        ))}
                                    </Rating>
                                </div>
                            </div>
                            <p className='mt-3 text-subheading  text-[1rem] leading-6'>{review1.reviewText}</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* -------------related products ----------*/}
            <div className='mt-25'>
                <h1 className='heading mb-6'>Related Products</h1>
               <RelatedProducts/>
            </div>
        </div>
    );
};

export default ProductDetails;