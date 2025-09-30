'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import Image from 'next/image';

import BoxStep1 from '@/components/dashboardLayout/Build-A-Box/ai-build-box/BoxStep1';
import BoxStep2 from '@/components/dashboardLayout/Build-A-Box/ai-build-box/BoxStep2';
import BoxStep3 from '@/components/dashboardLayout/Build-A-Box/ai-build-box/BoxStep3';
import BoxStep4 from '@/components/dashboardLayout/Build-A-Box/ai-build-box/BoxStep4';
import BoxStep5 from '@/components/dashboardLayout/Build-A-Box/ai-build-box/BoxStep5';
import BoxSuccessModal from '@/components/dashboardLayout/Build-A-Box/ai-build-box/BoxSuccessModal';

// Unified type for the whole wizard
export type BoxFormData = {
    pupName?: string;
    size?: 'small' | 'medium' | 'large';
    foodType?: string;
    toyPreference?: ('playing' | 'tug' | 'cuddle' | 'chewing')[];
    treatPreference?: string[];
    selectedItems?: string[];

    // Step4 fields
    allergies?: 'no' | 'yes';
    allergyDetails?: string;
    specialNeeds?: 'none' | 'yes';
    specialNeedsDetails?: string;
};

export default function BuildBoxWizard() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<BoxFormData>({});

    const totalSteps = 6;

    const handleNext = (data: Partial<BoxFormData>) => {
        setFormData(prev => ({ ...prev, ...data }));
        if (currentStep < totalSteps) {
            setCurrentStep(prev => prev + 1);
        } else {
            setCurrentStep(7); // success modal
        }
    };

    const handleBack = () => {
        if (currentStep > 1) setCurrentStep(prev => prev - 1);
    };

    // const handleSubmit = async (finalData: BoxFormData) => {
    //     console.log('📦 Submitting box:', finalData);
    //     try {
    //         const res = await fetch('/api/build-box', {
    //             method: 'POST',
    //             headers: { 'Content-Type': 'application/json' },
    //             body: JSON.stringify(finalData),
    //         });
    //         if (!res.ok) throw new Error('Failed to save box');
    //         alert('✅ Box created successfully!');
    //     } catch (err) {
    //         console.error(err);
    //         alert('❌ Something went wrong');
    //     }
    // };

    const progressPercent = (currentStep / totalSteps) * 100;

    return (
        <section className="p-6 rounded-xl mx-auto space-y-6 w-full">
            {/* Progress header (hide on summary) */}
            {currentStep <= totalSteps && (
                <Card className="p-4 border bg-muted/30">
                    <div className="flex flex-col justify-between items-start gap-4 mb-2 text-sm">
                        <Image
                            src="/Images/dashboard/buildBox/ai.jpg"
                            alt="photo"
                            width={70}
                            height={70}
                            className="rounded-full"
                        />
                        <h3 className="text-xl font-semibold">AI Build My Box</h3>
                        <span>
                            Step {currentStep} / {totalSteps}
                        </span>
                    </div>
                    <Progress value={progressPercent} className="h-2" />
                </Card>
            )}

            {/* Render steps */}
            {currentStep === 1 && <BoxStep1 onNext={handleNext} defaultValues={formData} />}
            {currentStep === 2 && (
                <BoxStep2 onNext={handleNext} onPrev={handleBack} defaultValues={formData} />
            )}
            {currentStep === 3 && (
                <BoxStep3
                    onNext={data => handleNext({ toyPreference: data.activities })}
                    onPrev={handleBack}
                    defaultValues={{ activities: formData.toyPreference || [] }}
                />
            )}
            {currentStep === 4 && (
                <BoxStep4 onNext={handleNext} onPrev={handleBack} defaultValues={formData} />
            )}
            {currentStep === 5 && (
                <BoxStep5
                    onNext={() => handleNext({})} // just push an empty object to advance
                    onPrev={handleBack}
                />
            )}

            {currentStep === 5 && (
                <BoxStep5
                    onNext={() => handleNext({})} // just push an empty object to advance
                    onPrev={handleBack}
                    // products={/* optionally pass products */}
                />
            )}

            {/* Success Modal */}
            {currentStep === 7 && <BoxSuccessModal />}
        </section>
    );
}
