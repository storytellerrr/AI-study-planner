"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Spinner from "@/components/ui/Spinner";
import type { Subject } from "@/types";

interface TestGeneratorProps {
  subjects: Subject[];
  onGenerate: (data: {
    subjectId: string;
    topic: string;
    questionCount: number;
    questionTypes: string[];
    timeLimit?: number;
  }) => Promise<void>;
}

export default function TestGenerator({ subjects, onGenerate }: TestGeneratorProps) {
  const [subjectId, setSubjectId] = useState("");
  const [topic, setTopic] = useState("");
  const [questionCount, setQuestionCount] = useState("5");
  const [timeLimit, setTimeLimit] = useState("30");
  const [questionTypes, setQuestionTypes] = useState<string[]>(["WRITTEN"]);
  const [loading, setLoading] = useState(false);

  const toggleType = (type: string) => {
    setQuestionTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onGenerate({
        subjectId,
        topic,
        questionCount: parseInt(questionCount),
        questionTypes,
        timeLimit: timeLimit ? parseInt(timeLimit) : undefined,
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
        placeholder="e.g., World War II Causes"
        required
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Number of Questions"
          type="number"
          value={questionCount}
          onChange={(e) => setQuestionCount(e.target.value)}
          min="1"
          max="20"
        />
        <Input
          label="Time Limit (minutes)"
          type="number"
          value={timeLimit}
          onChange={(e) => setTimeLimit(e.target.value)}
          min="5"
          max="180"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-gray-700">Question Types</label>
        <div className="flex flex-wrap gap-2">
          {["WRITTEN", "SHORT_ANSWER", "ESSAY"].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => toggleType(type)}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                questionTypes.includes(type)
                  ? "bg-indigo-100 text-indigo-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {type.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>
      <Button
        type="submit"
        disabled={loading || !subjectId || !topic || questionTypes.length === 0}
        className="w-full gap-2"
      >
        {loading ? <><Spinner size="sm" /> Generating...</> : "Generate Written Test with AI"}
      </Button>
    </form>
  );
}
