import { useState, useEffect, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sparkles, BarChart3,
  Lock, FileCheck, ArrowRight, Check, X, Loader2,
  Wallet, Bot, AlertTriangle
} from 'lucide-react'
import { useStore } from '@/hooks/useStore'
import type { ProcurementRequest, Vendor, WorkflowStep } from '@/types'

const mockVendors: Vendor[] = [
  {
    id: 'v1',
    name: 'Claude API (Anthropic)',
    category: 'ai-stack',
    price: 20,
    rating: 4.9,
    trustScore: 98,
    deliveryDays: 0,
    features: ['GPT-4 class reasoning', '200K context', 'Vision support'],
    url: 'https://anthropic.com/claude',
  },
  {
    id: 'v2',
    name: 'OpenAI API',
    category: 'ai-stack',
    price: 25,
    rating: 4.8,
    trustScore: 97,
    deliveryDays: 0,
    features: ['GPT-4o', 'DALL-E 3', 'Whisper'],
    url: 'https://openai.com/api',
  },
  {
    id: 'v3',
    name: 'Vercel Pro',
    category: 'hosting',
    price: 20,
    rating: 4.7,
    trustScore: 95,
    deliveryDays: 0,
    features: ['Edge functions', 'Analytics', 'Preview deploys'],
    url: 'https://vercel.com',
  },
  {
    id: 'v4',
    name: 'Railway',
    category: 'hosting',
    price: 5,
    rating: 4.6,
    trustScore: 92,
    deliveryDays: 0,
    features: ['Auto-deploy', 'Databases', 'Environment vars'],
    url: 'https://railway.app',
  },
  {
    id: 'v5',
    name: 'Resend Email',
    category: 'saas-tools',
    price: 0,
    rating: 4.8,
    trustScore: 96,
    deliveryDays: 0,
    features: ['3K emails/mo free', 'React email', 'Webhooks'],
    url: 'https://resend.com',
  },
  {
    id: 'v6',
    name: 'Supabase',
    category: 'infrastructure',
    price: 0,
    rating: 4.7,
    trustScore: 94,
    deliveryDays: 0,
    features: ['Postgres', 'Auth', 'Realtime', 'Storage'],
    url: 'https://supabase.com',
  },
]

const workflowSteps: WorkflowStep[] = [
  { id: 'intent', name: 'Intent', description: 'Parsing user request', status: 'pending', icon: 'search' },
  { id: 'research', name: 'Research', description: 'Discovering vendors', status: 'pending', icon: 'sparkles' },
  { id: 'rank', name: 'Rank', description: 'Comparing & scoring', status: 'pending', icon: 'chart' },
  { id: 'check', name: 'Check', description: 'Risk + policy check', status: 'pending', icon: 'shield' },
  { id: 'draft', name: 'Draft', description: 'Locus payment draft', status: 'pending', icon: 'credit' },
  { id: 'approve', name: 'Approve', description: 'Approval layer', status: 'pending', icon: 'lock' },
  { id: 'audit', name: 'Audit', description: 'Receipt + trail', status: 'pending', icon: 'file' },
]

