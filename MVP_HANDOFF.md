# Sports Agent Training Platform - MVP Handoff Documentation

## Project Overview

A comprehensive AI-powered training platform for aspiring sports agents that combines interactive learning, contract analysis, negotiation simulation, and adaptive AI-generated content.

---

## Core Features (MVP Complete)

### 1. **Interactive Lessons System** ✅
- **Clause Explorer**: Analyze 5 contract clauses per lesson with detailed breakdowns
- **Decision Nodes**: Make strategic choices with real-time feedback
- **AI Lesson Generation**: Automatically creates personalized follow-up lessons based on user performance
- **Progress Tracking**: Saves completion status, XP earned, skills developed
- **Mastery Skills**: Tracks 3 core skills (Clause Recognition, Risk Assessment, Strategic Negotiation)

### 2. **Quiz System** ✅
- Multiple choice quizzes with passing scores
- Progress tracking and completion history
- AI-generated quizzes (foundation built, needs expansion)

### 3. **Negotiation Simulator** ✅
- Real-time AI-powered negotiation practice
- Multiple scenarios (NBA Rookie, NFL Veteran, Endorsement)
- Difficulty levels (Easy, Medium, Hard)
- Counterparty modes (Aggressive, Balanced, Collaborative)
- Live coaching and feedback during negotiations
- Deal quality scoring

### 4. **Workspace Dashboard** ✅
- Client management (CRUD operations)
- Task management with AI suggestions
- Reminders with calendar picker
- AI advice system for agent-specific questions
- Client-specific dashboards

### 5. **Contract Analysis** ✅
- Upload and analyze contracts
- AI-powered clause extraction
- Risk assessment
- Negotiation recommendations

---

## Technical Stack

### Frontend
- **Framework**: Next.js 15.5.11 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with gradient designs
- **State Management**: React hooks (useState, useEffect)

### Backend
- **API**: Next.js API Routes
- **Database**: SQLite with Prisma ORM
- **AI**: OpenAI GPT-4o (gpt-4o model)
- **Authentication**: Whop SDK (ready for integration)

### Key Dependencies
```json
{
  "next": "15.5.11",
  "react": "^19.0.0",
  "prisma": "^6.19.2",
  "@prisma/client": "^6.19.2",
  "openai": "^4.77.3",
  "@whop/sdk": "^0.1.0",
  "react-markdown": "^9.0.1",
  "tailwindcss": "^3.4.17"
}
```

---

## Project Structure

```
windsurf-project-9/
├── app/
│   ├── (modules)/           # Main application pages
│   │   ├── learn/          # Interactive lessons & quizzes
│   │   ├── workspace/      # Client management & tasks
│   │   ├── negotiate/      # Negotiation simulator
│   │   ├── contracts/      # Contract analysis
│   │   └── compliance/     # Compliance training
│   ├── api/                # API routes
│   │   ├── learn/          # Lesson & quiz endpoints
│   │   ├── workspace/      # Workspace CRUD endpoints
│   │   ├── sim/            # Negotiation simulator
│   │   ├── contracts/      # Contract analysis
│   │   └── quiz/           # Quiz management
│   ├── layout.tsx          # Root layout with navigation
│   └── page.tsx            # Landing page
├── components/             # Reusable React components
│   ├── InteractiveLessonViewer.tsx
│   ├── ClauseExplorer.tsx
│   ├── DecisionNode.tsx
│   ├── NegotiationSimulator.tsx
│   └── ClientDashboard.tsx
├── lib/                    # Utility functions & data
│   ├── prisma.ts          # Prisma client singleton
│   ├── openai.ts          # OpenAI client
│   ├── interactiveLessons.ts  # Lesson data
│   └── quizzes.ts         # Quiz data
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── dev.db             # SQLite database
└── .env                   # Environment variables
```

---

## Database Schema

### Core Models

**User**
- Tracks user profile and overall stats
- Links to all user-generated content

**Client**
- Client information (name, sport, contact)
- Links to contracts, tasks, reminders, advice logs

**LearningProgress**
- Overall XP and level tracking
- One per user

**InteractiveLessonProgress**
- Tracks completion of each lesson
- Stores clauses explored and decisions made
- XP earned per lesson

**MasterySkill**
- Tracks 3 skills: Clause Recognition, Risk Assessment, Strategic Negotiation
- Levels 0-5 per skill

