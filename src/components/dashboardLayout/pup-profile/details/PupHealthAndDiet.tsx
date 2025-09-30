"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Stethoscope,
  Pill,
  Shield,
  CircleCheckBig,
  TriangleAlert,
} from "lucide-react";
import PupCheckupModal from "../health-and-diet/PupCheckupModal";

export default function PupHealthAndDiet() {
  const vaccinations = [
    { name: "Rabies", expires: "8/15/2025", status: "current" },
    { name: "DHPP", expires: "8/15/2025", status: "current" },
    { name: "Bordetella", expires: "2/15/2025", status: "current" },
    { name: "Lyme", expires: "12/1/2024", status: "due soon" },
  ];

  const conditions = [
    {
      name: "Hip Dysplasia",
      notes: "Joint supplements, regular exercise",
      severity: "Mild",
    },
    {
      name: "Seasonal Allergies",
      notes: "Antihistamines during spring",
      severity: "Moderate",
    },
  ];

  return (
    <Card className="p-6">
      <header className="flex justify-between items-start mb-6 gap-1">
        <div>
          <h2 className="text-xl font-semibold">Health & Diet</h2>
          <p className="text-sm text-muted-foreground">
            Monitor your pup’s health status and dietary needs
          </p>
        </div>
        <PupCheckupModal />
      </header>

      {/* Summary Stats */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <Card className="p-4 border bg-success/10">
          <CardHeader className="flex flex-row items-center gap-2 p-0 text-success">
            <Shield />
            <CardTitle className="text-sm">Vaccination Status</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <p className="text-2xl font-semibold text-success mb-2">
              Up to Date
            </p>
            <p className="text-xs text-muted-foreground">Next due 8/15/2025</p>
          </CardContent>
        </Card>

        <Card className="p-4 border bg-success/10">
          <CardHeader className="flex flex-row items-center gap-2 p-0 text-blue">
            <Stethoscope />
            <CardTitle className="text-sm">Overall Health</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <p className="text-lg font-semibold text-blue mb-2">Good</p>
            <p className="text-xs text-muted-foreground">
              2 managed conditions
            </p>
          </CardContent>
        </Card>

        <Card className="p-4 border bg-success/10">
          <CardHeader className="flex flex-row items-center gap-2 p-0 text-destructive">
            <Pill />
            <CardTitle className="text-sm">Medications</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <p className="text-lg font-semibold text-destructive mb-2">2</p>
            <p className="text-xs text-muted-foreground">
              Active prescriptions
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Vaccination Status */}
      <section className="mb-6">
        <div className="flex flex-row items-center gap-2 p-0 text-success mb-4">
          <Shield />
          <h2 className="text-xl font-semibold">Vaccination Status</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          {vaccinations.map((vaccine, i) => (
            <Card
              key={i}
              className="p-4 flex flex-row justify-between items-center"
            >
              <div>
                <p className="font-medium text-xl">{vaccine.name}</p>
                <p className="text-sm text-muted-foreground">
                  Expires: {vaccine.expires}
                </p>
              </div>
              <Badge
                className={`${
                  vaccine.status === "current"
                    ? "bg-success text-background"
                    : "bg-chart-4 text-foreground"
                }`}
              >
                {vaccine.status === "current" ? (
                  <CircleCheckBig className="text-background" />
                ) : (
                  <TriangleAlert />
                )}
                {vaccine.status}
              </Badge>
            </Card>
          ))}
        </div>
      </section>

      {/* Medical Conditions */}
      <section>
        <div className="flex flex-row items-center gap-2 p-0 text-blue mb-4">
          <Stethoscope />
          <h2 className="text-xl font-semibold">Medical Conditions</h2>
        </div>
        <div className="space-y-3">
          {conditions.map((condition, i) => (
            <Card key={i} className="p-4 flex flex-row justify-between items-center">
              <div>
                <p className="font-medium">{condition.name}</p>
                <p className="text-xs text-muted-foreground">
                  {condition.notes}
                </p>
              </div>
              <Badge
                className={`${
                  condition.severity === "Mild"
                    ? "bg-green-200 text-green-700"
                    : "bg-green-600 text-white"
                }`}
              >
                {condition.severity.toLowerCase()}
              </Badge>
            </Card>
          ))}
        </div>
      </section>
    </Card>
  );
}
