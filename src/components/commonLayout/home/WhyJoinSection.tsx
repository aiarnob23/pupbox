import React from 'react';


export default function WhyJoinSection() {
  const benefits = [
    {
      icon: "🐾",
      title: 'Personalized Boxes',
      description: "Monthly boxes tailored to your pup's needs and tastes",
      color: 'text-purple-600',
    },
    {
      icon: "🎁",
      title: 'Exclusive Discounts',
      description: 'Save on all purchases with special member-only discounts',
      color: 'text-orange-600',
    },
    {
      icon: "🌟",
      title: 'Loyalty Rewards',
      description: 'Earn Pup Points with every purchase and redeem for gifts',
      color: 'text-yellow-600',
    },
    {
      icon: "🐶",
      title: 'Community Access',
      description: 'Join fellow dog lovers, participate in challenges & learn',
      color: 'text-green-600',
    },
  ];

  return (
    <section className="container mx-auto">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8">
        {/* Blue border container */}
        <div className=" rounded-lg p-2 s bg-gray-50/30">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            {/* border-dotted border-gray-300 */}
            <div className="inline-block  pb-2 mb-4">
              <h2 className="heading">
                Why Join Happy Pup Box?
              </h2>
            </div>
            <p className="subheading max-w-2xl mx-auto">
              Discover the perks of our membership plans and make your pup&apos;s happiness a priority!
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white flex flex-col justify-center items-center text-center rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100  group"
              >
                <div className="flex gap-1">
                  {/* Icon */}
                  <div className={`text-2xl mr-2`}>
                    <span className={benefit.color}>{benefit.icon}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold mb-3">{benefit.title}</h3>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>

          {/* Optional CTA Button
          <div className="text-center mt-8 sm:mt-12">
            <button className="bg-[#90AEB4] hover:bg-[#7A9CA3] text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-300 shadow-sm hover:shadow-md">
              Join Happy Pup Box Today
            </button>
          </div> */}
        </div>
      </div>
    </section>
  );
}
