# Devfolio Submission - AutoProcure OS

## Project Name
**AutoProcure OS**

## Tagline
Autonomous procurement and payment agent for indie builders using Locus-powered purchasing workflows.

## Description

AutoProcure OS introduces an AI procurement agent that handles the entire purchasing lifecycle:

1. **Intent** - User states what they need (e.g., "Build AI startup stack under $120")
2. **Research** - Agent discovers and compares vendors
3. **Rank** - Multi-factor scoring (price x trust x features)
4. **Check** - Risk analysis and policy compliance
5. **Draft** - Locus USDC payment prepared
6. **Approve** - Human or policy-based approval
7. **Audit** - Immutable receipt and decision trail

Unlike existing tools (spreadsheets, manual comparisons, disconnected payments), AutoProcure OS is an **autonomous purchasing infrastructure** - not a dashboard, not a chatbot.

## Track
**Week 4 - LocusFounder**

## Locus Integration

### APIs Used
- `POST /api/register` - Agent self-registration
- `GET /api/status` - Wallet deployment check
- `GET /api/pay/balance` - USDC balance query
- `POST /api/pay/send` - USDC transfer execution
- `POST /api/checkout/agent/pay/:sessionId` - Checkout payment
- `POST /api/gift-code-requests` - Hackathon credits

### Locus Features
- **Agent Wallets**: Non-custodial smart wallets on Base
- **USDC Transfers**: Gasless stablecoin payments
- **Checkout SDK**: Machine-readable payment pages
- **Spending Controls**: Allowances, per-tx limits, approval thresholds
- **Wrapped APIs**: Pay-per-use vendor research tools

## Demo Video
[Link to 3-minute screen recording]

## GitHub Repository
https://github.com/Bappaditya-kuilya/autoprocure-os

## Live Demo
[Link to deployed app]

## Team
- Bappaditya Kuilya (Solo)

## Tech Stack
- React 18 + TypeScript
- Tailwind CSS + Framer Motion
- Express.js backend
- Locus Beta API
- Zustand state management
- Base chain (USDC)

## Business Model
- **Freemium**: Free for first 5 procurements/month
- **Pro**: $9/month for unlimited + team features
- **Fee**: 1% per procurement execution (revenue to agent)

## Target Users
- Indie hackers
- Startup founders
- Student builders
- AI teams
- Micro SaaS operators
- Agencies

## What Makes It Different
Most projects: AI chatbot + payment

AutoProcure OS: **Intent -> Research -> Decision -> Budget Control -> Locus Payment -> Audit Replay**

That's autonomous purchasing infrastructure.
