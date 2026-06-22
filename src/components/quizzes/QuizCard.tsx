"use client";

import { Card } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { LuBrain, LuPlay } from "react-icons/lu";
import Link from "next/link";

interface QuizCardProps {
  id: string;
  title: string;
  subjectName: string;
  questionCount: number;
  bestScore: number | null;
  subjectColor: string;
}

export default function QuizCard({ id, title, subjectName, questionCount, bestScore, subjectColor }: QuizCardProps) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-lg"
            style={{ backgroundColor: subjectColor + "20" }}
          >
            <LuBrain className="h-5 w-5" style={{ color: subjectColor }} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-500">{subjectName} &middot; {questionCount} questions</p>
          </div>
        </div>
        {bestScore !== null && (
          <Badge variant={bestScore >= 70 ? "success" : bestScore >= 50 ? "warning" : "danger"}>
            Best: {bestScore}%
          </Badge>
        )}
      </div>
      <div className="mt-4">
        <Link href={`/quizzes/${id}`}>
          <Button size="sm" className="w-full gap-2">
            <LuPlay className="h-4 w-4" /> Start Quiz
          </Button>
        </Link>
      </div>
    </Card>
  );
}
