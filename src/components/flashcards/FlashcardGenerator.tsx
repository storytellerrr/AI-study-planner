"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Spinner from "@/components/ui/Spinner";
import type { Subject } from "@/types";

interface FlashcardGeneratorProps {
  subjects: Subject[];
  onGenerate: (data: {
    subjectId: string;
    topic: string;
    cardCount: number;
    content?: string;
  }) => Promise<void>;
}

export default function FlashcardGenerator({ subjects, onGenerate }: FlashcardGeneratorProps) {
  const [subjectId, setSubjectId] = useState("");
  const [topic, setTopic] = useState("");
  const [cardCount, setCardCount] = useState("20");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onGenerate({
        subjectId,
        topic,
        cardCount: parseInt(cardCount),
        content: content || undefined,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Select
        label="Subject"
        value={subjectId}
        onChange={(e) => setSubjectId(e.target.value)}
        options={[
          { value: "", label: "Select a subject" },
          ...subjects.map((s) => ({ value: s.id, label: s.name })),
        ]}
        required
      />
      <Input
        label="Topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="e.g., Cell Biology Terminology"
        required
      />
      <Input
        label="Number of Cards"
        type="number"
        value={cardCount}
        onChange={(e) => setCardCount(e.target.value)}
        min="1"
        max="100"
      />
      <Textarea
        label="Source Material (optional)"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Paste notes or content to generate flashcards from..."
        rows={4}
      />
      <Button type="submit" disabled={loading || !subjectId || !topic} className="w-full gap-2">
        {loading ? <><Spinner size="sm" /> Generating...</> : "Generate Flashcards with AI"}
      </Button>
    </form>
  );
}
