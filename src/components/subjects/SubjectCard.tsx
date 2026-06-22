"use client";

import { Card } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

import type { Subject } from "@/types";
import { LuBookOpen, LuTrash2 } from "react-icons/lu";
import Link from "next/link";

interface SubjectCardProps {
  subject: Subject;
  onDelete?: (id: string) => void;
}

export default function SubjectCard({ subject, onDelete }: SubjectCardProps) {
  const difficultyVariant = {
    EASY: "success",
    MEDIUM: "warning",
    HARD: "danger",
    EXPERT: "danger",
  } as const;

  return (
    <Card className="group relative transition-shadow hover:shadow-md">
      <Link href={`/subjects/${subject.id}`} className="block">
        <div className="flex items-start gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-lg"
            style={{ backgroundColor: subject.color + "20" }}
          >
            <LuBookOpen className="h-5 w-5" style={{ color: subject.color }} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900">{subject.name}</h3>
            <div className="mt-1">
              <Badge variant={difficultyVariant[subject.difficulty]}>
                {subject.difficulty}
              </Badge>
            </div>
          </div>
        </div>
      </Link>
      {onDelete && (
        <button
          onClick={(e) => {
            e.preventDefault();
            onDelete(subject.id);
          }}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-gray-300 opacity-0 transition-opacity hover:bg-red-50 hover:text-red-500 group-hover:opacity-100"
        >
          <LuTrash2 className="h-4 w-4" />
        </button>
      )}
    </Card>
  );
}
