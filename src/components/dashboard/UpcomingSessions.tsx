"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { formatDate, formatTime } from "@/lib/utils";
import type { StudySessionView } from "@/types";
import { LuCalendarDays } from "react-icons/lu";

interface UpcomingSessionsProps {
  sessions: StudySessionView[];
}

export default function UpcomingSessions({ sessions }: UpcomingSessionsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Sessions</CardTitle>
      </CardHeader>
      <CardContent>
        {sessions.length === 0 ? (
          <p className="py-4 text-center text-sm text-gray-500">No upcoming sessions</p>
        ) : (
          <div className="space-y-3">
            {sessions.map((session) => (
              <div key={session.id} className="flex items-center gap-3 rounded-lg border border-gray-100 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50">
                  <LuCalendarDays className="h-5 w-5 text-indigo-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{session.title}</p>
                  <p className="text-xs text-gray-500">
                    {formatDate(session.date)} &middot; {formatTime(session.startTime)} - {formatTime(session.endTime)}
                  </p>
                </div>
                <Badge variant={session.completed ? "success" : "info"}>
                  {session.completed ? "Done" : "Upcoming"}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
