import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, Zap, Wallet, Bell } from 'lucide-react'
import { useStore } from '@/hooks/useStore'

export default function Header({ onMenuClick }: { onMenuClick: () => void }) {
  const { locusWallet } = useStore()
  const [notifications] = useState(2)

  return (
    <header className="sticky top-0 z-30 bg-void-950/80 backdrop-blur-xl border-b border-void-800/50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="p-2 hover:bg-void-800 rounded-xl transition-colors lg:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-locus-600 rounded-xl flex items-center justify-center shadow-lg shadow-locus-600/20">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold tracking-tight">
                Auto<span className="text-locus-400">Procure</span>
              </h1>
              <p className="text-xs text-void-500 -mt-0.5">OS</p>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {locusWallet && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-void-900 rounded-xl border border-void-800"
            >
              <Wallet className="w-4 h-4 text-locus-400" />
              <span className="text-sm font-mono text-locus-300">
                {locusWallet.balance.toFixed(2)} USDC
              </span>
            </motion.div>
          )}

          <button className="relative p-2 hover:bg-void-800 rounded-xl transition-colors">
            <Bell className="w-5 h-5" />
            {notifications > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            )}
          </button>
        </div>
      </div>
    </header>
  )
}