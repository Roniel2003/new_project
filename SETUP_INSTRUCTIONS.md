# AgentOS - Setup Instructions

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

This will install:
- OpenAI SDK for AI negotiations
- Prisma for database management
- All Next.js and React dependencies

### 2. Configure Environment Variables

Create a `.env` file in the root directory (copy from `.env.example`):

```env
DATABASE_URL="file:./dev.db"
WHOP_API_KEY=your_whop_api_key_here
WHOP_RESOURCE_ID=your_resource_id_here
OPENAI_API_KEY=sk-your-openai-api-key-here
```

**Get your OpenAI API Key:**
1. Go to https://platform.openai.com/api-keys
2. Create a new API key
3. Copy and paste it into your `.env` file

**Important:** The OpenAI API key is required for the Negotiation Simulator to work. Without it, the AI coaching and counterparty features will not function.

### 3. Initialize Database

```bash
npx prisma generate
npx prisma db push
```

This creates the SQLite database with all necessary tables for:
- User management
- Negotiation sessions
- Message history
- Skill tracking

### 4. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000` (or 3001 if 3000 is in use).

## 📋 What's Been Built

### ✅ Complete Features

#### 1. **Dark Mode UI**
- Professional dark theme throughout
- Brand colors integrated (Blue, Orange, Cyan, Gold)
- Gradient buttons and hover effects
- Consistent component styling

#### 2. **Dashboard**
- Clean welcome screen
- Four main module cards
- No internal metrics (professional presentation)
- University pilot program section

#### 3. **Contract Intelligence (Learn Module)**
- Contract text input
- AI analysis placeholder (ready for integration)
- Plain English summaries
- Key clauses identification
- Risk flags
- Negotiation levers

#### 4. **Negotiation Simulator** ⭐ NEW AI SYSTEM
- **Real-time AI coaching** with move-by-move feedback
- **Three counterparty personalities**: Hardball, Balanced, Collaborative
- **Progressive difficulty**: Easy → Medium → Hard scenarios
- **Real market data**: Actual NBA/NFL salary caps and comparables
- **Session persistence**: All negotiations saved to database
- **Skill tracking**: Tactics used, deal quality scores, progression

#### 5. **Compliance Guardrails**
- Action checker with AI placeholder
- Color-coded results (green/amber/red)
- Safer alternatives suggestions
- Common compliance areas reference

#### 6. **Agent Workspace**
- Client management (CRUD)
- Contract tracking
- Reminders and tasks
- Advice audit trail

### 🧠 AI Negotiation System Architecture

#### Backend Components Created:

**`lib/marketData.ts`**
- Real NBA/NFL salary cap data (2024)
- Player comparables with actual contracts
- NIL deal ranges
- Overseas salary ranges
- 4 complete scenario configurations

**`lib/negotiationAI.ts`**
- OpenAI GPT-4 Turbo integration
- Counterparty AI with 3 personality modes
- Real-time coaching system
- Deal state analyzer
- Post-negotiation analysis

**`app/api/sim/negotiate/route.ts`**
- Session management API
- Message handling
- State persistence
- History retrieval

**Database Schema Updates:**
- `NegotiationSession` table
- `NegotiationMessage` table
- User skill tracking fields

## 🎮 How to Use the Negotiation Simulator

### Starting a Negotiation

1. Go to the Simulator page
2. Select a scenario:
   - **Easy**: NBA Rookie Deal, NIL Deal
   - **Medium**: NFL Rookie QB Deal
   - **Hard**: EuroLeague Contract
3. Choose counterparty personality (or use default "Balanced")
4. Click "Start Negotiation"

### During Negotiation

- Type your negotiation messages naturally
- Receive counterparty responses
- Get real-time coaching feedback:
  - ✅ Strengths in your approach
  - ⚠️ Areas for improvement
  - 💡 Tips for next moves
  - 📊 Tactics identified

### Deal State Tracking

The system automatically tracks:
- Your proposed terms
- Counterparty's offers
- Concessions made
- Relationship score (-10 to +10)
- Deal progress (0-100%)

### After Negotiation

- Review complete conversation history
- See final deal quality score
- Identify skills used
- Get recommendations for improvement

## 📊 Available Scenarios

### Easy Difficulty

**NBA Rookie Deal - Lottery Pick**
- Market Range: $8M - $13M
- Focus: Team vs player options, relationship building
- Key Learning: Rookie scale rules, standard terms

