import {
  TrendingUp,
  Award,
  Target,
  Clock,
  BookOpen,
  Flame,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
} from 'lucide-react'

const overallStats = [
  { label: 'Total Study Hours', value: '127h', trend: '+18%', up: true, icon: Clock },
  { label: 'Subjects Mastered', value: '3/5', trend: '60%', up: true, icon: Award },
  { label: 'Avg. Daily Hours', value: '3.2h', trend: '+0.4h', up: true, icon: TrendingUp },
  { label: 'Longest Streak', value: '21 days', trend: 'Current: 14', up: true, icon: Flame },
]

const monthlyData = [
  { month: 'Jan', hours: 45 },
  { month: 'Feb', hours: 52 },
  { month: 'Mar', hours: 48 },
  { month: 'Apr', hours: 63 },
  { month: 'May', hours: 71 },
  { month: 'Jun', hours: 58 },
]

const maxMonthlyHours = Math.max(...monthlyData.map(d => d.hours))

const subjectDetails = [
  {
    name: 'Mathematics',
    progress: 78,
    grade: 'A-',
    topicsCompleted: 18,
    topicsTotal: 23,
    recentScore: 92,
    trend: 'up',
    color: 'bg-blue-500',
    lightColor: 'bg-blue-50',
    textColor: 'text-blue-600',
  },
  {
    name: 'Physics',
    progress: 65,
    grade: 'B+',
    topicsCompleted: 13,
    topicsTotal: 20,
    recentScore: 85,
    trend: 'up',
    color: 'bg-green-500',
    lightColor: 'bg-green-50',
    textColor: 'text-green-600',
  },
  {
    name: 'Chemistry',
    progress: 52,
    grade: 'B',
    topicsCompleted: 11,
    topicsTotal: 21,
    recentScore: 78,
    trend: 'down',
    color: 'bg-purple-500',
    lightColor: 'bg-purple-50',
    textColor: 'text-purple-600',
  },
  {
    name: 'Biology',
    progress: 40,
    grade: 'B-',
    topicsCompleted: 8,
    topicsTotal: 20,
    recentScore: 73,
    trend: 'up',
    color: 'bg-rose-500',
    lightColor: 'bg-rose-50',
    textColor: 'text-rose-600',
  },
  {
    name: 'English',
    progress: 85,
    grade: 'A',
    topicsCompleted: 17,
    topicsTotal: 20,
    recentScore: 95,
    trend: 'up',
    color: 'bg-amber-500',
    lightColor: 'bg-amber-50',
    textColor: 'text-amber-600',
  },
]

const achievements = [
  { title: 'Week Warrior', desc: '7-day study streak', earned: true, icon: Flame },
  { title: 'Night Owl', desc: 'Study past midnight 5 times', earned: true, icon: Clock },
  { title: 'Subject Master', desc: 'Complete all topics in a subject', earned: true, icon: Award },
  { title: 'Consistency King', desc: '30-day study streak', earned: false, icon: Calendar },
  { title: 'Perfectionist', desc: 'Score 100% on a quiz', earned: false, icon: Target },
  { title: 'Bookworm', desc: 'Study 200+ total hours', earned: false, icon: BookOpen },
]

const recentActivity = [
  { action: 'Completed "Integration by Parts"', subject: 'Mathematics', time: '2 hours ago', score: 92 },
  { action: 'Finished practice quiz', subject: 'Physics', time: '5 hours ago', score: 88 },
  { action: 'Reviewed "Organic Reactions"', subject: 'Chemistry', time: '1 day ago', score: null },
  { action: 'Completed chapter summary', subject: 'English', time: '1 day ago', score: 95 },
  { action: 'Started "Cell Division"', subject: 'Biology', time: '2 days ago', score: null },
]

export default function Progress() {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Progress & Analytics</h1>
          <p className="mt-1 text-gray-500">Track your learning journey and celebrate your achievements.</p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {overallStats.map(({ label, value, trend, up, icon: Icon }) => (
            <div key={label} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <Icon className="w-5 h-5 text-gray-400" />
                <span className={`text-xs font-medium flex items-center gap-0.5 ${up ? 'text-green-600' : 'text-red-500'}`}>
                  {up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {trend}
                </span>
              </div>
              <div className="text-2xl font-bold text-gray-900">{value}</div>
              <div className="text-sm text-gray-500 mt-1">{label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Monthly Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="px-6 py-5 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">Monthly Study Hours</h2>
            </div>
            <div className="p-6">
              <div className="flex items-end justify-between gap-6 h-52">
                {monthlyData.map(({ month, hours }) => (
                  <div key={month} className="flex-1 flex flex-col items-center gap-2">
                    <span className="text-xs font-medium text-gray-600">{hours}h</span>
                    <div className="w-full relative">
                      <div
                        className="w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-lg transition-all"
                        style={{ height: `${(hours / maxMonthlyHours) * 160}px` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">{month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-500" />
              <h2 className="text-lg font-semibold text-gray-900">Achievements</h2>
            </div>
            <div className="p-4 space-y-2">
              {achievements.map(({ title, desc, earned, icon: Icon }) => (
                <div
                  key={title}
                  className={`flex items-center gap-3 p-3 rounded-lg ${earned ? 'bg-yellow-50' : 'bg-gray-50 opacity-50'}`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${earned ? 'bg-yellow-100' : 'bg-gray-200'}`}>
                    <Icon className={`w-4 h-4 ${earned ? 'text-yellow-600' : 'text-gray-400'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-900">{title}</div>
                    <div className="text-xs text-gray-500">{desc}</div>
                  </div>
                  {earned && <span className="text-xs text-yellow-600 font-medium">Earned</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subject Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-8">
          <div className="px-6 py-5 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">Subject Breakdown</h2>
          </div>
          <div className="divide-y divide-gray-50">
            {subjectDetails.map((subject) => (
              <div key={subject.name} className="px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3 sm:w-48">
                  <div className={`w-3 h-3 rounded-full ${subject.color}`} />
                  <span className="font-medium text-gray-900">{subject.name}</span>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-100 rounded-full h-2.5">
                      <div className={`${subject.color} rounded-full h-2.5 transition-all`} style={{ width: `${subject.progress}%` }} />
                    </div>
                    <span className="text-sm font-medium text-gray-700 w-10">{subject.progress}%</span>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm">
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">{subject.grade}</div>
                    <div className="text-xs text-gray-400">Grade</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">{subject.topicsCompleted}/{subject.topicsTotal}</div>
                    <div className="text-xs text-gray-400">Topics</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">{subject.recentScore}%</div>
                    <div className="text-xs text-gray-400">Last Score</div>
                  </div>
                  <div>
                    {subject.trend === 'up' ? (
                      <ArrowUpRight className="w-4 h-4 text-green-500" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-red-500" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="px-6 py-5 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="divide-y divide-gray-50">
            {recentActivity.map((activity, i) => (
              <div key={i} className="px-6 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors">
                <div className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900">{activity.action}</div>
                  <div className="text-xs text-gray-500">{activity.subject} &middot; {activity.time}</div>
                </div>
                {activity.score && (
                  <span className="text-sm font-semibold text-green-600">{activity.score}%</span>
                )}
                <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
