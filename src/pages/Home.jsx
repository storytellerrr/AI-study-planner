import { Link } from 'react-router-dom'
import {
  Brain,
  Calendar,
  BarChart3,
  Clock,
  Target,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Users,
  Zap,
  BookOpen,
  Star,
} from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Plans',
    desc: 'Our AI analyzes your subjects, deadlines, and learning pace to create personalized study plans.',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
  {
    icon: Calendar,
    title: 'Smart Scheduling',
    desc: 'Automatically fits study sessions around your existing schedule with optimal time allocation.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: BarChart3,
    title: 'Progress Analytics',
    desc: 'Track your learning journey with detailed insights and performance analytics.',
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  {
    icon: Target,
    title: 'Goal Setting',
    desc: 'Set clear goals and milestones. Get notified when you hit targets or fall behind.',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
  },
  {
    icon: Clock,
    title: 'Spaced Repetition',
    desc: 'Leverage science-backed techniques to maximize retention and minimize study time.',
    color: 'text-rose-600',
    bg: 'bg-rose-50',
  },
  {
    icon: Sparkles,
    title: 'Adaptive Learning',
    desc: 'Plans evolve as you progress. Struggling with a topic? We automatically adjust.',
    color: 'text-cyan-600',
    bg: 'bg-cyan-50',
  },
]

const stats = [
  { value: '10K+', label: 'Active Students' },
  { value: '95%', label: 'Pass Rate' },
  { value: '2.5x', label: 'Faster Learning' },
  { value: '4.9/5', label: 'User Rating' },
]

const testimonials = [
  {
    name: 'Sarah K.',
    role: 'Medical Student',
    text: 'StudyAI completely transformed how I prepare for exams. I went from feeling overwhelmed to confident and organized.',
    rating: 5,
  },
  {
    name: 'James L.',
    role: 'Computer Science Major',
    text: 'The AI scheduling is incredible. It knows when I study best and plans accordingly. My grades improved by a full letter.',
    rating: 5,
  },
  {
    name: 'Maria G.',
    role: 'Law Student',
    text: 'I love the progress tracking. Seeing my improvement over time keeps me motivated. Highly recommend to anyone serious about studying.',
    rating: 5,
  },
]

const steps = [
  {
    num: '01',
    title: 'Add Your Subjects',
    desc: 'Enter the subjects you need to study, your deadlines, and difficulty levels.',
  },
  {
    num: '02',
    title: 'AI Creates Your Plan',
    desc: 'Our AI generates an optimized study schedule tailored to your goals and availability.',
  },
  {
    num: '03',
    title: 'Study & Track Progress',
    desc: 'Follow your plan, mark sessions complete, and watch your knowledge grow over time.',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-accent-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-8">
              <Sparkles className="w-4 h-4" />
              Powered by Advanced AI
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight tracking-tight">
              Study Smarter,
              <span className="block bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                Not Harder
              </span>
            </h1>

            <p className="mt-6 text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Let AI create your perfect study plan. Personalized schedules, spaced repetition, and progress tracking — all in one place.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/planner"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-primary-600 text-white rounded-xl text-lg font-semibold hover:bg-primary-700 transition-all shadow-lg shadow-primary-200 hover:shadow-xl hover:shadow-primary-300 no-underline"
              >
                Create Your Plan
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-700 rounded-xl text-lg font-semibold border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all no-underline"
              >
                View Dashboard
              </Link>
            </div>

            <div className="mt-12 flex items-center justify-center gap-6 text-sm text-gray-500">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-500" /> Free to start</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-500" /> No credit card</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-500" /> Cancel anytime</span>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="mt-20 relative">
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl p-6 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">Today's Progress</h3>
                    <Zap className="w-5 h-5" />
                  </div>
                  <div className="text-4xl font-bold mb-1">72%</div>
                  <p className="text-primary-100 text-sm">3 of 4 sessions complete</p>
                  <div className="mt-4 w-full bg-primary-400/30 rounded-full h-2">
                    <div className="bg-white rounded-full h-2" style={{ width: '72%' }} />
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900">Upcoming</h3>
                    <Calendar className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="space-y-3">
                    {['Mathematics — Calculus', 'Physics — Mechanics', 'Chemistry — Organic'].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-blue-500' : i === 1 ? 'bg-green-500' : 'bg-purple-500'}`} />
                        <span className="text-sm text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900">Study Streak</h3>
                    <Target className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-1">14 days</div>
                  <p className="text-gray-500 text-sm">Personal best: 21 days</p>
                  <div className="flex gap-1 mt-4">
                    {[...Array(7)].map((_, i) => (
                      <div key={i} className={`flex-1 h-8 rounded ${i < 5 ? 'bg-green-400' : i === 5 ? 'bg-green-200' : 'bg-gray-200'}`} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-900">{value}</div>
                <div className="mt-1 text-sm text-gray-500">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-50" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Everything you need to ace your studies</h2>
            <p className="mt-4 text-lg text-gray-600">Powerful features designed to optimize your learning experience and help you reach your academic goals.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map(({ icon: Icon, title, desc, color, bg }) => (
              <div key={title} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md hover:border-gray-200 transition-all group">
                <div className={`${bg} w-12 h-12 rounded-xl flex items-center justify-center mb-5`}>
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Get started in 3 simple steps</h2>
            <p className="mt-4 text-lg text-gray-600">Creating your personalized study plan takes less than 5 minutes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map(({ num, title, desc }) => (
              <div key={num} className="relative text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-100 text-primary-600 text-2xl font-bold mb-6">
                  {num}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Loved by students everywhere</h2>
            <p className="mt-4 text-lg text-gray-600">See what students are saying about their experience with StudyAI.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map(({ name, role, text, rating }) => (
              <div key={name} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">&ldquo;{text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{name}</div>
                    <div className="text-gray-500 text-xs">{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-primary-600 to-accent-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BookOpen className="w-12 h-12 text-primary-200 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to transform your study habits?
          </h2>
          <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
            Join thousands of students who are studying smarter with AI-powered planning.
          </p>
          <Link
            to="/planner"
            className="inline-flex items-center gap-2 px-10 py-4 bg-white text-primary-700 rounded-xl text-lg font-semibold hover:bg-gray-50 transition-all shadow-lg no-underline"
          >
            Start Planning Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
