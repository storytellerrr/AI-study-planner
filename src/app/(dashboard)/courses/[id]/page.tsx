"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CourseForm } from "@/features/courses/components/course-form";
import { courseService } from "@/services";
import type { Course } from "@/types";
import type { CourseFormData } from "@/features/courses/schemas";

export default function EditCoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    courseService.getById(id).then((c) => {
      setCourse(c);
      setLoading(false);
    });
  }, [id]);

  const handleSubmit = async (data: CourseFormData) => {
    await courseService.update(id, data);
    router.push("/courses");
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-lg font-medium">Course not found</p>
        <Button variant="outline" render={<Link href="/courses" />} className="mt-4 gap-2">
          <ArrowLeft className="h-4 w-4" />Back to Courses
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" render={<Link href="/courses" />}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Edit Course</h1>
          <p className="text-muted-foreground">Update details for {course.title}</p>
        </div>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Course Details</CardTitle>
          <CardDescription>Modify the course information</CardDescription>
        </CardHeader>
        <CardContent>
          <CourseForm initialData={course} onSubmit={handleSubmit} submitLabel="Update Course" />
        </CardContent>
      </Card>
    </div>
  );
}
