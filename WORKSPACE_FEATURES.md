# Agent Workspace - AI-Powered Features

## Overview
The Agent Workspace has been completely rebuilt with AI-powered features to help new agents manage their business efficiently.

## 🎯 Key Features

### 1. **Client Dashboards**
Each client now has a dedicated dashboard accessible by clicking their name.

**Features:**
- Contact information (email, phone)
- Activity statistics (contracts, tasks, reminders, advice requests)
- Tabbed interface for:
  - Overview
  - Tasks
  - Reminders
  - Contracts
  - Advice History
- Status tracking (active/inactive)
- Notes section

**Access:** Click on any client name in the workspace to view their dashboard

### 2. **AI-Powered Tasks**
Smart task management with AI suggestions.

**Features:**
- Manual task creation with priority levels (high/medium/low)
- AI-suggested tasks based on client context
- Task categories (contracts, compliance, client_management, business_development, marketing)
- Due date tracking
- Status management (todo, in_progress, completed)
- AI reasoning for suggested tasks

**AI Task Generation:**
- Click "🤖 Generate AI Tasks" button
- AI analyzes your clients and workload
- Suggests 3-5 high-priority, actionable tasks
- Each task includes reasoning for why it's important

**API Endpoints:**
- `POST /api/workspace/tasks` - Create task
- `GET /api/workspace/tasks?userId={id}&clientId={id}` - Fetch tasks
- `PATCH /api/workspace/tasks` - Update task status
- `POST /api/workspace/tasks/suggest` - Generate AI task suggestions

### 3. **Smart Reminders**
Reminder system with SMS and email notifications.

**Features:**
- Create reminders with due dates
- Priority levels (high/medium/low)
- Link reminders to specific clients
- Notification tracking
- Status management (pending/completed)

**Notification System:**
- Configure email and phone number in Settings
- Enable/disable email notifications
- Enable/disable SMS notifications
- Set reminder lead time (hours before due date)
- Automatic notifications sent based on preferences

**API Endpoints:**
- `POST /api/workspace/reminders` - Create reminder
- `GET /api/workspace/reminders?userId={id}` - Fetch reminders
- `PATCH /api/workspace/reminders` - Update reminder
- `POST /api/workspace/notifications/send` - Send notification
- `GET /api/workspace/notifications/send?userId={id}` - Check upcoming reminders

### 4. **AI Advice Audit Trail**
Get AI-powered advice and maintain a compliance audit trail.

**Features:**
- Ask questions and get expert AI advice
- Automatic categorization (contracts, negotiation, compliance, client_management, general)
- Confidence scoring
- Client-specific context awareness
- Searchable history
- Helpful/not helpful feedback
- Compliance documentation

**How It Works:**
1. Click "Ask AI for Advice"
2. Enter your question
3. AI analyzes question with client context (if applicable)
4. Provides detailed, actionable advice
5. Automatically logged for audit trail

**API Endpoints:**
- `POST /api/workspace/advice` - Get AI advice
- `GET /api/workspace/advice?userId={id}&clientId={id}` - Fetch advice history
- `PATCH /api/workspace/advice` - Mark advice as helpful/not helpful

### 5. **Notification Preferences**
Configure how you receive reminders.

**Settings:**
- Email address for notifications
- Phone number for SMS notifications
- Enable/disable email notifications
- Enable/disable SMS notifications
- Reminder lead time (default: 24 hours)

**API Endpoint:**
- `GET /api/workspace/notifications/preferences?userId={id}` - Get preferences
- `POST /api/workspace/notifications/preferences` - Update preferences

## 📊 Database Schema

