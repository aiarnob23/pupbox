"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import PupDetails from "@/components/dashboardLayout/pup-profile/details/Details"
import PupHealthAndDiet from "@/components/dashboardLayout/pup-profile/details/PupHealthAndDiet"
import PupTraning from "@/components/dashboardLayout/pup-profile/PupTraning"
import QuestionnairePage from "@/components/dashboardLayout/pup-profile/Questionnaire/QuestionnairePage"

function Details() {
  return <PupDetails/>
}

function Health() {
  return <PupHealthAndDiet />
}

function Questionnaire() {
  return <QuestionnairePage />
}

function Training() {
  return <PupTraning />
}

export default function PupProfile() {
  const [activeTab, setActiveTab] = useState("details")

  return (
    <div className="w-full">
      {/* Tabs row */}
      <div className="flex items-center gap-3 bg-[#0d4f57] p-4 rounded-md">
        <Button
          onClick={() => setActiveTab("details")}
          className={activeTab === "details" ? "bg-chart-4 text-black" : "bg-white text-black"}
        >
          Details
        </Button>
        <Button
          onClick={() => setActiveTab("health")}
          className={activeTab === "health" ? "bg-chart-4 text-black" : "bg-white text-black"}
        >
          Health & Diet
        </Button>
        <Button
         onClick={() => setActiveTab("questionnaire")}
        className={activeTab === "questionnaire" ? "bg-chart-4 text-black" : "bg-white text-black"}
        >
          Questionnaire
        </Button>
        <Button
          onClick={() => setActiveTab("training")}
          className={activeTab === "training" ? "bg-chart-4 text-black" : "bg-white text-black"}
        >
          Training
        </Button>
      </div>

      {/* Conditional Rendering */}
      <div className="mt-4">
        {activeTab === "details" && <Details />}
        {activeTab === "health" && <Health />}
        {activeTab === "questionnaire" && <Questionnaire />}
        {activeTab === "training" && <Training />}
      </div>
    </div>
  )
}
