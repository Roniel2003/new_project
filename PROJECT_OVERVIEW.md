# AgentOS - Sports Agent Training Platform
## Quick Reference Guide for Professor Meeting

---

## 🎯 Project Summary

**AgentOS** is a full-stack web application that trains aspiring sports agents through interactive lessons, AI-powered personalization, and gamification. Built with Next.js 15, React 19, Prisma ORM, and OpenAI GPT-4.

**Live Demo**: http://localhost:3000  
**Database GUI**: http://localhost:5555 (Prisma Studio)

---

## 📊 Project Stats

- **Total Lines of Code**: ~5,000+
- **Main Learning Interface**: 1,500+ lines (`app/(modules)/learn/page.tsx`)
- **Lesson Content**: 800+ lines (`lib/lessons.ts`)
- **Quiz Content**: 500+ lines (`lib/quizzes.ts`)
- **Database Models**: 12 tables (245 lines schema)
- **API Endpoints**: 15+ routes
- **Static Lessons**: 6 foundational lessons
- **Quiz Questions**: 72 static + unlimited AI-generated
- **Interactive Lessons**: 3 scenario-based lessons

---

## 🛠️ Tech Stack at a Glance

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Frontend** | Next.js | 15.1.0 | React framework with App Router |
| | React | 19.0.0 | UI library |
| | TypeScript | 5.x | Type safety |
| | Tailwind CSS | 3.4.0 | Styling |
| **Backend** | Next.js API Routes | 15.1.0 | Serverless functions |
| | Prisma ORM | 6.19.2 | Database toolkit |
| | SQLite | - | Development database |
| **AI** | OpenAI GPT-4 | 4.104.0 | Lesson/quiz generation, contract analysis |
| **Auth** | Whop SDK | Latest | Authentication & payments |
| **Validation** | Zod | 3.23.0 | Schema validation |
| **PDF** | pdf-parse-fork | 1.2.0 | Contract parsing |

---

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open database GUI
npm run db:studio

# Update database schema
npx prisma db push

# Generate Prisma client
npx prisma generate
```

---

## 📁 Project Structure

```
windsurf-project-9/
├── app/                          # Next.js App Router
│   ├── (modules)/               # Feature modules
│   │   ├── learn/               # Learning hub (main feature)
│   │   ├── dashboard/           # User dashboard
│   │   ├── clients/             # Client management
│   │   ├── deals/               # Deal tracking
│   │   ├── network/             # Networking
│   │   └── settings/            # Settings
│   ├── api/                     # Backend API Routes
│   │   ├── contracts/analyze/   # AI contract analysis
│   │   ├── quiz/progress/       # Quiz tracking
│   │   ├── lessons/progress/    # Lesson tracking
│   │   └── learn/interactive/   # Interactive lessons
│   └── layout.tsx               # Root layout
├── components/                   # Reusable UI
├── lib/                         # Data & utilities
├── prisma/                      # Database
└── public/                      # Static assets
```

---

## 🎓 Core Features

### **1. Static Lessons (6 Foundational)**
Each lesson includes:
- 3 detailed sections with in-depth content
- 4 key points per section
- 2 quiz questions per section (12 total per lesson)
- External resources
- Collapsible UI with progress tracking
- Save button appears when complete

**Lessons**:
1. Contract Fundamentals (15 min, Beginner)
2. Negotiation Strategies (30 min, Intermediate)
3. NCAA Compliance Rules (18 min, Beginner)
4. Salary Cap Management (25 min, Intermediate)
5. Brand Building (22 min, Intermediate)
6. International Deals (28 min, Advanced)

### **2. Quizzes (6 Corresponding)**
- 10 multiple-choice questions each
- Instant feedback with explanations
- 70% passing score
- Progress tracking
- AI quizzes unlock after completion

### **3. Interactive Lessons**
- Scenario-based learning
- Decision trees with multiple paths
- Contract clause exploration
- XP rewards and skill progression
- AI generates new lessons based on performance

### **4. Contract Analysis**
- Upload PDF or paste text
- AI extracts key terms, clauses, red flags
- Risk assessment and recommendations
- Powered by GPT-4

### **5. AI Personalization**
- **Trigger**: Complete all 6 lessons + pass all 6 quizzes
- **Analyzes**: Quiz scores, weak/strong areas
- **Generates**: Advanced lesson tailored to user
- **Adapts**: Content focuses on improvement areas

---

## 🔄 User Progression Flow

```
1. Complete Static Lesson
   ├─ Read all 3 sections (mark as read)
   ├─ Answer all 6 mini quizzes (2 per section)
   └─ Click "Save Progress" button
   
