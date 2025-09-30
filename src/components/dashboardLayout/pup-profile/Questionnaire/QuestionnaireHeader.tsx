"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Star } from "lucide-react";

interface QuestionnaireHeaderProps {
  pupName: string;
  totalSteps: number;
  currentStep: number;
  pupPoints: number; // ✅ receive points from parent
}

export default function QuestionnaireHeader({
  pupName,
  totalSteps,
  currentStep,
  pupPoints,
}: QuestionnaireHeaderProps) {
  const progressPercent = (currentStep / totalSteps) * 100;

  return (
    <Card className="p-6 rounded-lg border-0 shadow-none">
      {/* Heading */}
      <div className="mb-6 text-left">
        <h2 className="text-xl font-semibold">Questionnaire</h2>
        <p className="text-sm text-muted-foreground">
          Detailed insights about your pup’s behavior and preferences
        </p>
      </div>

      {/* Title */}
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold">
          Tell us about {pupName}’s personality!
        </h3>
        <p className="text-muted-foreground text-sm">
          Let’s learn about your furry friend!
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-xs mb-1">
          <span>Progress</span>
          <span>
            {currentStep}/{totalSteps} steps
          </span>
        </div>
        <Progress value={progressPercent} className="h-2 bg-yellow-100" />
      </div>

      {/* Pup Points Button */}
      <div className="flex justify-center">
        <Button
          variant="secondary"
          className="bg-teal-700 text-white hover:bg-teal-800"
        >
          <Star className="mr-2 h-4 w-4" /> {pupPoints} Pup Points
        </Button>
      </div>
    </Card>
  );
}
