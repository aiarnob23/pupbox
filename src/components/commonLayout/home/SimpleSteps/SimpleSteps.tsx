import React from "react";
import { FaGift } from "react-icons/fa6";
import { MdOutlineMessage } from "react-icons/md";
import { CiLock } from "react-icons/ci";
import HappyPupsAction from "../HappyPupsAction/HappyPupsAction";
import HappyParents from "../HappyParents/HappyParents";

const SimpleSteps = () => {
  const steps = [
    {
      icon: <MdOutlineMessage size={24} />,
      title: "Choose Your Box",
      description: "Tell us about your dog's preferences",
    },
    {
      icon: <CiLock size={24} />,
      title: "Select Membership",
      description: "Choose monthly or quarterly delivery",
    },
    {
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="2"
            y="6"
            width="20"
            height="12"
            rx="2"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <rect x="4" y="8" width="16" height="2" fill="currentColor" />
          <rect x="4" y="11" width="12" height="1" fill="currentColor" />
          <rect x="4" y="13" width="8" height="1" fill="currentColor" />
        </svg>
      ),
      title: "Easy Checkout",
      description: "Secure payment with Stripe",
    },
    {
      icon: <FaGift />,
      title: "Earn & Enjoy",
      description: "Get rewards with every purchase",
    },
  ];

  return (
    <section className="px-4 lg:px-0 py-12">
      {/* simple steps to pup happiness */}
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="heading">Simple Steps to Pup Happiness</h2>
          <p className="subheading">Our Simple Process to Deliver Joy Right to Your Door</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="border border-[#CCD2D8] rounded-lg p-8 text-center flex flex-col items-center hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-[#0D4F5B] rounded-full flex items-center justify-center text-white">
                {step.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3 leading-tight">
                {step.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* happy pups action + happy pups parents */}
      <div className="container mx-auto px-4 lg:px-0 py-12">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 lg:gap-12">
          {/* Left side - Happy pups in action */}
          <div className="">
            <HappyPupsAction />
          </div>

          {/* Right side - Happy Parents */}
          <div className="">
            <HappyParents />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SimpleSteps;