2. Backend Saves to Database
   ├─ LessonProgress table
   ├─ Stores sections read: [0, 1, 2]
   ├─ Stores quiz answers: {"0-0": 1, "0-1": 2, ...}
   └─ Marks completed = true
   
3. Take Corresponding Quiz
   ├─ Answer 10 questions
   ├─ Submit quiz
   └─ Backend saves to QuizProgress table
   
4. System Checks Completion
   ├─ Counts completed lessons (X/6)
   ├─ Counts passed quizzes (X/6)
   └─ Updates progress banner
   
5. When 6/6 Complete
   ├─ AI analyzes performance
   ├─ Generates personalized lesson (GPT-4)
   ├─ Saves to AIGeneratedLesson table
   └─ Displays with "🤖 AI-Generated" badge
```

---

## 🗄️ Database Schema

### **12 Models**

1. **User** - Accounts and subscriptions
2. **LessonProgress** - Static lesson tracking
3. **QuizProgress** - Quiz results
4. **InteractiveLessonProgress** - Interactive tracking
5. **LearningProgress** - Overall XP/level
6. **MasterySkill** - Skill progression
7. **Badge** - Achievements
8. **AIGeneratedLesson** - AI lessons
9. **AIGeneratedQuiz** - AI quizzes
10. **Client** - Client management
11. **Deal** - Deal tracking
12. **NotificationPreferences** - User settings

**Key Tables for Learning System**:

```prisma
// Static lesson completion
model LessonProgress {
  id              String    @id @default(cuid())
  userId          String
  lessonId        String
  completed       Boolean   @default(false)
  sectionsRead    String    @default("[]")
  quizAnswers     String    @default("{}")
  completedAt     DateTime?
  
  @@unique([userId, lessonId])
}

// Quiz results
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

// Overall progress
model LearningProgress {
  id                String   @id @default(cuid())
  userId            String   @unique
  totalXP           Int      @default(0)
  level             Int      @default(1)
  lessonsCompleted  Int      @default(0)
  quizzesCompleted  Int      @default(0)
  averageScore      Float    @default(0)
  streak            Int      @default(0)
}
```

---

## 🔌 API Endpoints

### **Lesson Management**
```
POST   /api/lessons/progress              # Save lesson completion
GET    /api/lessons/progress?userId={id}  # Fetch user progress
GET    /api/lessons/check-completion      # Check if all complete
POST   /api/lessons/generate-ai           # Generate AI lesson
GET    /api/lessons/generate-ai           # Fetch AI lessons
```

### **Quiz Management**
```
POST   /api/quiz/progress                 # Save quiz results
GET    /api/quiz/progress?userId={id}     # Fetch quiz history
POST   /api/quiz/generate                 # Generate AI quiz
GET    /api/quiz/generate                 # Fetch AI quizzes
```

### **Interactive Lessons**
```
GET    /api/learn/interactive?userId={id} # Fetch progress & skills
POST   /api/learn/interactive             # Complete lesson
POST   /api/learn/generate                # Generate AI lesson
```

### **Contract Analysis**
```
POST   /api/contracts/analyze             # Analyze contract
```

---

## 🤖 AI Integration

### **OpenAI GPT-4 Features**

**1. Lesson Generation**
- Analyzes user performance (quiz scores, weak areas)
- Generates personalized advanced lesson
- 3 sections with 2 quizzes each
- Focuses on improvement areas
- Real-world case studies

**2. Quiz Generation**
- Creates 10 new questions
- Adaptive difficulty
- Category-specific content
- Instant feedback

**3. Contract Analysis**
- Extracts key terms and clauses
- Identifies red flags
- Provides risk assessment
- Offers negotiation recommendations

**Example AI Prompt**:
```typescript
const prompt = `You are an expert sports agent educator.

User Performance:
- Completed all 6 foundational lessons
- Average quiz score: ${averageScore}%
- Weak areas: ${weakCategories.join(", ")}
- Strong areas: ${strongCategories.join(", ")}

Create an advanced lesson that:
1. Builds on foundational knowledge
2. Focuses on improving weak areas
3. Includes real-world case studies
4. Challenges with complex situations

Return JSON with: title, category, difficulty, sections (3), 
each with content, keyPoints (4), quiz (2 questions)`;
```

---

## 🎨 UI/UX Features

### **Learning Hub Interface**

**5 Tabs**:
1. **📚 Lessons** - Static and AI-generated
2. **✅ Quizzes** - Static and AI-generated
3. **📄 Contract Analysis** - Upload/analyze
4. **🎯 Interactive Lessons** - Scenarios
5. **📊 Progress** - XP, level, skills, badges

**Key UI Components**:
- Progress banner (X/6 lessons, X/6 quizzes)
- Lesson cards with difficulty badges
- Collapsible sections with animations
- Reading progress bar (fixed at top)
- Mini quiz sections with instant feedback
- Save button (appears when complete)
- AI generation loading modal
- Responsive grid layouts

**Design System**:
- **Colors**: Blue/Cyan gradient theme
- **Dark Mode**: Default dark background
- **Responsive**: Mobile-first design
- **Animations**: Smooth transitions

---

## 💻 Code Examples

### **Lesson Completion Detection**
```typescript
// app/(modules)/learn/page.tsx
useEffect(() => {
  if (!selectedLesson) return;
  
  const allSectionsRead = checkedSections.size === 
    selectedLesson.content.sections.length;
    
  const totalQuizQuestions = selectedLesson.content.sections.reduce(
    (sum, section) => sum + section.quiz.length, 0
  );
  
  const allQuizzesAnswered = 
    Object.keys(sectionQuizAnswers).length === totalQuizQuestions;
  
  setIsLessonComplete(allSectionsRead && allQuizzesAnswered);
}, [checkedSections, sectionQuizAnswers, selectedLesson]);
```

### **Save Lesson Progress**
```typescript
// app/api/lessons/progress/route.ts
export async function POST(req: Request) {
  const { userId, lessonId, sectionsRead, quizAnswers, completed } = 
    await req.json();
  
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
    },
  });
  
  return NextResponse.json({ success: true, progress });
}
```

### **AI Lesson Generation**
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

await prisma.aIGeneratedLesson.create({
  data: {
    userId,
    lessonId: `ai-lesson-${Date.now()}`,
    title: lessonContent.title,
    content: JSON.stringify(lessonContent),
    performanceInsights: { averageQuizScore, weakCategories },
  },
});
```

