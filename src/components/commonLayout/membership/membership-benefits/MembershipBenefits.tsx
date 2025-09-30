import SvgLoyalityPoints from "@/components/ui/icons/LoyalityPoint";
import React from "react";

const benefits = [
  {
    icon: <SvgLoyalityPoints />,
    title: "Loyalty Points",
    des: "Earn & redeem points with every purchase",
  },
  {
    icon: <SvgLoyalityPoints />,
    title: "Loyalty Points",
    des: "Earn & redeem points with every purchase",
  },
  {
    icon: <SvgLoyalityPoints />,
    title: "Loyalty Points",
    des: "Earn & redeem points with every purchase",
  },
  {
    icon: <SvgLoyalityPoints />,
    title: "Loyalty Points",
    des: "Earn & redeem points with every purchase",
  },
  {
    icon: <SvgLoyalityPoints />,
    title: "Loyalty Points",
    des: "Earn & redeem points with every purchase",
  },
  {
    icon: <SvgLoyalityPoints />,
    title: "Loyalty Points",
    des: "Earn & redeem points with every purchase",
  },
];

const MembershipBenefits = () => {
  return (
    <div className="mt-25 container mx-auto px-4">
        <div className="text-center">
            <h1 className="heading">Membership Benefits & Rewards</h1>
            <p className="subheading mt-5 mb-12">Everything your pup needs and more</p>
        </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-6">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex flex-col items-center text-center p-6 rounded-lg border border-primary/30">
            <div className="mb-5 p-3 rounded-2xl bg-primary/20">
              {benefit.icon}
            </div>
            <h3 className="text-lg font-semibold mb-4">{benefit.title}</h3>
            <p className="text-sm">{benefit.des}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MembershipBenefits;