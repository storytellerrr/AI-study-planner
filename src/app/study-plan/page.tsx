"use client";

import { useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import WeeklyPlanView from "@/components/study-plan/WeeklyPlanView";
import StudyPlanGenerator from "@/components/study-plan/StudyPlanGenerator";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { useSubjects } from "@/hooks/useSubjects";
import { LuPlus, LuCalendarDays } from "react-icons/lu";

export default function StudyPlanPage() {
  const { subjects } = useSubjects();
  const [showGenerator, setShowGenerator] = useState(false);

  const weekDays = [
    { day: "Monday", date: "", sessions: [] },
    { day: "Tuesday", date: "", sessions: [] },
    { day: "Wednesday", date: "", sessions: [] },
    { day: "Thursday", date: "", sessions: [] },
    { day: "Friday", date: "", sessions: [] },
    { day: "Saturday", date: "", sessions: [] },
    { day: "Sunday", date: "", sessions: [] },
  ];

  const handleGenerate = async (data: Parameters<typeof StudyPlanGenerator extends React.FC<infer P> ? P extends { onGenerate: infer G } ? G : never : never>[0] extends never ? never : unknown) => {
    const res = await fetch("/api/study-plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to generate plan");
    setShowGenerator(false);
  };

  return (
    <MainLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Study Plan</h1>
          <p className="text-sm text-gray-500">Your weekly study schedule</p>
        </div>
        <Button onClick={() => setShowGenerator(true)} className="gap-2">
          <LuPlus className="h-4 w-4" /> Generate Plan
        </Button>
      </div>

      <EmptyState
        icon={<LuCalendarDays className="h-12 w-12" />}
        title="No study plan yet"
        description="Generate an AI-powered study plan based on your subjects and goals"
        actionLabel="Generate Plan"
        onAction={() => setShowGenerator(true)}
      />

      <WeeklyPlanView weekDays={weekDays} />

      <Modal
        isOpen={showGenerator}
        onClose={() => setShowGenerator(false)}
        title="Generate Study Plan"
        className="max-w-xl"
      >
        <StudyPlanGenerator
          subjects={subjects}
          onGenerate={handleGenerate as Parameters<typeof StudyPlanGenerator>[0]["onGenerate"]}
        />
      </Modal>
    </MainLayout>
  );
}
