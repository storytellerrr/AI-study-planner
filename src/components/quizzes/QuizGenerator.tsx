"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Spinner from "@/components/ui/Spinner";
import type { Subject } from "@/types";

interface QuizGeneratorProps {
  subjects: Subject[];
  onGenerate: (data: {
    subjectId: string;
    topic: string;
    questionCount: number;
    difficulty: string;
  }) => Promise<void>;
}

export default function QuizGenerator({ subjects, onGenerate }: QuizGeneratorProps) {
  const [subjectId, setSubjectId] = useState("");
  const [topic, setTopic] = useState("");
  const [questionCount, setQuestionCount] = useState("10");
  const [difficulty, setDifficulty] = useState("MEDIUM");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onGenerate({
        subjectId,
        topic,
        questionCount: parseInt(questionCount),
        difficulty,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Select
        label="Subject"
        value={subjectId}
        onChange={(e) => setSubjectId(e.target.value)}
        options={[
          { value: "", label: "Select a subject" },
          ...subjects.map((s) => ({ value: s.id, label: s.name })),
        ]}
        required
      />
      <Input
        label="Topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="e.g., Photosynthesis"
        required
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Number of Questions"
          type="number"
          value={questionCount}
          onChange={(e) => setQuestionCount(e.target.value)}
          min="1"
          max="50"
        />
        <Select
          label="Difficulty"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          options={[
            { value: "EASY", label: "Easy" },
            { value: "MEDIUM", label: "Medium" },
            { value: "HARD", label: "Hard" },
          ]}
        />
      </div>
      <Button type="submit" disabled={loading || !subjectId || !topic} className="w-full gap-2">
        {loading ? <><Spinner size="sm" /> Generating...</> : "Generate Quiz with AI"}
      </Button>
    </form>
  );
}
