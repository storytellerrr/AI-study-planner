"use client";

import { useState, useEffect, useCallback } from "react";
import type { StudySession } from "@/types";
import { timetableService } from "@/services";

export function useSessions() {
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSessions = useCallback(async () => {
    setLoading(true);
    try {
      const data = await timetableService.getSessions();
      setSessions(data);
    } catch {
      // fallback handled by service
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchSessions(); }, [fetchSessions]);

  const toggleComplete = async (id: string) => {
    const session = sessions.find((s) => s.id === id);
    if (!session) return;
    const updated = await timetableService.toggleSession(id, !session.completed);
    setSessions((prev) => prev.map((s) => (s.id === id ? updated : s)));
  };

  return { sessions, loading, toggleComplete, refetch: fetchSessions };
}
