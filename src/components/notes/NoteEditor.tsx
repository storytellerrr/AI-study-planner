"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import type { Subject } from "@/types";

interface NoteEditorProps {
  subjects: Subject[];
  initialData?: {
    title: string;
    content: string;
    type: string;
    subjectId: string;
  };
  onSubmit: (data: {
    title: string;
    content: string;
    type: string;
    subjectId: string;
  }) => Promise<void>;
  onCancel: () => void;
}

export default function NoteEditor({ subjects, initialData, onSubmit, onCancel }: NoteEditorProps) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [content, setContent] = useState(initialData?.content ?? "");
  const [type, setType] = useState(initialData?.type ?? "PERSONAL");
  const [subjectId, setSubjectId] = useState(initialData?.subjectId ?? "");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit({ title, content, type, subjectId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Note title"
        required
      />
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
      <Select
        label="Type"
        value={type}
        onChange={(e) => setType(e.target.value)}
        options={[
          { value: "PERSONAL", label: "Personal Notes" },
          { value: "TEACHER", label: "Teacher Notes" },
          { value: "AI_SUMMARY", label: "AI Summary" },
        ]}
      />
      <Textarea
        label="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write your notes here... (Markdown supported)"
        rows={12}
        required
      />
      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={loading || !title || !content || !subjectId}>
          {loading ? "Saving..." : "Save Note"}
        </Button>
      </div>
    </form>
  );
}
