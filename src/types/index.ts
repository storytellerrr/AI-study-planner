// Auth types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

// Course types
export interface Course {
  id: string;
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  priority: "low" | "medium" | "high";
  studyHoursPerWeek: number;
  deadline: string;
  color?: string;
  completedHours?: number;
}

// Timetable / Study session types
export interface StudySession {
  id: string;
  courseName: string;
  courseColor?: string;
  startTime: string;
  endTime: string;
  day: string;
  completed: boolean;
}

export interface TimetableSlot {
  id: string;
  day: number;
  hour: number;
  courseId: string;
  courseName: string;
  courseColor: string;
  duration: number;
}

// Progress types
export interface ProgressStats {
  totalHoursThisWeek: number;
  totalHoursLastWeek: number;
  streak: number;
  completedSessions: number;
  totalSessions: number;
  averageSessionDuration: number;
}

export interface DailyProgress {
  date: string;
  hours: number;
  sessions: number;
}

export interface CourseProgress {
  courseId: string;
  courseName: string;
  courseColor: string;
  hoursSpent: number;
  goalHours: number;
  completionRate: number;
}

// AI Assistant types
export interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

// Notification type
export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning";
  read: boolean;
  createdAt: string;
}

// Study preferences
export interface StudyPreferences {
  dailyStudyHours: number;
  preferredStartTime: string;
  preferredEndTime: string;
  breakDuration: number;
  studySessionLength: number;
  daysAvailable: number[];
  focusMode: "deep" | "pomodoro" | "flexible";
}

// API response wrapper
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}
