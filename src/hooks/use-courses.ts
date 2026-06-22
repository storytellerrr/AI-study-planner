"use client";

import { useState, useCallback } from "react";
import type { Course } from "@/types";
import { courseService } from "@/services";

export function useCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [initialized, setInitialized] = useState(false);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await courseService.getAll();
      setCourses(data);
    } catch {
      setError("Failed to load courses");
    } finally {
      setLoading(false);
    }
  }, []);

  if (!initialized) {
    setInitialized(true);
    fetchCourses();
  }

  const addCourse = async (course: Omit<Course, "id">) => {
    const created = await courseService.create(course);
    setCourses((prev) => [...prev, created]);
    return created;
  };

  const updateCourse = async (id: string, updates: Partial<Course>) => {
    const updated = await courseService.update(id, updates);
    setCourses((prev) => prev.map((c) => (c.id === id ? updated : c)));
    return updated;
  };

  const deleteCourse = async (id: string) => {
    await courseService.delete(id);
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  return { courses, loading, error, addCourse, updateCourse, deleteCourse, refetch: fetchCourses };
}
