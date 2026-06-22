import type { ProgressStats, DailyProgress, CourseProgress } from "@/types";
import apiClient from "./api-client";
import { mockProgressStats, mockDailyProgress, mockCourseProgress } from "./mock-data";

export const progressService = {
  async getStats(): Promise<ProgressStats> {
    try {
      const { data } = await apiClient.get("/progress/stats");
      return data;
    } catch {
      return mockProgressStats;
    }
  },

  async getDaily(): Promise<DailyProgress[]> {
    try {
      const { data } = await apiClient.get("/progress/daily");
      return data;
    } catch {
      return mockDailyProgress;
    }
  },

  async getCourseProgress(): Promise<CourseProgress[]> {
    try {
      const { data } = await apiClient.get("/progress/courses");
      return data;
    } catch {
      return mockCourseProgress;
    }
  },
};
