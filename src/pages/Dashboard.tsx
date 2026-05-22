import { motion } from 'framer-motion'
import {
  TrendingUp, TrendingDown, DollarSign, ShoppingCart,
  Clock, CheckCircle, AlertTriangle, ArrowUpRight
} from 'lucide-react'
import { useStore } from '@/hooks/useStore'
import type { ProcurementRequest } from '@/types'

export default function Dashboard() {
  const { requests } = useStore()

  const stats = [
    {
      label: 'Total Spent',
      value: `$${requests.reduce((sum, r) => sum + (r.selectedVendor?.price || 0), 0).toFixed(2)}`,
      change: '+12%',
      icon: DollarSign,
      trend: 'up' as const
    },
    {
      label: 'Active Requests',
      value: requests.filter(r => r.status !== 'complete').length.toString(),
      change: '+3',
      icon: ShoppingCart,
      trend: 'up' as const
    },
    {
      label: 'Completed',
      value: requests.filter(r => r.status === 'complete').length.toString(),
      change: '100%',
      icon: CheckCircle,
      trend: 'up' as const
    },
    {
      label: 'Avg. Time',
      value: '2.4m',
      change: '-30%',
      icon: Clock,
      trend: 'down' as const
    },
  ]

  const recentRequests = requests.slice(0, 5)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Procurement Dashboard</h1>
        <p className="text-void-400">Overview of all procurement activities</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-6 glow-border"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 bg-locus-950/50 border border-locus-800/50 rounded-xl flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-locus-400" />
              </div>
              <span className={`flex items-center gap-1 text-xs font-medium ${
                stat.trend === 'up' ? 'text-locus-400' : 'text-gold-400'
              }`}>
                {stat.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {stat.change}
              </span>
            </div>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-sm text-void-500">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="glass-panel p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Recent Procurement Requests</h2>
          <button className="text-sm text-locus-400 hover:text-locus-300 flex items-center gap-1">
            View All <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {recentRequests.length === 0 ? (
          <div className="text-center py-12 text-void-500">
            <ShoppingCart className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No procurement requests yet</p>
            <p className="text-sm mt-1">Start your first procurement from the home page</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentRequests.map((req, i) => (
              <motion.div
                key={req.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 p-4 bg-void-900/50 rounded-xl border border-void-800/30 hover:border-void-700 transition-colors"
              >
                <StatusBadge status={req.status} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{req.query}</p>
                  <p className="text-sm text-void-500">
                    {req.category} | Budget: ${req.budget}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-sm">
                    {req.selectedVendor ? `$${req.selectedVendor.price}` : '-'}
                  </p>
                  <p className="text-xs text-void-500">
                    {new Date(req.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div className="glass-panel p-6">
        <h2 className="text-xl font-bold mb-6">Spending by Category</h2>
        <SpendingChart requests={requests} />
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: ProcurementRequest['status'] }) {
  const config = {
    pending: { color: 'bg-void-700 text-void-400', icon: Clock },
    researching: { color: 'bg-blue-950/50 text-blue-400 border border-blue-800/50', icon: ShoppingCart },
    ranking: { color: 'bg-purple-950/50 text-purple-400 border border-purple-800/50', icon: TrendingUp },
    checking: { color: 'bg-yellow-950/50 text-yellow-400 border border-yellow-800/50', icon: AlertTriangle },
    drafting: { color: 'bg-gold-950/50 text-gold-400 border border-gold-800/50', icon: DollarSign },
    approving: { color: 'bg-orange-950/50 text-orange-400 border border-orange-800/50', icon: CheckCircle },
    executing: { color: 'bg-locus-950/50 text-locus-400 border border-locus-800/50', icon: ArrowUpRight },
    complete: { color: 'bg-locus-900/50 text-locus-300 border border-locus-700/50', icon: CheckCircle },
  }

  const { color, icon: Icon } = config[status]

  return (
    <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${color}`}>
      <Icon className="w-3 h-3" />
      <span className="capitalize">{status}</span>
    </div>
  )
}

function SpendingChart({ requests }: { requests: ProcurementRequest[] }) {
  const categoryTotals: Record<string, number> = {}
  requests.forEach(r => {
    if (r.selectedVendor) {
      categoryTotals[r.category] = (categoryTotals[r.category] || 0) + r.selectedVendor.price
    }
  })

  const total = Object.values(categoryTotals).reduce((a, b) => a + b, 0)
  const categories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])
  const colors = ['bg-locus-500', 'bg-locus-600', 'bg-locus-700', 'bg-locus-800', 'bg-void-700']

  return (
    <div className="space-y-4">
      {categories.length === 0 ? (
        <p className="text-void-500 text-center py-8">No spending data yet</p>
      ) : (
        categories.map(([cat, amount], i) => {
          const pct = total > 0 ? (amount / total) * 100 : 0
          return (
            <div key={cat} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="capitalize">{cat.replace('-', ' ')}</span>
                <span className="font-mono">${amount.toFixed(2)} ({pct.toFixed(1)}%)</span>
              </div>
              <div className="h-2 bg-void-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                  className={`h-full rounded-full ${colors[i % colors.length]}`}
                />
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}
