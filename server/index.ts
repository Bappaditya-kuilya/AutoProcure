import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import locusRoutes from './routes/locus'
import procurementRoutes from './routes/procurement'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'autoprocure-os', version: '1.0.0' })
})

// Routes
app.use('/api/locus', locusRoutes)
app.use('/api/procurement', procurementRoutes)

// Devfolio MCP proxy endpoint
app.post('/api/devfolio/mcp', async (req, res) => {
  const { action, data } = req.body

  try {
    // Forward to Devfolio MCP server
    const response = await fetch('https://mcp.devfolio.co/mcp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.DEVFOLIO_MCP_API_KEY}`,
      },
      body: JSON.stringify({ action, data }),
    })

    const result = await response.json()
    res.json(result)
  } catch (error) {
    res.status(500).json({ error: 'Devfolio MCP communication failed' })
  }
})

app.listen(PORT, () => {
  console.log(`🚀 AutoProcure OS server running on port ${PORT}`)
  console.log(`📡 Locus API Base: ${process.env.LOCUS_API_BASE || 'https://beta-api.paywithlocus.com/api'}`)
})
