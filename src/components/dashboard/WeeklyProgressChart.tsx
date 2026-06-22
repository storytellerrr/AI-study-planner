"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import type { WeeklyProgress } from "@/types";

interface WeeklyProgressChartProps {
  data: WeeklyProgress[];
}

export default function WeeklyProgressChart({ data }: WeeklyProgressChartProps) {
  const maxHours = Math.max(...data.map((d) => Math.max(d.hours, d.target)), 1);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-end gap-2">
          {data.map((day) => (
            <div key={day.day} className="flex flex-1 flex-col items-center gap-1">
              <div className="relative flex h-32 w-full items-end justify-center gap-1">
                <div
                  className="w-3 rounded-t bg-indigo-200"
                  style={{ height: `${(day.target / maxHours) * 100}%` }}
                  title={`Target: ${day.target}h`}
                />
                <div
                  className="w-3 rounded-t bg-indigo-600"
                  style={{ height: `${(day.hours / maxHours) * 100}%` }}
                  title={`Actual: ${day.hours}h`}
                />
              </div>
              <span className="text-xs text-gray-500">{day.day}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-center gap-6 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-sm bg-indigo-600" />
            <span className="text-gray-600">Actual</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-sm bg-indigo-200" />
            <span className="text-gray-600">Target</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