export default function ProcurementFlow() {
  const location = useLocation()
  const navigate = useNavigate()
  const { addRequest, setAgentState } = useStore()

  const initialQuery = (location.state as { query?: string })?.query || ''
  const [query, setQuery] = useState(initialQuery)
  const [currentStep, setCurrentStep] = useState(0)
  const [request, setRequest] = useState<ProcurementRequest | null>(null)
  const [vendors, setVendors] = useState<Vendor[]>([])
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [budget, setBudget] = useState(120)
  const [approvalPending, setApprovalPending] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [log, setLog] = useState<string[]>([])

  const addLog = useCallback((msg: string) => {
    setLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`])
  }, [])

  const runWorkflow = useCallback(async () => {
    if (!query.trim()) return

    setIsProcessing(true)
    setCurrentStep(0)
    setCompleted(false)
    setLog([])

    // Step 1: Intent
    addLog('Parsing procurement intent...')
    setAgentState({
      isProcessing: true,
      currentStep: 0,
      steps: workflowSteps.map((s, i) => ({ ...s, status: i === 0 ? 'active' : 'pending' })),
      message: 'Parsing intent: ' + query,
    })

    await delay(1500)
    setCurrentStep(1)

    // Step 2: Research
    addLog('Researching vendors in market...')
    setAgentState({
      isProcessing: true,
      currentStep: 1,
      steps: workflowSteps.map((s, i) => ({ 
        ...s, 
        status: i < 1 ? 'complete' : i === 1 ? 'active' : 'pending' 
      })),
      message: 'Discovering 6 vendors...',
    })

    const foundVendors = mockVendors.filter(v => 
      query.toLowerCase().includes('ai') ? v.category === 'ai-stack' || v.category === 'hosting' || v.category === 'saas-tools' :
      query.toLowerCase().includes('host') ? v.category === 'hosting' :
      true
    )
    setVendors(foundVendors)

    await delay(2000)
    setCurrentStep(2)

    // Step 3: Rank
    addLog('Ranking vendors by price, trust, and features...')
    setAgentState({
      isProcessing: true,
      currentStep: 2,
      steps: workflowSteps.map((s, i) => ({ 
        ...s, 
        status: i < 2 ? 'complete' : i === 2 ? 'active' : 'pending' 
      })),
      message: 'Scoring vendors...',
    })

    const ranked = [...foundVendors].sort((a, b) => {
      const scoreA = (b.trustScore * 0.4) + ((100 - a.price) * 0.3) + (a.rating * 10 * 0.3)
      const scoreB = (a.trustScore * 0.4) + ((100 - b.price) * 0.3) + (b.rating * 10 * 0.3)
      return scoreB - scoreA
    })
    setVendors(ranked)

    await delay(1500)
    setCurrentStep(3)

    // Step 4: Risk + Policy Check
    addLog('Running risk analysis and policy compliance...')
    setAgentState({
      isProcessing: true,
      currentStep: 3,
      steps: workflowSteps.map((s, i) => ({ 
        ...s, 
        status: i < 3 ? 'complete' : i === 3 ? 'active' : 'pending' 
      })),
      message: 'Policy check: Budget $' + budget,
    })

    const totalCost = ranked.slice(0, 3).reduce((sum, v) => sum + v.price, 0)
    const policyCompliant = totalCost <= budget
    const riskScore = ranked[0]?.trustScore || 0

    await delay(1500)
    addLog(policyCompliant ? 'Within budget' : 'Over budget - flagging for review')
    addLog(`Risk score: ${riskScore}/100`)

    setCurrentStep(4)

    // Step 5: Locus Payment Draft
    addLog('Preparing Locus payment draft...')
    setAgentState({
      isProcessing: true,
      currentStep: 4,
      steps: workflowSteps.map((s, i) => ({ 
        ...s, 
        status: i < 4 ? 'complete' : i === 4 ? 'active' : 'pending' 
      })),
      message: 'Drafting payment via Locus...',
    })

    const draftRequest: ProcurementRequest = {
      id: 'req_' + Date.now(),
      query,
      budget,
      category: 'ai-stack',
      status: 'drafting',
      createdAt: new Date().toISOString(),
      vendors: ranked,
      selectedVendor: ranked[0],
      riskScore,
      policyCompliant,
      locusPaymentDraft: {
        sessionId: 'locus_' + Math.random().toString(36).substr(2, 9),
        amount: totalCost,
        recipient: ranked[0]?.name || 'Vendor',
        justification: `Procurement: ${query}`,
        status: 'draft',
      },
      auditLog: [
        { id: 'a1', timestamp: new Date().toISOString(), action: 'INTENT_PARSED', actor: 'Agent', details: query },
        { id: 'a2', timestamp: new Date().toISOString(), action: 'VENDOR_RESEARCH', actor: 'Agent', details: `Found ${ranked.length} vendors` },
        { id: 'a3', timestamp: new Date().toISOString(), action: 'VENDOR_RANKED', actor: 'Agent', details: `Top: ${ranked[0]?.name}` },
        { id: 'a4', timestamp: new Date().toISOString(), action: 'POLICY_CHECK', actor: 'Agent', details: `Compliant: ${policyCompliant}, Risk: ${riskScore}` },
        { id: 'a5', timestamp: new Date().toISOString(), action: 'PAYMENT_DRAFT', actor: 'Agent', details: `Amount: $${totalCost}` },
      ],
    }

    setRequest(draftRequest)
    setSelectedVendor(ranked[0])

    await delay(1500)
    setCurrentStep(5)

    // Step 6: Approval
    addLog('Awaiting approval...')
    setAgentState({
      isProcessing: true,
      currentStep: 5,
      steps: workflowSteps.map((s, i) => ({ 
        ...s, 
        status: i < 5 ? 'complete' : i === 5 ? 'active' : 'pending' 
      })),
      message: 'Approval required',
    })

    setApprovalPending(true)
    setIsProcessing(false)
  }, [query, budget, addLog, setAgentState])

  const handleApprove = () => {
    if (!request) return
    setApprovalPending(false)
    setIsProcessing(true)
    setCurrentStep(6)

    addLog('Approved by user. Executing payment...')
    setAgentState({
      isProcessing: true,
      currentStep: 6,
      steps: workflowSteps.map((s, i) => ({ 
        ...s, 
        status: i < 6 ? 'complete' : 'active' 
      })),
      message: 'Executing via Locus...',
    })

    setTimeout(() => {
      const updatedRequest = {
        ...request,
        status: 'complete' as const,
        locusPaymentDraft: {
          ...request.locusPaymentDraft!,
          status: 'executed' as const,
          transactionHash: '0x' + Math.random().toString(16).substr(2, 40),
        },
        auditLog: [
          ...request.auditLog,
          { id: 'a6', timestamp: new Date().toISOString(), action: 'APPROVED', actor: 'User', details: 'Manual approval granted' },
          { id: 'a7', timestamp: new Date().toISOString(), action: 'PAYMENT_EXECUTED', actor: 'Locus', details: `Tx: 0x${Math.random().toString(16).substr(2, 8)}...`, txHash: request.locusPaymentDraft?.sessionId },
          { id: 'a8', timestamp: new Date().toISOString(), action: 'AUDIT_COMPLETE', actor: 'Agent', details: 'Full trail logged' },
        ],
      }

      setRequest(updatedRequest)
      addRequest(updatedRequest)
      setCompleted(true)
      setIsProcessing(false)

      setAgentState({
        isProcessing: false,
        currentStep: 7,
        steps: workflowSteps.map(s => ({ ...s, status: 'complete' as const })),
        message: 'Procurement complete!',
      })

      addLog('Procurement complete. Receipt saved to audit trail.')
    }, 2000)
  }

  const handleReject = () => {
    setApprovalPending(false)
    setIsProcessing(false)
    addLog('Rejected by user. Procurement halted.')
    setAgentState({
      isProcessing: false,
      currentStep: 5,
      steps: workflowSteps.map((s, i) => ({ 
        ...s, 
        status: i < 5 ? 'complete' : i === 5 ? 'error' : 'pending' 
      })),
      message: 'Rejected by user',
    })
  }

  useEffect(() => {
    if (initialQuery && !request) {
      runWorkflow()
    }
  }, [initialQuery])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Procurement Flow</h1>
        <p className="text-void-400">Watch the agent execute the full pipeline</p>
      </div>

      {/* Input Section */}
      {!isProcessing && !completed && !approvalPending && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-6"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-void-400 mb-2">
                What do you need?
              </label>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Build AI startup stack under $120"
                className="input-field"
              />
            </div>
            <div className="w-full md:w-48">
              <label className="block text-sm font-medium text-void-400 mb-2">
                Budget (USD)
              </label>
              <input
                type="number"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="input-field"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={runWorkflow}
                disabled={!query.trim()}
                className="btn-primary flex items-center gap-2 h-[46px]"
              >
                <Sparkles className="w-4 h-4" />
                Start Agent
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Workflow Progress */}
      {(isProcessing || approvalPending || completed) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <Bot className="w-5 h-5 text-locus-400" />
            <h2 className="text-lg font-bold">Agent Pipeline</h2>
            {isProcessing && <Loader2 className="w-4 h-4 text-locus-400 animate-spin ml-auto" />}
            {completed && <Check className="w-4 h-4 text-locus-400 ml-auto" />}
          </div>

          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-px bg-void-800" />

            <div className="space-y-4">
              {workflowSteps.map((step, i) => {
                const isActive = i === currentStep
                const isComplete = i < currentStep || completed
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className={`relative flex items-start gap-4 p-3 rounded-xl transition-all ${
                      isActive ? 'bg-locus-950/30 border border-locus-800/30' :
                      isComplete ? 'opacity-60' : 'opacity-30'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center z-10 shrink-0 ${
                      isComplete ? 'bg-locus-600 text-white' :
                      isActive ? 'bg-locus-500/20 text-locus-400 border border-locus-500/30' :
                      'bg-void-800 text-void-600'
                    }`}>
                      {isComplete ? <Check className="w-5 h-5" /> :
                       isActive ? <Loader2 className="w-5 h-5 animate-spin" /> :
                       <span className="text-sm">{i + 1}</span>}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium">{step.name}</h3>
                        {isActive && (
                          <span className="text-xs px-2 py-0.5 bg-locus-500/20 text-locus-400 rounded-full">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-void-500">{step.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>
      )}

      {/* Terminal Log */}
      {(isProcessing || log.length > 0) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-panel p-4 font-mono text-sm"
        >
          <div className="flex items-center gap-2 mb-3 text-void-500">
            <Terminal className="w-4 h-4" />
            <span className="text-xs uppercase tracking-wider">Agent Log</span>
          </div>
          <div className="space-y-1 max-h-48 overflow-auto">
            <AnimatePresence>
              {log.map((entry, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-void-400"
                >
                  {entry}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      )}

      {/* Vendor Results */}
      {vendors.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h2 className="text-xl font-bold flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-locus-400" />
            Vendor Rankings
          </h2>

          <div className="grid gap-4">
            {vendors.map((vendor, i) => (
              <motion.div
                key={vendor.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setSelectedVendor(vendor)}
                className={`glass-panel p-5 cursor-pointer transition-all ${
                  selectedVendor?.id === vendor.id 
                    ? 'border-locus-500/50 shadow-lg shadow-locus-500/10' 
                    : 'hover:border-void-700'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold ${
                      i === 0 ? 'bg-locus-600 text-white' :
                      i === 1 ? 'bg-locus-700 text-white' :
                      i === 2 ? 'bg-locus-800 text-white' :
                      'bg-void-800 text-void-500'
                    }`}>
                      #{i + 1}
                    </div>

                    <div>
                      <h3 className="font-bold">{vendor.name}</h3>
                      <div className="flex items-center gap-3 mt-1 text-sm text-void-400">
                        <span className="flex items-center gap-1">
                          <Star rating={vendor.rating} />
                          {vendor.rating}
                        </span>
                        <span>Trust: {vendor.trustScore}%</span>
                        <span className="font-mono text-locus-400">${vendor.price}/mo</span>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {vendor.features.map(f => (
                          <span key={f} className="text-xs px-2 py-1 bg-void-800 rounded-lg text-void-400">
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-lg font-bold font-mono text-locus-400">
                      ${vendor.price}
                    </div>
                    <div className="text-xs text-void-500">per month</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Approval Layer */}
      <AnimatePresence>
        {approvalPending && request && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass-panel p-6 border-locus-500/30"
          >
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-6 h-6 text-gold-400" />
              <h2 className="text-xl font-bold">Approval Required</h2>
            </div>

            <div className="bg-void-900/50 rounded-xl p-4 mb-6 space-y-3">
              <div className="flex justify-between">
                <span className="text-void-400">Request</span>
                <span className="font-medium">{request.query}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-void-400">Selected Vendor</span>
                <span className="font-medium">{request.selectedVendor?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-void-400">Amount</span>
                <span className="font-mono text-locus-400">${request.locusPaymentDraft?.amount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-void-400">Risk Score</span>
                <span className={`font-medium ${request.riskScore > 90 ? 'text-locus-400' : 'text-gold-400'}`}>
                  {request.riskScore}/100
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-void-400">Policy</span>
                <span className={`font-medium ${request.policyCompliant ? 'text-locus-400' : 'text-red-400'}`}>
                  {request.policyCompliant ? 'Compliant' : 'Over Budget'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-void-400">Payment Method</span>
                <span className="flex items-center gap-1 text-locus-400">
                  <Wallet className="w-4 h-4" />
                  Locus USDC
                </span>
              </div>
            </div>

            {!request.policyCompliant && (
              <div className="flex items-center gap-2 p-3 bg-red-950/30 border border-red-800/50 rounded-xl mb-4 text-sm text-red-400">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                This request exceeds the budget. Manual approval is required.
              </div>
            )}

            <div className="flex gap-3">
              <button onClick={handleApprove} className="btn-primary flex-1 flex items-center justify-center gap-2">
                <Check className="w-4 h-4" />
                Approve & Pay
              </button>
              <button onClick={handleReject} className="btn-secondary flex items-center justify-center gap-2">
                <X className="w-4 h-4" />
                Reject
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completion */}
      <AnimatePresence>
        {completed && request && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-6 border-locus-500/30"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-locus-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-locus-600/30">
                <FileCheck className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Procurement Complete!</h2>
              <p className="text-void-400">Payment executed via Locus. Receipt saved.</p>
            </div>

            <div className="bg-void-900/50 rounded-xl p-4 space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-void-400">Transaction Hash</span>
                <span className="font-mono text-sm text-locus-400">
                  {request.locusPaymentDraft?.transactionHash?.slice(0, 20)}...
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-void-400">Amount Paid</span>
                <span className="font-mono text-locus-400">${request.locusPaymentDraft?.amount} USDC</span>
              </div>
              <div className="flex justify-between">
                <span className="text-void-400">Vendor</span>
                <span className="font-medium">{request.selectedVendor?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-void-400">Chain</span>
                <span className="text-locus-400">Base</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => navigate('/audit')}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                <FileCheck className="w-4 h-4" />
                View Audit Trail
              </button>
              <button 
                onClick={() => {
                  setCompleted(false)
                  setRequest(null)
                  setVendors([])
                  setSelectedVendor(null)
                  setCurrentStep(0)
                  setLog([])
                  setQuery('')
                  setApprovalPending(false)
                }}
                className="btn-secondary flex items-center justify-center gap-2"
              >
                <ArrowRight className="w-4 h-4" />
                New Request
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Star({ rating }: { rating: number }) {
  return (
    <span className="text-gold-400">
      {'*'.repeat(Math.floor(rating))}
      {rating % 1 >= 0.5 && '+'}
    </span>
  )
}

function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function Terminal({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  )
}
