import type { Course } from "@/types";
import apiClient from "./api-client";
import { mockCourses } from "./mock-data";

export const courseService = {
  async getAll(): Promise<Course[]> {
    try {
      const { data } = await apiClient.get("/courses");
      return data;
    } catch {
      return mockCourses;
    }
  },

  async getById(id: string): Promise<Course> {
    try {
      const { data } = await apiClient.get(`/courses/${id}`);
      return data;
    } catch {
      const course = mockCourses.find((c) => c.id === id);
      if (!course) throw new Error("Course not found");
      return course;
    }
  },

  async create(course: Omit<Course, "id">): Promise<Course> {
    try {
      const { data } = await apiClient.post("/courses", course);
      return data;
    } catch {
      return { ...course, id: crypto.randomUUID() };
    }
  },

  async update(id: string, course: Partial<Course>): Promise<Course> {
    try {
      const { data } = await apiClient.patch(`/courses/${id}`, course);
      return data;
    } catch {
      const existing = mockCourses.find((c) => c.id === id);
      return { ...existing!, ...course };
    }
  },

  async delete(id: string): Promise<void> {
    try {
      await apiClient.delete(`/courses/${id}`);
    } catch {
      // Mock: silently succeed
    }
  },
};
