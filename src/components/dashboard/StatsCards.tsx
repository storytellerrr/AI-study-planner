"use client";

import { Card } from "@/components/ui/Card";
import { LuBookOpen, LuClock, LuBrain, LuLayers } from "react-icons/lu";

interface StatsCardsProps {
  totalSubjects: number;
  totalStudyHours: number;
  quizzesCompleted: number;
  flashcardsMastered: number;
}

const stats = [
  { key: "totalSubjects", label: "Subjects", icon: LuBookOpen, color: "text-blue-600 bg-blue-100" },
  { key: "totalStudyHours", label: "Study Hours", icon: LuClock, color: "text-green-600 bg-green-100" },
  { key: "quizzesCompleted", label: "Quizzes Done", icon: LuBrain, color: "text-purple-600 bg-purple-100" },
  { key: "flashcardsMastered", label: "Cards Mastered", icon: LuLayers, color: "text-orange-600 bg-orange-100" },
] as const;

export default function StatsCards(props: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.key} className="flex items-center gap-4">
          <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.color}`}>
            <stat.icon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900">{props[stat.key]}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
