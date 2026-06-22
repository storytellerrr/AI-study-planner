import type { Conversation, ChatMessage } from "@/types";
import apiClient from "./api-client";
import { mockConversations, mockMessages } from "./mock-data";

export const assistantService = {
  async getConversations(): Promise<Conversation[]> {
    try {
      const { data } = await apiClient.get("/assistant/conversations");
      return data;
    } catch {
      return mockConversations;
    }
  },

  async getMessages(conversationId: string): Promise<ChatMessage[]> {
    try {
      const { data } = await apiClient.get(`/assistant/conversations/${conversationId}/messages`);
      return data;
    } catch {
      return mockMessages.filter((m) => m.conversationId === conversationId);
    }
  },

  async sendMessage(conversationId: string, content: string): Promise<ChatMessage> {
    try {
      const { data } = await apiClient.post(`/assistant/conversations/${conversationId}/messages`, { content });
      return data;
    } catch {
      await new Promise((r) => setTimeout(r, 1500));
      return {
        id: crypto.randomUUID(),
        conversationId,
        role: "assistant",
        content: generateMockResponse(content),
        createdAt: new Date().toISOString(),
      };
    }
  },

  async createConversation(title: string): Promise<Conversation> {
    try {
      const { data } = await apiClient.post("/assistant/conversations", { title });
      return data;
    } catch {
      return {
        id: crypto.randomUUID(),
        title,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }
  },

  async deleteConversation(id: string): Promise<void> {
    try {
      await apiClient.delete(`/assistant/conversations/${id}`);
    } catch {
      // Mock: silently succeed
    }
  },
};

function generateMockResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();
  if (lower.includes("study") || lower.includes("plan"))
    return "Based on your current course load, I recommend:\n\n1. **Prioritize** high-difficulty courses in the morning\n2. **Use Pomodoro** technique for 25-minute focused sessions\n3. **Review** material within 24 hours of learning\n\nWould you like me to create a specific study plan?";
  if (lower.includes("math") || lower.includes("calculus"))
    return "Here's a helpful approach for mathematics:\n\n```\n1. Start with concept review\n2. Work through examples\n3. Practice problems\n4. Identify weak areas\n5. Revisit and reinforce\n```\n\nWhat specific topic would you like to focus on?";
  return "I'd be happy to help! Could you provide more details about what you'd like to study or any specific questions you have? I can assist with:\n\n- **Study planning** and scheduling\n- **Concept explanations** for your courses\n- **Problem solving** strategies\n- **Exam preparation** tips";
}