**AIGeneratedLesson**
- Stores AI-created personalized lessons
- Links to the lesson it was based on
- Includes performance insights that triggered generation

**NegotiationSession & NegotiationMessage**
- Tracks negotiation simulator sessions
- Stores all messages and coaching feedback

**Task, Reminder, AdviceLog**
- Workspace functionality
- AI-suggested tasks with reasoning

---

## Environment Variables

```env
DATABASE_URL="file:./dev.db"
OPENAI_API_KEY="sk-proj-..."
WHOP_API_KEY="your-whop-key"  # Optional for now
```

---

## Key API Endpoints

### Learning System
- `POST /api/learn/interactive` - Save lesson progress
- `GET /api/learn/interactive?userId=X` - Get user progress
- `POST /api/learn/generate` - Generate AI lesson based on performance
- `GET /api/learn/generated?userId=X` - Get AI-generated lessons
- `POST /api/learn/reset` - Reset lesson completion
- `POST /api/learn/cleanup` - Delete all AI lessons (dev tool)

### Quiz System
- `GET /api/quiz/progress?userId=X` - Get quiz progress
- `POST /api/quiz/progress` - Save quiz results
- `GET /api/quiz/generate` - Get AI-generated quizzes

### Negotiation Simulator
- `POST /api/sim/negotiate` - Start session or send message
- `GET /api/sim/history?userId=X` - Get negotiation history

### Workspace
- `GET /api/workspace/clients?userId=X` - List clients
- `POST /api/workspace/clients` - Create client
- `GET /api/workspace/clients/[id]` - Get client details
- `PUT /api/workspace/clients/[id]` - Update client
- `DELETE /api/workspace/clients/[id]` - Delete client
- `GET /api/workspace/tasks?userId=X` - List tasks
- `POST /api/workspace/tasks` - Create task
- `POST /api/workspace/tasks/suggest` - Get AI task suggestions
- `GET /api/workspace/reminders?userId=X` - List reminders
- `POST /api/workspace/reminders` - Create reminder
- `POST /api/workspace/advice` - Get AI advice

### Contract Analysis
- `POST /api/contracts/analyze` - Analyze contract text

---

## AI Integration Details

### OpenAI Usage

**Models Used:**
- `gpt-4o` - Main model for lesson generation, negotiation, advice
- `gpt-4o-mini` - Potential for faster/cheaper operations

**Key Prompts:**

1. **Lesson Generation** (`/api/learn/generate/route.ts`)
   - Analyzes user performance (XP, exploration, decisions, skill levels)
   - Identifies weakest/strongest skills
   - Generates personalized lesson with 5 clauses + 2 decision nodes
   - Timeout: 90 seconds
   - Max tokens: 6000
   - Uses `response_format: { type: "json_object" }` for structured output

2. **Negotiation Simulator** (`/api/sim/negotiate/route.ts`)
   - Maintains conversation context
   - Provides real-time coaching
   - Adapts difficulty and counterparty behavior
   - Tracks negotiation phases

3. **AI Advice** (`/api/workspace/advice/route.ts`)
   - Context-aware responses based on user's journey stage
   - Provides actionable guidance for sports agents

4. **Task Suggestions** (`/api/workspace/tasks/suggest/route.ts`)
   - Generates relevant tasks based on client context
   - Includes reasoning for each suggestion

---

## Known Issues & Technical Debt

### 1. **Prisma Client Regeneration**
- **Issue**: TypeScript occasionally shows Prisma model errors
- **Fix**: Run `npx prisma generate` to regenerate client
- **Why**: Happens after schema changes or IDE restart

### 2. **Test Files in Root**
- **Files**: `test-api.js`, `test-message.js`
- **Action**: Can be deleted or moved to `/tests` folder
- **Purpose**: Were used for API testing during development

### 3. **Hardcoded User ID**
- **Current**: Uses `"demo-user"` throughout the app
- **TODO**: Integrate Whop authentication
- **Files to update**: All page components and API routes

### 4. **AI Generation Timeout**
- **Current**: 90-second timeout for lesson generation
- **Issue**: Sometimes OpenAI takes longer
- **Improvement**: Add retry logic or fallback template lessons

