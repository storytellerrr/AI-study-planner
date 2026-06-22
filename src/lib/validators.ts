import { z } from "zod";

export const subjectSchema = z.object({
  name: z.string().min(1, "Subject name is required").max(100),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Invalid color format"),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD", "EXPERT"]),
});

export const studyPlanSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  subjects: z.array(
    z.object({
      id: z.string(),
      hoursPerWeek: z.number().min(0.5).max(40),
    })
  ),
  preferences: z.object({
    preferredTimeSlots: z.array(z.string()),
    sessionDuration: z.number().min(15).max(240),
    breakDuration: z.number().min(5).max(60),
  }),
});

export const quizGenerateSchema = z.object({
  subjectId: z.string().min(1),
  topic: z.string().min(1, "Topic is required").max(200),
  questionCount: z.number().min(1).max(50),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]),
});

export const flashcardGenerateSchema = z.object({
  subjectId: z.string().min(1),
  topic: z.string().min(1, "Topic is required").max(200),
  cardCount: z.number().min(1).max(100),
  content: z.string().optional(),
});

export const noteSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  content: z.string().min(1, "Content is required"),
  type: z.enum(["PERSONAL", "TEACHER", "AI_SUMMARY", "PDF_EXTRACT"]),
  subjectId: z.string().min(1),
});

export const testGenerateSchema = z.object({
  subjectId: z.string().min(1),
  topic: z.string().min(1, "Topic is required").max(200),
  questionCount: z.number().min(1).max(20),
  questionTypes: z.array(z.enum(["WRITTEN", "SHORT_ANSWER", "ESSAY", "MULTIPLE_CHOICE"])),
  timeLimit: z.number().min(5).max(180).optional(),
});

export const chatMessageSchema = z.object({
  message: z.string().min(1, "Message is required").max(5000),
  context: z.string().optional(),
});

export const weeklyGoalSchema = z.object({
  subjectId: z.string().min(1),
  targetHours: z.number().min(0.5).max(40),
  weekStart: z.string().datetime(),
});

export type SubjectInput = z.infer<typeof subjectSchema>;
export type StudyPlanInput = z.infer<typeof studyPlanSchema>;
export type QuizGenerateInput = z.infer<typeof quizGenerateSchema>;
export type FlashcardGenerateInput = z.infer<typeof flashcardGenerateSchema>;
export type NoteInput = z.infer<typeof noteSchema>;
export type TestGenerateInput = z.infer<typeof testGenerateSchema>;
export type ChatMessageInput = z.infer<typeof chatMessageSchema>;
export type WeeklyGoalInput = z.infer<typeof weeklyGoalSchema>;
