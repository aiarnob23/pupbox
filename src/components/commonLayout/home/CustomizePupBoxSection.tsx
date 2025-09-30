import { Button } from '@/components/ui/button';
import React from 'react';

export default function CustomizePupBoxSection() {
  return (
    <section className="w-full py-12 ">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Heading */}

        <h2 className="heading mb-4 sm:mb-6 lg:mb-8">
          Customize Your Perfect Pup Box
        </h2>

        {/* Description */}
        <p className="subheading mb-6 sm:mb-8 lg:mb-10 max-w-3xl mx-auto">
          Tell us about your dog, and we&apos;ll handpick items they&apos;ll love. Our questionnaire helps us
          understand your furry friend&apos;s preferences and create the perfect monthly surprise.
        </p>

        {/* CTA Button */}
        <div className="inline-block">
          <Button className="">
            Let&apos;s Build
          </Button>
        </div>

        {/* Optional decorative elements */}
        <div className="mt-12 sm:mt-16 opacity-30">
          <div className="flex justify-center space-x-2">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
