"use client";

import { Card } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { formatTime } from "@/lib/utils";

interface StudySession {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  completed: boolean;
  subjectName: string;
  subjectColor: string;
}

interface WeeklyPlanViewProps {
  weekDays: {
    day: string;
    date: string;
    sessions: StudySession[];
  }[];
}

export default function WeeklyPlanView({ weekDays }: WeeklyPlanViewProps) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
      {weekDays.map((day) => (
        <Card key={day.day} variant="bordered" className="p-4">
          <div className="mb-3">
            <p className="text-sm font-semibold text-gray-900">{day.day}</p>
            <p className="text-xs text-gray-400">{day.date}</p>
          </div>
          {day.sessions.length === 0 ? (
            <p className="py-2 text-center text-xs text-gray-400">No sessions</p>
          ) : (
            <div className="space-y-2">
              {day.sessions.map((session) => (
                <div
                  key={session.id}
                  className="rounded-lg border-l-2 p-2"
                  style={{ borderLeftColor: session.subjectColor }}
                >
                  <p className="text-xs font-medium text-gray-900">{session.title}</p>
                  <p className="text-[10px] text-gray-500">
                    {formatTime(session.startTime)} - {formatTime(session.endTime)}
                  </p>
                  <Badge
                    variant={session.completed ? "success" : "default"}
                    className="mt-1 text-[10px]"
                  >
                    {session.completed ? "Done" : "Pending"}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}
