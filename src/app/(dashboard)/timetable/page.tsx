"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, CalendarDays, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WeeklyCalendar } from "@/features/timetable/components/weekly-calendar";
import { DailyAgenda } from "@/features/timetable/components/daily-agenda";
import { timetableService } from "@/services";
import type { TimetableSlot, StudySession } from "@/types";

export default function TimetablePage() {
  const [slots, setSlots] = useState<TimetableSlot[]>([]);
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [weekOffset, setWeekOffset] = useState(0);
  const [view, setView] = useState<"week" | "list">("week");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [sl, se] = await Promise.all([
        timetableService.getSlots(),
        timetableService.getSessions(),
      ]);
      setSlots(sl);
      setSessions(se);
      setLoading(false);
    }
    load();
  }, []);

  const handleToggle = async (id: string) => {
    const session = sessions.find((s) => s.id === id);
    if (!session) return;
    const updated = await timetableService.toggleSession(id, !session.completed);
    setSessions((prev) => prev.map((s) => (s.id === id ? updated : s)));
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Timetable</h1>
          <p className="text-muted-foreground">Your weekly study schedule</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-border">
            <Button variant={view === "week" ? "secondary" : "ghost"} size="sm" className="gap-1 rounded-r-none" onClick={() => setView("week")}>
              <CalendarDays className="h-4 w-4" />Week
            </Button>
            <Button variant={view === "list" ? "secondary" : "ghost"} size="sm" className="gap-1 rounded-l-none" onClick={() => setView("list")}>
              <List className="h-4 w-4" />List
            </Button>
          </div>
        </div>
      </div>

      {view === "week" && (
        <div className="flex items-center justify-between">
          <Button variant="outline" size="icon" onClick={() => setWeekOffset((o) => o - 1)}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setWeekOffset(0)}>
            {weekOffset === 0 ? "This Week" : `Week ${weekOffset > 0 ? "+" : ""}${weekOffset}`}
          </Button>
          <Button variant="outline" size="icon" onClick={() => setWeekOffset((o) => o + 1)}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {view === "week" ? (
        <WeeklyCalendar slots={slots} weekOffset={weekOffset} />
      ) : (
        <DailyAgenda sessions={sessions} onToggle={handleToggle} />
      )}
    </div>
  );
}
