import React from "react";
import Image from "next/image";
import BarkBox from "../../../../../public/Images/Home/HappyParents/Rectangle 8.jpg";

const HappyPupsAction = () => {
  // Create array of 6 identical images for the grid
  const barkBoxImages = Array.from({ length: 6 }, (_, index) => ({
    id: index + 1,
    src: BarkBox,
    alt: "BARK-BOX with dog toys and treats"
  }));

  return (
    <div className="py-8 lg:py-12 ">
      <div className="w-full">
        {/* Section Title */}
        <div className="text-center mb-8 md:mb-10 lg:mb-12">
          <h1 className="heading">
            Happy pups in action
          </h1>
          <p className="subheading">
            Real moments of joy and wagging tails shared by Happy Pup Box families everywhere.
          </p>
        </div>

        {/* Images Grid - Responsive grid */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4 w-full">
          {barkBoxImages.map((image) => (
            <div
              key={image.id}
              className="relative aspect-square rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <Image
                src={image.src}
                alt={image.alt}
                className="object-cover w-full h-full"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HappyPupsAction;
