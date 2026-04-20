# Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

## Setup (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
Create a `.env` file in the root directory:
```env
DATABASE_URL="file:./dev.db"
OPENAI_API_KEY="your-openai-api-key-here"
```

### 3. Initialize Database
```bash
npx prisma generate
npx prisma migrate dev
```

### 4. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` to see the app.

---

## First Steps

### Test the Interactive Lessons
1. Navigate to **Interactive Lessons** tab
2. Click on **NBA Rookie Contract Analysis**
3. Explore all 5 clauses (click each one)
4. Go to **Decision Points** tab and make both decisions
5. Click **Complete Lesson** button
6. Wait 60-90 seconds for AI to generate your personalized next lesson
7. New lesson loads automatically - ready to start!

### Test the Negotiation Simulator
1. Navigate to **Negotiate** page
2. Select a scenario (NBA Rookie, NFL Veteran, or Endorsement)
3. Choose difficulty and counterparty style
4. Click **Start Negotiation**
5. Send messages and receive real-time coaching
6. Complete the negotiation to see your deal quality score

### Test the Workspace
1. Navigate to **Workspace** page
2. Add a client (name, sport, contact info)
3. Click on the client to see their dashboard
4. Add tasks and reminders
5. Ask for AI advice about agent-specific questions

---

## Key Features to Demo

### 🎓 Adaptive Learning
- Complete lessons to trigger AI generation
- Each new lesson targets your weakest skills
- Progressive difficulty as you improve

### 🤝 Live Negotiation Practice
- Real-time AI counterparty
- Instant coaching feedback
- Multiple scenarios and difficulty levels

### 💼 Agent Workspace
- Client management
- AI-suggested tasks
- Smart reminders
- Expert advice system

---

## Common Issues

### Prisma Errors
If you see TypeScript errors about Prisma models:
```bash
npx prisma generate
```
Then restart your dev server.

### AI Generation Timeout
If lesson generation takes too long:
- Check your OpenAI API key is valid
- Check your internet connection
- Generation typically takes 60-90 seconds

### Database Issues
To reset the database:
```bash
npx prisma migrate reset
```
**Warning**: This deletes all data!

---

## Development Tools

### View Database
```bash
npx prisma studio
```
Opens a GUI to view and edit database records.

### Check Logs
Watch the terminal where `npm run dev` is running for:
- API request logs
- AI generation progress
- Error messages

---

## Next Steps

1. Review `MVP_HANDOFF.md` for complete documentation
2. Check `README.md` for feature details
3. Explore the codebase structure
4. Test all major features
5. Review the database schema in `prisma/schema.prisma`

---

## Support

For questions or issues:
- Check `MVP_HANDOFF.md` for detailed documentation
- Review API endpoint documentation
- Check server logs for errors
- Ensure environment variables are set correctly

---

**Ready to build!** The MVP is fully functional and ready for extension.
