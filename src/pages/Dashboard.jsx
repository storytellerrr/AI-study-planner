import { useState } from 'react'
import {
  BookOpen,
  Clock,
  Target,
  TrendingUp,
  Calendar,
  CheckCircle2,
  Circle,
  BarChart3,
  Flame,
  ArrowUpRight,
} from 'lucide-react'

const summaryCards = [
  { label: 'Study Hours Today', value: '3.5h', change: '+0.5h', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Tasks Completed', value: '8/12', change: '67%', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'Current Streak', value: '14 days', change: 'Best: 21', icon: Flame, color: 'text-orange-600', bg: 'bg-orange-50' },
  { label: 'Overall Progress', value: '64%', change: '+5%', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
]

const todayTasks = [
  { id: 1, subject: 'Mathematics', topic: 'Integration by Parts', time: '9:00 AM', duration: '45 min', done: true, color: 'bg-blue-500' },
  { id: 2, subject: 'Physics', topic: 'Projectile Motion', time: '10:00 AM', duration: '30 min', done: true, color: 'bg-green-500' },
  { id: 3, subject: 'Chemistry', topic: 'Organic Reactions', time: '2:00 PM', duration: '60 min', done: false, color: 'bg-purple-500' },
  { id: 4, subject: 'Biology', topic: 'Cell Division', time: '4:00 PM', duration: '45 min', done: false, color: 'bg-rose-500' },
  { id: 5, subject: 'English', topic: 'Essay Writing', time: '6:00 PM', duration: '30 min', done: false, color: 'bg-amber-500' },
]

const subjects = [
  { name: 'Mathematics', progress: 78, hours: 24, color: 'bg-blue-500' },
  { name: 'Physics', progress: 65, hours: 18, color: 'bg-green-500' },
  { name: 'Chemistry', progress: 52, hours: 15, color: 'bg-purple-500' },
  { name: 'Biology', progress: 40, hours: 12, color: 'bg-rose-500' },
  { name: 'English', progress: 85, hours: 20, color: 'bg-amber-500' },
]

const weeklyData = [
  { day: 'Mon', hours: 4.5 },
  { day: 'Tue', hours: 3.2 },
  { day: 'Wed', hours: 5.0 },
  { day: 'Thu', hours: 2.8 },
  { day: 'Fri', hours: 4.0 },
  { day: 'Sat', hours: 6.0 },
  { day: 'Sun', hours: 3.5 },
]

const maxHours = Math.max(...weeklyData.map(d => d.hours))

export default function Dashboard() {
  const [tasks, setTasks] = useState(todayTasks)

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-gray-500">Welcome back! Here&apos;s your study overview.</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {summaryCards.map(({ label, value, change, icon: Icon, color, bg }) => (
            <div key={label} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className={`${bg} w-10 h-10 rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <span className="text-xs text-green-600 font-medium flex items-center gap-0.5">
                  <ArrowUpRight className="w-3 h-3" />
                  {change}
                </span>
              </div>
              <div className="text-2xl font-bold text-gray-900">{value}</div>
              <div className="text-sm text-gray-500 mt-1">{label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Today's Tasks */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <h2 className="text-lg font-semibold text-gray-900">Today&apos;s Schedule</h2>
                </div>
                <span className="text-sm text-gray-500">
                  {tasks.filter(t => t.done).length}/{tasks.length} done
                </span>
              </div>
              <div className="divide-y divide-gray-50">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className={`px-6 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors ${task.done ? 'opacity-60' : ''}`}
                  >
                    <button
                      onClick={() => toggleTask(task.id)}
                      className="flex-shrink-0 bg-transparent border-none cursor-pointer p-0"
                    >
                      {task.done ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-300" />
                      )}
                    </button>
                    <div className={`w-1 h-10 rounded-full ${task.color}`} />
                    <div className="flex-1 min-w-0">
                      <div className={`font-medium text-gray-900 ${task.done ? 'line-through' : ''}`}>
                        {task.topic}
                      </div>
                      <div className="text-sm text-gray-500">{task.subject}</div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-sm font-medium text-gray-900">{task.time}</div>
                      <div className="text-xs text-gray-400">{task.duration}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Subject Progress */}
          <div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-gray-400" />
                <h2 className="text-lg font-semibold text-gray-900">Subject Progress</h2>
              </div>
              <div className="p-6 space-y-5">
                {subjects.map(({ name, progress, hours, color }) => (
                  <div key={name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-gray-700">{name}</span>
                      <span className="text-xs text-gray-400">{hours}h studied</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div className={`${color} rounded-full h-2 transition-all`} style={{ width: `${progress}%` }} />
                    </div>
                    <div className="text-right mt-1">
                      <span className="text-xs font-medium text-gray-500">{progress}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Study Chart */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-gray-400" />
            <h2 className="text-lg font-semibold text-gray-900">Weekly Study Hours</h2>
          </div>
          <div className="p-6">
            <div className="flex items-end justify-between gap-4 h-48">
              {weeklyData.map(({ day, hours }) => (
                <div key={day} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs font-medium text-gray-600">{hours}h</span>
                  <div className="w-full relative">
                    <div
                      className="w-full bg-primary-500 rounded-t-lg transition-all hover:bg-primary-600"
                      style={{ height: `${(hours / maxHours) * 140}px` }}
                    />
                  </div>
                  <span className="text-xs text-gray-500">{day}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
              <div>
                <span className="text-sm text-gray-500">Total this week</span>
                <span className="ml-2 font-semibold text-gray-900">
                  {weeklyData.reduce((s, d) => s + d.hours, 0).toFixed(1)}h
                </span>
              </div>
              <div className="flex items-center gap-1 text-sm text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span>+12% vs last week</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: Target, label: 'Set New Goal', desc: 'Define your next milestone', bg: 'bg-primary-50 hover:bg-primary-100', color: 'text-primary-600' },
            { icon: Calendar, label: 'Reschedule', desc: 'Adjust today\'s plan', bg: 'bg-purple-50 hover:bg-purple-100', color: 'text-purple-600' },
            { icon: BarChart3, label: 'View Reports', desc: 'Detailed analytics', bg: 'bg-green-50 hover:bg-green-100', color: 'text-green-600' },
          ].map(({ icon: Icon, label, desc, bg, color }) => (
            <button key={label} className={`${bg} border-none rounded-xl p-5 text-left cursor-pointer transition-colors`}>
              <Icon className={`w-6 h-6 ${color} mb-3`} />
              <div className="font-semibold text-gray-900">{label}</div>
              <div className="text-sm text-gray-500 mt-1">{desc}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
