import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { clientId, userId } = await req.json();

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "OpenAI API key not configured" }, { status: 500 });
    }

    // Get client data if provided
    let context = "";
    if (clientId) {
      const client = await prisma.client.findUnique({
        where: { id: clientId },
        include: {
          contracts: true,
          tasks: {
            where: { status: { not: "completed" } },
          },
          reminders: {
            where: { status: "pending" },
          },
        },
      }) as any;

      if (client) {
        context = `
Client: ${client.name}
Sport: ${client.sport}
Status: ${client.status}
Active Contracts: ${client.contracts?.length || 0}
Pending Tasks: ${client.tasks?.length || 0}
Upcoming Reminders: ${client.reminders?.length || 0}
Notes: ${client.notes || 'None'}

Recent Contracts:
${client.contracts?.slice(0, 3).map((c: any) => `- ${c.title}`).join('\n') || '- No contracts yet'}
`;
      }
    } else {
      // Get comprehensive user context to understand their journey stage
      const [clients, allTasks, contracts, adviceLogs] = await Promise.all([
        prisma.client.findMany({
          where: { userId },
          include: {
            contracts: true,
            tasks: true,
            reminders: true,
          },
        }) as any,
        prisma.task.findMany({
          where: { userId },
          orderBy: { createdAt: 'desc' },
          take: 20,
        }) as any,
        prisma.contract.findMany({
          where: { userId },
        }),
        prisma.adviceLog.findMany({
          where: { userId },
          orderBy: { createdAt: 'desc' },
          take: 5,
        }) as any,
      ]);

      const completedTasks = allTasks.filter((t: any) => t.status === 'completed').length;
      const totalTasks = allTasks.length;
      const completionRate = totalTasks > 0 ? (completedTasks / totalTasks * 100).toFixed(0) : 0;
      
      // Determine journey stage
      let journeyStage = "beginner";
      if (clients.length === 0) {
        journeyStage = "getting_started";
      } else if (clients.length < 3 && contracts.length === 0) {
        journeyStage = "building_foundation";
      } else if (clients.length >= 3 && contracts.length < 2) {
        journeyStage = "growing_roster";
      } else if (contracts.length >= 2) {
        journeyStage = "established_agent";
      }

      context = `
AGENT JOURNEY STAGE: ${journeyStage}

Current Portfolio:
- Total Clients: ${clients.length}
- Active Clients: ${clients.filter((c: any) => c.status === 'active').length}
- Total Contracts: ${contracts.length}
- Pending Tasks: ${allTasks.filter((t: any) => t.status !== 'completed').length}
- Task Completion Rate: ${completionRate}%
- Recent Advice Requests: ${adviceLogs.length}

Recent Activity:
${allTasks.slice(0, 3).map((t: any) => `- ${t.title} (${t.status})`).join('\n') || '- No recent tasks'}

Client Breakdown:
${clients.slice(0, 5).map((c: any) => `- ${c.name} (${c.sport}) - ${c.contracts?.length || 0} contracts`).join('\n') || '- No clients yet'}
`;
    }

    const prompt = `You are an AI assistant helping a sports agent manage their workload efficiently. Based on the agent's current journey stage and portfolio, suggest 3-5 high-priority tasks that will help them progress to the next level.

${context}

IMPORTANT: Tailor your suggestions to their journey stage:
- "getting_started": Focus on foundational tasks like identifying potential clients, building marketing materials, learning compliance basics
- "building_foundation": Focus on client outreach, initial contract preparation, establishing processes
- "growing_roster": Focus on client retention, contract negotiations, expanding network
- "established_agent": Focus on optimizing operations, high-value deals, mentorship, scaling business

Suggest tasks that are:
1. Specific and actionable
2. Appropriate for their current journey stage
3. Build on their existing progress and clients
4. Aligned with best practices for sports agents
5. Realistic and achievable within the suggested timeframe

For each task, provide:
- Title (brief, action-oriented)
- Description (detailed explanation that references their specific situation)
- Priority (high/medium/low)
- Category (contracts/compliance/client_management/business_development/marketing)
- Suggested due date (in days from now)
- Reasoning (why this task is important for their current stage)

Return ONLY valid JSON in this format:
{
  "tasks": [
    {
      "title": "Task title",
      "description": "Detailed description",
      "priority": "high|medium|low",
      "category": "category",
      "dueInDays": 3,
      "reasoning": "Why this task matters at this stage"
    }
  ]
}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content: "You are an expert sports agent advisor. Suggest practical, high-value tasks that help agents manage their business effectively. Return only valid JSON.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.8,
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(completion.choices[0].message.content || "{}");

    // Create suggested tasks in database
    const createdTasks = [];
    for (const taskData of result.tasks || []) {
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + (taskData.dueInDays || 7));

      const task = await prisma.task.create({
        data: {
          title: taskData.title,
          description: taskData.description,
          priority: taskData.priority,
          category: taskData.category,
          dueDate,
          clientId,
          userId,
          aiSuggested: true,
          aiReasoning: taskData.reasoning,
        },
        include: {
          client: true,
        },
      });

      createdTasks.push(task);
    }

    return NextResponse.json({ tasks: createdTasks });
  } catch (error) {
    console.error("Task suggestion error:", error);
    return NextResponse.json({ error: "Failed to suggest tasks" }, { status: 500 });
  }
}
