import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FileText, Search, Filter, Download,
  Clock, AlertTriangle, Lock, CreditCard,
  Bot, User, ExternalLink
} from 'lucide-react'
import { useStore } from '@/hooks/useStore'

export default function AuditTrail() {
  const { requests } = useStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterAction, setFilterAction] = useState('all')

  const allEntries = requests.flatMap(req =>
    req.auditLog.map(entry => ({
      ...entry,
      requestId: req.id,
      requestQuery: req.query,
    }))
  ).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

  const filtered = allEntries.filter(entry => {
    const matchesSearch = entry.requestQuery.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.action.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterAction === 'all' || entry.action.includes(filterAction.toUpperCase())
    return matchesSearch && matchesFilter
  })

  const actionTypes = ['all', 'INTENT', 'VENDOR', 'POLICY', 'PAYMENT', 'APPROVE']

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Audit Trail</h1>
        <p className="text-void-400">Complete immutable record of all procurement decisions</p>
      </div>

      <div className="glass-panel p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-void-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by request or action..."
              className="input-field pl-10"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-void-500" />
            <select
              value={filterAction}
              onChange={(e) => setFilterAction(e.target.value)}
              className="input-field w-40"
            >
              {actionTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Actions' : type}
                </option>
              ))}
            </select>
          </div>

          <button className="btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Entries', value: allEntries.length, icon: FileText },
          { label: 'Payments', value: allEntries.filter(e => e.action.includes('PAYMENT')).length, icon: CreditCard },
          { label: 'Approvals', value: allEntries.filter(e => e.action.includes('APPROVE')).length, icon: Lock },
          { label: 'Agents', value: new Set(allEntries.map(e => e.actor)).size, icon: Bot },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-4 text-center"
          >
            <stat.icon className="w-5 h-5 text-locus-400 mx-auto mb-2" />
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-xs text-void-500">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="glass-panel p-6">
        <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
          <Clock className="w-5 h-5 text-locus-400" />
          Timeline
        </h2>

        {filtered.length === 0 ? (
          <div className="text-center py-12 text-void-500">
            <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No audit entries found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((entry, i) => (
              <motion.div
                key={`${entry.requestId}-${entry.id}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="flex items-start gap-4 p-4 bg-void-900/50 rounded-xl border border-void-800/30 hover:border-void-700 transition-colors"
              >
                <AuditIcon action={entry.action} />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{entry.action}</span>
                    <ActorBadge actor={entry.actor} />
                  </div>
                  <p className="text-sm text-void-400 mb-1">{entry.details}</p>
                  <p className="text-xs text-void-600">
                    {entry.requestQuery} | {new Date(entry.timestamp).toLocaleString()}
                  </p>
                  {entry.txHash && (
                    <a
                      href={`https://basescan.org/tx/${entry.txHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-locus-400 hover:text-locus-300 mt-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      View on BaseScan
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function AuditIcon({ action }: { action: string }) {
  if (action.includes('PAYMENT')) return <CreditCard className="w-5 h-5 text-locus-400 shrink-0 mt-0.5" />
  if (action.includes('APPROVE')) return <Lock className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
  if (action.includes('POLICY')) return <AlertTriangle className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
  if (action.includes('VENDOR')) return <Search className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
  if (action.includes('INTENT')) return <Bot className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
  return <FileText className="w-5 h-5 text-void-500 shrink-0 mt-0.5" />
}

function ActorBadge({ actor }: { actor: string }) {
  const isAgent = actor === 'Agent' || actor === 'Locus'
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full ${
      isAgent ? 'bg-locus-950/50 text-locus-400 border border-locus-800/50' : 'bg-gold-950/50 text-gold-400 border border-gold-800/50'
    }`}>
      {isAgent ? <Bot className="w-3 h-3 inline mr-1" /> : <User className="w-3 h-3 inline mr-1" />}
      {actor}
    </span>
  )
}
