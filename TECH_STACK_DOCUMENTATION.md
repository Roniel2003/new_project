# AgentOS - Sports Agent Training Platform
## Technical Documentation for Professor Review

---

## 🎯 Project Overview

**AgentOS** is a comprehensive sports agent training platform that combines educational content, interactive learning, AI-powered personalization, and gamification to train aspiring sports agents. The platform features static lessons, interactive contract scenarios, quizzes, AI-generated content, and progress tracking.

---

## 🛠️ Tech Stack

### **Frontend**
- **Framework**: Next.js 15.1.0 (React 19.0.0)
  - App Router architecture
  - Server Components and Client Components
  - API Routes for backend functionality
- **Styling**: Tailwind CSS (utility-first CSS framework)
- **UI Components**: Custom component library
  - Card, Badge, AppShell components
  - Responsive design with mobile-first approach
- **State Management**: React Hooks (useState, useEffect)
- **Markdown Rendering**: react-markdown 9.0.0

### **Backend**
- **Runtime**: Node.js 20.x
- **Framework**: Next.js API Routes (serverless functions)
- **Database ORM**: Prisma 6.19.2
  - Type-safe database client
  - Schema-first development
  - Migration system
- **Database**: SQLite (development)
  - File-based database (dev.db)
  - Easy to migrate to PostgreSQL for production

### **AI Integration**
- **OpenAI API**: GPT-4
  - Lesson generation based on user performance
  - Quiz generation with adaptive difficulty
  - Contract analysis with clause extraction
  - Personalized learning recommendations
- **PDF Processing**: pdf-parse-fork 1.2.0
  - Contract document parsing
  - Text extraction from uploaded files

### **Authentication & Monetization**
- **Whop SDK**: Latest version
  - User authentication
  - Subscription management
  - Payment processing integration

### **Validation**
- **Zod**: 3.23.0
  - Runtime type validation
  - API request/response validation
  - Schema validation

### **Development Tools**
- **TypeScript**: Type-safe development
- **ESLint**: Code quality and consistency
- **Prisma Studio**: Database GUI (port 5555)

---

## 📁 Project Structure

```
windsurf-project-9/
├── app/                          # Next.js App Router
│   ├── (modules)/               # Feature modules
│   │   ├── learn/               # Learning hub
│   │   │   └── page.tsx        # Main learning interface (1500+ lines)
│   │   ├── dashboard/           # User dashboard
│   │   ├── clients/             # Client management
│   │   ├── deals/               # Deal tracking
│   │   ├── network/             # Networking features
│   │   └── settings/            # User settings
│   ├── api/                     # API Routes (Backend)
│   │   ├── contracts/
│   │   │   └── analyze/         # AI contract analysis
│   │   ├── quiz/
│   │   │   ├── progress/        # Quiz completion tracking
│   │   │   └── generate/        # AI quiz generation
│   │   ├── lessons/
│   │   │   ├── progress/        # Static lesson tracking
│   │   │   ├── check-completion/# Completion verification
│   │   │   └── generate-ai/     # AI lesson generation
│   │   └── learn/
│   │       ├── interactive/     # Interactive lesson progress
│   │       ├── generate/        # AI interactive lesson gen
│   │       ├── reset/           # Progress reset
│   │       └── cleanup/         # AI lesson cleanup
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page
├── components/                   # Reusable UI components
│   ├── AppShell.tsx             # Main app layout
│   ├── Card.tsx                 # Card component
│   ├── Badge.tsx                # Badge component
│   ├── InteractiveLessonViewer.tsx  # Interactive lessons
│   └── LearningProgress.tsx     # Progress visualization
├── lib/                         # Utility libraries
│   ├── lessons.ts               # Static lesson data (800+ lines)
│   ├── quizzes.ts               # Static quiz data (500+ lines)
│   ├── interactiveLessons.ts   # Interactive lesson data
│   ├── prisma.ts                # Prisma client singleton
│   └── whop.ts                  # Whop SDK configuration
├── prisma/
│   ├── schema.prisma            # Database schema (245 lines)
│   ├── migrations/              # Database migrations
│   └── dev.db                   # SQLite database file
├── public/                      # Static assets
├── styles/                      # Global styles
│   └── globals.css              # Tailwind + custom styles
├── .env                         # Environment variables
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
├── tailwind.config.ts           # Tailwind configuration
└── next.config.js               # Next.js configuration
```

