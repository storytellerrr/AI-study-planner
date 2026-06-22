import type { StudySession, TimetableSlot, StudyPreferences } from "@/types";
import apiClient from "./api-client";
import { mockSessions, mockTimetableSlots } from "./mock-data";

export const timetableService = {
  async getSessions(): Promise<StudySession[]> {
    try {
      const { data } = await apiClient.get("/timetable/sessions");
      return data;
    } catch {
      return mockSessions;
    }
  },

  async getSlots(): Promise<TimetableSlot[]> {
    try {
      const { data } = await apiClient.get("/timetable/slots");
      return data;
    } catch {
      return mockTimetableSlots;
    }
  },

  async toggleSession(id: string, completed: boolean): Promise<StudySession> {
    try {
      const { data } = await apiClient.patch(`/timetable/sessions/${id}`, { completed });
      return data;
    } catch {
      const session = mockSessions.find((s) => s.id === id);
      return { ...session!, completed };
    }
  },

  async generate(preferences: StudyPreferences, courseIds: string[]): Promise<TimetableSlot[]> {
    try {
      const { data } = await apiClient.post("/timetable/generate", { preferences, courseIds });
      return data;
    } catch {
      await new Promise((r) => setTimeout(r, 3000));
      return mockTimetableSlots;
    }
  },
};
