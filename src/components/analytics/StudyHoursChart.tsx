"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import type { StudyHoursTrend } from "@/types";

interface StudyHoursChartProps {
  data: StudyHoursTrend[];
}

export default function StudyHoursChart({ data }: StudyHoursChartProps) {
  const maxHours = Math.max(...data.map((d) => Math.max(d.hours, d.target)), 1);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Study Hours Trend</CardTitle>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-500">No data available yet</p>
        ) : (
          <>
            <div className="flex items-end gap-2">
              {data.map((week, index) => (
                <div key={index} className="flex flex-1 flex-col items-center gap-1">
                  <div className="relative flex h-32 w-full items-end justify-center gap-1">
                    <div
                      className="w-3 rounded-t bg-gray-200"
                      style={{ height: `${(week.target / maxHours) * 100}%` }}
                      title={`Target: ${week.target}h`}
                    />
                    <div
                      className="w-3 rounded-t bg-indigo-600"
                      style={{ height: `${(week.hours / maxHours) * 100}%` }}
                      title={`Actual: ${week.hours}h`}
                    />
                  </div>
                  <span className="text-[10px] text-gray-400">{week.week}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="h-2.5 w-2.5 rounded-sm bg-indigo-600" />
                <span className="text-gray-600">Actual</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-2.5 w-2.5 rounded-sm bg-gray-200" />
                <span className="text-gray-600">Target</span>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
