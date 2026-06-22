"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import type { ScoreTrend } from "@/types";

interface ScoreTrendChartProps {
  title: string;
  data: ScoreTrend[];
}

export default function ScoreTrendChart({ title, data }: ScoreTrendChartProps) {
  const maxScore = 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <p className="py-8 text-center text-sm text-gray-500">No data available yet</p>
        ) : (
          <div className="flex items-end gap-1">
            {data.slice(-20).map((item, index) => (
              <div key={index} className="flex flex-1 flex-col items-center gap-1">
                <div className="relative h-32 w-full">
                  <div
                    className="absolute bottom-0 w-full rounded-t bg-indigo-500 transition-all"
                    style={{ height: `${(item.score / maxScore) * 100}%` }}
                    title={`${item.subject}: ${item.score}%`}
                  />
                </div>
                <span className="text-[10px] text-gray-400 truncate w-full text-center">
                  {item.date}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