**NIL Deal - Regional Brand**
- Market Range: $25K - $100K
- Focus: Usage rights, exclusivity
- Key Learning: Approval processes, portfolio approach

### Medium Difficulty

**NFL Rookie Deal - First Round QB**
- Market Range: $30M - $40M
- Focus: Offset language, fifth-year options
- Key Learning: Guaranteed money, performance escalators

### Hard Difficulty

**EuroLeague Contract - Established Player**
- Market Range: €500K - €4M
- Focus: NBA buyout clauses, international considerations
- Key Learning: Tax implications, relocation packages

## 💰 Cost Considerations

**OpenAI API Usage:**
- Each negotiation session (10-15 messages): ~$0.30-0.60
- Uses GPT-4 Turbo (cost-effective)
- Structured outputs for efficiency

**Tips to Manage Costs:**
- Monitor usage in OpenAI dashboard
- Set spending limits in OpenAI account
- Implement rate limiting for production
- Consider caching common responses

## 🔧 Technical Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: SQLite with Prisma ORM
- **AI**: OpenAI GPT-4 Turbo
- **Auth**: Whop SDK (ready for integration)

## 📁 Project Structure

```
windsurf-project-9/
├── app/
│   ├── (modules)/
│   │   ├── learn/          # Contract Intelligence
│   │   ├── sim/            # Negotiation Simulator
│   │   ├── compliance/     # Compliance Guardrails
│   │   └── workspace/      # Agent Workspace
│   ├── api/
│   │   ├── sim/negotiate/  # NEW: AI Negotiation API
│   │   ├── contracts/
│   │   ├── compliance/
│   │   └── me/
│   ├── globals.css         # Dark mode styles
│   └── page.tsx            # Dashboard
├── components/
│   ├── AppShell.tsx
│   ├── Nav.tsx
│   ├── Card.tsx
│   └── Badge.tsx
├── lib/
│   ├── marketData.ts       # NEW: Real market data
│   ├── negotiationAI.ts    # NEW: AI engine
│   ├── db.ts
│   └── whop.ts
├── prisma/
│   └── schema.prisma       # Updated with negotiation tables
└── NEGOTIATION_AI_GUIDE.md # Detailed AI system docs
```

## 🎯 Next Steps

### To Complete the Integration:

1. **Add OpenAI API Key** to `.env` file
2. **Update Frontend UI** to use new `/api/sim/negotiate` endpoint
3. **Test Scenarios** with different difficulty levels
4. **Add Whop Credentials** for authentication
5. **Deploy** to Vercel or Netlify

### Future Enhancements:

- Multi-party negotiations
- Voice-based negotiations
- Video analysis of real negotiations
- Custom scenario builder
- Peer comparison leaderboards
- Integration with other modules (contract analysis → negotiation)

## 🐛 Troubleshooting

### OpenAI API Errors
- Verify API key is correct
- Check OpenAI account has credits
- Ensure API key has proper permissions

### Database Issues
- Run `npx prisma generate` after schema changes
- Run `npx prisma db push` to sync database
- Delete `dev.db` and re-run if corrupted

### TypeScript Errors
- Restart TypeScript server in VS Code
- Run `npm run build` to check for errors
- Ensure Prisma client is generated

## 📚 Documentation

- **NEGOTIATION_AI_GUIDE.md**: Comprehensive AI system documentation
- **README.md**: Project overview
- **.env.example**: Environment variable template

## 🎓 Learning Resources

For users improving their negotiation skills:
- "Getting to Yes" by Fisher & Ury
- "Never Split the Difference" by Chris Voss
- NBA/NFL CBA documentation
- Sports agent certification materials

## 🔐 Security Notes

- Never commit `.env` file to git
- Keep OpenAI API key private
- Implement rate limiting in production
- Add user authentication before public launch
- Monitor API usage and costs

## ✅ Checklist Before Launch

- [ ] Add OpenAI API key
- [ ] Test all negotiation scenarios
- [ ] Add Whop authentication
- [ ] Set up rate limiting
- [ ] Configure production database
- [ ] Test on mobile devices
- [ ] Add error boundaries
- [ ] Set up monitoring/logging
- [ ] Create user onboarding flow
- [ ] Add help/tutorial section

---

**Status**: Backend AI system complete ✅  
**Next**: Frontend UI integration  
**Version**: 1.0.0
