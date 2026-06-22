export const APP_NAME = "StudyAI";

export const COURSE_COLORS = [
  "#6366f1", "#f59e0b", "#10b981", "#ec4899",
  "#8b5cf6", "#ef4444", "#06b6d4", "#f97316",
] as const;

export const DAYS_OF_WEEK = [
  { value: 0, label: "Mon", full: "Monday" },
  { value: 1, label: "Tue", full: "Tuesday" },
  { value: 2, label: "Wed", full: "Wednesday" },
  { value: 3, label: "Thu", full: "Thursday" },
  { value: 4, label: "Fri", full: "Friday" },
  { value: 5, label: "Sat", full: "Saturday" },
  { value: 6, label: "Sun", full: "Sunday" },
] as const;

export const HOURS_RANGE = Array.from({ length: 13 }, (_, i) => i + 7);

export const PRIORITY_OPTIONS = [
  { value: "low" as const, label: "Low" },
  { value: "medium" as const, label: "Medium" },
  { value: "high" as const, label: "High" },
] as const;

export const DIFFICULTY_OPTIONS = [
  { value: "easy" as const, label: "Easy" },
  { value: "medium" as const, label: "Medium" },
  { value: "hard" as const, label: "Hard" },
] as const;

export const FOCUS_MODES = [
  { id: "deep" as const, title: "Deep Focus", description: "Longer sessions (90-120 min) with longer breaks" },
  { id: "pomodoro" as const, title: "Pomodoro", description: "25 min focus + 5 min break cycles" },
  { id: "flexible" as const, title: "Flexible", description: "Varied session lengths based on difficulty" },
] as const;
