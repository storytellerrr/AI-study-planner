"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type { Subject } from "@/types";

export function useSubjects() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const hasFetched = useRef(false);

  const fetchSubjects = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/subjects");
      if (!res.ok) throw new Error("Failed to fetch subjects");
      const data = await res.json();
      setSubjects(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      void fetchSubjects();
    }
  }, [fetchSubjects]);

  const createSubject = async (data: { name: string; color: string; difficulty: string }) => {
    const res = await fetch("/api/subjects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to create subject");
    await fetchSubjects();
  };

  const deleteSubject = async (id: string) => {
    const res = await fetch(`/api/subjects?id=${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete subject");
    await fetchSubjects();
  };

  return { subjects, loading, error, fetchSubjects, createSubject, deleteSubject };
}
