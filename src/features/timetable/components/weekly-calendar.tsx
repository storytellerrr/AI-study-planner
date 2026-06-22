"use client";

import { cn } from "@/lib/utils";
import { HOURS_RANGE } from "@/constants";
import { formatHour, formatDate, formatDayShort, getWeekDates } from "@/utils";
import type { TimetableSlot } from "@/types";

interface WeeklyCalendarProps {
  slots: TimetableSlot[];
  weekOffset: number;
}

export function WeeklyCalendar({ slots, weekOffset }: WeeklyCalendarProps) {
  const weekDates = getWeekDates(weekOffset);

  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <div className="min-w-[800px]">
        <div className="grid grid-cols-[80px_repeat(7,1fr)] border-b border-border bg-muted/50">
          <div className="p-3 text-center text-xs font-medium text-muted-foreground">Time</div>
          {weekDates.map((date, i) => (
            <div key={i} className={cn("p-3 text-center border-l border-border", i === new Date().getDay() - 1 && weekOffset === 0 && "bg-primary/5")}>
              <div className="text-xs font-medium text-muted-foreground">{formatDayShort(date)}</div>
              <div className="text-sm font-semibold">{formatDate(date)}</div>
            </div>
          ))}
        </div>

        {HOURS_RANGE.map((hour) => (
          <div key={hour} className="grid grid-cols-[80px_repeat(7,1fr)] border-b border-border last:border-b-0">
            <div className="p-2 text-center text-xs text-muted-foreground border-r border-border flex items-start justify-center pt-1">
              {formatHour(hour)}
            </div>
            {Array.from({ length: 7 }, (_, dayIdx) => {
              const slot = slots.find((s) => s.day === dayIdx && s.hour === hour);
              return (
                <div key={dayIdx} className={cn("relative min-h-[60px] border-l border-border p-1",
                  dayIdx === new Date().getDay() - 1 && weekOffset === 0 && "bg-primary/5")}>
                  {slot && (
                    <div
                      className="rounded-md p-2 text-xs text-white"
                      style={{ backgroundColor: slot.courseColor, minHeight: `${Math.max(50, (slot.duration / 60) * 60)}px` }}
                    >
                      <p className="font-medium truncate">{slot.courseName}</p>
                      <p className="opacity-80">{slot.duration} min</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
