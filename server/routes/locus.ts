import { Router } from 'express'

const router = Router()
const LOCUS_API_BASE = process.env.LOCUS_API_BASE || 'https://beta-api.paywithlocus.com/api'

// Agent self-registration
router.post('/register', async (req, res) => {
  try {
    const { name, email } = req.body

    const response = await fetch(`${LOCUS_API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email }),
    })

    const data = await response.json()
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: 'Registration failed', details: (error as Error).message })
  }
})

// Check wallet status
router.get('/status', async (req, res) => {
  try {
    const apiKey = req.headers.authorization?.replace('Bearer ', '')

    const response = await fetch(`${LOCUS_API_BASE}/status`, {
      headers: { 'Authorization': `Bearer ${apiKey}` },
    })

    const data = await response.json()
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: 'Status check failed' })
  }
})

// Get balance
router.get('/balance', async (req, res) => {
  try {
    const apiKey = req.headers.authorization?.replace('Bearer ', '')

    const response = await fetch(`${LOCUS_API_BASE}/pay/balance`, {
      headers: { 'Authorization': `Bearer ${apiKey}` },
    })

    const data = await response.json()
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: 'Balance check failed' })
  }
})

// Send USDC
router.post('/send', async (req, res) => {
  try {
    const apiKey = req.headers.authorization?.replace('Bearer ', '')
    const { to, amount, chain } = req.body

    const response = await fetch(`${LOCUS_API_BASE}/pay/send`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ to, amount, chain: chain || 'base' }),
    })

    const data = await response.json()
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: 'Transfer failed' })
  }
})

// Pay checkout session
router.post('/checkout/pay/:sessionId', async (req, res) => {
  try {
    const apiKey = req.headers.authorization?.replace('Bearer ', '')
    const { sessionId } = req.params

    const response = await fetch(`${LOCUS_API_BASE}/checkout/agent/pay/${sessionId}`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${apiKey}` },
    })

    const data = await response.json()
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: 'Checkout payment failed' })
  }
})

// Request credits
router.post('/credits', async (req, res) => {
  try {
    const { email, reason, githubUrl, requestedAmountUsdc } = req.body

    const response = await fetch(`${LOCUS_API_BASE}/gift-code-requests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, reason, githubUrl, requestedAmountUsdc }),
    })

    const data = await response.json()
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: 'Credit request failed' })
  }
})

// Get skill file
router.get('/skills', async (req, res) => {
  try {
    const response = await fetch(`${LOCUS_API_BASE}/skills/skill.md`)
    const text = await response.text()
    res.type('text/markdown').send(text)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch skill file' })
  }
})

export default router
