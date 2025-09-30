"use client";
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const MembershipPlans = () => {
  const [selectedPlan, setSelectedPlan] = useState('Monthly');

  const planOptions = ['Monthly', '3 Month', '6 Month', '9 Month', '12 Month'];

  const features = [
    'Free trial 7 day',
    'Full dashboard access',
    'Personalized recommendations',
    'Premium Treats',
    'Priority support',
    'Pup Points Multiplier',
    'Training Sessions',
    'Exclusive content'
  ];

  return (
    <div className="container mx-auto mt-32">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="heading">Membership Plans</h1>
        <p className="subheading mt-8">Choose the perfect plan for your furry friend</p>
      </div>

      {/* Plan Selection Tabs */}
      <div className="flex justify-between bg-primary px-8 py-5 items-center rounded-2xl p-2 mb-16">
        <div className="flex gap-4">
          {planOptions.map((plan) => (
            <button
              key={plan}
              onClick={() => setSelectedPlan(plan)}
              className={` p-2 rounded-lg text-sm font-medium transition-colors ${
                selectedPlan === plan
                  ? 'text-black bg-chart-4'
                  : 'hover:opacity-80 bg-white'
              }`}
            >
              {plan}
            </button>
          ))}
        </div>
        <div className="text-white font-bold text-lg">
          10% OFF
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Premium Plan */}
        <div className="rounded-2xl p-8 bg-primary text-white">
          <div className="text-center mb-8 border rounded-2xl p-4">
            <h2 className="text-2xl font-bold mb-2">Premium</h2>
            <div className="text-4xl font-bold">$29/month</div>
          </div>

          <div className="space-y-4 mb-8">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <Check size={16} />
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>

          <Button className='w-full bg-white text-black' size={'lg'}>Upgrade to Plan</Button>
        </div>

        {/* Top Dog Plan */}
        <div className="rounded-2xl p-8 bg-yellow/30">
          <div className="text-center mb-8 border border-primary rounded-2xl p-4">
            <h2 className="text-2xl font-bold mb-2">Top Dog</h2>
            <div className="text-4xl font-bold">$59/month</div>
          </div>

          <div className="space-y-4 mb-8">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <Check className='text-primary' size={16} />
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>

          <Button className='w-full' size={'lg'}>
            Upgrade to Plan
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MembershipPlans;