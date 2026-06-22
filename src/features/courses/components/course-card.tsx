"use client";

import Link from "next/link";
import { Calendar, Clock, Trash2, Pencil } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { Course } from "@/types";

interface CourseCardProps {
  course: Course;
  onDelete: (id: string) => void;
}

const difficultyColors = {
  easy: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  hard: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

const priorityVariant = { low: "secondary" as const, medium: "default" as const, high: "destructive" as const };

export function CourseCard({ course, onDelete }: CourseCardProps) {
  const progress = course.completedHours
    ? Math.min(100, Math.round((course.completedHours / course.studyHoursPerWeek) * 100))
    : 0;

  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-lg">
      <div className="h-2" style={{ backgroundColor: course.color || "#6366f1" }} />
      <CardContent className="p-5 space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1 min-w-0">
            <h3 className="font-semibold truncate">{course.title}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>
          </div>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-2">
            <Button variant="ghost" size="icon" className="h-8 w-8" render={<Link href={`/courses/${course.id}`} />}>
              <Pencil className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => onDelete(course.id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${difficultyColors[course.difficulty]}`}>
            {course.difficulty}
          </span>
          <Badge variant={priorityVariant[course.priority]} className="text-xs">
            {course.priority} priority
          </Badge>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Weekly progress</span>
            <span className="font-medium">{course.completedHours ?? 0}h / {course.studyHoursPerWeek}h</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {course.studyHoursPerWeek}h/week
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {new Date(course.deadline).toLocaleDateString()}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