---

## 📊 Key Algorithms

### **Performance Analysis**
```typescript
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
  
  return Object.entries(categoryScores)
    .map(([category, data]) => ({
      category,
      average: data.total / data.count,
    }))
    .filter((a) => a.average < 75)
    .sort((a, b) => a.average - b.average)
    .map((a) => a.category);
}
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

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

---

## 🧪 Testing the System

### **Manual Test Flow**

1. **Start the app**:
   ```bash
   npm run dev
   ```

2. **Complete a lesson**:
   - Go to Learn → Lessons tab
   - Click "Start Lesson" on any lesson
   - Expand each section
   - Click "Mark as Read" for each section
   - Answer all 2 quiz questions per section
   - Click "Save Progress" button when it appears

3. **Verify in database**:
   ```bash
   npm run db:studio
   ```
   - Check `LessonProgress` table
   - Should see record with `completed = true`

4. **Take the quiz**:
   - Go to Quizzes tab
   - Take the corresponding quiz
   - Pass with 70%+ score

5. **Check progress**:
   - Go back to Lessons tab
   - Progress banner should show "1/6 lessons completed"
   - Lesson should have "✓ Done" badge

6. **Repeat for all 6 lessons**

7. **AI generation**:
   - When 6/6 lessons + 6/6 quizzes complete
   - AI automatically generates new lesson
   - Alert shows new lesson title
   - New lesson appears with "🤖 AI-Generated" badge

### **Browser Console Logs**

The system includes detailed logging:
```
Saving lesson progress for: contract-fundamentals
Sections read: [0, 1, 2]
Quiz answers: {"0-0": 1, "0-1": 2, ...}
Save response: {success: true, progress: {...}}
Completion status updated: {completedLessons: 1, totalLessons: 6, ...}
```

---

## 📈 Project Metrics

### **Content Statistics**
- **6 Static Lessons**: ~800 lines of educational content
- **72 Quiz Questions**: 6 lessons × 12 questions each
- **60 Main Quiz Questions**: 6 quizzes × 10 questions each
- **3 Interactive Lessons**: Scenario-based learning
- **Unlimited AI Content**: Generated based on performance

### **Code Statistics**
- **Main Learning Interface**: 1,500+ lines
- **API Routes**: 15+ endpoints
- **Database Models**: 12 tables
- **Total Project**: ~5,000+ lines of code

### **User Engagement Metrics**
- Lessons completed
- Quizzes passed
- Average quiz scores
- XP earned
- Level achieved
- Badges unlocked
- AI lessons generated

---

## 🏆 Technical Highlights

### **Innovative Features**
1. **Adaptive AI Generation**: Lessons personalized to performance
2. **Multi-modal Learning**: Static, interactive, AI-generated
3. **Gamification**: XP, levels, badges, mastery skills
4. **Real-time Feedback**: Instant quiz results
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

## 🚀 Deployment Considerations

### **Production Checklist**
- [ ] Migrate from SQLite to PostgreSQL
- [ ] Set up environment variables on hosting platform
- [ ] Configure Whop authentication
- [ ] Set up OpenAI API billing
- [ ] Enable HTTPS
- [ ] Configure CORS
- [ ] Set up rate limiting
- [ ] Add error monitoring (Sentry)
- [ ] Set up CI/CD pipeline
- [ ] Configure CDN for static assets

### **Recommended Hosting**
- **Frontend/Backend**: Vercel (Next.js optimized)
- **Database**: Supabase or Neon (PostgreSQL)
- **File Storage**: AWS S3 or Vercel Blob
- **Monitoring**: Vercel Analytics + Sentry

---

## 📚 Learning Outcomes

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
- TypeScript best practices

---

## 🎯 Business Model

### **Subscription Tiers** (via Whop)

**Free Tier**:
- 3 static lessons
- 3 quizzes
- Limited contract analysis

**Pro Tier** ($29/month):
- All 6 static lessons
- All quizzes
- Unlimited contract analysis
- AI-generated lessons
- Interactive scenarios

**Enterprise Tier** ($99/month):
- Everything in Pro
- Custom lessons for agencies
- Team management
- Advanced analytics
- Priority support

---

## 🔮 Future Enhancements

### **Planned Features**
1. Multi-user authentication (Whop integration)
2. PostgreSQL migration for production
3. Real-time collaboration features
4. Advanced analytics dashboard
5. Mobile app (React Native)
6. Video lessons
7. Peer learning/mentorship
8. Certification system

### **Technical Improvements**
1. Unit testing (Jest + React Testing Library)
2. E2E testing (Playwright)
3. CI/CD pipeline (GitHub Actions)
4. Error monitoring (Sentry)
5. Performance optimization (React Query)
6. Accessibility (WCAG 2.1 AA)
7. Internationalization (i18n)

---

## 📞 Documentation Resources

- **Full Tech Stack**: See `TECH_STACK_DOCUMENTATION.md`
- **Next.js Docs**: https://nextjs.org/docs
- **Prisma Docs**: https://www.prisma.io/docs
- **OpenAI API**: https://platform.openai.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs

---

## 🎬 Demo Walkthrough

### **For Professor Meeting**

1. **Show the Learning Hub** (http://localhost:3000/learn)
   - Point out the 5 tabs
   - Show progress banner (X/6 lessons, X/6 quizzes)

2. **Complete a Lesson**
   - Open any lesson
   - Show collapsible sections
   - Demonstrate mini quizzes
   - Show save button appearing when complete

3. **Check Database** (http://localhost:5555)
   - Open Prisma Studio
   - Show `LessonProgress` table
   - Point out the saved data

4. **Take a Quiz**
   - Go to Quizzes tab
   - Complete a quiz
   - Show instant feedback
   - Show QuizProgress in database

5. **Show AI Generation**
   - Explain the 6/6 completion requirement
   - Show how AI analyzes performance
   - Demonstrate AI-generated lesson (if available)

6. **Review Code**
   - Show main learning interface (`app/(modules)/learn/page.tsx`)
   - Show API routes (`app/api/lessons/progress/route.ts`)
   - Show database schema (`prisma/schema.prisma`)
   - Show lesson data (`lib/lessons.ts`)

---

**Document Version**: 1.0  
**Last Updated**: March 15, 2026  
**Prepared For**: Professor Meeting - Computer Science Department  
**Project**: AgentOS - Sports Agent Training Platform
