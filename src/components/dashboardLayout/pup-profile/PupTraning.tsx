"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  BookOpen,
  Award,
  Calendar,
  CircleCheckBig,
  GraduationCap,
} from "lucide-react";

export default function TrainingProgress() {
  const summary = [
    {
      title: "Commands Mastered",
      value: "5/8",
      desc: "Basic commands completed",
      icon: BookOpen,
      color: "text-success",
    },
    {
      title: "Overall Progress",
      value: "Good",
      desc: "Across all training areas",
      icon: Award,
      color: "text-blue",
    },
    {
      title: "Achievements",
      value: "2",
      desc: "Awards earned",
      icon: Star,
      color: "text-destructive",
    },
  ];

  const houseTraining = {
    status: "Completed",
    date: "6/15/2023",
    successRate: "98%",
  };

  const commands = [
    { name: "Sit", progress: 100, status: "Mastered" },
    { name: "Come", progress: 100, status: "Mastered" },
    { name: "Heel", progress: 60, status: "In Progress" },
    { name: "Roll over", progress: 60, status: "In Progress" },
    { name: "Stay", progress: 20, status: "In Progress" },
    { name: "Down", progress: 20, status: "In Progress" },
    { name: "Drop it", progress: 60, status: "In Progress" },
    { name: "Shake", progress: 60, status: "In Progress" },
  ];

  return (
    <Card className="p-6">
      {/* Header */}
      <header className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-xl font-semibold">Training Progress</h2>
          <p className="text-sm text-muted-foreground">
            Track your pup’s learning journey and achievements
          </p>
        </div>
        <Button className="bg-success text-background">
          <Calendar /> Schedule Training
        </Button>
      </header>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {summary.map((item, i) => (
          <Card key={i} className="p-4 border bg-success/10">
            <CardHeader className={`${item.color} flex items-center gap-2 p-0`}>
              <item.icon className={`h-4 w-4 ${item.color}`} />
              <CardTitle className="text-sm">{item.title}</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <p className={`text-lg font-semibold mb-2 ${item.color}`}>
                {item.value}
              </p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* House Training */}
      <section className="mb-6">
        <Card className="bg-success/10 p-4 flex flex-row justify-between items-center">
          <div>
            <p className="font-medium flex items-center gap-2">
              <CircleCheckBig className="h-4 w-4 text-light-success" /> House
              Training
            </p>
            <Button className="bg-success text-background my-3">
              Completed
            </Button>
            <p className="text-xs text-muted-foreground mb-1">
              Completed on {houseTraining.date}
            </p>
            <p className="text-xs text-muted-foreground">
              Success rate: {houseTraining.successRate}
            </p>
          </div>
          <div>
            <p className="text-xl text-light-success mb-1">98%</p>
            <p className="text-xs text-muted-foreground">Success Rate</p>
          </div>
        </Card>
      </section>

      {/* Basic Commands */}
      <section>
        <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
          <GraduationCap className="text-blue" /> Basic Commands
        </h3>
        <div className="grid md:grid-cols-2 gap-3">
          {commands.map((cmd, i) => (
            <Card
              key={i}
              className="p-4 flex flex-row justify-between items-center"
            >
              <div className="flex items-start gap-2">
                <div>
                  <CircleCheckBig className="text-light-success w-5" />
                </div>
                <div>
                  <p className="font-medium">{cmd.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {cmd.progress}% mastered
                  </p>
                </div>
              </div>
              {cmd.status === "Mastered" ? (
                <Badge className="bg-green-600 text-white">{cmd.status}</Badge>
              ) : (
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-orange-400 h-2 rounded-full"
                    style={{ width: `${cmd.progress}%` }}
                  />
                </div>
              )}
            </Card>
          ))}
        </div>
      </section>
    </Card>
  );
}
