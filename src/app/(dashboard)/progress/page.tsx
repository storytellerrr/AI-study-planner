"use client";

import { useState, useEffect } from "react";
import { Clock, Flame, Target, Timer } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/dashboard/stat-card";
import { WeeklyHoursChart } from "@/components/charts/weekly-hours-chart";
import { CourseCompletionChart } from "@/components/charts/course-completion-chart";
import { progressService } from "@/services";
import type { ProgressStats, DailyProgress, CourseProgress } from "@/types";

export default function ProgressPage() {
  const [stats, setStats] = useState<ProgressStats | null>(null);
  const [daily, setDaily] = useState<DailyProgress[]>([]);
  const [courseProgress, setCourseProgress] = useState<CourseProgress[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [s, d, cp] = await Promise.all([
        progressService.getStats(),
        progressService.getDaily(),
        progressService.getCourseProgress(),
      ]);
      setStats(s);
      setDaily(d);
      setCourseProgress(cp);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const completionRate = stats ? Math.round((stats.completedSessions / stats.totalSessions) * 100) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Progress</h1>
        <p className="text-muted-foreground">Track your study habits and performance</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Hours This Week" value={`${stats?.totalHoursThisWeek ?? 0}h`} icon={Clock}
          trend={stats ? { value: Math.round(((stats.totalHoursThisWeek - stats.totalHoursLastWeek) / stats.totalHoursLastWeek) * 100), label: "vs last week" } : undefined} />
        <StatCard title="Study Streak" value={`${stats?.streak ?? 0} days`} icon={Flame} subtitle="Keep it going!" />
        <StatCard title="Completion Rate" value={`${completionRate}%`} icon={Target} subtitle={`${stats?.completedSessions ?? 0} of ${stats?.totalSessions ?? 0} sessions`} />
        <StatCard title="Avg Session" value={`${stats?.averageSessionDuration ?? 0} min`} icon={Timer} subtitle="per study session" />
      </div>

      <Tabs defaultValue="weekly">
        <TabsList>
          <TabsTrigger value="weekly">Weekly Activity</TabsTrigger>
          <TabsTrigger value="courses">By Course</TabsTrigger>
        </TabsList>

        <TabsContent value="weekly" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Study Hours</CardTitle>
            </CardHeader>
            <CardContent>
              <WeeklyHoursChart data={daily} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="courses" className="mt-4 space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Time Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <CourseCompletionChart data={courseProgress} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Course Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {courseProgress.map((cp) => (
                  <div key={cp.courseId} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full" style={{ backgroundColor: cp.courseColor }} />
                        <span className="text-sm font-medium">{cp.courseName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">{cp.hoursSpent}h / {cp.goalHours}h</span>
                        <Badge variant={cp.completionRate >= 70 ? "default" : "secondary"} className="text-xs">
                          {Math.round(cp.completionRate)}%
                        </Badge>
                      </div>
                    </div>
                    <Progress value={cp.completionRate} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
