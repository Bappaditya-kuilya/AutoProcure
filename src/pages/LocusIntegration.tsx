import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Wallet, Key, Copy, Check, RefreshCw,
  AlertCircle, Shield, Zap, CreditCard, Building2
} from 'lucide-react'
import { useStore } from '@/hooks/useStore'

export default function LocusIntegration() {
  const { locusConfig, locusWallet, setLocusConfig, setLocusWallet } = useStore()
  const [apiKey, setApiKey] = useState('')
  const [isConnecting, setIsConnecting] = useState(false)
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState<'wallet' | 'checkout' | 'deploy'>('wallet')

  const handleConnect = async () => {
    if (!apiKey.trim()) return
    setIsConnecting(true)

    await new Promise(r => setTimeout(r, 1500))

    setLocusConfig({
      apiKey,
      apiBase: 'https://beta-api.paywithlocus.com/api',
      walletAddress: '0x' + Math.random().toString(16).substr(2, 40),
    })

    setLocusWallet({
      address: '0x' + Math.random().toString(16).substr(2, 40),
      balance: 10.00,
      allowance: 10.00,
      maxTxnSize: 5.00,
      chain: 'base',
    })

    setIsConnecting(false)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Locus Integration</h1>
        <p className="text-void-400">Connect your Locus wallet for autonomous payments</p>
      </div>

      {!locusConfig ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-8 max-w-xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-locus-600 rounded-xl flex items-center justify-center">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Connect Locus Wallet</h2>
              <p className="text-sm text-void-400">Beta environment | Base chain</p>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-void-400 mb-2">
                Locus API Key
              </label>
              <div className="relative">
                <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-void-500" />
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="claw_dev_..."
                  className="input-field pl-10 font-mono"
                />
              </div>
              <p className="text-xs text-void-500 mt-2">
                Get your API key from{' '}
                <a
                  href="https://beta.paywithlocus.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-locus-400 hover:underline"
                >
                  beta.paywithlocus.com
                </a>
                {' '}with code <span className="text-gold-400 font-mono">PAYGENTIC</span>
              </p>
            </div>
          </div>

          <button
            onClick={handleConnect}
            disabled={!apiKey.trim() || isConnecting}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            {isConnecting ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" />
                Connect Wallet
              </>
            )}
          </button>

          <div className="mt-6 p-4 bg-void-900/50 rounded-xl">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
              <div className="text-sm text-void-400">
                <p className="font-medium text-void-300 mb-1">Hackathon Quick Setup</p>
                <p>1. Sign up at beta.paywithlocus.com with code PAYGENTIC</p>
                <p>2. Create a wallet and generate an API key</p>
                <p>3. Request $10 in free credits for the hackathon</p>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="glass-panel p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-locus-600 rounded-xl flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="font-bold">Wallet Connected</h2>
                  <p className="text-sm text-void-400">Base | Non-custodial | Smart Wallet</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setLocusConfig(null)
                  setLocusWallet(null)
                }}
                className="text-sm text-red-400 hover:text-red-300"
              >
                Disconnect
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-void-900/50 rounded-xl p-4">
                <p className="text-xs text-void-500 mb-1">Balance</p>
                <p className="text-xl font-bold font-mono text-locus-400">
                  {locusWallet?.balance.toFixed(2)} USDC
                </p>
              </div>
              <div className="bg-void-900/50 rounded-xl p-4">
                <p className="text-xs text-void-500 mb-1">Allowance</p>
                <p className="text-xl font-bold font-mono">
                  {locusWallet?.allowance.toFixed(2)} USDC
                </p>
              </div>
              <div className="bg-void-900/50 rounded-xl p-4">
                <p className="text-xs text-void-500 mb-1">Max Txn</p>
                <p className="text-xl font-bold font-mono">
                  {locusWallet?.maxTxnSize.toFixed(2)} USDC
                </p>
              </div>
              <div className="bg-void-900/50 rounded-xl p-4">
                <p className="text-xs text-void-500 mb-1">Chain</p>
                <p className="text-xl font-bold font-mono text-locus-400">
                  {locusWallet?.chain}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 p-3 bg-void-900/50 rounded-xl">
              <span className="text-sm text-void-400">Address:</span>
              <code className="text-sm font-mono text-locus-300 flex-1 truncate">
                {locusWallet?.address}
              </code>
              <button
                onClick={() => copyToClipboard(locusWallet?.address || '')}
                className="p-1.5 hover:bg-void-800 rounded-lg transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-locus-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex gap-2">
            {[
              { id: 'wallet', label: 'Wallet', icon: Wallet },
              { id: 'checkout', label: 'Checkout', icon: CreditCard },
              { id: 'deploy', label: 'Build', icon: Building2 },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-locus-600 text-white'
                    : 'bg-void-800 text-void-400 hover:bg-void-700'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="glass-panel p-6">
            {activeTab === 'wallet' && (
              <div className="space-y-4">
                <h3 className="font-bold mb-4">Wallet Operations</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-void-900/50 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <CreditCard className="w-4 h-4 text-locus-400" />
                      <span className="font-medium">Send USDC</span>
                    </div>
                    <p className="text-sm text-void-400">Transfer USDC to any address on Base</p>
                  </div>
                  <div className="p-4 bg-void-900/50 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-4 h-4 text-locus-400" />
                      <span className="font-medium">Spending Controls</span>
                    </div>
                    <p className="text-sm text-void-400">Set allowances and approval thresholds</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'checkout' && (
              <div className="space-y-4">
                <h3 className="font-bold mb-4">Checkout Integration</h3>
                <div className="p-4 bg-void-900/50 rounded-xl">
                  <p className="text-sm text-void-400 mb-3">
                    AutoProcure uses Locus Checkout for vendor payments.
                    The checkout page is machine-readable by design - agents can pay programmatically.
                  </p>
                  <div className="bg-void-950 rounded-lg p-4 font-mono text-xs overflow-x-auto">
                    <p className="text-void-500">// Example: Agent pays checkout session</p>
                    <p className="text-locus-400">POST /api/checkout/agent/pay/:sessionId</p>
                    <p className="text-void-400">Authorization: Bearer {locusConfig?.apiKey?.slice(0, 15)}...</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'deploy' && (
              <div className="space-y-4">
                <h3 className="font-bold mb-4">Build with Locus</h3>
                <div className="p-4 bg-void-900/50 rounded-xl">
                  <p className="text-sm text-void-400 mb-3">
                    Deploy AutoProcure OS infrastructure via Locus PaaS.
                    One API call to spin up the full stack.
                  </p>
                  <div className="bg-void-950 rounded-lg p-4 font-mono text-xs overflow-x-auto">
                    <p className="text-void-500">// Deploy via Build with Locus</p>
                    <p className="text-locus-400">POST https://api.buildwithlocus.com/v1/projects/from-repo</p>
                    <p className="text-void-400">{'{' } "repoUrl": "github.com/you/autoprocure-os" {'}'}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="glass-panel p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-locus-400" />
              Policy Guardrails
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { label: 'Allowance', value: `$${locusWallet?.allowance} USDC`, desc: 'Max total spend' },
                { label: 'Max Transaction', value: `$${locusWallet?.maxTxnSize} USDC`, desc: 'Per-payment cap' },
                { label: 'Approval Threshold', value: '$5.00 USDC', desc: 'Requires manual approval' },
              ].map((g, i) => (
                <div key={i} className="p-4 bg-void-900/50 rounded-xl text-center">
                  <p className="text-xs text-void-500 mb-1">{g.label}</p>
                  <p className="text-lg font-bold font-mono">{g.value}</p>
                  <p className="text-xs text-void-500">{g.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
