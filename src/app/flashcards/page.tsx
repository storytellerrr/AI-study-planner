"use client";

import { useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import FlashcardGenerator from "@/components/flashcards/FlashcardGenerator";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { useSubjects } from "@/hooks/useSubjects";
import { LuPlus, LuLayers } from "react-icons/lu";

export default function FlashcardsPage() {
  const { subjects } = useSubjects();
  const [showGenerator, setShowGenerator] = useState(false);

  const handleGenerate = async (data: {
    subjectId: string;
    topic: string;
    cardCount: number;
    content?: string;
  }) => {
    const res = await fetch("/api/ai/generate-flashcards", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to generate flashcards");
    setShowGenerator(false);
  };

  return (
    <MainLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Flashcards</h1>
          <p className="text-sm text-gray-500">Study with AI-generated flashcards</p>
        </div>
        <Button onClick={() => setShowGenerator(true)} className="gap-2">
          <LuPlus className="h-4 w-4" /> Generate Flashcards
        </Button>
      </div>

      <EmptyState
        icon={<LuLayers className="h-12 w-12" />}
        title="No flashcard decks yet"
        description="Generate AI-powered flashcards to boost your learning"
        actionLabel="Generate Flashcards"
        onAction={() => setShowGenerator(true)}
      />

      <Modal
        isOpen={showGenerator}
        onClose={() => setShowGenerator(false)}
        title="Generate Flashcards"
        className="max-w-lg"
      >
        <FlashcardGenerator subjects={subjects} onGenerate={handleGenerate} />
      </Modal>
    </MainLayout>
  );
}
