# AgentOS - Sports Agent Training Platform

AgentOS is a comprehensive training platform for sports agents built on Whop. It provides four core modules to help new agents build credibility and confidence before entering the professional market.

## 🏀 Core Features

### 1. **Contract Intelligence** (Learn Module)
- Upload or paste contract text for analysis
- Get plain-English breakdowns of complex legal language
- Identify key clauses, risk flags, and negotiation levers
- Education-first approach (not legal advice)

### 2. **Negotiation Simulator**
- Practice deal-making in realistic scenarios
- AI-powered counterparties for authentic negotiations
- Scenarios: Rookie deals, NIL/Transfer, Overseas (FIBA)
- Real-time coaching tips during negotiations

### 3. **Compliance Guardrails**
- Check actions against NCAA, FIBA, and league rules
- Get instant feedback: Allowed / Risky / Prohibited
- Receive safer alternatives for risky actions
- Comprehensive compliance area reference

### 4. **Agent Workspace**
- Manage clients and contracts
- Track reminders and tasks
- Maintain advice audit trail for accountability
- CRUD operations for all entities

## 🎨 Brand Colors

The AgentOS brand uses the following color palette:

- **Primary**: `#142154` (agent-navy)
- **Secondary**: `#0B4797` (agent-blue)
- **Accent**: `#E96E24` (agent-orange)
- **Highlight**: `#059EDA` (agent-cyan)
- **Warm Highlight**: `#F6B358` (agent-gold)
- **Background**: `#FFFFFF` / `#E4DEDA` (agent-mist)

## 📊 Market Opportunity

- **TAM**: 131,000 (Total Addressable Market)
- **SAM**: 33,000 (Serviceable Available Market)
- **SOM**: 3,300 (Serviceable Obtainable Market)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or npm
- Whop account and API credentials

### Installation

1. **Clone or navigate to the project directory**

```bash
cd agentos-whop
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:

```env
WHOP_API_KEY=your_whop_api_key_here
WHOP_RESOURCE_ID=your_resource_id_here
DATABASE_URL="file:./dev.db"
```

4. **Initialize the database**

```bash
npm run db:push
```

5. **Run the development server**

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
agentos-whop/
├── app/
│   ├── (modules)/
│   │   ├── learn/page.tsx          # Contract Intelligence
│   │   ├── sim/page.tsx            # Negotiation Simulator
│   │   ├── compliance/page.tsx     # Compliance Guardrails
│   │   └── workspace/page.tsx      # Agent Workspace
│   ├── api/
│   │   ├── me/route.ts             # Whop auth verification
│   │   ├── contracts/analyze/route.ts
│   │   ├── sim/run/route.ts
│   │   └── compliance/check/route.ts
│   ├── layout.tsx
│   ├── page.tsx                    # Dashboard
│   └── globals.css
├── components/
│   ├── AppShell.tsx
│   ├── Nav.tsx
│   ├── Card.tsx
│   └── Badge.tsx
├── lib/
│   ├── whop.ts                     # Whop SDK instance
│   ├── auth.ts                     # Auth helpers
│   └── db.ts                       # Prisma client
├── prisma/
│   └── schema.prisma               # Database schema
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🔐 Whop Integration

AgentOS uses Whop for authentication and access control:

1. **Authentication**: JWT tokens passed via `x-whop-user-token` header
2. **SDK**: `@whop/sdk` for user verification
3. **Dev Proxy**: `@whop-apps/dev-proxy` for local development

### Whop Setup

1. Create a Whop app in your Whop dashboard
2. Get your API key and resource ID
3. Configure the app as a Customer App or Dashboard App
4. Add the credentials to your `.env` file

## 🗄️ Database Schema

The app uses SQLite (via Prisma) with three main models:

- **User**: Whop user with clients and contracts
- **Client**: Athletes managed by the agent
- **Contract**: Contract documents and metadata

## 🎯 Development Roadmap

### MVP (Current)
- ✅ All 4 core modules built
- ✅ Whop authentication
- ✅ Brand-consistent UI
- ✅ Stub API endpoints

### Phase 2 (Next)
- [ ] Integrate real AI/LLM for contract analysis
- [ ] Advanced negotiation scenarios
- [ ] Real-time compliance rule updates
- [ ] Database persistence for workspace

### Phase 3 (Future)
- [ ] University pilot program integration
- [ ] Multi-user collaboration
- [ ] Advanced analytics dashboard
- [ ] Mobile app

## 🎓 University Pilot Program

AgentOS is launching with university partnerships to validate the platform with sports management programs. The education-first approach helps new agents build credibility before entering the professional market.

## 📜 Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push Prisma schema to database
- `npm run db:studio` - Open Prisma Studio

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite + Prisma
- **Auth**: Whop SDK
- **Validation**: Zod
- **Markdown**: react-markdown

## ⚠️ Important Notes

1. **Legal Disclaimer**: AgentOS is for educational purposes only and does not provide legal advice. Users should always consult with licensed attorneys for legal matters.

2. **Compliance**: The compliance checker provides general guidance but should not be relied upon as the sole source of compliance information.

3. **AI Placeholders**: Current API endpoints return placeholder data. Integrate with real AI services (OpenAI, Anthropic, etc.) for production use.

## 🤝 Contributing

This is a pilot project. For questions or contributions, contact the AgentOS team.

## 📄 License

Proprietary - All rights reserved

---

**Built with ❤️ for the next generation of sports agents**
