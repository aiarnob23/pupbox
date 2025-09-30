"use client";
import { useState } from "react";
import {
  ChevronLeft,
  Star,
  ArrowLeft,
  Clock,
  Trophy,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";


type Session = {
  id: number;
  sessionNumber: number;
  title: string;
  description: string;
  tools: string[];
  duration: string;
  points: number;
};


type TrainingSessionCardProps = {
  session: Session;
  onBack: () => void;
};

function TrainingSessionCard({ session, onBack }: TrainingSessionCardProps) {
  return (
    <div className="w-full bg-white rounded-xl shadow-lg">
      {/* Header */}
      <div className="p-6 pb-4">
        <div
          className="flex items-center text-gray-600 text-sm mb-6 cursor-pointer hover:text-gray-800"
          onClick={onBack}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Challenge
        </div>

        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {session.title}
            </h2>
            <span className="inline-block bg-success text-white text-xs px-3 py-1 rounded-full font-medium">
              Beginner
            </span>
          </div>
          <div className="flex items-center text-orange-500 text-sm font-medium">
            <Trophy className="w-4 h-4 mr-1" />
            {session.points} points
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-6">{session.description}</p>

        {/* Duration and Steps */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center text-sm">
            <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3">
              <Clock className="w-4 h-4 text-orange-600" />
            </div>
            <div>
              <div className="text-gray-500 text-xs">Minimum Duration</div>
              <div className="font-medium text-gray-900">{session.duration}</div>
            </div>
          </div>

          <div className="flex items-center text-sm">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
              <Check className="w-4 h-4 text-green-600" />
            </div>
            <div>
              <div className="text-gray-500 text-xs">Steps</div>
              <div className="font-medium text-gray-900">2 training steps</div>
            </div>
          </div>
        </div>

        {/* Tools You'll Need */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-900 mb-3">
            Tools You&apos;ll Need:
          </h3>
          <div className="space-y-4">
            {session.tools.map((tool: string, index: number) => (
              <div
                key={index}
                className="flex items-center text-sm bg-[#F9FAFB] p-2 rounded-sm text-gray-700"
              >
                <Check className="w-4 h-4 text-green-500 mr-2" />
                {tool}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="px-6 pb-6">
        <Button
          onClick={() =>
            (window.location.href =
              "/dashboard/ai-training/master-sit-command/steps")
          }
          className="w-full py-3 rounded-lg font-medium"
        >
          Start Training Session
        </Button>
      </div>
    </div>
  );
}


type SessionsListProps = {
  onStartSession: (session: Session) => void;
};

function SessionsList({ onStartSession }: SessionsListProps) {
  const sessions: Session[] = [
    {
      id: 2,
      sessionNumber: 2,
      title: "Introduction to Sit",
      description: "Learn the basics of teaching sit command",
      tools: ["High-value treats", "Quiet space"],
      duration: "15 mins",
      points: 25,
    },
    {
      id: 1,
      sessionNumber: 1,
      title: "Adding the Command Word",
      description: 'Introduce the verbal "sit" command',
      tools: ["Treats"],
      duration: "20 mins",
      points: 25,
    },
    {
      id: 3,
      sessionNumber: 3,
      title: "Reducing Lure Dependency",
      description: "Phase out the treat lure gradually",
      tools: ["Patience"],
      duration: "20 mins",
      points: 25,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div>
        {/* Title */}
        <h1 className="text-3xl font-bold mb-8">Master the Sit Command</h1>

        {/* Training Sessions */}
        <div className="space-y-4">
          {sessions.map((session) => (
            <div key={session.id} className="bg-white rounded-lg border p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center mb-2">
                    <span className="text-sm text-gray-500 mr-2">
                      Session {session.sessionNumber}
                    </span>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="text-sm">{session.points}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">
                    {session.title}
                  </h3>
                  <p className="text-gray-600 mb-2">{session.description}</p>
                  <p className="text-sm text-gray-500">
                    Tools needed: {session.tools.join(", ")}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500 mb-3">
                    {session.duration}
                  </p>
                  <Button onClick={() => onStartSession(session)}>
                    Start Session
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Back Link */}
        <div className="flex items-center mt-8 pt-6 cursor-pointer hover:text-gray-700">
          <ChevronLeft className="w-5 h-5 mr-3" />
          <span>Back to Dashboard</span>
        </div>
      </div>
    </div>
  );
}


export default function SitCommandTraining() {
  const [currentView, setCurrentView] = useState<"sessions" | "detail">(
    "sessions"
  );
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);

  const handleStartSession = (session: Session) => {
    setSelectedSession(session);
    setCurrentView("detail");
  };

  const handleBackToSessions = () => {
    setCurrentView("sessions");
    setSelectedSession(null);
  };

  if (currentView === "detail" && selectedSession) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-start justify-center p-6">
        <TrainingSessionCard
          session={selectedSession}
          onBack={handleBackToSessions}
        />
      </div>
    );
  }

  return <SessionsList onStartSession={handleStartSession} />;
}
