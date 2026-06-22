"use client";

import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import { LuSend, LuBot, LuUser, LuTrash2 } from "react-icons/lu";
import type { ChatMessageView } from "@/types";

interface ChatWindowProps {
  messages: ChatMessageView[];
  loading: boolean;
  onSend: (message: string) => void;
  onClear: () => void;
}

export default function ChatWindow({ messages, loading, onSend, onClear }: ChatWindowProps) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input.trim());
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Card className="flex h-[600px] flex-col">
      <div className="flex items-center justify-between border-b border-gray-200 pb-3">
        <div className="flex items-center gap-2">
          <LuBot className="h-5 w-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">AI Study Assistant</h3>
        </div>
        <button onClick={onClear} className="text-gray-400 hover:text-gray-600" title="Clear chat">
          <LuTrash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <LuBot className="mb-3 h-12 w-12 text-gray-300" />
            <p className="text-sm font-medium text-gray-500">Hi! I&apos;m your AI study assistant.</p>
            <p className="text-xs text-gray-400">Ask me anything about your studies.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100">
                    <LuBot className="h-4 w-4 text-indigo-600" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-2.5 text-sm ${
                    msg.role === "user"
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 text-gray-900"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>
                {msg.role === "user" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-200">
                    <LuUser className="h-4 w-4 text-gray-600" />
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100">
                  <LuBot className="h-4 w-4 text-indigo-600" />
                </div>
                <div className="rounded-lg bg-gray-100 px-4 py-2.5">
                  <Spinner size="sm" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <div className="flex gap-2 border-t border-gray-200 pt-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question..."
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          disabled={loading}
        />
        <Button onClick={handleSend} disabled={loading || !input.trim()} size="sm">
          <LuSend className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}
