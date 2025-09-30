'use client';

import React, { useState } from 'react';
import { Progress } from '@/components/ui/progress';
import Step1 from './Step1';
import Step2 from './Step2';
import Step3 from './Step3';



const PetBoxSelector = () => {
  const [currentStep, setCurrentStep] = useState(1); 
  const totalSteps = 3;

  const steps = [
    { number: 1, title: 'Box Offer', subtitle: 'Select your discount deal' },
    { number: 2, title: 'Select Items', subtitle: 'Pick your products' },
    { number: 3, title: 'Review Box', subtitle: 'Your review' },
  ];

  const progressPercent = (currentStep / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep < totalSteps) setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1);
  };

  return (
    <div className="min-h-screen bg-muted/30 p-6">
      {/* Stepper */}
      <div className="mx-auto mb-6 flex items-center justify-between">
        {steps.map((step, index) => {
          const isActive = currentStep === step.number;
          const isCompleted = currentStep > step.number;

          return (
            <div key={step.number} className="flex items-center">
              <div className="text-center">
                <div
                  className={`text-xs font-semibold ${
                    isActive ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {step.title}
                </div>
                <div className="text-xs text-muted-foreground">{step.subtitle}</div>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-4 ${
                    isCompleted ? 'bg-green-500' : isActive ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="mx-auto mb-10">
        <Progress value={progressPercent} className="h-2 " />
        <div className="text-sm text-muted-foreground mt-2 text-right">
          Step {currentStep} of {totalSteps}
        </div>
      </div>

      {/* Render Steps */}
      <div className="mx-auto">
        {currentStep === 1 && (
          <Step1
            currentStep={currentStep}
            totalSteps={totalSteps}
            handleNext={handleNext}
            handleBack={handleBack}
          />
        )}
        {currentStep === 2 && (
          <Step2
            currentStep={currentStep}
            totalSteps={totalSteps}
            handleNext={handleNext}
            handleBack={handleBack}
          />
        )}
        {currentStep === 3 && (
          <Step3
            currentStep={currentStep}
            totalSteps={totalSteps}
            handleNext={handleNext}
            handleBack={handleBack}
          />
        )}

      </div>
    </div>
  );
};

export default PetBoxSelector;
