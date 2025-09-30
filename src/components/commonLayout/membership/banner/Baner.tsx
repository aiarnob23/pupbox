'use client';
import React from 'react';
import { Card } from '@/components/ui/card';

import { Button } from '@/components/ui/button';

const item = {
    img: '/Images/membership/banner.jpg',
    title: 'Choose the Best Membership for Your Pup',
    desc: 'Save more, enjoy exclusive rewards, and give your pup the best experience.',
};

const Banner = () => {
    return (
        <div className="">
            <div className="">
                {/* Background image */}
                <Card
                    className="relative !rounded-none h-[calc(100dvh-150px)] bg-cover bg-center lg:bg-right flex flex-col justify-between p-4 text-dark-primary overflow-hidden"
                    style={{ backgroundImage: `url(${item.img})` }}
                >
                    {/* Content  */}
                    <div className="relative text-white z-10 flex flex-col h-full justify-center items-center gap-6">
                        <h2 className="heading !text-white">{item.title}</h2>
                        <p className="subheading !text-white !text-sm">{item.desc}</p>
                        <Button size={'lg'}>Get Started</Button>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Banner;
