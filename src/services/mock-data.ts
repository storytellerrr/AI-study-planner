import type {
  User, Course, StudySession, TimetableSlot,
  ProgressStats, DailyProgress, CourseProgress,
  AppNotification, Conversation, ChatMessage,
} from "@/types";

export const mockUser: User = {
  id: "1", name: "Alex Johnson", email: "alex@example.com",
  avatar: "", createdAt: "2025-01-15T00:00:00Z",
};

export const mockCourses: Course[] = [
  { id: "1", title: "Mathematics", description: "Linear algebra, calculus, and statistics", difficulty: "hard", priority: "high", studyHoursPerWeek: 10, deadline: "2026-08-15", color: "#6366f1", completedHours: 7.5 },
  { id: "2", title: "Physics", description: "Mechanics, thermodynamics, and optics", difficulty: "hard", priority: "high", studyHoursPerWeek: 8, deadline: "2026-08-20", color: "#f59e0b", completedHours: 5 },
  { id: "3", title: "Computer Science", description: "Data structures, algorithms, and system design", difficulty: "medium", priority: "medium", studyHoursPerWeek: 12, deadline: "2026-07-30", color: "#10b981", completedHours: 9 },
  { id: "4", title: "English Literature", description: "Shakespeare, modern poetry, and essay writing", difficulty: "easy", priority: "low", studyHoursPerWeek: 6, deadline: "2026-09-01", color: "#ec4899", completedHours: 4 },
  { id: "5", title: "Chemistry", description: "Organic chemistry and biochemistry", difficulty: "medium", priority: "medium", studyHoursPerWeek: 7, deadline: "2026-08-10", color: "#8b5cf6", completedHours: 3 },
];

export const mockSessions: StudySession[] = [
  { id: "1", courseName: "Mathematics", courseColor: "#6366f1", startTime: "09:00", endTime: "10:30", day: "Monday", completed: true },
  { id: "2", courseName: "Computer Science", courseColor: "#10b981", startTime: "11:00", endTime: "12:30", day: "Monday", completed: true },
  { id: "3", courseName: "Physics", courseColor: "#f59e0b", startTime: "14:00", endTime: "15:30", day: "Monday", completed: false },
  { id: "4", courseName: "English Literature", courseColor: "#ec4899", startTime: "09:00", endTime: "10:00", day: "Tuesday", completed: false },
  { id: "5", courseName: "Chemistry", courseColor: "#8b5cf6", startTime: "10:30", endTime: "12:00", day: "Tuesday", completed: false },
  { id: "6", courseName: "Mathematics", courseColor: "#6366f1", startTime: "14:00", endTime: "15:30", day: "Tuesday", completed: false },
  { id: "7", courseName: "Computer Science", courseColor: "#10b981", startTime: "09:00", endTime: "11:00", day: "Wednesday", completed: false },
  { id: "8", courseName: "Physics", courseColor: "#f59e0b", startTime: "13:00", endTime: "14:30", day: "Wednesday", completed: false },
  { id: "9", courseName: "Mathematics", courseColor: "#6366f1", startTime: "09:00", endTime: "10:30", day: "Thursday", completed: false },
  { id: "10", courseName: "Chemistry", courseColor: "#8b5cf6", startTime: "11:00", endTime: "12:30", day: "Thursday", completed: false },
  { id: "11", courseName: "Computer Science", courseColor: "#10b981", startTime: "09:00", endTime: "10:30", day: "Friday", completed: false },
  { id: "12", courseName: "Physics", courseColor: "#f59e0b", startTime: "11:00", endTime: "12:30", day: "Friday", completed: false },
];

export const mockTimetableSlots: TimetableSlot[] = [
  { id: "t1", day: 0, hour: 9, courseId: "1", courseName: "Mathematics", courseColor: "#6366f1", duration: 90 },
  { id: "t2", day: 0, hour: 11, courseId: "3", courseName: "Computer Science", courseColor: "#10b981", duration: 90 },
  { id: "t3", day: 0, hour: 14, courseId: "2", courseName: "Physics", courseColor: "#f59e0b", duration: 90 },
  { id: "t4", day: 1, hour: 9, courseId: "4", courseName: "English Literature", courseColor: "#ec4899", duration: 60 },
  { id: "t5", day: 1, hour: 10, courseId: "5", courseName: "Chemistry", courseColor: "#8b5cf6", duration: 90 },
  { id: "t6", day: 1, hour: 14, courseId: "1", courseName: "Mathematics", courseColor: "#6366f1", duration: 90 },
  { id: "t7", day: 2, hour: 9, courseId: "3", courseName: "Computer Science", courseColor: "#10b981", duration: 120 },
  { id: "t8", day: 2, hour: 13, courseId: "2", courseName: "Physics", courseColor: "#f59e0b", duration: 90 },
  { id: "t9", day: 3, hour: 9, courseId: "1", courseName: "Mathematics", courseColor: "#6366f1", duration: 90 },
  { id: "t10", day: 3, hour: 11, courseId: "5", courseName: "Chemistry", courseColor: "#8b5cf6", duration: 90 },
  { id: "t11", day: 4, hour: 9, courseId: "3", courseName: "Computer Science", courseColor: "#10b981", duration: 90 },
  { id: "t12", day: 4, hour: 11, courseId: "2", courseName: "Physics", courseColor: "#f59e0b", duration: 90 },
];

