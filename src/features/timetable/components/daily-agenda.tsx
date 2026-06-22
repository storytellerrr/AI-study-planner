"use client";

import { CheckCircle2, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DAYS_OF_WEEK } from "@/constants";
import type { StudySession } from "@/types";

interface DailyAgendaProps {
  sessions: StudySession[];
  onToggle: (id: string) => void;
}

export function DailyAgenda({ sessions, onToggle }: DailyAgendaProps) {
  const grouped = DAYS_OF_WEEK.map((day) => ({
    day: day.full,
    sessions: sessions.filter((s) => s.day === day.full),
  })).filter((g) => g.sessions.length > 0);

  if (grouped.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-lg font-medium">No sessions scheduled</p>
        <p className="text-sm text-muted-foreground">Generate a timetable to see your study sessions here</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {grouped.map(({ day, sessions: daySessions }) => (
        <Card key={day}>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">{day}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {daySessions.map((session) => (
              <div
                key={session.id}
                className="flex items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-accent/50"
              >
                <Button
                  variant="ghost" size="icon" className="h-8 w-8 shrink-0"
                  onClick={() => onToggle(session.id)}
                >
                  {session.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground" />
                  )}
                </Button>
                <div className="h-8 w-1 rounded-full shrink-0" style={{ backgroundColor: session.courseColor }} />
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${session.completed ? "line-through text-muted-foreground" : ""}`}>
                    {session.courseName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {session.startTime} - {session.endTime}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
