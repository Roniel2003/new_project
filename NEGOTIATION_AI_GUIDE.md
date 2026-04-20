# AgentOS Negotiation Simulator - AI System Guide

## 🧠 Overview

The AgentOS Negotiation Simulator is a sophisticated AI-powered training system that helps aspiring sports agents develop real-world negotiation skills through interactive, realistic scenarios.

## 🎯 Key Features

### 1. **Real-Time AI Coaching**
- Move-by-move feedback on negotiation tactics
- Quality assessment (excellent/good/fair/poor)
- Identification of tactics used (anchoring, framing, BATNA, etc.)
- Actionable tips for next moves

### 2. **Dynamic Counterparty AI**
Three personality modes that adapt to your approach:

- **Hardball**: Tough GM who tests your preparation and confidence
- **Balanced**: Professional executive seeking win-win solutions
- **Collaborative**: Player-friendly GM focused on relationships

### 3. **Progressive Difficulty System**
- **Easy**: Clear scenarios with straightforward negotiations (e.g., NBA rookie scale)
- **Medium**: Complex situations with multiple variables (e.g., NFL QB with offset language)
- **Hard**: International deals with buyouts, taxes, and cultural factors

### 4. **Real Market Data**
- Actual NBA/NFL salary cap numbers (2024)
- Real comparable player contracts
- Authentic deal structures and terms
- Industry-standard negotiation points

### 5. **Session Persistence**
- All negotiations saved to database
- Conversation history preserved
- Skill progression tracked across sessions
- Deal quality scores calculated

## 📊 Database Schema

### NegotiationSession
Stores complete negotiation sessions with:
- Scenario and difficulty level
- Counterparty personality mode
- Current negotiation phase
- Deal state (terms, progress, relationship score)
- Skills used throughout session
- Final deal quality score

### NegotiationMessage
Individual messages with:
- Role (user/counterparty/coach)
- Content
- Coaching feedback (JSON)
- Tactics identified
- Move quality assessment

## 🎮 How It Works

### Starting a Negotiation

```javascript
POST /api/sim/negotiate
{
  "action": "start",
  "scenario": "rookie-nba-easy",
  "difficulty": "easy",
  "counterpartyMode": "balanced",
  "userId": "user-id"
}
```

**Response:**
- Session ID for tracking
- Opening message from counterparty
- Initial deal state

### Sending Messages

```javascript
POST /api/sim/negotiate
{
  "action": "message",
  "sessionId": "session-id",
  "userMessage": "We're looking for a 4-year deal with player options..."
}
```

**Response:**
- Counterparty's reply
- Real-time coaching feedback
- Updated deal state

### Coaching Feedback Structure

```json
{
  "moveQuality": "good",
  "tacticsUsed": ["anchoring", "framing"],
  "strengths": [
    "You anchored high with specific terms",
    "Referenced player options early"
  ],
  "improvements": [
    "Consider mentioning comparable deals",
    "Address team's budget concerns"
  ],
  "tip": "The GM is open to discussing structure - explore creative options like performance bonuses"
}
```

### Deal State Tracking

The AI automatically extracts and tracks:
- **Proposed Terms**: Your client's position
- **Counterparty Terms**: Their offers
- **Concessions Made**: What each side has given up
- **Leverage Points**: Strengths you've identified
- **Relationship Score**: -10 to +10 (affects counterparty behavior)
- **Deal Progress**: 0-100% toward agreement

## 🎓 Available Scenarios

### Easy Difficulty

**NBA Rookie Deal - Lottery Pick**
- Predetermined rookie scale
- Focus on options and relationship building
- Learn: Team vs player options, standard terms

**NIL Deal - Regional Brand**
- Name, Image, Likeness negotiation
- Usage rights and exclusivity
- Learn: Approval processes, portfolio approach

### Medium Difficulty

**NFL Rookie Deal - First Round QB**
- Fully guaranteed contracts
- Fifth-year option considerations
- Learn: Offset language, performance escalators

### Hard Difficulty

**EuroLeague Contract - Established Player**
- International compensation
- NBA buyout clause structure
- Learn: Tax implications, relocation packages, FIBA windows

## 🔧 Setup Instructions

### 1. Environment Variables

Add to your `.env` file:
```
OPENAI_API_KEY=sk-your-openai-api-key-here
```

### 2. Database Migration

```bash
npx prisma generate
npx prisma db push
```

### 3. Install Dependencies

```bash
npm install openai
```

## 💡 AI System Architecture

### Counterparty AI (GPT-4 Turbo)
- Maintains character consistency
- Adapts to user's negotiation style
- References market data dynamically
- Adjusts difficulty based on user skill

### Coaching AI (GPT-4 Turbo)
- Analyzes each move in real-time
- Identifies negotiation tactics
- Provides constructive feedback
- Suggests next steps

### Deal State Analyzer (GPT-4 Turbo)
- Extracts terms from conversation
- Updates negotiation progress
- Tracks relationship dynamics
- Calculates deal quality

## 📈 Skill Progression

The system tracks:
- **Tactics Mastered**: Which negotiation techniques you've used
- **Scenarios Completed**: Your experience level
- **Average Deal Quality**: Performance metric
- **Skill Level**: Overall progression (1-10)

## 🎯 Educational Goals

### Negotiation Tactics Taught
- **Anchoring**: Setting initial position
- **Framing**: Presenting information strategically
- **BATNA**: Best Alternative To Negotiated Agreement
- **Mirroring**: Building rapport
- **Silence**: Using pauses effectively
- **Bundling**: Packaging multiple terms
- **Deadline Pressure**: Creating urgency

### Real-World Skills
- Market research and comparables
- Understanding CBA rules
- Relationship management
- Ethical negotiation
- Creative deal structures
- Risk mitigation

## 🚀 Future Enhancements

Potential additions:
- Multi-party negotiations (player, team, endorsement deals)
- Crisis scenarios (injury, scandal, trade demands)
- Video analysis of real negotiations
- Peer comparison and leaderboards
- Custom scenario builder
- Voice-based negotiations

## 📝 Best Practices

### For Users
1. Do your research - reference real comparables
2. Build relationships, not just deals
3. Listen to coaching feedback
4. Try different approaches
5. Learn from completed sessions

### For Developers
1. Monitor OpenAI API usage and costs
2. Implement rate limiting for production
3. Cache common responses when appropriate
4. Add error handling for API failures
5. Consider fallback responses if API is down

## 🔐 Security Considerations

- Never expose OpenAI API keys client-side
- Validate all user inputs
- Implement user authentication
- Rate limit API calls
- Monitor for abuse

## 📊 Cost Estimation

**Per Negotiation Session (10-15 messages):**
- Counterparty responses: ~$0.15-0.30
- Coaching feedback: ~$0.10-0.20
- Deal state analysis: ~$0.05-0.10
- **Total per session: ~$0.30-0.60**

**Optimization Tips:**
- Use GPT-4 Turbo (cheaper than GPT-4)
- Limit max_tokens appropriately
- Cache scenario descriptions
- Batch similar requests when possible

## 🎓 Learning Resources

For users to improve their skills:
- "Getting to Yes" by Fisher & Ury
- "Never Split the Difference" by Chris Voss
- NBA/NFL CBA documentation
- Sports agent certification materials
- Real contract case studies

---

**Built with:**
- OpenAI GPT-4 Turbo
- Next.js 15
- Prisma ORM
- TypeScript
- Real market data from NBA/NFL sources

**Version:** 1.0.0
**Last Updated:** February 2026