export const mockProgressStats: ProgressStats = {
  totalHoursThisWeek: 28.5, totalHoursLastWeek: 24, streak: 12,
  completedSessions: 18, totalSessions: 24, averageSessionDuration: 85,
};

export const mockDailyProgress: DailyProgress[] = [
  { date: "2026-06-16", hours: 4.5, sessions: 3 },
  { date: "2026-06-17", hours: 5, sessions: 4 },
  { date: "2026-06-18", hours: 3.5, sessions: 2 },
  { date: "2026-06-19", hours: 6, sessions: 4 },
  { date: "2026-06-20", hours: 4, sessions: 3 },
  { date: "2026-06-21", hours: 3, sessions: 2 },
  { date: "2026-06-22", hours: 2.5, sessions: 2 },
];

export const mockCourseProgress: CourseProgress[] = [
  { courseId: "1", courseName: "Mathematics", courseColor: "#6366f1", hoursSpent: 7.5, goalHours: 10, completionRate: 75 },
  { courseId: "2", courseName: "Physics", courseColor: "#f59e0b", hoursSpent: 5, goalHours: 8, completionRate: 62.5 },
  { courseId: "3", courseName: "Computer Science", courseColor: "#10b981", hoursSpent: 9, goalHours: 12, completionRate: 75 },
  { courseId: "4", courseName: "English Literature", courseColor: "#ec4899", hoursSpent: 4, goalHours: 6, completionRate: 66.7 },
  { courseId: "5", courseName: "Chemistry", courseColor: "#8b5cf6", hoursSpent: 3, goalHours: 7, completionRate: 42.9 },
];

export const mockNotifications: AppNotification[] = [
  { id: "1", title: "Study streak!", message: "You've studied for 12 days straight. Keep it up!", type: "success", read: false, createdAt: "2026-06-22T08:00:00Z" },
  { id: "2", title: "Upcoming session", message: "Physics - Thermodynamics starts in 30 minutes", type: "info", read: false, createdAt: "2026-06-22T13:30:00Z" },
  { id: "3", title: "Weekly goal alert", message: "Chemistry is behind schedule. Consider adding more study time.", type: "warning", read: true, createdAt: "2026-06-21T18:00:00Z" },
];

export const mockConversations: Conversation[] = [
  { id: "1", title: "Help with calculus integration", createdAt: "2026-06-22T10:00:00Z", updatedAt: "2026-06-22T10:30:00Z" },
  { id: "2", title: "Physics problem solving", createdAt: "2026-06-21T14:00:00Z", updatedAt: "2026-06-21T15:00:00Z" },
  { id: "3", title: "Study plan for finals", createdAt: "2026-06-20T09:00:00Z", updatedAt: "2026-06-20T09:45:00Z" },
];

export const mockMessages: ChatMessage[] = [
  { id: "1", conversationId: "1", role: "user", content: "Can you help me understand integration by parts?", createdAt: "2026-06-22T10:00:00Z" },
  { id: "2", conversationId: "1", role: "assistant", content: "Of course! Integration by parts is based on the product rule for differentiation.\n\nThe formula is:\n\n$$\\int u \\, dv = uv - \\int v \\, du$$\n\nHere's how to apply it:\n\n1. **Choose u and dv** from your integral\n2. **Differentiate u** to get du\n3. **Integrate dv** to get v\n4. **Substitute** into the formula\n\n### Example\n\nFor $\\int x e^x \\, dx$:\n\n```\nLet u = x      → du = dx\nLet dv = e^x dx → v = e^x\n\n∫ x e^x dx = x·e^x - ∫ e^x dx\n            = x·e^x - e^x + C\n```\n\nWould you like to try a practice problem?", createdAt: "2026-06-22T10:01:00Z" },
  { id: "3", conversationId: "1", role: "user", content: "Yes, let me try: ∫ x cos(x) dx", createdAt: "2026-06-22T10:05:00Z" },
  { id: "4", conversationId: "1", role: "assistant", content: "Great choice! Let's work through it:\n\n**Step 1: Choose u and dv**\n- Let `u = x` → `du = dx`\n- Let `dv = cos(x) dx` → `v = sin(x)`\n\n**Step 2: Apply the formula**\n```\n∫ x cos(x) dx = x·sin(x) - ∫ sin(x) dx\n              = x·sin(x) - (-cos(x)) + C\n              = x·sin(x) + cos(x) + C\n```\n\nExcellent work! The key insight is choosing `u` as the algebraic part (x) since it simplifies when differentiated.", createdAt: "2026-06-22T10:06:00Z" },
];
