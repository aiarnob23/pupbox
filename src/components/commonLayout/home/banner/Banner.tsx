import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Banner = () => {
    return (
     <div className='h-[400px] lg:h-[calc(100vh-80px)]'>
        {/* promo */}
        <div className='text-white bg-primary text-sm font-normal leading-6 flex gap-2 lg:gap-6 py-4 items-center justify-center'>
             <span>🎁</span>
             <h5>20% OFF all Pup Toys this weekend only!</h5>

             <Link href='/'>Shop Now </Link>
             <span>＞</span>
        </div>

        {/* banner content */}
           <div className='flex flex-col h-full items-start p-4  gap-6 justify-center' style={{ backgroundImage: 'url(/Images/Home/banner/dog.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <div className='container mx-auto'>
                <div className='inline-flex items-end'>
                    <h1 className='text-white lg:max-w-[760px] text-4xl lg:text-8xl font-bold leading-12 lg:leading-28'>Tailored Boxes
                        of Joy for</h1>
                    <div><Image
                        src='/Images/Home/banner/dog2.png'
                        alt='Dog Image'
                        width={120}
                        height={120}
                        className='relative  lg:-left-[300px] lg:top-3'
                    /></div>
                </div>
                <h1 className='text-white text-4xl lg:text-8xl font-bold leading-12 lg:leading-28'>
                    Your Best Friend</h1>
            </div>
            <div className='container mx-auto'>
                <p className='text-white container text-xl lg:max-w-[460px] font-normal leading-6'>Every box thoughtfully curated for your dog’s size,
                age, and personality.</p>
            </div>
            <div className='flex container mx-auto gap-6'>
                <Button>Perfect Pup box</Button>
                <Button variant='outline' className='text-white'>Shop</Button>
            </div>
            {/* <h4 className='text-sm lg:text-xl font-normal leading-6 bg-white rounded-2xl px-5 py-2 lg:py-4'>Get 10% OFF Your First Box With Code:</h4> */}
        </div>
     </div>
    );
};

export default Banner;