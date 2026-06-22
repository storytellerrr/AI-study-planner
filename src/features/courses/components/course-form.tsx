"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { courseSchema, type CourseFormData } from "../schemas";
import { COURSE_COLORS, DIFFICULTY_OPTIONS, PRIORITY_OPTIONS } from "@/constants";
import { cn } from "@/lib/utils";
import type { Course } from "@/types";

interface CourseFormProps {
  initialData?: Course;
  onSubmit: (data: CourseFormData) => Promise<void>;
  submitLabel?: string;
}

export function CourseForm({ initialData, onSubmit, submitLabel = "Save Course" }: CourseFormProps) {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof CourseFormData | "root", string>>>({});
  const [form, setForm] = useState<CourseFormData>({
    title: initialData?.title ?? "",
    description: initialData?.description ?? "",
    difficulty: initialData?.difficulty ?? "medium",
    priority: initialData?.priority ?? "medium",
    studyHoursPerWeek: initialData?.studyHoursPerWeek ?? 5,
    deadline: initialData?.deadline ?? "",
    color: initialData?.color ?? COURSE_COLORS[0],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    const result = courseSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: typeof errors = {};
      result.error.issues.forEach((issue) => {
        fieldErrors[issue.path[0] as keyof CourseFormData] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setLoading(true);
    try {
      await onSubmit(result.data);
    } catch {
      setErrors({ root: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {errors.root && (
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">{errors.root}</div>
      )}

      <div className="space-y-2">
        <Label htmlFor="title">Course Title</Label>
        <Input id="title" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} placeholder="e.g. Mathematics" />
        {errors.title && <p className="text-xs text-destructive">{errors.title}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} placeholder="Brief description of the course" rows={3} />
        {errors.description && <p className="text-xs text-destructive">{errors.description}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Difficulty</Label>
          <Select value={form.difficulty} onValueChange={(v) => v && setForm((p) => ({ ...p, difficulty: v as CourseFormData["difficulty"] }))}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {DIFFICULTY_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Priority</Label>
          <Select value={form.priority} onValueChange={(v) => v && setForm((p) => ({ ...p, priority: v as CourseFormData["priority"] }))}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {PRIORITY_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="hours">Study Hours Per Week</Label>
          <Input id="hours" type="number" min={1} max={40} value={form.studyHoursPerWeek}
            onChange={(e) => setForm((p) => ({ ...p, studyHoursPerWeek: Number(e.target.value) }))} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="deadline">Deadline</Label>
          <Input id="deadline" type="date" value={form.deadline}
            onChange={(e) => setForm((p) => ({ ...p, deadline: e.target.value }))} />
          {errors.deadline && <p className="text-xs text-destructive">{errors.deadline}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Color</Label>
        <div className="flex gap-2">
          {COURSE_COLORS.map((color) => (
            <button
              key={color} type="button"
              className={cn("h-8 w-8 rounded-full border-2 transition-transform hover:scale-110",
                form.color === color ? "border-foreground scale-110" : "border-transparent")}
              style={{ backgroundColor: color }}
              onClick={() => setForm((p) => ({ ...p, color }))}
            />
          ))}
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {submitLabel}
      </Button>
    </form>
  );
}
