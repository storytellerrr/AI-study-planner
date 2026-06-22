"use client";

import { useState, useEffect, useRef } from "react";
import { PanelLeftClose, PanelLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ConversationSidebar } from "@/features/ai-assistant/components/conversation-sidebar";
import { ChatMessage } from "@/features/ai-assistant/components/chat-message";
import { ChatInput } from "@/features/ai-assistant/components/chat-input";
import { TypingIndicator } from "@/features/ai-assistant/components/typing-indicator";
import { assistantService } from "@/services";
import type { Conversation, ChatMessage as ChatMessageType } from "@/types";

export default function AssistantPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [typing, setTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    assistantService.getConversations().then((data) => {
      setConversations(data);
      if (data.length > 0) setActiveId(data[0].id);
    });
  }, []);

  useEffect(() => {
    if (!activeId) { setMessages([]); return; }
    assistantService.getMessages(activeId).then(setMessages);
  }, [activeId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const handleSend = async (content: string) => {
    if (!activeId) {
      const conv = await assistantService.createConversation(content.slice(0, 50));
      setConversations((prev) => [conv, ...prev]);
      setActiveId(conv.id);
    }

    const convId = activeId ?? conversations[0]?.id;
    if (!convId) return;

    const userMsg: ChatMessageType = {
      id: crypto.randomUUID(),
      conversationId: convId,
      role: "user",
      content,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);

    try {
      const reply = await assistantService.sendMessage(convId, content);
      setMessages((prev) => [...prev, reply]);
    } catch {
      setMessages((prev) => [...prev, {
        id: crypto.randomUUID(), conversationId: convId, role: "assistant",
        content: "Sorry, something went wrong. Please try again.",
        createdAt: new Date().toISOString(),
      }]);
    } finally {
      setTyping(false);
    }
  };

  const handleCreate = async () => {
    const conv = await assistantService.createConversation("New conversation");
    setConversations((prev) => [conv, ...prev]);
    setActiveId(conv.id);
    setMessages([]);
  };

  const handleDelete = async (id: string) => {
    await assistantService.deleteConversation(id);
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (activeId === id) {
      const remaining = conversations.filter((c) => c.id !== id);
      setActiveId(remaining.length > 0 ? remaining[0].id : null);
    }
  };

  return (
    <div className="flex h-[calc(100vh-7rem)] rounded-lg border border-border overflow-hidden">
      {sidebarOpen && (
        <div className="w-72 shrink-0 hidden md:block">
          <ConversationSidebar
            conversations={conversations}
            activeId={activeId}
            onSelect={setActiveId}
            onCreate={handleCreate}
            onDelete={handleDelete}
          />
        </div>
      )}

      <div className="flex flex-1 flex-col">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <Button variant="ghost" size="icon" className="hidden md:flex" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeft className="h-4 w-4" />}
          </Button>
          <h2 className="text-sm font-semibold">
            {activeId ? conversations.find((c) => c.id === activeId)?.title ?? "Chat" : "AI Study Assistant"}
          </h2>
        </div>

        <ScrollArea className="flex-1 px-4" ref={scrollRef}>
          <div className="max-w-3xl mx-auto py-4">
            {messages.length === 0 && !typing ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <span className="text-2xl">🤖</span>
                </div>
                <h3 className="text-lg font-semibold">AI Study Assistant</h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-md">
                  Ask me anything about your studies! I can help with study planning,
                  concept explanations, problem solving, and exam preparation.
                </p>
              </div>
            ) : (
              <>
                {messages.map((msg) => <ChatMessage key={msg.id} message={msg} />)}
                {typing && <TypingIndicator />}
              </>
            )}
          </div>
        </ScrollArea>

        <ChatInput onSend={handleSend} disabled={typing} />
      </div>
    </div>
  );
}
