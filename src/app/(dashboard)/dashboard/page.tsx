"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { BookOpen, Clock, Flame, BarChart3, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/dashboard/stat-card";
import { UpcomingSessions } from "@/components/dashboard/upcoming-sessions";
import { progressService, timetableService, courseService } from "@/services";
import type { ProgressStats, StudySession, CourseProgress } from "@/types";

export default function DashboardPage() {
  const [stats, setStats] = useState<ProgressStats | null>(null);
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [courseProgress, setCourseProgress] = useState<CourseProgress[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [s, sess, cp] = await Promise.all([
        progressService.getStats(),
        timetableService.getSessions(),
        progressService.getCourseProgress(),
      ]);
      setStats(s);
      setSessions(sess);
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here&apos;s your study overview.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Courses"
          value={courseProgress.length}
          icon={BookOpen}
          subtitle="Active courses"
        />
        <StatCard
          title="Hours This Week"
          value={`${stats?.totalHoursThisWeek ?? 0}h`}
          icon={Clock}
          trend={stats ? { value: Math.round(((stats.totalHoursThisWeek - stats.totalHoursLastWeek) / stats.totalHoursLastWeek) * 100), label: "vs last week" } : undefined}
        />
        <StatCard
          title="Study Streak"
          value={`${stats?.streak ?? 0} days`}
          icon={Flame}
          subtitle="Keep it up!"
        />
        <StatCard
          title="Completed Sessions"
          value={`${stats?.completedSessions ?? 0}/${stats?.totalSessions ?? 0}`}
          icon={BarChart3}
          subtitle={`${stats ? Math.round((stats.completedSessions / stats.totalSessions) * 100) : 0}% completion`}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <UpcomingSessions sessions={sessions} />

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="text-lg">Course Progress</CardTitle>
            <Button variant="ghost" size="sm" render={<Link href="/progress" />} className="gap-1">
              Details <ArrowRight className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {courseProgress.map((cp) => (
              <div key={cp.courseId} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: cp.courseColor }} />
                    <span className="text-sm font-medium">{cp.courseName}</span>
                  </div>
                  <Badge variant={cp.completionRate >= 70 ? "default" : "secondary"} className="text-xs">
                    {Math.round(cp.completionRate)}%
                  </Badge>
                </div>
                <Progress value={cp.completionRate} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-semibold">Ready to study?</h3>
              <p className="text-sm text-muted-foreground">Manage your courses or check your schedule</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" render={<Link href="/courses" />} className="gap-2">
                <BookOpen className="h-4 w-4" />Courses
              </Button>
              <Button render={<Link href="/timetable" />} className="gap-2">
                View Timetable <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