### 5. **Error Handling**
- **Current**: Basic try-catch with console.error
- **TODO**: Implement proper error logging service (Sentry, LogRocket)
- **TODO**: User-friendly error messages

### 6. **Database**
- **Current**: SQLite (dev.db)
- **Production**: Should migrate to PostgreSQL (Supabase, Neon, Railway)
- **Migration**: Prisma makes this straightforward

---

## Development Workflow

### Setup
```bash
# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Start development server
npm run dev
```

### Database Management
```bash
# View database in Prisma Studio
npx prisma studio

# Create new migration
npx prisma migrate dev --name description

# Reset database (WARNING: deletes all data)
npx prisma migrate reset
```

### Common Commands
```bash
# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

---

## Feature Completion Status

### ✅ Fully Implemented
- Interactive lessons with clause exploration
- Decision nodes with strategic choices
- AI lesson generation based on performance
- Progress tracking and skill development
- Negotiation simulator with live coaching
- Client management (CRUD)
- Task management with AI suggestions
- Reminder system with calendar picker
- AI advice system
- Contract analysis
- Quiz system foundation

### 🚧 Partially Implemented
- AI-generated quizzes (structure exists, needs more content)
- Badge system (database ready, UI needs work)
- Compliance training (page exists, needs content)

### 📋 Recommended Next Steps
1. **Authentication**: Integrate Whop SDK properly
2. **User Management**: Replace hardcoded "demo-user"
3. **Database Migration**: Move to PostgreSQL for production
4. **Error Logging**: Add Sentry or similar service
5. **Testing**: Add unit and integration tests
6. **Performance**: Optimize AI calls, add caching
7. **Mobile Responsive**: Improve mobile UI/UX
8. **Analytics**: Track user engagement and learning outcomes
9. **Content Expansion**: Add more base lessons and scenarios
10. **RAG Implementation**: Integrate real professional knowledge (as discussed)

---

## AI Lesson Generation Flow

This is the core differentiator of the platform:

1. **User completes a lesson**
   - Explores all 5 clauses
   - Makes decisions at 2 decision nodes
   - Earns XP based on performance

2. **System analyzes performance**
   - Calculates exploration thoroughness
   - Evaluates decision quality
   - Identifies weakest skill (lowest level)
   - Identifies strongest skill (highest level)
   - Determines learning style (detail-oriented vs efficiency-focused)

3. **AI generates personalized lesson**
   - Targets weakest skill specifically
   - Builds on strongest skill
   - Matches user's learning style
   - Increases difficulty progressively
   - Creates unique contract scenario
   - Generates 5 new clauses with full analysis
   - Creates 2 new decision nodes with 4 choices each

4. **Lesson stored and loaded**
   - Saved to `AIGeneratedLesson` table
   - Linked to user and base lesson
   - Includes performance insights
   - Automatically loads for user to start

5. **Continuous loop**
   - Each completion generates next lesson
   - Infinite personalized progression
   - Adapts to user's evolving skills

---

## Code Quality Notes

### Strengths
- TypeScript for type safety
- Modular component structure
- Clear separation of concerns (API routes, components, lib)
- Prisma for type-safe database access
- Comprehensive database schema
- Good use of React hooks

### Areas for Improvement
- Add PropTypes or Zod for runtime validation
- Implement proper error boundaries
- Add loading states consistently
- Extract magic strings to constants
- Add JSDoc comments for complex functions
- Implement proper logging
- Add rate limiting to API routes
- Implement request validation middleware

---

## Security Considerations

### Current State
- No authentication implemented (using hardcoded user)
- API routes are publicly accessible
- No rate limiting
- No input sanitization
- OpenAI API key in environment variables (good)

### TODO for Production
1. Implement Whop authentication
2. Add API route protection middleware
3. Implement rate limiting (especially for AI endpoints)
4. Add input validation and sanitization
5. Implement CORS properly
6. Add request logging
7. Implement proper session management
8. Add CSRF protection

---

## Performance Considerations

### Current Bottlenecks
1. **AI Generation**: 60-90 seconds per lesson
2. **No Caching**: Every request hits OpenAI
3. **Database**: SQLite is single-threaded

### Optimization Opportunities
1. **Caching**: Cache AI responses for common queries
2. **Background Jobs**: Move AI generation to background queue
3. **Database**: Migrate to PostgreSQL with connection pooling
4. **CDN**: Serve static assets via CDN
5. **Code Splitting**: Lazy load components
6. **API Response Caching**: Cache GET requests

---

## Deployment Recommendations

### Recommended Platforms
1. **Vercel** (Easiest for Next.js)
   - Automatic deployments from Git
   - Edge functions for API routes
   - Built-in analytics
   - Need external database (Supabase/Neon)

2. **Railway** (All-in-one)
   - Includes PostgreSQL database
   - Simple deployment
   - Good for MVP

3. **AWS/GCP** (Most control)
   - More complex setup
   - Better for scale
   - Higher cost

### Environment Variables for Production
```env
DATABASE_URL="postgresql://..."
OPENAI_API_KEY="sk-proj-..."
WHOP_API_KEY="..."
NODE_ENV="production"
NEXT_PUBLIC_APP_URL="https://your-domain.com"
```

---

## Testing Strategy (TODO)

### Unit Tests
- Test utility functions in `/lib`
- Test API route handlers
- Test component logic

### Integration Tests
- Test API endpoints end-to-end
- Test database operations
- Test AI integration

### E2E Tests
- Test complete user flows
- Test lesson completion → AI generation
- Test negotiation simulator
- Test workspace operations

### Recommended Tools
- Jest for unit tests
- Playwright for E2E tests
- React Testing Library for components

---

## Documentation Files

- `README.md` - Project overview and setup
- `SETUP_INSTRUCTIONS.md` - Detailed setup guide
- `WORKSPACE_FEATURES.md` - Workspace feature documentation
- `NEGOTIATION_AI_GUIDE.md` - Negotiation simulator guide
- `MVP_HANDOFF.md` - This file

---

## Contact & Handoff Notes

### Critical Files to Understand
1. `/app/(modules)/learn/page.tsx` - Main learning interface
2. `/app/api/learn/generate/route.ts` - AI lesson generation
3. `/components/InteractiveLessonViewer.tsx` - Lesson UI
4. `/lib/interactiveLessons.ts` - Base lesson data
5. `/prisma/schema.prisma` - Database structure

### Key Concepts
- **Adaptive Learning**: System analyzes performance and generates personalized content
- **Mastery Skills**: 3 core skills that level up with practice
- **Decision Quality**: Choices are rated 10-55 XP based on strategic value
- **Continuous Loop**: Each lesson completion triggers next lesson generation

### Development Tips
- Always run `npx prisma generate` after schema changes
- Check server logs for AI generation progress
- Use Prisma Studio to inspect database
- Test AI generation with the Reset Lesson feature
- Monitor OpenAI API usage (can get expensive)

---

## Budget Considerations

### Current Costs (Estimated)
- **OpenAI API**: ~$0.03-0.10 per lesson generation
- **Database**: Free (SQLite) or ~$5-20/month (PostgreSQL)
- **Hosting**: Free tier (Vercel) or ~$5-20/month

### Production Costs (Estimated)
- **OpenAI API**: $50-500/month depending on usage
- **Database**: $20-100/month
- **Hosting**: $20-100/month
- **Monitoring/Logging**: $0-50/month

### Cost Optimization
- Implement caching for AI responses
- Use GPT-4o-mini for simpler tasks
- Set usage limits per user
- Monitor and optimize token usage

---

## Success Metrics to Track

### User Engagement
- Lessons completed per user
- Time spent in simulator
- Return rate (daily/weekly active users)

### Learning Outcomes
- Skill progression rate
- Quiz pass rates
- Decision quality improvement over time

### AI Performance
- Lesson generation success rate
- Generation time
- User satisfaction with AI content

### Business Metrics
- User acquisition cost
- Retention rate
- Conversion rate (if monetized)

---

## Final Notes

This MVP is **production-ready for beta testing** with the following caveats:

1. **Authentication must be implemented** before public launch
2. **Database should be migrated** to PostgreSQL for production
3. **Error logging and monitoring** should be added
4. **Rate limiting** should be implemented on AI endpoints

The core learning system with AI-powered adaptive lesson generation is **fully functional and unique**. This is the platform's key differentiator and is ready for user testing.

The codebase is clean, well-structured, and ready for an engineer to extend. All major features are working, and the foundation is solid for future development.

---

**Last Updated**: February 26, 2026
**MVP Version**: 1.0
**Status**: Ready for Engineering Handoff
