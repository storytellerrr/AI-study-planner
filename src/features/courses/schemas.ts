import { z } from "zod";

export const courseSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  description: z.string().min(5, "Description must be at least 5 characters"),
  difficulty: z.enum(["easy", "medium", "hard"]),
  priority: z.enum(["low", "medium", "high"]),
  studyHoursPerWeek: z.number().min(1).max(40),
  deadline: z.string().min(1, "Please select a deadline"),
  color: z.string().optional(),
});

export type CourseFormData = z.infer<typeof courseSchema>;
