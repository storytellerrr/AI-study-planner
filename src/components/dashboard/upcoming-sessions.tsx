"use client";

import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { StudySession } from "@/types";

interface UpcomingSessionsProps {
  sessions: StudySession[];
}

export function UpcomingSessions({ sessions }: UpcomingSessionsProps) {
  const upcoming = sessions.filter((s) => !s.completed).slice(0, 5);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-lg">Upcoming Sessions</CardTitle>
        <Button variant="ghost" size="sm" render={<Link href="/timetable" />} className="gap-1">
          View all <ArrowRight className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {upcoming.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No upcoming sessions. Generate a timetable to get started!
          </p>
        ) : (
          upcoming.map((session) => (
            <div key={session.id} className="flex items-center gap-4 rounded-lg border border-border p-3">
              <div className="h-10 w-1 rounded-full" style={{ backgroundColor: session.courseColor }} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{session.courseName}</p>
                <p className="text-xs text-muted-foreground">{session.day}</p>
              </div>
              <div className="text-right shrink-0">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  {session.startTime} - {session.endTime}
                </div>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
