import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import {
  ArrowRight, Sparkles, Shield, Zap, GitBranch,
  CreditCard, FileCheck, Search, BarChart3, Lock,
  ChevronDown, Play, Terminal, Wallet, Bot
} from 'lucide-react'
import { useStore } from '@/hooks/useStore'

export default function Home() {
  const navigate = useNavigate()
  const { setAgentState } = useStore()
  const [demoInput, setDemoInput] = useState('')
  const [demoActive, setDemoActive] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef })

  const y = useTransform(scrollYProgress, [0, 1], [0, -200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9])

  const springY = useSpring(y, { stiffness: 100, damping: 30 })

  const workflowSteps = [
    { icon: Search, label: 'Intent', desc: 'User states what they need' },
    { icon: Sparkles, label: 'Research', desc: 'Agent discovers vendors' },
    { icon: BarChart3, label: 'Rank', desc: 'Compare & score options' },
    { icon: Shield, label: 'Check', desc: 'Risk + policy validation' },
    { icon: CreditCard, label: 'Draft', desc: 'Locus payment prepared' },
    { icon: Lock, label: 'Approve', desc: 'Human or policy approval' },
    { icon: FileCheck, label: 'Audit', desc: 'Receipt + trail logged' },
  ]

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!demoInput.trim()) return
    setDemoActive(true)
    setAgentState({
      isProcessing: true,
      currentStep: 0,
      steps: [
        { id: '1', name: 'Intent', description: 'Parsing request', status: 'complete', icon: 'search' },
        { id: '2', name: 'Research', description: 'Discovering vendors', status: 'active', icon: 'sparkles' },
        { id: '3', name: 'Rank', description: 'Comparing options', status: 'pending', icon: 'chart' },
        { id: '4', name: 'Check', description: 'Policy validation', status: 'pending', icon: 'shield' },
        { id: '5', name: 'Draft', description: 'Payment draft', status: 'pending', icon: 'credit' },
        { id: '6', name: 'Approve', description: 'Approval layer', status: 'pending', icon: 'lock' },
        { id: '7', name: 'Audit', description: 'Logging trail', status: 'pending', icon: 'file' },
      ],
      message: `Processing: "${demoInput}"`,
    })

    setTimeout(() => {
      navigate('/flow', { state: { query: demoInput } })
    }, 2500)
  }

  return (
    <div ref={containerRef} className="relative">
      <motion.section
        style={{ y: springY, opacity, scale }}
        className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 py-20 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

        <motion.div
          animate={{ y: [0, -30, 0], x: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 left-20 w-72 h-72 bg-locus-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, -15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-20 right-20 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl"
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-locus-950/50 border border-locus-800/50 rounded-full text-sm text-locus-400 mb-8"
          >
            <Bot className="w-4 h-4" />
            <span>Locus Paygentic Hackathon - Week 4</span>
            <span className="px-2 py-0.5 bg-locus-600 text-white text-xs rounded-full">LocusFounder</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tight mb-6"
          >
            <span className="text-white">Auto</span>
            <span className="text-gradient">Procure</span>
            <span className="text-void-500"> OS</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-void-400 mb-4 max-w-2xl mx-auto"
          >
            An autonomous procurement and payment agent for indie builders
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-void-500 mb-12 max-w-xl mx-auto"
          >
            Converts purchase intent into vendor discovery, policy enforcement,
            Locus-powered payments, and auditable execution.
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            onSubmit={handleDemoSubmit}
            className="max-w-2xl mx-auto mb-16"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-locus-500/20 rounded-2xl blur-xl" />
              <div className="relative flex items-center bg-void-900 border border-void-700 rounded-2xl p-2 focus-within:border-locus-500 focus-within:ring-2 focus-within:ring-locus-500/20 transition-all">
                <Terminal className="w-5 h-5 text-void-500 ml-3" />
                <input
                  type="text"
                  value={demoInput}
                  onChange={(e) => setDemoInput(e.target.value)}
                  placeholder='e.g. "Build AI startup stack under $120"'
                  className="flex-1 bg-transparent px-4 py-3 text-white placeholder-void-500 focus:outline-none"
                  disabled={demoActive}
                />
                <button
                  type="submit"
                  disabled={demoActive || !demoInput.trim()}
                  className="btn-primary flex items-center gap-2"
                >
                  {demoActive ? (
                    <>
                      <Sparkles className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Start Procurement
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="grid grid-cols-3 gap-8 max-w-lg mx-auto"
          >
            {[
              { value: '7', label: 'Workflow Steps', icon: GitBranch },
              { value: '$0', label: 'Setup Cost', icon: Wallet },
              { value: 'Unlimited', label: 'Audit Trail', icon: FileCheck },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="flex justify-center mb-2">
                  <stat.icon className="w-5 h-5 text-locus-400" />
                </div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-void-500">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-void-600" />
        </motion.div>
      </motion.section>

      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The <span className="text-gradient">Autonomous</span> Pipeline
            </h2>
            <p className="text-void-400 max-w-xl mx-auto">
              From intent to execution - every step handled by the agent,
              every decision logged for audit.
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-8 top-8 bottom-8 w-px bg-void-800 hidden md:block" />

            <div className="space-y-6">
              {workflowSteps.map((step, i) => (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative flex items-start gap-6 md:pl-0"
                >
                  <div className="hidden md:flex flex-col items-center">
                    <div className="w-16 h-16 bg-void-900 border border-void-700 rounded-2xl flex items-center justify-center z-10">
                      <step.icon className="w-6 h-6 text-locus-400" />
                    </div>
                  </div>

                  <div className="flex-1 glass-panel p-6 glow-border">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-mono text-locus-500">Step {i + 1}</span>
                      <h3 className="text-lg font-bold">{step.label}</h3>
                    </div>
                    <p className="text-void-400">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-void-900/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why <span className="text-locus-400">AutoProcure</span>?
            </h2>
            <p className="text-void-400">
              Not a dashboard. Not a chatbot. Autonomous purchasing infrastructure.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: 'Intent-Driven',
                desc: 'Just say what you need. The agent handles research, comparison, and decision-making.'
              },
              {
                icon: Shield,
                title: 'Policy Enforcement',
                desc: 'Built-in budget controls, vendor trust scoring, and approval thresholds.'
              },
              {
                icon: CreditCard,
                title: 'Locus Payments',
                desc: 'Native USDC payment drafting with spending controls and gasless transactions on Base.'
              },
              {
                icon: FileCheck,
                title: 'Audit Replay',
                desc: 'Every decision, every payment, every vendor choice - fully logged and replayable.'
              },
              {
                icon: BarChart3,
                title: 'Vendor Intelligence',
                desc: 'AI-powered vendor ranking with price, trust, speed, and feature scoring.'
              },
              {
                icon: Lock,
                title: 'Non-Custodial',
                desc: 'Your funds stay in your Locus smart wallet. Agent acts within policy guardrails.'
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-panel p-6 glow-border cursor-default"
              >
                <div className="w-12 h-12 bg-locus-950/50 border border-locus-800/50 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-locus-400" />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-void-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center glass-panel p-12 glow-border"
        >
          <h2 className="text-3xl font-bold mb-4">
            Ready to automate your procurement?
          </h2>
          <p className="text-void-400 mb-8">
            Join the Locus Paygentic Hackathon. Build with us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/flow')}
              className="btn-primary flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4" />
              Try Live Demo
            </button>
            <button
              onClick={() => navigate('/locus')}
              className="btn-secondary flex items-center justify-center gap-2"
            >
              <Wallet className="w-4 h-4" />
              Connect Locus
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
