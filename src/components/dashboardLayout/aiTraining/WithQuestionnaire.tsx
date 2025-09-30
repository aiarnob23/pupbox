"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Dog } from "lucide-react";

export default function WithQuestionnaire() {
  return (
    <div className="w-full flex flex-col gap-8 px-6 py-10 mx-auto">
      {/* Header */}
      <section className="flex flex-col md:flex-row justify-between items-center rounded-xl p-4 shadow-sm bg-yellow/40">
        <div className="flex items-center gap-3">
          <Dog className="w-8 h-8 text-primary" />
          <div>
            <h2 className="font-semibold text-lg">JoJo</h2>
            <p className="text-sm text-muted-foreground">Golden Retriever</p>
          </div>
        </div>
        <Button variant="default" className="mt-3 md:mt-0">
          Build Box Active
        </Button>
      </section>

      {/* Stats */}
      <h3 className="text-xl font-bold">
        Your Dog’s Personalized AI Training Journey
      </h3>
      <p className="text-sm text-muted-foreground">Personalized for Buddy</p>
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-primary/20 border-0">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs text-muted-foreground uppercase">
              Sessions Completed
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">
            1
          </CardContent>
        </Card>

        <Card className="bg-primary/20 border-0">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs text-muted-foreground uppercase">
              Skills Mastered
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">
            4
          </CardContent>
        </Card>

        <Card className="bg-primary/20 border-0">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs text-muted-foreground uppercase">
              Next Challenge
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">
            Today
          </CardContent>
        </Card>

        <Card className="bg-primary/20 border-0">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs text-muted-foreground uppercase">
              Total Reward Points
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold">
            200
          </CardContent>
        </Card>
      </section>

      <Separator />

      {/* Challenges */}
      <section className="space-y-6">
        <h3 className="text-xl font-bold">AI Training Challenge</h3>
        <p className="text-sm text-muted-foreground">Personalized for bubby</p>

        <ChallengeCard
          title="Master the Sit Command"
          description="Teach your dog the fundamental sit command with positive reinforcement."
          sessions="3 sessions"
          points="160 total points"
          progress={33}
          current="1"
          total="3"
        />

        <ChallengeCard
          title="Perfect Recall Training"
          description="Train your dog to come when called, even with distractions."
          sessions="1 session"
          points="100 total points"
          progress={0}
          current="0"
          total="1"
        />

        <ChallengeCard
          title="Mental Stimulation Games"
          description="Challenge your dog’s mind with fun puzzle activities."
          sessions="2 sessions"
          points="120 total points"
          progress={0}
          current="0"
          total="2"
        />

        <ChallengeCard
          title="Social Butterfly"
          description="Confidently socialize with new people and their dogs."
          sessions="2 sessions"
          points="200 total points"
          progress={50}
          current="2"
          total="4"
        />
      </section>
    </div>
  );
}

// Reusable Challenge Card
function ChallengeCard({
  title,
  description,
  sessions,
  points,
  progress,
  current,
  total,
}: {
  title: string;
  description: string;
  sessions: string;
  points: string;
  progress: number;
  current: string;
  total: string;
}) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">{description}</p>

        <div className="flex gap-2">
          <Badge variant="secondary" className="bg-primary/20">{sessions}</Badge>
          <Badge variant="outline" className="text-foreground bg-success/40">
            {points}
          </Badge>
        </div>
        <div className="text-xs text-muted-foreground">
          Training Challenge — {current} of {total} sessions
        </div>

        <Progress value={progress} className="h-2" />

        <Button onClick={()=>window.location.href="/dashboard/ai-training/master-sit-command"} className="w-fit mt-2">Start Challenge</Button>
      </CardContent>
    </Card>
  );
}
