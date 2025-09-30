'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import QuestionnaireHeader from '../QuestionnaireHeader';
import PupQuestionnaireStep1 from './PupQuestionnaireStep1';
import PupQuestionnaireStep2 from './PupQuestionnaireStep2';
import PupQuestionnaireStep3 from './PupQuestionnaireStep3';
import PupQuestionnaireStep4 from './PupQuestionnaireStep4';
import PupQuestionnaireStep5 from './PupQuestionnaireStep5';
import PupProfileSummary from './PupProfileSummary';

// 🔹data type 
export type PupFormData = {
  pupName: string;
  breed: string;
  birthDate: Date;
  age: number;
  gender: 'Male' | 'Female' | 'Not specified';
  medicalHistory: string;
  allergies: string[];
  likes: string[];
  toys: string[];
  activities: string[];
  energyLevel: number;
  socialBehavior: string[];
  playStyle: string;
  chewingStyle: string;
  favoriteToys: string[];

  // Step 4 fields
  healthConditions: string;
  medications: string;
  supplements: string;
  foodPreference: string;
  grooming: string;
  foodAllergies: string;

  // Step 5 fields
  foodType: string;
  portionSize: string;
};


export default function PupQuestionnaireWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<PupFormData>({
    pupName: '',
    breed: '',
    birthDate: new Date(),
    age: 0,
    gender: 'Not specified',
    medicalHistory: '',
    allergies: [],
    likes: [],
    toys: [],
    activities: [],
    energyLevel: 50,
    socialBehavior: [],
    playStyle: '',
    chewingStyle: '',
    favoriteToys: [],
    healthConditions: '',
    medications: '',
    supplements: '',
    foodPreference: '',
    grooming: '',
    foodAllergies: '',
    foodType: '',
    portionSize: ''
  });

  const [points, setPoints] = useState(0);

  const totalSteps = 5;

  // 🔹 Generic handleNext for all steps
  const handleNext = <T extends Partial<PupFormData>>(data: T) => {

    if (data.age) {
      data.age = Number(data.age);
    }

    setFormData(prev => ({ ...prev, ...data }));
    setPoints(prev => prev + 10);

    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    } else {
      setCurrentStep(totalSteps + 1); // go to summary
    }
  };


  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      setPoints(prev => Math.max(0, prev - 20));
    }
  };

  const handleSubmit = async (finalData: PupFormData) => {
    console.log('🚀 Submitting full questionnaire:', finalData);
    try {
      const res = await fetch('/api/pup-questionnaire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalData),
      });
      if (!res.ok) throw new Error('Failed to save');
      alert('✅ Pup profile saved successfully!');
    } catch (error) {
      console.error(error);
      alert('❌ Something went wrong');
    }
  };

  return (
    <section className="bg-background p-6 rounded-xl mx-auto">
      {/* Show progress only for steps 1–5 */}
      {currentStep <= totalSteps && (
        <QuestionnaireHeader
          pupName={formData.pupName || 'Your Pup'}
          totalSteps={totalSteps}
          currentStep={currentStep}
          pupPoints={points}
        />
      )}

      {/* Step rendering */}
      {currentStep === 1 && (
        <PupQuestionnaireStep1
          onNext={handleNext}
          onPrevious={handleBack}
          defaultValues={{
            pupName: formData.pupName,
            breed: formData.breed,
            birthDate: formData.birthDate,
            age: formData.age,
            gender: formData.gender,
          }}
        />
      )}

      {currentStep === 2 && (
        <PupQuestionnaireStep2
          onNext={handleNext}
          onPrev={handleBack}   // ✅ now consistent
          defaultValues={{
            allergies: formData.allergies ?? [],
            medicalHistory: formData.medicalHistory ?? '',
          }}
        />
      )}

      {currentStep === 3 && (
        <PupQuestionnaireStep3
          onNext={handleNext}
          onPrev={handleBack}
          defaultValues={{
            likes: formData.likes ?? [],
            toys: formData.toys ?? [],
            activities: formData.activities ?? [],
            energyLevel: formData.energyLevel ?? 50,
            socialBehavior: formData.socialBehavior ?? [],
          }}
        />
      )}

      {currentStep === 4 && (
        <PupQuestionnaireStep4
          onNext={handleNext}
          onPrevious={handleBack}
          defaultValues={{
            healthConditions: formData.healthConditions ?? '',
            medications: formData.medications ?? '',
            supplements: formData.supplements ?? '',
            foodPreference: formData.foodPreference ?? '',
            grooming: formData.grooming ?? '',
            foodAllergies: formData.foodAllergies ?? '',
          }}
        />
      )}


      <PupQuestionnaireStep5
        onNext={handleNext}
        onPrev={handleBack}
        defaultValues={{
          foodType: formData.foodType ?? '',
          portionSize: formData.portionSize ?? '',
        }}
      />


      {/* Final Summary */}
      {currentStep === 6 && (
        <div>
          <PupProfileSummary
            data={formData}
            onDashboard={() => setCurrentStep(1)}
            onDownloadPdf={() => alert('Download PDF clicked!')}
          />

          <div className="text-center font-semibold mt-4">
            🎉 Final Pup Points: {points}
          </div>

          <pre className="bg-background p-3 rounded text-xs mt-6">
            {JSON.stringify(formData, null, 2)}
          </pre>

          <div className="flex justify-between mt-4">
            <Button variant="outline" onClick={handleBack}>
              ← Previous
            </Button>
            <Button onClick={() => handleSubmit(formData)}>✅ Submit</Button>
          </div>
        </div>
      )}
    </section>
  );
}