---

## 🗄️ Database Schema

### **Core Models**

#### **User**
```prisma
model User {
  id              String   @id @default(cuid())
  email           String   @unique
  name            String?
  whopId          String?  @unique
  subscriptionTier String  @default("free")
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}
```

#### **LessonProgress** (Static Lessons)
```prisma
model LessonProgress {
  id              String    @id @default(cuid())
  userId          String
  lessonId        String
  completed       Boolean   @default(false)
  sectionsRead    String    @default("[]")      // JSON string array
  quizAnswers     String    @default("{}")      // JSON string object
  completedAt     DateTime?
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
  
  @@unique([userId, lessonId])
}
```

#### **QuizProgress**
```prisma
model QuizProgress {
  id          String   @id @default(cuid())
  userId      String
  quizId      String
  score       Int
  passed      Boolean
  answers     Json
  completedAt DateTime @default(now())
  
  @@unique([userId, quizId])
}
```

#### **InteractiveLessonProgress**
```prisma
model InteractiveLessonProgress {
  id              String   @id @default(cuid())
  userId          String
  lessonId        String
  completed       Boolean  @default(false)
  exploredClauses Json
  decisions       Json
  completedAt     DateTime?
  createdAt       DateTime @default(now())
  
  @@unique([userId, lessonId])
}
```

#### **LearningProgress** (Overall Progress)
```prisma
model LearningProgress {
  id                String   @id @default(cuid())
  userId            String   @unique
  totalXP           Int      @default(0)
  level             Int      @default(1)
  lessonsCompleted  Int      @default(0)
  quizzesCompleted  Int      @default(0)
  averageScore      Float    @default(0)
  streak            Int      @default(0)
  lastActive        DateTime @default(now())
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt
}
```

#### **MasterySkill**
```prisma
model MasterySkill {
  id         String   @id @default(cuid())
  userId     String
  skillName  String
  level      Int      @default(1)
  xp         Int      @default(0)
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
  
  @@unique([userId, skillName])
}
```

#### **AIGeneratedLesson**
```prisma
model AIGeneratedLesson {
  id                  String   @id @default(cuid())
  userId              String
  lessonId            String
  title               String
  category            String
  description         String
  content             Json
  clauses             Json
  decisionNodes       Json
  xpReward            Int
  masterySkills       Json
  basedOnLessonId     String?
  performanceInsights Json?
  createdAt           DateTime @default(now())
  
  @@unique([userId, lessonId])
}
```

---

## 🔌 API Endpoints

### **Lesson Management**

#### `POST /api/lessons/progress`
**Purpose**: Save static lesson completion progress
```typescript
Request: {
  userId: string,
  lessonId: string,
  sectionsRead: number[],
  quizAnswers: Record<string, number>,
  completed: boolean
}

Response: {
  success: true,
  progress: LessonProgress
}
```

#### `GET /api/lessons/progress?userId={userId}`
**Purpose**: Fetch user's lesson progress
```typescript
Response: LessonProgress[]
```

#### `GET /api/lessons/check-completion?userId={userId}`
**Purpose**: Check if all lessons and quizzes are completed
```typescript
Response: {
  allCompleted: boolean,
  allLessonsCompleted: boolean,
  allQuizzesPassed: boolean,
  completedLessons: number,
  totalLessons: number,
  passedQuizzes: number,
  totalQuizzes: number,
  missingLessons: string[],
  missingQuizzes: string[]
}
```

#### `POST /api/lessons/generate-ai`
**Purpose**: Generate personalized AI lesson based on user performance
```typescript
Request: {
  userId: string
}

Response: {
  success: true,
  lesson: {
    id: string,
    title: string,
    category: string,
    difficulty: string,
    duration: string,
    introduction: string,
    sections: Section[],
    summary: string,
    resources: Resource[]
  }
}
```

#### `GET /api/lessons/generate-ai?userId={userId}`
**Purpose**: Fetch all AI-generated lessons for user
```typescript
Response: Lesson[]
```

### **Quiz Management**

#### `POST /api/quiz/progress`
**Purpose**: Save quiz results
```typescript
Request: {
  userId: string,
  quizId: string,
  score: number,
  passed: boolean,
  answers: number[]
}

Response: QuizProgress
```

