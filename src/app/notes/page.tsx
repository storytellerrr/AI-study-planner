"use client";

import { useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import NoteEditor from "@/components/notes/NoteEditor";
import PDFUploader from "@/components/upload/PDFUploader";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { useSubjects } from "@/hooks/useSubjects";
import { LuPlus, LuFileText, LuUpload } from "react-icons/lu";

export default function NotesPage() {
  const { subjects } = useSubjects();
  const [showEditor, setShowEditor] = useState(false);
  const [showUpload, setShowUpload] = useState(false);

  const handleCreate = async (data: {
    title: string;
    content: string;
    type: string;
    subjectId: string;
  }) => {
    const res = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to create note");
    setShowEditor(false);
  };

  const handleUpload = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    if (!res.ok) throw new Error("Failed to upload");
    return res.json();
  };

  const handleTextExtracted = (_text: string, _filename: string) => {
    setShowUpload(false);
    setShowEditor(true);
  };

  return (
    <MainLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notes</h1>
          <p className="text-sm text-gray-500">Teacher notes, summaries, and PDF extracts</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowUpload(true)} className="gap-2">
            <LuUpload className="h-4 w-4" /> Upload PDF
          </Button>
          <Button onClick={() => setShowEditor(true)} className="gap-2">
            <LuPlus className="h-4 w-4" /> New Note
          </Button>
        </div>
      </div>

      <EmptyState
        icon={<LuFileText className="h-12 w-12" />}
        title="No notes yet"
        description="Create notes, upload PDFs, or generate AI summaries"
        actionLabel="Create Note"
        onAction={() => setShowEditor(true)}
      />

      <Modal isOpen={showUpload} onClose={() => setShowUpload(false)} title="Upload PDF">
        <PDFUploader onUpload={handleUpload} onTextExtracted={handleTextExtracted} />
      </Modal>

      <Modal
        isOpen={showEditor}
        onClose={() => setShowEditor(false)}
        title="Create Note"
        className="max-w-2xl"
      >
        <NoteEditor
          subjects={subjects}
          onSubmit={handleCreate}
          onCancel={() => setShowEditor(false)}
        />
      </Modal>
    </MainLayout>
  );
}
