"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles, Clock, Trophy } from "lucide-react";

export default function WithoutQuestionnaire() {
  return (
    <div className="w-full flex flex-col items-center px-6 py-12 space-y-16">
      {/* Hero Section */}
      <section className="text-center max-w-3xl space-y-6">
        <h1 className="text-4xl font-bold tracking-tight">
          AI-powered Dog Training
        </h1>
        <p className="text-muted-foreground text-lg">
          Transform your dog’s behavior with personalized training sessions
          powered by artificial intelligence. Daily challenges, step-by-step
          guidance, and progress tracking.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="gap-2">
            Start Questionnaire <ArrowRight className="w-4 h-4" />
          </Button>
          <Badge
            variant="outline"
            className="text-sm px-4 py-2 rounded-md shadow-sm"
          >
            Points: 550
          </Badge>
        </div>

        <div className="flex justify-center gap-4 flex-wrap mt-4">
          <Badge
            variant="outline"
            className="px-4 py-2 flex items-center gap-2 flex-col border border-primary"
          >
            <div className="bg-primary/20 p-4 rounded-full">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>{" "}
            <div>AI-Powered</div>
          </Badge>
          <Badge
            variant="outline"
            className="px-4 py-2 flex items-center gap-2 flex-col border border-primary"
          >
            <div className="bg-primary/20 p-4 rounded-full">
              <Clock className="w-4 h-4 text-primary" />
            </div>{" "}
            <div>Daily Sessions</div>
          </Badge>
          <Badge
            variant="outline"
            className="px-4 py-2 flex items-center gap-2 flex-col border border-primary"
          >
            <div className="bg-primary/20 p-4 rounded-full"><Trophy className="w-4 h-4 text-primary" /></div> <div>Earn Rewards</div>
          </Badge>
        </div>
      </section>

      <Separator className="max-w-2xl" />

      {/* How It Works Section */}
      <section className="text-center space-y-6">
        <h2 className="text-3xl font-bold">How It Works</h2>
        <p className="text-muted-foreground">
          Our AI analyzes your dog’s progress and creates personalized training
          sessions.
        </p>

        <div className="grid gap-6 md:grid-cols-3 mt-8 w-full">
          <Card className="shadow-md rounded-2xl">
            <CardHeader>
              <CardTitle className="flex flex-col items-center justify-center gap-5 text-xl">
                <div className="bg-primary/20 p-4 rounded-full">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
                Personalized Sessions
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              AI creates custom training sessions based on your dog’s breed,
              age, and current skills.
            </CardContent>
          </Card>

          <Card className="shadow-md rounded-2xl">
            <CardHeader>
              <CardTitle className="flex flex-col items-center justify-center gap-5 text-xl">
                <div className="bg-primary/20 p-4 rounded-full">
              <Clock className="w-4 h-4 text-primary" />
            </div>
                Daily Challenges
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Structured daily challenges prevent overtraining and ensure steady
              progress.
            </CardContent>
          </Card>

          <Card className="shadow-md rounded-2xl">
            <CardHeader>
              <CardTitle className="flex flex-col items-center justify-center gap-5 text-xl">
                <div className="bg-primary/20 p-4 rounded-full"><Trophy className="w-4 h-4 text-primary" /></div>
                Track Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Earn Puppy Points and watch your dog’s skills improve with
              detailed progress tracking.
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
