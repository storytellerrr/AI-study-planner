export type {
  User,
  Subject,
  StudyPlan,
  StudySession,
  Quiz,
  QuizQuestion,
  QuizAttempt,
  QuizAnswer,
  FlashcardDeck,
  Flashcard,
  Note,
  Test,
  TestQuestion,
  TestAttempt,
  TestAnswer,
  WeeklyGoal,
  ChatMessage,
  UploadedFile,
  SubjectDifficulty,
  NoteType,
  QuestionType,
} from "@prisma/client";

export interface SubjectWithRelations {
  id: string;
  name: string;
  color: string;
  difficulty: "EASY" | "MEDIUM" | "HARD" | "EXPERT";
  userId: string;
  studySessions: StudySessionView[];
  quizzes: QuizView[];
  flashcardDecks: FlashcardDeckView[];
  notes: NoteView[];
  weeklyGoals: WeeklyGoalView[];
}

export interface StudySessionView {
  id: string;
  title: string;
  description: string | null;
  date: Date;
  startTime: string;
  endTime: string;
  completed: boolean;
  subjectId: string;
}

export interface QuizView {
  id: string;
  title: string;
  subjectId: string;
  questionCount: number;
  bestScore: number | null;
}

export interface FlashcardDeckView {
  id: string;
  title: string;
  subjectId: string;
  cardCount: number;
  masteredCount: number;
}

export interface NoteView {
  id: string;
  title: string;
  type: "PERSONAL" | "TEACHER" | "AI_SUMMARY" | "PDF_EXTRACT";
  subjectId: string;
  createdAt: Date;
}

export interface WeeklyGoalView {
  id: string;
  weekStart: Date;
  targetHours: number;
  completedHours: number;
  subjectId: string;
}

export interface ChatMessageView {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: Date;
}

export interface DashboardStats {
  totalSubjects: number;
  totalStudyHours: number;
  quizzesCompleted: number;
  flashcardsMastered: number;
  upcomingSessions: StudySessionView[];
  recentActivity: ActivityItem[];
  weeklyProgress: WeeklyProgress[];
}

export interface ActivityItem {
  id: string;
  type: "quiz" | "flashcard" | "study" | "test" | "note";
  title: string;
  description: string;
  timestamp: Date;
}

export interface WeeklyProgress {
  day: string;
  hours: number;
  target: number;
}

export interface PerformanceData {
  subjectPerformance: SubjectPerformance[];
  quizScoreTrend: ScoreTrend[];
  testScoreTrend: ScoreTrend[];
  studyHoursTrend: StudyHoursTrend[];
  difficultyBreakdown: DifficultyBreakdown[];
  overallScore: number;
}

export interface SubjectPerformance {
  subjectId: string;
  subjectName: string;
  color: string;
  avgQuizScore: number;
  avgTestScore: number;
  studyHours: number;
  flashcardMastery: number;
}

export interface ScoreTrend {
  date: string;
  score: number;
  subject: string;
}

export interface StudyHoursTrend {
  week: string;
  hours: number;
  target: number;
}

export interface DifficultyBreakdown {
  difficulty: string;
  count: number;
  avgScore: number;
}

export interface AIGenerateQuizRequest {
  subjectId: string;
  topic: string;
  questionCount: number;
  difficulty: "EASY" | "MEDIUM" | "HARD";
}

export interface AIGenerateFlashcardsRequest {
  subjectId: string;
  topic: string;
  cardCount: number;
  content?: string;
}

export interface AIGenerateSummaryRequest {
  content: string;
  subjectId: string;
  title: string;
}

export interface AIGenerateTestRequest {
  subjectId: string;
  topic: string;
  questionCount: number;
  questionTypes: ("WRITTEN" | "SHORT_ANSWER" | "ESSAY")[];
  timeLimit?: number;
}

export interface AIChatRequest {
  message: string;
  context?: string;
}

export interface StudyPlanGenerateRequest {
  subjects: { id: string; hoursPerWeek: number }[];
  startDate: string;
  endDate: string;
  preferences: {
    preferredTimeSlots: string[];
    sessionDuration: number;
    breakDuration: number;
  };
}
