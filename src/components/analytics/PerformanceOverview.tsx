"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import ProgressBar from "@/components/ui/ProgressBar";
import type { SubjectPerformance } from "@/types";

interface PerformanceOverviewProps {
  subjects: SubjectPerformance[];
  overallScore: number;
}

export default function PerformanceOverview({ subjects, overallScore }: PerformanceOverviewProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Overall Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-indigo-600">
              <span className="text-2xl font-bold text-indigo-600">{overallScore}%</span>
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-500">
                Based on quiz scores, test results, and flashcard mastery across all subjects.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Subject Performance</CardTitle>
        </CardHeader>
        <CardContent>
          {subjects.length === 0 ? (
            <p className="py-4 text-center text-sm text-gray-500">No performance data yet</p>
          ) : (
            <div className="space-y-4">
              {subjects.map((subject) => (
                <div key={subject.subjectId}>
                  <div className="mb-1 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: subject.color }}
                      />
                      <span className="text-sm font-medium text-gray-900">{subject.subjectName}</span>
                    </div>
                    <span className="text-sm text-gray-500">{subject.studyHours}h studied</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-gray-400">Quiz Avg</p>
                      <ProgressBar value={subject.avgQuizScore} color="bg-blue-500" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Test Avg</p>
                      <ProgressBar value={subject.avgTestScore} color="bg-green-500" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Flashcard Mastery</p>
                      <ProgressBar value={subject.flashcardMastery} color="bg-purple-500" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
