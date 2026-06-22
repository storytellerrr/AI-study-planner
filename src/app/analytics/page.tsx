"use client";

import MainLayout from "@/components/layout/MainLayout";
import PerformanceOverview from "@/components/analytics/PerformanceOverview";
import ScoreTrendChart from "@/components/analytics/ScoreTrendChart";
import StudyHoursChart from "@/components/analytics/StudyHoursChart";
import Spinner from "@/components/ui/Spinner";
import { useAnalytics } from "@/hooks/useAnalytics";

export default function AnalyticsPage() {
  const { data, loading } = useAnalytics();

  return (
    <MainLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Performance Analytics</h1>
        <p className="text-sm text-gray-500">Track your study progress and performance</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="space-y-6">
          <PerformanceOverview
            subjects={data?.subjectPerformance ?? []}
            overallScore={data?.overallScore ?? 0}
          />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ScoreTrendChart title="Quiz Score Trend" data={data?.quizScoreTrend ?? []} />
            <ScoreTrendChart title="Test Score Trend" data={data?.testScoreTrend ?? []} />
          </div>
          <StudyHoursChart data={data?.studyHoursTrend ?? []} />
        </div>
      )}
    </MainLayout>
  );
}
