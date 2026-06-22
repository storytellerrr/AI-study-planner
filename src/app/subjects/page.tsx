"use client";

import { useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import SubjectCard from "@/components/subjects/SubjectCard";
import CreateSubjectForm from "@/components/subjects/CreateSubjectForm";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Spinner from "@/components/ui/Spinner";
import { useSubjects } from "@/hooks/useSubjects";
import { LuPlus, LuBookOpen } from "react-icons/lu";

export default function SubjectsPage() {
  const { subjects, loading, createSubject, deleteSubject } = useSubjects();
  const [showCreate, setShowCreate] = useState(false);

  const handleCreate = async (data: { name: string; color: string; difficulty: string }) => {
    await createSubject(data);
    setShowCreate(false);
  };

  return (
    <MainLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Subjects</h1>
          <p className="text-sm text-gray-500">Manage your subjects and difficulty levels</p>
        </div>
        <Button onClick={() => setShowCreate(true)} className="gap-2">
          <LuPlus className="h-4 w-4" /> Add Subject
        </Button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Spinner size="lg" />
        </div>
      ) : subjects.length === 0 ? (
        <EmptyState
          icon={<LuBookOpen className="h-12 w-12" />}
          title="No subjects yet"
          description="Add your first subject to start organizing your studies"
          actionLabel="Add Subject"
          onAction={() => setShowCreate(true)}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} onDelete={deleteSubject} />
          ))}
        </div>
      )}

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Add New Subject">
        <CreateSubjectForm onSubmit={handleCreate} onCancel={() => setShowCreate(false)} />
      </Modal>
    </MainLayout>
  );
}