### Client Model
```prisma
model Client {
  id        String   @id @default(cuid())
  name      String
  sport     String
  email     String?
  phone     String?
  status    String @default("active")
  notes     String?
  userId    String
  contracts Contract[]
  reminders Reminder[]
  tasks     Task[]
  adviceLog AdviceLog[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### Task Model
```prisma
model Task {
  id          String   @id @default(cuid())
  title       String
  description String?
  dueDate     DateTime?
  priority    String @default("medium")
  status      String @default("todo")
  category    String?
  clientId    String?
  userId      String
  aiSuggested Boolean @default(false)
  aiReasoning String?
  completedAt DateTime?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

### Reminder Model
```prisma
model Reminder {
  id               String   @id @default(cuid())
  title            String
  description      String?
  dueDate          DateTime
  priority         String @default("medium")
  status           String @default("pending")
  clientId         String?
  userId           String
  notificationSent Boolean @default(false)
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt
}
```

### AdviceLog Model
```prisma
model AdviceLog {
  id         String   @id @default(cuid())
  question   String
  advice     String
  category   String
  confidence Float?
  clientId   String?
  userId     String
  helpful    Boolean?
  createdAt  DateTime @default(now())
}
```

### NotificationPreferences Model
```prisma
model NotificationPreferences {
  id               String   @id @default(cuid())
  userId           String   @unique
  email            String?
  phone            String?
  emailEnabled     Boolean @default(true)
  smsEnabled       Boolean @default(false)
  reminderLeadTime Int @default(24)
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt
}
```

## 🔧 Setup Instructions

### 1. Database Migration
```bash
npx prisma db push
```

### 2. Install Dependencies (Optional - for SMS/Email)
```bash
npm install resend twilio
```

### 3. Environment Variables
Add to `.env`:
```env
# Required
OPENAI_API_KEY=your_openai_key

# Optional - for email notifications
RESEND_API_KEY=your_resend_key

# Optional - for SMS notifications
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE_NUMBER=your_twilio_number
```

## 🚀 Usage Examples

### Create a Client with Dashboard
```typescript
const client = {
  name: "LeBron James",
  sport: "basketball",
  email: "lebron@example.com",
  phone: "+1234567890",
  notes: "Superstar client, contract renewal in 2025"
};
// Click client name to access dashboard
```

### Generate AI Tasks
```typescript
// Click "🤖 Generate AI Tasks" button
// AI will analyze your workload and suggest:
// - "Review contract renewal options for LeBron James"
// - "Schedule compliance training session"
// - "Follow up on endorsement deal negotiations"
```

### Get AI Advice
```typescript
const question = "How should I structure a rookie contract with performance bonuses?";
// AI provides detailed advice considering:
// - Current market conditions
// - Salary cap implications
// - Performance metrics
// - Compliance requirements
```

### Set Up Notifications
```typescript
const preferences = {
  email: "agent@example.com",
  phone: "+1234567890",
  emailEnabled: true,
  smsEnabled: true,
  reminderLeadTime: 24 // hours
};
// Receive notifications 24 hours before reminders are due
```

## 📱 Notification System

### Email Notifications
Uses Resend API to send professional email reminders.

**Email Template:**
- Subject: "Reminder: {title}"
- Content includes: title, description, client name, due date, priority

### SMS Notifications
Uses Twilio API to send text message reminders.

**SMS Format:**
```
Reminder: {title} ({client}) - Due: {date}
```

### Automatic Notification Checking
Set up a cron job or scheduled task to check for upcoming reminders:
```bash
# Check every hour for reminders due within lead time
GET /api/workspace/notifications/send?userId={id}
```

## 🎨 UI Components

### Workspace Tabs
- **Clients** - View and manage all clients
- **Tasks** - View all tasks with AI suggestions
- **Reminders** - Manage reminders and notifications
- **Advice** - AI advice audit trail
- **Settings** - Notification preferences

### Client Dashboard Tabs
- **Overview** - Quick stats and recent activity
- **Tasks** - Client-specific tasks
- **Reminders** - Client-specific reminders
- **Contracts** - All contracts for this client
- **Advice** - Advice history for this client

## 🤖 AI Features

### Task Suggestions
AI analyzes:
- Client portfolio
- Pending tasks
- Contract deadlines
- Industry best practices
- Compliance requirements

Suggests tasks for:
- Contract renewals
- Compliance deadlines
- Client follow-ups
- Business development
- Marketing opportunities

### Advice System
AI provides guidance on:
- Contract negotiation strategies
- Compliance questions
- Client management
- Business development
- Marketing and branding

Context-aware:
- Uses client-specific information
- Considers contract history
- References pending tasks
- Applies industry knowledge

## 📈 Best Practices

1. **Client Dashboards**
   - Keep client notes updated
   - Review dashboards before meetings
   - Track all client interactions

2. **Tasks**
   - Use AI suggestions as starting point
   - Set realistic due dates
   - Update status regularly
   - Review AI reasoning for learning

3. **Reminders**
   - Set appropriate lead times
   - Use priority levels effectively
   - Link to specific clients when relevant

4. **Advice Audit Trail**
   - Ask specific questions
   - Mark advice as helpful/not helpful
   - Review history before similar situations
   - Use for compliance documentation

5. **Notifications**
   - Test email/SMS before relying on them
   - Adjust lead time based on your schedule
   - Keep contact information current

## 🔒 Security & Compliance

- All advice logged for audit trail
- Client data encrypted at rest
- Notification preferences user-controlled
- GDPR-compliant data handling
- Secure API endpoints

## 🆘 Troubleshooting

### Notifications Not Sending
1. Check API keys in `.env`
2. Verify email/phone in preferences
3. Ensure notifications are enabled
4. Check notification lead time settings

### AI Features Not Working
1. Verify `OPENAI_API_KEY` is set
2. Check API quota/limits
3. Review error logs in console

### Client Dashboard Not Loading
1. Ensure client ID is valid
2. Check database connection
3. Verify Prisma client is generated

## 📚 Additional Resources

- [Prisma Documentation](https://www.prisma.io/docs)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Resend Documentation](https://resend.com/docs)
- [Twilio Documentation](https://www.twilio.com/docs)

---

**Built with AI to help agents succeed! 🚀**
