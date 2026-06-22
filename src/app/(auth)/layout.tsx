import { GraduationCap } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between bg-primary p-12 text-primary-foreground">
        <div className="flex items-center gap-3">
          <GraduationCap className="h-8 w-8" />
          <span className="text-xl font-bold">StudyAI</span>
        </div>
        <div className="space-y-4">
          <h2 className="text-3xl font-bold leading-tight">
            Optimize your study schedule with AI
          </h2>
          <p className="text-primary-foreground/80">
            Join thousands of students who have improved their grades
            with intelligent study planning.
          </p>
          <div className="rounded-lg bg-primary-foreground/10 p-4">
            <p className="italic text-sm">
              &quot;StudyAI helped me organize my study time and boosted my GPA
              from 3.2 to 3.8 in one semester!&quot;
            </p>
            <p className="mt-2 text-sm font-medium">— Sarah K., Computer Science</p>
          </div>
        </div>
        <p className="text-sm text-primary-foreground/60">
          &copy; {new Date().getFullYear()} StudyAI. All rights reserved.
        </p>
      </div>
      <div className="flex w-full lg:w-1/2 items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
