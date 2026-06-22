"use client";

import MainLayout from "@/components/layout/MainLayout";
import StatsCards from "@/components/dashboard/StatsCards";
import UpcomingSessions from "@/components/dashboard/UpcomingSessions";
import WeeklyProgressChart from "@/components/dashboard/WeeklyProgressChart";
import ChatWindow from "@/components/ai-assistant/ChatWindow";
import { useChat } from "@/hooks/useChat";
import type { DashboardStats } from "@/types";

const mockStats: DashboardStats = {
  totalSubjects: 0,
  totalStudyHours: 0,
  quizzesCompleted: 0,
  flashcardsMastered: 0,
  upcomingSessions: [],
  recentActivity: [],
  weeklyProgress: [
    { day: "Mon", hours: 0, target: 2 },
    { day: "Tue", hours: 0, target: 2 },
    { day: "Wed", hours: 0, target: 2 },
    { day: "Thu", hours: 0, target: 2 },
    { day: "Fri", hours: 0, target: 2 },
    { day: "Sat", hours: 0, target: 1 },
    { day: "Sun", hours: 0, target: 1 },
  ],
};

export default function DashboardPage() {
  const { messages, loading, sendMessage, clearMessages } = useChat();

  return (
    <MainLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500">Welcome back! Here&apos;s your study overview.</p>
      </div>

      <div className="space-y-6">
        <StatsCards
          totalSubjects={mockStats.totalSubjects}
          totalStudyHours={mockStats.totalStudyHours}
          quizzesCompleted={mockStats.quizzesCompleted}
          flashcardsMastered={mockStats.flashcardsMastered}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <WeeklyProgressChart data={mockStats.weeklyProgress} />
          <UpcomingSessions sessions={mockStats.upcomingSessions} />
        </div>

        <div>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">AI Study Assistant</h2>
          <ChatWindow
            messages={messages}
            loading={loading}
            onSend={sendMessage}
            onClear={clearMessages}
          />
        </div>
      </div>
    </MainLayout>
  );
}
