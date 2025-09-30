import React from "react";
import Image from "next/image";
import ProfileIcon1 from "../../../../../public/Images/Home/HappyParents/Ellipse 2015 (1).jpg";
import ProfileIcon2 from "../../../../../public/Images/Home/HappyParents/Ellipse 2015 (2).jpg";
import ProfileIcon3 from "../../../../../public/Images/Home/HappyParents/Ellipse 2015 (3).jpg";
import ProfileIcon4 from "../../../../../public/Images/Home/HappyParents/Ellipse 2015.jpg";
import ProfileIcon5 from "../../../../../public/Images/Home/HappyParents/Ellipse 2015.jpg";
const HappyParents = () => {
  const testimonials = [
    {
      id: 1,
      name: "Mohashin Mahamud",
      review: "The perfect subscription for busy dog parents. We love how easy it is to manage.",
      rating: 5,
      image: ProfileIcon1
    },
    {
      id: 2,
      name: "Mohashin Mahamud",
      review: "Max absolutely loves his monthly boxes! The toys are always new and exciting for him.",
      rating: 5,
      image: ProfileIcon2
    },
    {
      id: 3,
      name: "Mohashin Mahamud",
      review: "Max absolutely loves his monthly boxes! The toys are always new and exciting for him.",
      rating: 5,
      image: ProfileIcon3
    },
    {
      id: 4,
      name: "Mohashin Mahamud",
      review: "The perfect subscription for busy dog parents. We love how easy it is to manage.",
      rating: 5,
      image: ProfileIcon4
    },
    {
      id: 5,
      name: "Mohashin Mahamud",
      review: "The perfect subscription for busy dog parents. We love how easy it is to manage.",
      rating: 5,
      image: ProfileIcon5
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`text-lg ${
          index < rating ? "text-yellow-400" : "text-gray-300"
        }`}
      >
        ★
      </span>
    ));
  };

  return (
    <div className="py-8 lg:py-12 ">
      <div className="w-full">
        {/* Section Title */}
        <div className="text-center mb-8 md:mb-10 lg:mb-12">
          <h1 className="heading">
            Happy Pups, Happy Parents
          </h1>
          <p className="subheading lg:max-w-[600px]">
            Genuine feedback from customers about their experiences with our products.
          </p>
        </div>

        {/* Testimonials Grid - Responsive layout */}
        <div className="space-y-3 md:space-y-4">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white border border-gray-200 rounded-lg p-3 md:p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Profile Section */}
              <div className="flex items-center mb-2 md:mb-3">
                <div className="relative w-8 h-8 md:w-10 md:h-10 mr-2 md:mr-3 flex-shrink-0">
                  <Image
                    src={testimonial.image}
                    alt="Profile"
                    fill
                    className="rounded-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-black text-xs md:text-sm truncate">
                    {testimonial.name}
                  </h3>
                  <div className="flex items-center mt-1">
                    <div className="flex">
                      {renderStars(testimonial.rating)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Review Text */}
              <p className="text-gray-700 text-xs md:text-sm leading-relaxed">
                {testimonial.review}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HappyParents;
