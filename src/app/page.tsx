import Link from "next/link";
import {
  LuGraduationCap,
  LuBrain,
  LuLayers,
  LuPenTool,
  LuChartBar,
  LuCalendarDays,
  LuMessageSquare,
  LuUpload,
} from "react-icons/lu";

const features = [
  {
    icon: LuBrain,
    title: "AI Quiz Generation",
    description: "Generate quizzes on any topic with AI-powered question creation",
  },
  {
    icon: LuLayers,
    title: "Smart Flashcards",
    description: "Create and study flashcards with spaced repetition",
  },
  {
    icon: LuPenTool,
    title: "Written Tests",
    description: "Take AI-generated written tests with automatic grading",
  },
  {
    icon: LuCalendarDays,
    title: "Weekly Study Plans",
    description: "AI generates personalized study schedules based on your goals",
  },
  {
    icon: LuUpload,
    title: "PDF Upload & Notes",
    description: "Upload PDFs and get AI-generated summaries and study materials",
  },
  {
    icon: LuMessageSquare,
    title: "AI Study Assistant",
    description: "Chat with an AI tutor for explanations and study help",
  },
  {
    icon: LuChartBar,
    title: "Performance Analytics",
    description: "Track your progress with detailed analytics and insights",
  },
  {
    icon: LuGraduationCap,
    title: "Subject Management",
    description: "Organize subjects by difficulty and track your mastery",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-2">
          <LuGraduationCap className="h-8 w-8 text-indigo-600" />
          <span className="text-xl font-bold text-gray-900">StudyAI</span>
        </div>
        <Link
          href="/dashboard"
          className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
        >
          Get Started
        </Link>
      </nav>

      <main className="mx-auto max-w-6xl px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900">
            Study Smarter with{" "}
            <span className="text-indigo-600">AI</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Your AI-powered study companion. Generate quizzes, flashcards, and study plans.
            Upload PDFs for instant summaries. Track your progress and ace your exams.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="rounded-lg bg-indigo-600 px-8 py-3 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
            >
              Start Studying
            </Link>
            <Link
              href="#features"
              className="rounded-lg border border-gray-300 px-8 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>

        <div id="features" className="mt-24 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-50">
                <feature.icon className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="mb-2 font-semibold text-gray-900">{feature.title}</h3>
              <p className="text-sm text-gray-500">{feature.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