#### `GET /api/quiz/progress?userId={userId}`
**Purpose**: Fetch user's quiz history
```typescript
Response: QuizProgress[]
```

#### `POST /api/quiz/generate`
**Purpose**: Generate new AI quiz
```typescript
Request: {
  category: string,
  difficulty: string
}

Response: Quiz
```

#### `GET /api/quiz/generate`
**Purpose**: Fetch all AI-generated quizzes
```typescript
Response: Quiz[]
```

### **Interactive Lessons**

#### `GET /api/learn/interactive?userId={userId}`
**Purpose**: Fetch user's learning progress, mastery skills, badges
```typescript
Response: {
  learningProgress: LearningProgress,
  lessonProgress: InteractiveLessonProgress[],
  masterySkills: MasterySkill[],
  badges: Badge[]
}
```

#### `POST /api/learn/interactive`
**Purpose**: Complete interactive lesson and update progress
```typescript
Request: {
  userId: string,
  lessonId: string,
  exploredClauses: string[],
  decisions: Record<string, string>,
  xpEarned: number,
  masterySkills: string[]
}

Response: {
  learningProgress: LearningProgress,
  lessonProgress: InteractiveLessonProgress,
  masterySkills: MasterySkill[]
}
```

#### `POST /api/learn/generate`
**Purpose**: Generate personalized interactive lesson
```typescript
Request: {
  userId: string,
  completedLessonId: string
}

Response: {
  lesson: InteractiveLesson,
  insights: {
    recommendedFocus: string,
    strengthAreas: string[],
    improvementAreas: string[]
  }
}
```

### **Contract Analysis**

#### `POST /api/contracts/analyze`
**Purpose**: AI-powered contract analysis
```typescript
Request: FormData (file) or { text: string }

Response: {
  summary: string,
  keyTerms: Array<{
    term: string,
    definition: string,
    importance: string
  }>,
  clauses: Array<{
    type: string,
    content: string,
    riskLevel: string,
    explanation: string
  }>,
  redFlags: string[],
  recommendations: string[]
}
```

---

## 🎓 Core Features

### **1. Static Lessons (6 Foundational)**
**Location**: `lib/lessons.ts`

**Structure**:
```typescript
interface Lesson {
  id: string;
  title: string;
  category: string;
  difficulty: string;
  duration: string;
  content: {
    introduction: string;
    sections: Array<{
      title: string;
      content: string;
      keyPoints: string[];
      quiz: Array<{
        question: string;
        options: string[];
        correctAnswer: number;
        explanation: string;
      }>;
    }>;
    summary: string;
    resources: Array<{
      name: string;
      url: string;
    }>;
  };
}
```

**Lessons**:
1. Contract Fundamentals (15 min, Beginner)
2. Negotiation Strategies (30 min, Intermediate)
3. NCAA Compliance Rules (18 min, Beginner)
4. Salary Cap Management (25 min, Intermediate)
5. Brand Building (22 min, Intermediate)
6. International Deals (28 min, Advanced)

**Features**:
- Collapsible sections with smooth animations
- Section completion tracking (checkmarks)
- 2 mini quiz questions per section (12 total per lesson)
- Reading progress bar
- Clickable external resources
- Save button appears when all sections read + all quizzes answered

### **2. Quizzes (6 Corresponding)**
**Location**: `lib/quizzes.ts`

**Structure**:
```typescript
interface Quiz {
  id: string;
  title: string;
  category: string;
  difficulty: string;
  passingScore: number;
  questions: QuizQuestion[];
}

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}
```

**Features**:
- 10 questions per quiz
- Multiple choice format
- Instant feedback with explanations
- Score calculation and pass/fail determination
- Progress tracking (shows passed quizzes)
- AI-generated quizzes unlock after passing all static quizzes

### **3. Interactive Lessons**
**Location**: `lib/interactiveLessons.ts`, `components/InteractiveLessonViewer.tsx`

**Features**:
- Scenario-based learning
- Decision trees with multiple paths
- Contract clause exploration
- Real-time XP rewards
- Mastery skill progression
- Badge achievements
- AI generates new lessons based on performance

### **4. Contract Analysis**
**Location**: `app/api/contracts/analyze/route.ts`

