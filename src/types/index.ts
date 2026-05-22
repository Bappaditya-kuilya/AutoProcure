export interface Vendor {
  id: string
  name: string
  category: string
  price: number
  rating: number
  trustScore: number
  deliveryDays: number
  features: string[]
  url: string
  locusCheckoutUrl?: string
}

export interface ProcurementRequest {
  id: string
  query: string
  budget: number
  category: string
  status: 'pending' | 'researching' | 'ranking' | 'checking' | 'drafting' | 'approving' | 'executing' | 'complete'
  createdAt: string
  vendors: Vendor[]
  selectedVendor?: Vendor
  riskScore: number
  policyCompliant: boolean
  locusPaymentDraft?: LocusPaymentDraft
  auditLog: AuditEntry[]
}

export interface LocusPaymentDraft {
  sessionId: string
  amount: number
  recipient: string
  justification: string
  status: 'draft' | 'pending_approval' | 'approved' | 'executed' | 'failed'
  transactionHash?: string
}

export interface AuditEntry {
  id: string
  timestamp: string
  action: string
  actor: string
  details: string
  txHash?: string
}

export interface AgentState {
  isProcessing: boolean
  currentStep: number
  steps: WorkflowStep[]
  message: string
}

export interface WorkflowStep {
  id: string
  name: string
  description: string
  status: 'pending' | 'active' | 'complete' | 'error'
  icon: string
  duration?: number
}

export interface LocusWallet {
  address: string
  balance: number
  allowance: number
  maxTxnSize: number
  chain: string
}

export interface LocusConfig {
  apiKey: string
  apiBase: string
  walletAddress: string
}

export type ProcurementCategory = 
  | 'ai-stack'
  | 'hosting'
  | 'saas-tools'
  | 'design'
  | 'marketing'
  | 'development'
  | 'infrastructure'
  | 'custom'

export const CATEGORY_LABELS: Record<ProcurementCategory, string> = {
  'ai-stack': 'AI Startup Stack',
  'hosting': 'Cloud Hosting',
  'saas-tools': 'SaaS Tools',
  'design': 'Design Resources',
  'marketing': 'Marketing Stack',
  'development': 'Dev Tools',
  'infrastructure': 'Infrastructure',
  'custom': 'Custom Request',
}