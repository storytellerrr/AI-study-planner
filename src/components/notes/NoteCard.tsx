"use client";

import { Card } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { formatDate, truncate } from "@/lib/utils";
import { LuFileText, LuGraduationCap, LuBot, LuUpload } from "react-icons/lu";
import Link from "next/link";

interface NoteCardProps {
  id: string;
  title: string;
  content: string;
  type: "PERSONAL" | "TEACHER" | "AI_SUMMARY" | "PDF_EXTRACT";
  subjectName: string;
  createdAt: Date;
}

const typeConfig = {
  PERSONAL: { label: "Personal", icon: LuFileText, variant: "default" as const },
  TEACHER: { label: "Teacher", icon: LuGraduationCap, variant: "info" as const },
  AI_SUMMARY: { label: "AI Summary", icon: LuBot, variant: "success" as const },
  PDF_EXTRACT: { label: "PDF Extract", icon: LuUpload, variant: "warning" as const },
};

export default function NoteCard({ id, title, content, type, subjectName, createdAt }: NoteCardProps) {
  const config = typeConfig[type];

  return (
    <Link href={`/notes/${id}`}>
      <Card className="transition-shadow hover:shadow-md">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <config.icon className="mt-0.5 h-5 w-5 text-gray-400" />
            <div>
              <h3 className="font-semibold text-gray-900">{title}</h3>
              <p className="text-sm text-gray-500">{subjectName}</p>
            </div>
          </div>
          <Badge variant={config.variant}>{config.label}</Badge>
        </div>
        <p className="mt-3 text-sm text-gray-600">{truncate(content, 150)}</p>
        <p className="mt-3 text-xs text-gray-400">{formatDate(createdAt)}</p>
      </Card>
    </Link>
  );
}
