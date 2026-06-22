"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Textarea from "@/components/ui/Textarea";
import Badge from "@/components/ui/Badge";
import { LuClock, LuSend } from "react-icons/lu";

interface TestQuestion {
  id: string;
  question: string;
  type: string;
  maxScore: number;
}

interface TestTakerProps {
  title: string;
  questions: TestQuestion[];
  timeLimit: number | null;
  onSubmit: (answers: { questionId: string; answer: string }[]) => Promise<void>;
}

export default function TestTaker({ title, questions, timeLimit, onSubmit }: TestTakerProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const updateAnswer = (questionId: string, answer: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const formattedAnswers = questions.map((q) => ({
        questionId: q.id,
        answer: answers[q.id] ?? "",
      }));
      await onSubmit(formattedAnswers);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        {timeLimit && (
          <Badge variant="warning" className="gap-1">
            <LuClock className="h-3.5 w-3.5" />
            {timeLimit} min
          </Badge>
        )}
      </div>

      {questions.map((question, index) => (
        <Card key={question.id} variant="bordered">
          <div className="mb-3 flex items-start justify-between">
            <p className="font-medium text-gray-900">
              {index + 1}. {question.question}
            </p>
            <Badge variant="default">{question.maxScore} pts</Badge>
          </div>
          <Textarea
            value={answers[question.id] ?? ""}
            onChange={(e) => updateAnswer(question.id, e.target.value)}
            placeholder="Write your answer here..."
            rows={question.type === "ESSAY" ? 8 : 4}
          />
        </Card>
      ))}

      <Button onClick={handleSubmit} disabled={submitting} className="w-full gap-2" size="lg">
        <LuSend className="h-4 w-4" />
        {submitting ? "Submitting..." : "Submit Test"}
      </Button>
    </div>
  );
}
