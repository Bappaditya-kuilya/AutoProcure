# AutoProcure OS

> **Autonomous procurement and payment agent for indie builders and small teams using Locus-powered purchasing workflows.**

[![Locus Paygentic Hackathon](https://img.shields.io/badge/Locus-Paygentic%20Week%204-locus-green)](https://paygentic-week4.devfolio.co/)
[![LocusFounder](https://img.shields.io/badge/Track-LocusFounder-gold)](https://docs.paywithlocus.com/hackathon.md)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Live Demo: https://auto-procure-omega.vercel.app/

## One-Line Pitch

**AutoProcure OS** is an autonomous procurement agent that converts purchase intent into vendor discovery, policy enforcement, Locus-powered payments, and auditable execution.

## Hackathon Track

**Week 4 - LocusFounder**: Agents that don't assist businesses - they *are* the business.

AutoProcure OS is a **revenue-generating autonomous business** that:
- Receives procurement intent from users
- Researches and ranks vendors autonomously
- Enforces budget policies and risk checks
- Drafts and executes payments via **Locus USDC**
- Maintains a complete **immutable audit trail**
- Charges a small fee per procurement (revenue model)

## The Autonomous Pipeline

```text
User Request
    |
Vendor Research (AI-powered discovery)
    |
Ranking Engine (price x trust x features)
    |
Risk + Policy Check (budget, compliance)
    |
Locus Payment Draft (USDC on Base)
    |
Approval Layer (human or auto-policy)
    |
Audit + Receipt Replay (immutable log)
```

## Quick Start

### Prerequisites
- Node.js 18+
- A Locus Beta account (code: `PAYGENTIC`)

### 1. Clone & Install
```bash
git clone https://github.com/Bappaditya-kuilya/autoprocure-os.git
cd autoprocure-os
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```

Add your Locus API key:
```env
LOCUS_API_KEY=claw_dev_your_key_here
LOCUS_API_BASE=https://beta-api.paywithlocus.com/api
```

Get your Locus API key from [beta.paywithlocus.com](https://beta.paywithlocus.com) with code **PAYGENTIC**.

### 3. Run Development Server
```bash
# Terminal 1: Backend
npm run server

# Terminal 2: Frontend
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Connect Locus Wallet
Navigate to `/locus` and enter your API key to connect your Locus smart wallet.

## Locus Integration

AutoProcure OS uses the following Locus capabilities:

| Capability | Usage |
|-----------|-------|
| **Agent Wallets** | Non-custodial smart wallet on Base for fund storage |
| **USDC Transfers** | Send payments to vendors via Locus |
| **Checkout SDK** | Machine-readable checkout for agent payments |
| **Spending Controls** | Allowances, per-tx limits, approval thresholds |
| **Wrapped APIs** | Pay-per-use for vendor research (OpenAI, Exa, etc.) |
| **Auditability** | Full transaction history with agent intent logging |

### Locus API Endpoints Used

```text
POST /api/register                -> Agent self-registration
GET  /api/status                  -> Wallet deployment check
GET  /api/pay/balance             -> Check USDC balance
POST /api/pay/send                -> Execute USDC transfer
POST /api/checkout/agent/pay/:id  -> Pay checkout session
POST /api/gift-code-requests      -> Request hackathon credits
```

## Project Structure

```text
autoprocure-os/
|-- src/
|   |-- components/          # UI components (Layout, Header, Sidebar)
|   |-- pages/               # Route pages (Home, Dashboard, Flow, Audit, Locus)
|   |-- hooks/               # Zustand store
|   |-- types/               # TypeScript types
|   `-- styles/              # Global CSS with Tailwind
|-- server/
|   |-- routes/
|   |   |-- locus.ts         # Locus API proxy routes
|   |   `-- procurement.ts   # Procurement business logic
|   `-- index.ts             # Express server
|-- docs/                    # Additional documentation
|-- public/                  # Static assets
|-- index.html
|-- package.json
|-- vite.config.ts
|-- tailwind.config.js
`-- .env.example
```

## Features

### For Users
- **Intent-driven**: Just say what you need - "Build AI startup stack under $120"
- **Vendor Intelligence**: AI-powered ranking by price, trust, speed, features
- **Policy Enforcement**: Budget controls, risk scoring, approval workflows
- **One-Click Approval**: Review and approve payment drafts
- **Audit Replay**: Complete history of every decision

### For Agents
- **Autonomous Research**: Discover and compare vendors without human input
- **Smart Ranking**: Multi-factor scoring algorithm
- **Policy Guardrails**: Automatic compliance checking
- **Locus Payments**: Gasless USDC transactions on Base
- **Immutable Logging**: Every action recorded with tx hashes

## Demo Scenario

1. User types: *"Build AI startup stack under $120"*
2. Agent discovers: Claude API ($20), Vercel Pro ($20), Resend ($0), Supabase ($0)
3. Agent ranks by: trust score x price efficiency x feature match
4. Agent checks: Budget $120 >= Total $40, Risk score 97/100
5. Agent drafts: Locus payment for $40 USDC
6. User approves: One-click confirmation
7. Agent executes: Payment via Locus on Base
8. Audit trail: Full log with BaseScan tx hash

## Judging Criteria Alignment

| Dimension | Points | How AutoProcure OS Delivers |
|-----------|--------|----------------------------|
| **Technical Excellence** | 30 | Full Locus API integration, non-custodial architecture, gasless Base transactions, proper error handling |
| **Innovation & Creativity** | 25 | First autonomous procurement layer (not chatbot, not dashboard), intent-to-execution pipeline |
| **Business Impact** | 25 | Clear revenue model (fee per procurement), scalable to agencies/teams, solves real pain point |
| **User Experience** | 20 | Butter-smooth animations, real-time agent status, visual workflow pipeline, mobile-responsive |

## Security & Compliance

- **Non-custodial**: Funds never leave user's Locus smart wallet
- **Spending Controls**: Configurable allowances and per-transaction limits
- **Approval Thresholds**: Payments above limit require explicit approval
- **Audit Trail**: Immutable log of all agent decisions and transactions
- **No Private Keys Stored**: Only Locus API key and your private Devfolio MCP key via environment variables

## Devfolio MCP Integration

This project supports Devfolio MCP submission flows. Keep your MCP API key private and provide it through environment variables or your local MCP client config only.

Use the private MCP config in your local client only. Do not store the API key in the repo.

## License

MIT License - see [LICENSE](LICENSE) for details.

## Acknowledgments

- **Locus** - Payment infrastructure for AI agents
- **Devfolio** - Hackathon platform and MCP tooling
- **Base** - Low-cost, fast settlement chain
- **USDC** - Stable, programmable money

---

> *Built for the Locus Paygentic Hackathon Series - Week 4: LocusFounder*
>
> *May 2026*
