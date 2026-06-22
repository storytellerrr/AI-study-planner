"use client";

import { useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import TestGenerator from "@/components/tests/TestGenerator";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { useSubjects } from "@/hooks/useSubjects";
import { LuPlus, LuPenTool } from "react-icons/lu";

export default function TestsPage() {
  const { subjects } = useSubjects();
  const [showGenerator, setShowGenerator] = useState(false);

  const handleGenerate = async (data: {
    subjectId: string;
    topic: string;
    questionCount: number;
    questionTypes: string[];
    timeLimit?: number;
  }) => {
    const res = await fetch("/api/ai/generate-test", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to generate test");
    setShowGenerator(false);
  };

  return (
    <MainLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Written Tests</h1>
          <p className="text-sm text-gray-500">AI-generated written tests with automatic grading</p>
        </div>
        <Button onClick={() => setShowGenerator(true)} className="gap-2">
          <LuPlus className="h-4 w-4" /> Generate Test
        </Button>
      </div>

      <EmptyState
        icon={<LuPenTool className="h-12 w-12" />}
        title="No tests yet"
        description="Generate AI-powered written tests to assess your understanding"
        actionLabel="Generate Test"
        onAction={() => setShowGenerator(true)}
      />

      <Modal
        isOpen={showGenerator}
        onClose={() => setShowGenerator(false)}
        title="Generate Written Test"
        className="max-w-lg"
      >
        <TestGenerator subjects={subjects} onGenerate={handleGenerate} />
      </Modal>
    </MainLayout>
  );
}
