import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Home, LayoutDashboard, GitBranch, FileText, 
  CreditCard, X, ExternalLink
} from 'lucide-react'

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/flow', label: 'Procurement Flow', icon: GitBranch },
  { path: '/audit', label: 'Audit Trail', icon: FileText },
  { path: '/locus', label: 'Locus Integration', icon: CreditCard },
]

export default function Sidebar({ onClose }: { onClose: () => void }) {
  const location = useLocation()

  return (
    <div className="h-full bg-void-900 border-r border-void-800 flex flex-col">
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-locus-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">AP</span>
          </div>
          <span className="font-bold text-lg">AutoProcure</span>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-void-800 rounded-lg">
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          const Icon = item.icon

          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-locus-950/50 text-locus-400 border border-locus-800/50' 
                  : 'text-void-400 hover:bg-void-800 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="ml-auto w-1.5 h-1.5 bg-locus-400 rounded-full"
                />
              )}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-void-800">
        <a 
          href="https://paywithlocus.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-3 bg-void-800 rounded-xl text-sm text-void-400 hover:text-white transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Powered by Locus</span>
        </a>
      </div>
    </div>
  )
}
