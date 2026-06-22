"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CourseForm } from "@/features/courses/components/course-form";
import { useCourses } from "@/hooks";
import type { CourseFormData } from "@/features/courses/schemas";

export default function NewCoursePage() {
  const router = useRouter();
  const { addCourse } = useCourses();

  const handleSubmit = async (data: CourseFormData) => {
    await addCourse(data);
    router.push("/courses");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" render={<Link href="/courses" />}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">New Course</h1>
          <p className="text-muted-foreground">Add a new course to your study plan</p>
        </div>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Course Details</CardTitle>
          <CardDescription>Fill in the information for your new course</CardDescription>
        </CardHeader>
        <CardContent>
          <CourseForm onSubmit={handleSubmit} submitLabel="Create Course" />
        </CardContent>
      </Card>
    </div>
  );
}
