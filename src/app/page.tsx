"use client";

import Link from "next/link";
import {
  GraduationCap, ArrowRight, Sparkles, Calendar, BarChart3,
  Brain, Clock, Users, BookOpen, MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  { icon: Brain, title: "AI-Powered Scheduling", description: "Intelligent algorithms create optimal study timetables based on your courses, preferences, and learning patterns." },
  { icon: Calendar, title: "Smart Timetable", description: "Visual weekly calendar with daily agenda views. Track sessions, mark completions, and stay organized." },
  { icon: BookOpen, title: "Course Management", description: "Manage all your courses with priorities, deadlines, difficulty levels, and weekly study hour targets." },
  { icon: BarChart3, title: "Progress Analytics", description: "Detailed charts and statistics to track study hours, completion rates, and performance trends." },
  { icon: MessageSquare, title: "AI Study Assistant", description: "ChatGPT-like assistant to help with concept explanations, problem solving, and study tips." },
  { icon: Clock, title: "Study Streaks", description: "Build consistent study habits with streak tracking, session reminders, and motivational insights." },
];

const stats = [
  { label: "Active Students", value: "50,000+" },
  { label: "Study Hours Logged", value: "2M+" },
  { label: "Average GPA Increase", value: "+0.6" },
  { label: "Student Satisfaction", value: "4.9/5" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-7 w-7 text-primary" />
            <span className="text-lg font-bold tracking-tight">StudyAI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#stats" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Results</a>
            <a href="#cta" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Get Started</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" render={<Link href="/auth/login" />}>Sign In</Button>
            <Button render={<Link href="/auth/register" />}>Get Started</Button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <div className="mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-32 lg:py-40">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-sm">
              <Sparkles className="h-4 w-4 text-primary" />
              <span>AI-Powered Study Planning</span>
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Study Smarter,{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">Not Harder</span>
            </h1>
            <p className="mb-10 text-lg text-muted-foreground md:text-xl">
              Let AI optimize your study schedule. Get personalized timetables,
              track your progress, and achieve your academic goals with intelligent planning.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" className="gap-2 text-base" render={<Link href="/auth/register" />}>
                Start Planning Free <ArrowRight className="h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-base" render={<Link href="/dashboard" />}>
                View Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-border bg-muted/30 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Everything You Need to Excel</h2>
            <p className="text-lg text-muted-foreground">Powerful tools designed to help you study more effectively.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <Card key={f.title} className="group border-border/50 bg-card transition-all hover:border-primary/20 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <f.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="stats" className="border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Trusted by Students Worldwide</h2>
            <p className="text-lg text-muted-foreground">Join thousands of students who have improved their grades with StudyAI.</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-4xl font-bold text-primary">{s.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="cta" className="border-t border-border bg-primary py-20 text-primary-foreground">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
          <Users className="mx-auto mb-6 h-12 w-12 opacity-80" />
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Ready to Transform Your Study Habits?</h2>
          <p className="mb-8 text-lg text-primary-foreground/80">
            Join thousands of students already using AI to study smarter. It&apos;s free to get started.
          </p>
          <Button size="lg" variant="secondary" className="gap-2 text-base" render={<Link href="/auth/register" />}>
            Get Started for Free <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              <span className="text-sm font-semibold">StudyAI</span>
            </div>
            <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} StudyAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
