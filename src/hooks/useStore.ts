import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ProcurementRequest, LocusConfig, LocusWallet, AgentState } from '@/types'

interface AppState {
  // Procurement
  requests: ProcurementRequest[]
  activeRequest: ProcurementRequest | null
  addRequest: (request: ProcurementRequest) => void
  updateRequest: (id: string, updates: Partial<ProcurementRequest>) => void
  setActiveRequest: (request: ProcurementRequest | null) => void

  // Locus
  locusConfig: LocusConfig | null
  locusWallet: LocusWallet | null
  setLocusConfig: (config: LocusConfig | null) => void
  setLocusWallet: (wallet: LocusWallet | null) => void

  // Agent
  agentState: AgentState
  setAgentState: (state: Partial<AgentState>) => void

  // UI
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      requests: [],
      activeRequest: null,
      addRequest: (request) => set((state) => ({ 
        requests: [request, ...state.requests] 
      })),
      updateRequest: (id, updates) => set((state) => ({
        requests: state.requests.map((r) => 
          r.id === id ? { ...r, ...updates } : r
        ),
        activeRequest: state.activeRequest?.id === id 
          ? { ...state.activeRequest, ...updates } 
          : state.activeRequest,
      })),
      setActiveRequest: (request) => set({ activeRequest: request }),

      locusConfig: null,
      locusWallet: null,
      setLocusConfig: (config) => set({ locusConfig: config }),
      setLocusWallet: (wallet) => set({ locusWallet: wallet }),

      agentState: {
        isProcessing: false,
        currentStep: 0,
        steps: [],
        message: '',
      },
      setAgentState: (state) => set((s) => ({ 
        agentState: { ...s.agentState, ...state } 
      })),

      sidebarOpen: false,
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
    }),
    {
      name: 'autoprocure-storage',
      partialize: (state) => ({ 
        requests: state.requests,
        locusConfig: state.locusConfig,
        locusWallet: state.locusWallet,
      }),
    }
  )
)
