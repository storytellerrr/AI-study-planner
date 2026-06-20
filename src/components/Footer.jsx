import { Link } from 'react-router-dom'
import { BookOpen, Globe, ExternalLink, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-white font-bold text-xl no-underline mb-4">
              <BookOpen className="w-7 h-7 text-primary-400" />
              <span>StudyAI</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              AI-powered study planning that adapts to your learning style and schedule.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Product</h4>
            <ul className="space-y-3 list-none p-0 m-0">
              <li><Link to="/planner" className="text-sm text-gray-400 hover:text-white transition-colors no-underline">Study Planner</Link></li>
              <li><Link to="/dashboard" className="text-sm text-gray-400 hover:text-white transition-colors no-underline">Dashboard</Link></li>
              <li><Link to="/progress" className="text-sm text-gray-400 hover:text-white transition-colors no-underline">Progress Tracking</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Resources</h4>
            <ul className="space-y-3 list-none p-0 m-0">
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors no-underline">Documentation</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors no-underline">Study Tips</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors no-underline">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Globe className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><ExternalLink className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Mail className="w-5 h-5" /></a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} StudyAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
