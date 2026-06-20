import { useState } from 'react'
import {
  Plus,
  Trash2,
  Sparkles,
  BookOpen,
  Clock,
  AlertCircle,
  Calendar,
  CheckCircle2,
  Loader2,
  GraduationCap,
} from 'lucide-react'

const difficultyColors = {
  Easy: 'bg-green-100 text-green-700',
  Medium: 'bg-yellow-100 text-yellow-700',
  Hard: 'bg-red-100 text-red-700',
}

const samplePlan = [
  {
    day: 'Monday',
    sessions: [
      { time: '9:00 AM', subject: 'Mathematics', topic: 'Integration by Parts', duration: '45 min' },
      { time: '10:30 AM', subject: 'Physics', topic: 'Newton\'s Laws Review', duration: '30 min' },
      { time: '2:00 PM', subject: 'Chemistry', topic: 'Reaction Mechanisms', duration: '60 min' },
    ],
  },
  {
    day: 'Tuesday',
    sessions: [
      { time: '9:00 AM', subject: 'Physics', topic: 'Energy Conservation', duration: '45 min' },
      { time: '11:00 AM', subject: 'Mathematics', topic: 'Differential Equations', duration: '60 min' },
      { time: '3:00 PM', subject: 'Chemistry', topic: 'Organic Nomenclature', duration: '30 min' },
    ],
  },
  {
    day: 'Wednesday',
    sessions: [
      { time: '9:00 AM', subject: 'Chemistry', topic: 'Thermodynamics', duration: '45 min' },
      { time: '10:30 AM', subject: 'Mathematics', topic: 'Practice Problems', duration: '60 min' },
      { time: '2:00 PM', subject: 'Physics', topic: 'Waves & Optics', duration: '45 min' },
    ],
  },
  {
    day: 'Thursday',
    sessions: [
      { time: '9:00 AM', subject: 'Mathematics', topic: 'Series & Sequences', duration: '45 min' },
      { time: '11:00 AM', subject: 'Chemistry', topic: 'Equilibrium', duration: '30 min' },
      { time: '3:00 PM', subject: 'Physics', topic: 'Electromagnetism', duration: '60 min' },
    ],
  },
  {
    day: 'Friday',
    sessions: [
      { time: '9:00 AM', subject: 'Review', topic: 'Weekly Review — All Subjects', duration: '90 min' },
      { time: '2:00 PM', subject: 'Practice', topic: 'Mock Test Practice', duration: '60 min' },
    ],
  },
]

export default function Planner() {
  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Mathematics', difficulty: 'Hard', deadline: '2026-07-15', hoursPerWeek: 8 },
  ])
  const [generatedPlan, setGeneratedPlan] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const addSubject = () => {
    setSubjects([
      ...subjects,
      { id: Date.now(), name: '', difficulty: 'Medium', deadline: '', hoursPerWeek: 4 },
    ])
  }

  const removeSubject = (id) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter(s => s.id !== id))
    }
  }

  const updateSubject = (id, field, value) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, [field]: value } : s))
  }

  const generatePlan = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setGeneratedPlan(samplePlan)
      setIsGenerating(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-primary-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Study Planner</h1>
          </div>
          <p className="text-gray-500 ml-13">
            Add your subjects and let AI create an optimized study schedule for you.
          </p>
        </div>

        {/* Subject Input Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-8">
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-gray-400" />
              <h2 className="text-lg font-semibold text-gray-900">Your Subjects</h2>
            </div>
            <span className="text-sm text-gray-400">{subjects.length} subject{subjects.length !== 1 ? 's' : ''}</span>
          </div>

          <div className="p-6 space-y-4">
            {subjects.map((subject) => (
              <div
                key={subject.id}
                className="border border-gray-200 rounded-xl p-5 hover:border-gray-300 transition-colors"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Subject Name</label>
                    <input
                      type="text"
                      value={subject.name}
                      onChange={(e) => updateSubject(subject.id, 'name', e.target.value)}
                      placeholder="e.g. Mathematics"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Difficulty</label>
                    <select
                      value={subject.difficulty}
                      onChange={(e) => updateSubject(subject.id, 'difficulty', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white"
                    >
                      <option value="Easy">Easy</option>
                      <option value="Medium">Medium</option>
                      <option value="Hard">Hard</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Exam/Deadline</label>
                    <input
                      type="date"
                      value={subject.deadline}
                      onChange={(e) => updateSubject(subject.id, 'deadline', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="flex items-end gap-2">
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">Hours/Week</label>
                      <input
                        type="number"
                        min="1"
                        max="40"
                        value={subject.hoursPerWeek}
                        onChange={(e) => updateSubject(subject.id, 'hoursPerWeek', parseInt(e.target.value) || 1)}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <button
                      onClick={() => removeSubject(subject.id)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors bg-transparent border-none cursor-pointer"
                      title="Remove subject"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${difficultyColors[subject.difficulty]}`}>
                    {subject.difficulty}
                  </span>
                  {subject.deadline && (
                    <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                      <Calendar className="w-3 h-3" />
                      Due {new Date(subject.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    {subject.hoursPerWeek}h/week
                  </span>
                </div>
              </div>
            ))}

            <button
              onClick={addSubject}
              className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-sm font-medium text-gray-500 hover:text-primary-600 hover:border-primary-300 hover:bg-primary-50 transition-all flex items-center justify-center gap-2 bg-transparent cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add Another Subject
            </button>
          </div>

          <div className="px-6 py-5 border-t border-gray-100 bg-gray-50 rounded-b-2xl">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <AlertCircle className="w-4 h-4" />
                Fill in all subjects before generating your plan
              </div>
              <button
                onClick={generatePlan}
                disabled={isGenerating || subjects.some(s => !s.name)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-xl text-sm font-semibold hover:bg-primary-700 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed border-none cursor-pointer"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Generating Plan...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate AI Study Plan
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Generated Plan */}
        {generatedPlan && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary-500" />
                <h2 className="text-lg font-semibold text-gray-900">Your AI-Generated Study Plan</h2>
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">
                <CheckCircle2 className="w-3 h-3" />
                Optimized
              </span>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {generatedPlan.map(({ day, sessions }) => (
                <div key={day} className="border border-gray-100 rounded-xl overflow-hidden">
                  <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
                    <h3 className="font-semibold text-gray-900">{day}</h3>
                  </div>
                  <div className="divide-y divide-gray-50">
                    {sessions.map((session, i) => (
                      <div key={i} className="px-4 py-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-900">{session.subject}</span>
                          <span className="text-xs text-gray-400">{session.time}</span>
                        </div>
                        <div className="text-xs text-gray-500">{session.topic}</div>
                        <div className="flex items-center gap-1 mt-1.5 text-xs text-gray-400">
                          <Clock className="w-3 h-3" />
                          {session.duration}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="px-6 py-4 border-t border-gray-100 bg-primary-50 rounded-b-2xl">
              <p className="text-sm text-primary-700 text-center">
                This plan uses spaced repetition and interleaving techniques for optimal retention.
                Harder subjects are scheduled during peak focus hours.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
