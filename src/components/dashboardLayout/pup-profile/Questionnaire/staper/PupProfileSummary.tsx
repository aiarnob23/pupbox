'use client';

import { Button } from '@/components/ui/button';
import { Trophy, Download, Dog } from 'lucide-react';

type PupProfileData = {
    pupName: string;
    breed: string;
    birthDate: Date;
    age: number;
    gender: string;
    allergies: string[];
    otherAllergy?: string;
    medicalHistory: string;
    likes: string[];
    toys: string[];
    activities: string[];
    energyLevel: number;
    socialBehavior: string[];
    healthConditions: string;
    medications: string;
    supplements: string;
    foodPreference: string;
    grooming: string;
    foodAllergies: string;
    portionSize?: string;
    chewingStyle?: string;
};

type PupProfileSummaryProps = {
    data: PupProfileData;
    onDashboard: () => void;
    onDownloadPdf: () => void;
};

export default function PupProfileSummary({
    data,
    onDashboard,
    onDownloadPdf,
}: PupProfileSummaryProps) {
    return (
        <section className="bg-background p-8 rounded-xl shadow-md text-center space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-semibold">🎉 Congratulations!</h2>
                <p className="text-muted-foreground">
                    You’ve completed {data.pupName}’s Pup Profile!
                </p>
            </div>

            {/* Pup Points */}
            <div className="flex justify-center">
                <div className="flex items-center gap-2 bg-success text-background px-6 py-2 rounded-full">
                    <Trophy className="h-5 w-5" />
                    <span>50 Total Pup Points Earned!</span>
                </div>
            </div>

            {/* Profile Summary */}
            <div className="border-t pt-6 space-y-6">
                <div className="flex justify-center items-center gap-2">
                    <Dog className="h-6 w-6 text-primary" />
                    <h3 className="text-xl font-semibold">{data.pupName}’s Profile</h3>
                </div>

                <div className="grid md:grid-cols-2 gap-6 text-left">
                    {/* Basic Info */}
                    <div>
                        <h4 className="font-semibold mb-2">Basic Information</h4>
                        <p>Birthday: {new Date(data.birthDate).toLocaleDateString()}</p>
                        <p>Age: {data.age}</p>
                        <p>Breed: {data.breed}</p>
                        <p>Gender: {data.gender}</p>
                    </div>

                    {/* Health & Allergies */}
                    <div>
                        <h4 className="font-semibold mb-2">Health & Allergies</h4>
                        <p>Medical History: {data.medicalHistory || 'None'}</p>
                        <p>
                            Allergies:{' '}
                            {data.allergies?.length > 0 ? data.allergies.join(', ') : 'None'}
                        </p>
                        {data.otherAllergy && <p>Other Allergy: {data.otherAllergy}</p>}
                        <p>Health Conditions: {data.healthConditions || 'None'}</p>
                        <p>Medications: {data.medications || 'None'}</p>
                        <p>Supplements: {data.supplements || 'None'}</p>
                        <p>Food Allergies: {data.foodAllergies || 'None'}</p>
                    </div>

                    {/* Personality & Play */}
                    <div>
                        <h4 className="font-semibold mb-2">Personality & Play</h4>
                        <p>Likes: {data.likes?.join(', ') || 'N/A'}</p>
                        <p>Toys: {data.toys?.join(', ') || 'N/A'}</p>
                        <p>Activities: {data.activities?.join(', ') || 'N/A'}</p>
                        <p>Energy Level: {data.energyLevel}</p>
                        <p>Social Behavior: {data.socialBehavior?.join(', ') || 'Not given'}</p>
                    </div>

                    {/* Preferences */}
                    <div>
                        <h4 className="font-semibold mb-2">Preferences</h4>
                        <p>Food Preference: {data.foodPreference}</p>
                        <p>Grooming: {data.grooming}</p>
                        <p>Portion Size: {data.portionSize || 'N/A'}</p>
                        <p>Chewing Style: {data.chewingStyle || 'N/A'}</p>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="flex justify-center gap-4 mt-6">
                <Button variant="outline" onClick={onDashboard}>
                    ← Go to Dashboard
                </Button>
                <Button className="bg-primary text-background" onClick={onDownloadPdf}>
                    <Download className="mr-2 h-4 w-4" /> Download PDF
                </Button>
            </div>
        </section>
    );
}
