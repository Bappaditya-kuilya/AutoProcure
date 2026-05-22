import { motion, AnimatePresence } from 'framer-motion'
import { Bot, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import { useStore } from '@/hooks/useStore'

export default function AgentStatusBar() {
  const { agentState } = useStore()

  if (!agentState.isProcessing && agentState.message === '') return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className="bg-void-900/90 border-b border-void-800/50 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-4">
          <div className="flex items-center gap-2">
            {agentState.isProcessing ? (
              <Loader2 className="w-4 h-4 text-locus-400 animate-spin" />
            ) : (
              <Bot className="w-4 h-4 text-locus-400" />
            )}
            <span className="text-sm font-medium text-locus-300">
              {agentState.isProcessing ? 'Agent Working' : 'Agent Ready'}
            </span>
          </div>

          <div className="flex-1 h-px bg-void-800" />

          <div className="flex items-center gap-2 text-sm text-void-400">
            {agentState.steps.map((step, i) => (
              <div key={step.id} className="flex items-center gap-2">
                {i > 0 && <span className="text-void-700">-&gt;</span>}
                <span className={`
                  ${step.status === 'complete' ? 'text-locus-400' : ''}
                  ${step.status === 'active' ? 'text-gold-400' : ''}
                  ${step.status === 'error' ? 'text-red-400' : ''}
                `}>
                  {step.name}
                </span>
                {step.status === 'complete' && <CheckCircle className="w-3 h-3 text-locus-400" />}
                {step.status === 'error' && <AlertCircle className="w-3 h-3 text-red-400" />}
              </div>
            ))}
          </div>

          {agentState.message && (
            <span className="text-sm text-void-500 font-mono truncate max-w-xs">
              {agentState.message}
            </span>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