**Features**:
- Upload PDF contracts or paste text
- AI extracts and analyzes:
  - Key terms and definitions
  - Contract clauses with risk assessment
  - Red flags and warnings
  - Recommendations for negotiation
- Powered by GPT-4 with specialized prompts

### **5. AI-Powered Personalization**

#### **AI Lesson Generation**
**Trigger**: Complete all 6 static lessons + pass all 6 quizzes

**Process**:
1. Analyzes user performance:
   - Average quiz scores
   - Weak categories (< 75% average)
   - Strong categories (> 85% average)
2. Generates advanced lesson with GPT-4:
   - 3 sections with detailed content
   - 2 quiz questions per section
   - Real-world case studies
   - Focuses on weak areas or advanced integration
3. Saves to database as `AIGeneratedLesson`
4. Appears in lesson list with "🤖 AI-Generated" badge

#### **AI Quiz Generation**
**Trigger**: Pass all static quizzes

**Process**:
1. Randomly selects category and difficulty
2. Generates 10 new questions with GPT-4
3. Adds to quiz list dynamically

---

## 🔄 User Progression System

### **Progression Flow**

```
1. User completes static lesson
   ├─ Reads all sections (marks as read)
   ├─ Answers all mini quizzes (2 per section)
   └─ Clicks "Save Progress" button
   
2. Backend saves to LessonProgress table
   ├─ Stores sections read
   ├─ Stores quiz answers
   └─ Marks completed = true
   
3. User takes corresponding quiz
   ├─ Answers 10 questions
   ├─ Submits quiz
   └─ Backend saves to QuizProgress table
   
4. System checks completion status
   ├─ Counts completed lessons (X/6)
   ├─ Counts passed quizzes (X/6)
   └─ Updates progress banner
   
5. When 6/6 lessons + 6/6 quizzes complete
   ├─ AI automatically generates new lesson
   ├─ Analyzes performance data
   ├─ Creates personalized content
   └─ Adds to lesson list
```

### **Progress Tracking Tables**

| Table | Purpose | Key Fields |
|-------|---------|------------|
| `LessonProgress` | Static lesson completion | userId, lessonId, completed, sectionsRead, quizAnswers |
| `QuizProgress` | Quiz results | userId, quizId, score, passed, answers |
| `InteractiveLessonProgress` | Interactive lesson completion | userId, lessonId, exploredClauses, decisions |
| `LearningProgress` | Overall XP and level | userId, totalXP, level, lessonsCompleted |
| `MasterySkill` | Skill progression | userId, skillName, level, xp |
| `Badge` | Achievements | userId, badgeId, earnedAt |

---

## 🎨 UI/UX Features

### **Learning Hub** (`app/(modules)/learn/page.tsx`)

**Tabs**:
1. **📚 Lessons** - Static and AI-generated lessons
2. **✅ Quizzes** - Static and AI-generated quizzes
3. **📄 Contract Analysis** - Upload and analyze contracts
4. **🎯 Interactive Lessons** - Scenario-based learning
5. **📊 Progress** - XP, level, mastery skills, badges

**Key UI Components**:
- Progress banner showing X/6 lessons and X/6 quizzes
- Lesson cards with difficulty badges and completion indicators
- Collapsible sections with animated chevrons
- Reading progress bar (fixed at top)
- Mini quiz sections with instant feedback
- Save button with loading state
- AI generation loading modal
- Responsive grid layouts

### **Design System**

