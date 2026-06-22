"use client";

import { useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import QuizGenerator from "@/components/quizzes/QuizGenerator";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { useSubjects } from "@/hooks/useSubjects";
import { LuPlus, LuBrain } from "react-icons/lu";

export default function QuizzesPage() {
  const { subjects } = useSubjects();
  const [showGenerator, setShowGenerator] = useState(false);

  const handleGenerate = async (data: {
    subjectId: string;
    topic: string;
    questionCount: number;
    difficulty: string;
  }) => {
    const res = await fetch("/api/ai/generate-quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to generate quiz");
    setShowGenerator(false);
  };

  return (
    <MainLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quizzes</h1>
          <p className="text-sm text-gray-500">Test your knowledge with AI-generated quizzes</p>
        </div>
        <Button onClick={() => setShowGenerator(true)} className="gap-2">
          <LuPlus className="h-4 w-4" /> Generate Quiz
        </Button>
      </div>

      <EmptyState
        icon={<LuBrain className="h-12 w-12" />}
        title="No quizzes yet"
        description="Generate your first AI-powered quiz to test your knowledge"
        actionLabel="Generate Quiz"
        onAction={() => setShowGenerator(true)}
      />

      <Modal
        isOpen={showGenerator}
        onClose={() => setShowGenerator(false)}
        title="Generate Quiz"
        className="max-w-lg"
      >
        <QuizGenerator subjects={subjects} onGenerate={handleGenerate} />
      </Modal>
    </MainLayout>
  );
}
