'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Package } from 'lucide-react';
import React, { useState } from 'react';

const boxes = [
  {
    id: 0,
    items: 3,
    discount: 5,
    label: 'Great starter',
    description: 'Perfect mix of toys, treats, and accessories',
  },
  {
    id: 1,
    items: 5,
    discount: 10,
    label: 'Great starter',
    description: 'Perfect mix of toys, treats, and accessories',
    popular: true,
  },
  {
    id: 2,
    items: 7,
    discount: 15,
    label: 'Great starter',
    description: 'Perfect mix of toys, treats, and accessories',
  },
];

interface Step1Props {
  currentStep: number;
  totalSteps: number;
  handleNext: () => void;
  handleBack: () => void;
}

const Step1: React.FC<Step1Props> = ({ currentStep, totalSteps, handleNext, handleBack }) => {
  const [selectedBox, setSelectedBox] = useState(1);

  return (
    <Card className="p-6">
      <CardHeader>
        <CardTitle>Choose Your Box Size</CardTitle>
        <CardDescription>
          How many awesome treats would you like in your custom box?
        </CardDescription>
      </CardHeader>

      <CardContent>
        {/* Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {boxes.map(box => (
            <Card
              key={box.id}
              className={`relative cursor-pointer transition-all ${
                selectedBox === box.id ? 'ring-2 ring-primary shadow-lg' : 'hover:shadow-md'
              }`}
              onClick={() => setSelectedBox(box.id)}
            >
              {box.popular && (
                <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 bg-emerald-600 text-white">
                  Most Popular
                </Badge>
              )}

              <CardContent className="p-6 text-center">
                <div className="mb-4">
                  <Package className="w-12 h-12 mx-auto text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-1">{box.items} Items</h3>
                <div className="text-2xl font-bold mb-1">{box.discount}% off</div>
                <div className="text-sm text-emerald-600 font-medium mb-3">{box.label}</div>
                <p className="text-xs text-muted-foreground mb-4">{box.description}</p>

                <Button
                  variant={selectedBox === box.id ? 'default' : 'outline'}
                  className="w-full"
                  onClick={e => {
                    e.stopPropagation();
                    setSelectedBox(box.id);
                  }}
                >
                  Select This Box
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          <Button variant="outline" disabled={currentStep === 1} onClick={handleBack}>
            Back
          </Button>
          <Button onClick={handleNext}>
            {currentStep === totalSteps ? 'Finish' : 'Continue'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default Step1;
