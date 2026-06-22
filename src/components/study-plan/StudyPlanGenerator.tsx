"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Spinner from "@/components/ui/Spinner";
import type { Subject } from "@/types";

interface StudyPlanGeneratorProps {
  subjects: Subject[];
  onGenerate: (data: {
    subjects: { id: string; hoursPerWeek: number }[];
    startDate: string;
    endDate: string;
    preferences: {
      preferredTimeSlots: string[];
      sessionDuration: number;
      breakDuration: number;
    };
  }) => Promise<void>;
}

export default function StudyPlanGenerator({ subjects, onGenerate }: StudyPlanGeneratorProps) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [sessionDuration, setSessionDuration] = useState("45");
  const [breakDuration, setBreakDuration] = useState("15");
  const [subjectHours, setSubjectHours] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(false);

  const updateHours = (subjectId: string, hours: number) => {
    setSubjectHours((prev) => ({ ...prev, [subjectId]: hours }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onGenerate({
        subjects: Object.entries(subjectHours)
          .filter(([, hours]) => hours > 0)
          .map(([id, hoursPerWeek]) => ({ id, hoursPerWeek })),
        startDate: new Date(startDate).toISOString(),
        endDate: new Date(endDate).toISOString(),
        preferences: {
          preferredTimeSlots: ["morning", "afternoon"],
          sessionDuration: parseInt(sessionDuration),
          breakDuration: parseInt(breakDuration),
        },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Start Date"
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          required
        />
        <Input
          label="End Date"
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Session Duration (min)"
          type="number"
          value={sessionDuration}
          onChange={(e) => setSessionDuration(e.target.value)}
          min="15"
          max="120"
        />
        <Input
          label="Break Duration (min)"
          type="number"
          value={breakDuration}
          onChange={(e) => setBreakDuration(e.target.value)}
          min="5"
          max="30"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Hours per Week per Subject
        </label>
        <div className="space-y-3">
          {subjects.map((subject) => (
            <div key={subject.id} className="flex items-center gap-3">
              <div
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: subject.color }}
              />
              <span className="flex-1 text-sm text-gray-700">{subject.name}</span>
              <input
                type="number"
                min="0"
                max="40"
                step="0.5"
                value={subjectHours[subject.id] ?? 0}
                onChange={(e) => updateHours(subject.id, parseFloat(e.target.value) || 0)}
                className="w-20 rounded-lg border border-gray-300 px-2 py-1 text-sm text-center focus:border-indigo-500 focus:outline-none"
              />
              <span className="text-xs text-gray-400">hrs/wk</span>
            </div>
          ))}
        </div>
      </div>

      <Button type="submit" disabled={loading || !startDate || !endDate} className="w-full gap-2">
        {loading ? <><Spinner size="sm" /> Generating Plan...</> : "Generate Study Plan with AI"}
      </Button>
    </form>
  );
}