**Colors** (Tailwind):
- Primary: `agent-blue` (#3B82F6)
- Secondary: `agent-cyan` (#06B6D4)
- Success: Green (#10B981)
- Warning: Yellow (#F59E0B)
- Danger: Red (#EF4444)
- Background: Dark gray (#111827, #1F2937)

**Typography**:
- Headings: Bold, white
- Body: Gray-300
- Subtext: Gray-400

---

## 🚀 Key Algorithms & Logic

### **Lesson Completion Detection**
```typescript
// Checks if all sections are read AND all quizzes answered
const allSectionsRead = checkedSections.size === selectedLesson.content.sections.length;
const totalQuizQuestions = selectedLesson.content.sections.reduce(
  (sum, section) => sum + section.quiz.length, 0
);
const allQuizzesAnswered = Object.keys(sectionQuizAnswers).length === totalQuizQuestions;
const isComplete = allSectionsRead && allQuizzesAnswered;
```

### **Quiz Score Calculation**
```typescript
export function calculateScore(quiz: Quiz, answers: number[]) {
  let correct = 0;
  quiz.questions.forEach((q, i) => {
    if (answers[i] === q.correctAnswer) correct++;
  });
  const score = Math.round((correct / quiz.questions.length) * 100);
  const passed = score >= quiz.passingScore;
  return { score, passed, correct, total: quiz.questions.length };
}
```

### **Performance Analysis for AI Generation**
```typescript
// Analyzes weak categories (< 75% average)
function analyzeWeakCategories(quizProgress: any[]): string[] {
  const categoryScores: Record<string, { total: number; count: number }> = {};
  
  quizProgress.forEach((quiz) => {
    const category = quiz.quizId.split("-")[0];
    if (!categoryScores[category]) {
      categoryScores[category] = { total: 0, count: 0 };
    }
    categoryScores[category].total += quiz.score;
    categoryScores[category].count += 1;
  });
  
  const averages = Object.entries(categoryScores).map(([category, data]) => ({
    category,
    average: data.total / data.count,
  }));
  
  return averages
    .filter((a) => a.average < 75)
    .sort((a, b) => a.average - b.average)
    .map((a) => a.category);
}
```

### **XP and Level Calculation**
```typescript
// XP required for each level increases exponentially
const xpForNextLevel = learningProgress.level * 100;
const newXP = learningProgress.totalXP + xpEarned;
let newLevel = learningProgress.level;

if (newXP >= xpForNextLevel) {
  newLevel += 1;
  // Award level-up badge
}
```

---

## 🤖 AI Integration Details

### **OpenAI Configuration**
```typescript
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
```

### **AI Lesson Generation Prompt**
```typescript
const prompt = `You are an expert sports agent educator. Based on the user's performance, create a new advanced lesson.

User Performance Summary:
- Completed all 6 foundational lessons
- Average quiz score: ${averageQuizScore}%
- Weak areas: ${weakCategories.join(", ")}
- Strong areas: ${strongCategories.join(", ")}

Create a NEW advanced lesson that:
1. Builds on the foundational knowledge
2. Focuses on improving weak areas
3. Includes real-world case studies
4. Challenges the user with complex situations

Return JSON with: title, category, difficulty, duration, introduction, sections (3), summary, resources
Each section has: title, content, keyPoints (4), quiz (2 questions)
`;
```

### **AI Models Used**
- **GPT-4**: Lesson generation, quiz generation, contract analysis
- **Temperature**: 0.8 (creative but consistent)
- **Response Format**: JSON object for structured data

---

## 🔐 Environment Variables

```env
# Database
DATABASE_URL="file:./dev.db"

# OpenAI
OPENAI_API_KEY="sk-..."

# Whop (Authentication & Payments)
WHOP_API_KEY="..."
WHOP_APP_ID="..."

# Next.js
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

---

## 📦 Dependencies

### **Production Dependencies**
```json
{
  "@prisma/client": "^6.19.2",      // Database ORM
  "@whop/sdk": "latest",             // Auth & payments
  "next": "^15.1.0",                 // React framework
  "openai": "^4.104.0",              // AI integration
  "pdf-parse-fork": "^1.2.0",        // PDF parsing
  "prisma": "^6.19.2",               // Database toolkit
  "react": "^19.0.0",                // UI library
  "react-dom": "^19.0.0",            // React DOM
  "react-markdown": "^9.0.0",        // Markdown rendering
  "zod": "^3.23.0"                   // Validation
}
```

### **Dev Dependencies**
```json
{
  "@types/node": "^20.0.0",
  "@types/react": "^19.0.0",
  "typescript": "^5.0.0",
  "tailwindcss": "^3.4.0",
  "autoprefixer": "^10.4.0",
  "postcss": "^8.4.0"
}
```

---

## 🚀 Setup & Installation

### **Prerequisites**
- Node.js 20.x or higher
- npm or yarn package manager
- OpenAI API key
- Whop account (for auth)

### **Installation Steps**

```bash
# 1. Clone repository
git clone <repository-url>
cd windsurf-project-9

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env with your API keys

# 4. Initialize database
npx prisma generate
npx prisma db push

# 5. Start development server
npm run dev

# 6. Open Prisma Studio (optional)
npm run db:studio
```

### **Database Commands**
```bash
# Push schema changes without migrations
npx prisma db push

# Create a migration
npx prisma migrate dev --name migration_name

# Generate Prisma client
npx prisma generate

# Open database GUI
npx prisma studio

# Reset database (WARNING: deletes all data)
npx prisma migrate reset
```

---

## 🏗️ Architecture Patterns

### **Frontend Architecture**
- **Component-Based**: Reusable UI components
- **Client Components**: Interactive features with "use client"
- **Server Components**: Static content and data fetching
- **State Management**: React hooks with local state
- **Routing**: Next.js App Router with file-based routing

### **Backend Architecture**
- **API Routes**: Serverless functions in `/app/api`
- **Database Access**: Prisma ORM with type safety
- **Error Handling**: Try-catch with detailed logging
- **Validation**: Zod schemas for request validation
- **Response Format**: Consistent JSON responses

### **Data Flow**
```
User Action (Frontend)
  ↓
API Route (Backend)
  ↓
Prisma Client
  ↓
SQLite Database
  ↓
Response (JSON)
  ↓
State Update (Frontend)
  ↓
UI Re-render
```

---

## 📊 Performance Considerations

### **Optimizations**
- **Code Splitting**: Next.js automatic code splitting
- **Lazy Loading**: Components load on demand
- **Caching**: API responses cached where appropriate
- **Database Indexing**: Unique indexes on userId + resourceId
- **Minimal Re-renders**: Optimized React state updates

### **Scalability**
- **Database**: Easy migration from SQLite to PostgreSQL
- **API Routes**: Serverless, auto-scales
- **Static Generation**: Lessons and quizzes are static data
- **CDN Ready**: Next.js optimized for Vercel deployment

---

## 🧪 Testing Approach

### **Manual Testing Flow**
1. Complete a static lesson (mark sections, answer quizzes)
2. Click "Save Progress" → Check database in Prisma Studio
3. Take corresponding quiz → Verify QuizProgress saved
4. Repeat for all 6 lessons
5. Verify AI lesson generation triggers
6. Check new AI lesson appears in list
7. Complete interactive lesson → Verify XP and level update

### **Database Verification**
- Open Prisma Studio: `npm run db:studio`
- Check tables: LessonProgress, QuizProgress, LearningProgress
- Verify data is being saved correctly
- Check timestamps and relationships

---

## 🐛 Known Issues & Solutions

### **Issue 1: Prisma Client Not Generated**
**Symptom**: `Property 'lessonProgress' does not exist`
**Solution**: 
```bash
Stop-Process -Name "node" -Force
npx prisma generate
npm run dev
```

### **Issue 2: Database Lock**
**Symptom**: `EPERM: operation not permitted`
**Solution**: Stop dev server before running Prisma commands

### **Issue 3: Migration Failed**
**Symptom**: `unrecognized token: "{"`
**Solution**: Use `npx prisma db push` instead of migrate for development

---

## 🔮 Future Enhancements

### **Planned Features**
1. **Multi-user Support**: Real authentication with Whop
2. **PostgreSQL Migration**: Production-ready database
3. **Real-time Collaboration**: WebSocket for live features
4. **Advanced Analytics**: Detailed performance dashboards
5. **Mobile App**: React Native version
6. **Video Lessons**: Embedded video content
7. **Peer Learning**: User-to-user mentorship
8. **Certification System**: Official credentials

### **Technical Improvements**
1. **Testing**: Jest + React Testing Library
2. **CI/CD**: GitHub Actions pipeline
3. **Monitoring**: Error tracking (Sentry)
4. **Performance**: React Query for data fetching
5. **Security**: Rate limiting, input sanitization
6. **Accessibility**: WCAG 2.1 AA compliance

---

## 📈 Metrics & Analytics

### **User Engagement Metrics**
- Lessons completed
- Quizzes passed
- Average quiz scores
- Time spent learning
- Streak days
- XP earned
- Level achieved

### **Content Metrics**
- Most popular lessons
- Hardest quizzes (lowest pass rate)
- Most explored interactive scenarios
- AI lesson generation frequency

---

## 🎯 Business Model

### **Subscription Tiers** (via Whop)
1. **Free Tier**: 
   - Access to 3 static lessons
   - 3 quizzes
   - Limited contract analysis

2. **Pro Tier** ($29/month):
   - All 6 static lessons
   - All quizzes
   - Unlimited contract analysis
   - AI-generated lessons
   - Interactive scenarios

3. **Enterprise Tier** ($99/month):
   - Everything in Pro
   - Custom lessons for agencies
   - Team management
   - Advanced analytics
   - Priority support

---

## 🔧 Development Workflow

### **Local Development**
```bash
# Start dev server
npm run dev

# Open Prisma Studio
npm run db:studio

# Update database schema
npx prisma db push

# Format code
npm run lint
```

### **Git Workflow**
```bash
# Feature branch
git checkout -b feature/new-feature

# Commit changes
git add .
git commit -m "feat: add new feature"

# Push and create PR
git push origin feature/new-feature
```

---

## 📝 Code Quality Standards

### **TypeScript**
- Strict mode enabled
- All functions typed
- No `any` types (except for complex API responses)
- Interface definitions for all data structures

### **React Best Practices**
- Functional components only
- Custom hooks for reusable logic
- Proper dependency arrays in useEffect
- Memoization where needed (useMemo, useCallback)

### **Code Style**
- 2-space indentation
- Single quotes for strings
- Semicolons required
- Descriptive variable names
- Comments for complex logic

---

## 🎓 Learning Outcomes

### **For Students**
- Contract negotiation fundamentals
- NCAA compliance knowledge
- Salary cap management
- Brand building strategies
- International deal structures
- Real-world scenario practice

### **For Developers**
- Next.js App Router patterns
- Prisma ORM usage
- OpenAI API integration
- State management in React
- API design best practices
- Database schema design

---

## 📞 Support & Documentation

### **Resources**
- Next.js Docs: https://nextjs.org/docs
- Prisma Docs: https://www.prisma.io/docs
- OpenAI API: https://platform.openai.com/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Whop SDK: https://docs.whop.com

### **Project Documentation**
- README.md: Setup and overview
- TECH_STACK_DOCUMENTATION.md: This document
- API documentation: In-code comments
- Database schema: prisma/schema.prisma

---

## 🎯 Success Metrics

### **Technical Metrics**
- ✅ 6 static lessons with 12 quiz questions each
- ✅ 6 corresponding quizzes with 10 questions each
- ✅ AI lesson generation system
- ✅ Progress tracking across all content types
- ✅ Interactive lesson system with decision trees
- ✅ Contract analysis with AI
- ✅ Gamification (XP, levels, badges, mastery skills)

### **User Experience Metrics**
- Completion rate: % of users finishing all 6 lessons
- Quiz pass rate: % of users passing quizzes
- AI lesson engagement: % of users accessing AI content
- Average session time: Time spent learning
- Return rate: % of users coming back

---

## 🔒 Security Considerations

### **Current Implementation**
- Environment variables for API keys
- No hardcoded secrets
- Input validation with Zod
- SQL injection prevention (Prisma ORM)
- XSS prevention (React escaping)

### **Production Requirements**
- HTTPS only
- Rate limiting on API routes
- CORS configuration
- Input sanitization
- Session management
- CSRF protection
- Content Security Policy

---

## 📊 Database Statistics

### **Current Data**
- **6 Static Lessons**: ~800 lines of content
- **6 Static Quizzes**: ~500 lines of questions
- **3 Interactive Lessons**: Scenario-based content
- **Total Quiz Questions**: 60 static + unlimited AI-generated

### **Storage Requirements**
- SQLite database: ~5MB (development)
- AI-generated content: ~2KB per lesson
- User progress data: ~1KB per user
- Estimated for 1000 users: ~10MB

---

## 🎬 Demo Scenarios

### **Scenario 1: New User Journey**
1. User signs up → Creates account
2. Views dashboard → Sees 0 XP, Level 1
3. Goes to Learn → Sees 6 lessons available
4. Completes first lesson → Earns completion badge
5. Takes quiz → Passes with 80%
6. Repeats for all 6 lessons
7. AI generates personalized lesson
8. User sees advanced content tailored to their weak areas

### **Scenario 2: Contract Analysis**
1. User uploads NBA contract PDF
2. AI analyzes document
3. Extracts key terms, clauses, red flags
4. Provides negotiation recommendations
5. User learns from real-world example

### **Scenario 3: Interactive Learning**
1. User starts interactive lesson
2. Explores contract clauses
3. Makes decisions at decision points
4. Sees consequences of choices
5. Earns XP and mastery skill points
6. Unlocks achievement badge
7. AI generates next lesson based on decisions

---

## 💡 Technical Highlights

### **Innovative Features**
1. **Adaptive AI Generation**: Lessons personalized to user performance
2. **Multi-modal Learning**: Static, interactive, and AI-generated content
3. **Gamification**: XP, levels, badges, mastery skills
4. **Real-time Feedback**: Instant quiz results and explanations
5. **Progress Persistence**: All actions saved to database
6. **Collapsible UI**: Better content organization
7. **Performance Analysis**: Identifies weak areas automatically

### **Code Quality**
- **Type Safety**: Full TypeScript coverage
- **Error Handling**: Comprehensive try-catch blocks
- **Logging**: Detailed console logs for debugging
- **Validation**: Zod schemas for data integrity
- **Modularity**: Separated concerns (lib/, components/, api/)

---

## 📚 Code Examples

### **Example 1: Lesson Component**
```typescript
// app/(modules)/learn/page.tsx
const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
const [checkedSections, setCheckedSections] = useState<Set<number>>(new Set());
const [sectionQuizAnswers, setSectionQuizAnswers] = useState<Record<string, number>>({});

// Detect completion
useEffect(() => {
  if (!selectedLesson) return;
  
  const allSectionsRead = checkedSections.size === selectedLesson.content.sections.length;
  const totalQuizQuestions = selectedLesson.content.sections.reduce(
    (sum, section) => sum + section.quiz.length, 0
  );
  const allQuizzesAnswered = Object.keys(sectionQuizAnswers).length === totalQuizQuestions;
  
  setIsLessonComplete(allSectionsRead && allQuizzesAnswered);
}, [checkedSections, sectionQuizAnswers, selectedLesson]);
```

### **Example 2: API Route**
```typescript
// app/api/lessons/progress/route.ts
export async function POST(req: Request) {
  const { userId, lessonId, sectionsRead, quizAnswers, completed } = await req.json();
  
  const progress = await prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId, lessonId } },
    update: {
      sectionsRead: JSON.stringify(sectionsRead),
      quizAnswers: JSON.stringify(quizAnswers),
      completed,
      completedAt: completed ? new Date() : null,
    },
    create: {
      userId,
      lessonId,
      sectionsRead: JSON.stringify(sectionsRead),
      quizAnswers: JSON.stringify(quizAnswers),
      completed,
      completedAt: completed ? new Date() : null,
    },
  });
  
  return NextResponse.json({ success: true, progress });
}
```

### **Example 3: AI Generation**
```typescript
// app/api/lessons/generate-ai/route.ts
const completion = await openai.chat.completions.create({
  model: "gpt-4",
  messages: [
    { role: "system", content: "You are an expert sports agent educator." },
    { role: "user", content: prompt }
  ],
  temperature: 0.8,
  response_format: { type: "json_object" },
});

const lessonContent = JSON.parse(completion.choices[0].message.content);
```

---

## 🎓 Educational Value

### **Learning Objectives**
1. **Contract Law**: Understanding sports contracts
2. **Negotiation**: Strategic negotiation tactics
3. **Compliance**: NCAA and league rules
4. **Finance**: Salary cap and financial planning
5. **Marketing**: Brand building and endorsements
6. **International**: Global sports market knowledge

### **Pedagogical Approach**
- **Scaffolded Learning**: Beginner → Intermediate → Advanced
- **Active Learning**: Quizzes and interactive scenarios
- **Immediate Feedback**: Instant quiz results with explanations
- **Personalization**: AI adapts to user performance
- **Gamification**: Motivates through XP and achievements
- **Real-world Application**: Contract analysis and case studies

---

## 🏆 Competitive Advantages

1. **AI-Powered Personalization**: Unique to each user
2. **Comprehensive Content**: 6 lessons + interactive + AI-generated
3. **Practical Skills**: Contract analysis tool
4. **Gamification**: Engaging progression system
5. **Modern Tech Stack**: Latest frameworks and tools
6. **Scalable Architecture**: Ready for growth

---

**Document Version**: 1.0  
**Last Updated**: March 15, 2026  
**Author**: Development Team  
**For**: Professor Review - Computer Science Department
