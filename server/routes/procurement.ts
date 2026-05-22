import { Router } from 'express'
import { v4 as uuidv4 } from 'uuid'

const router = Router()

// In-memory store (replace with DB in production)
const procurements: any[] = []

// Create procurement request
router.post('/request', async (req, res) => {
  try {
    const { query, budget, category } = req.body

    const request = {
      id: uuidv4(),
      query,
      budget,
      category,
      status: 'pending',
      createdAt: new Date().toISOString(),
      vendors: [],
      riskScore: 0,
      policyCompliant: true,
      auditLog: [{
        id: uuidv4(),
        timestamp: new Date().toISOString(),
        action: 'INTENT_CREATED',
        actor: 'User',
        details: query,
      }],
    }

    procurements.push(request)
    res.json({ success: true, data: request })
  } catch (error) {
    res.status(500).json({ error: 'Failed to create request' })
  }
})

// Get all requests
router.get('/requests', (req, res) => {
  res.json({ success: true, data: procurements })
})

// Get request by ID
router.get('/requests/:id', (req, res) => {
  const request = procurements.find(p => p.id === req.params.id)
  if (!request) {
    return res.status(404).json({ error: 'Request not found' })
  }
  res.json({ success: true, data: request })
})

// Update request
router.patch('/requests/:id', (req, res) => {
  const index = procurements.findIndex(p => p.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'Request not found' })
  }

  procurements[index] = { ...procurements[index], ...req.body }
  res.json({ success: true, data: procurements[index] })
})

// Execute payment via Locus
router.post('/requests/:id/execute', async (req, res) => {
  try {
    const request = procurements.find(p => p.id === req.params.id)
    if (!request) {
      return res.status(404).json({ error: 'Request not found' })
    }

    const apiKey = req.headers.authorization?.replace('Bearer ', '')

    // In production, this would call Locus checkout/pay endpoint
    // For demo, simulate success
    const txHash = '0x' + Math.random().toString(16).substr(2, 40)

    request.status = 'complete'
    request.locusPaymentDraft = {
      ...request.locusPaymentDraft,
      status: 'executed',
      transactionHash: txHash,
    }
    request.auditLog.push({
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      action: 'PAYMENT_EXECUTED',
      actor: 'Locus',
      details: `Transaction: ${txHash}`,
      txHash,
    })

    res.json({ 
      success: true, 
      data: request,
      transaction: { hash: txHash, chain: 'base' }
    })
  } catch (error) {
    res.status(500).json({ error: 'Payment execution failed' })
  }
})

export default router
