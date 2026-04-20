import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { question, userId, clientId } = await req.json();
    console.log("Advice request received:", { question, userId, clientId });

    if (!question || !userId) {
      console.error("Missing required fields:", { question: !!question, userId: !!userId });
      return NextResponse.json({ error: "Question and userId are required" }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.error("OpenAI API key not configured");
      return NextResponse.json({ 
        error: "OpenAI API key not configured",
        details: "The OPENAI_API_KEY environment variable is not set. Please add it to your .env file and restart the server."
      }, { status: 500 });
    }
    
    console.log("OpenAI API key found, length:", apiKey.length);
    console.log("Calling OpenAI API...");

    // Get client context if provided
    let clientContext = "";
    if (clientId) {
      try {
        const client = await prisma.client.findUnique({
          where: { id: clientId },
          include: {
            contracts: true,
            tasks: true,
            reminders: true,
          },
        }) as any;

        if (client) {
          clientContext = `
Client Context:
- Name: ${client.name}
- Sport: ${client.sport}
- Active Contracts: ${client.contracts?.length || 0}
- Pending Tasks: ${client.tasks?.filter((t: any) => t.status !== 'completed').length || 0}
`;
        }
      } catch (clientError) {
        console.error("Error fetching client context:", clientError);
        // Continue without client context
      }
    }

    const prompt = `You are an expert sports agent advisor. Provide professional, actionable advice for the following question.

${clientContext}

Question: ${question}

Provide:
1. Clear, specific advice
2. Relevant considerations or risks
3. Recommended next steps
4. Any compliance or ethical considerations

Be practical, professional, and thorough. Focus on actionable guidance.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content: "You are an expert sports agent advisor with deep knowledge of contract negotiation, compliance, client management, and industry best practices. Provide clear, actionable advice.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const advice = completion.choices[0].message.content || "";
    console.log("OpenAI response received, advice length:", advice.length);

    // Determine category based on question content
    const lowerQuestion = question.toLowerCase();
    let category = "general";
    if (lowerQuestion.includes("contract") || lowerQuestion.includes("deal")) {
      category = "contracts";
    } else if (lowerQuestion.includes("negotiat")) {
      category = "negotiation";
    } else if (lowerQuestion.includes("complian") || lowerQuestion.includes("rule")) {
      category = "compliance";
    } else if (lowerQuestion.includes("client") || lowerQuestion.includes("relationship")) {
      category = "client_management";
    }

    // Try to save to audit trail, but return advice even if it fails
    try {
      const adviceLog = await prisma.adviceLog.create({
        data: {
          question,
          advice,
          category,
          confidence: 0.85,
          clientId,
          userId,
        },
      });

      return NextResponse.json({
        id: adviceLog.id,
        question,
        advice,
        category,
        confidence: 0.85,
        clientId,
        userId,
        createdAt: adviceLog.createdAt.toISOString(),
      });
    } catch (dbError) {
      console.error("Database save error:", dbError);
      // Return advice anyway even if database save fails
      return NextResponse.json({
        id: Date.now().toString(),
        question,
        advice,
        category,
        confidence: 0.85,
        clientId,
        userId,
        createdAt: new Date().toISOString(),
      });
    }
  } catch (error: any) {
    console.error("Advice generation error:", error);
    const errorMessage = error?.message || error?.toString() || "Failed to generate advice";
    return NextResponse.json({ 
      error: "Failed to generate advice", 
      details: errorMessage,
      type: error?.constructor?.name 
    }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");
    const clientId = searchParams.get("clientId");

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    const where: any = { userId };
    if (clientId) {
      where.clientId = clientId;
    }

    const adviceLogs = await prisma.adviceLog.findMany({
      where,
      include: {
        client: true,
      },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    return NextResponse.json(adviceLogs);
  } catch (error) {
    console.error("Fetch advice logs error:", error);
    return NextResponse.json({ error: "Failed to fetch advice logs" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { id, helpful } = await req.json();

    if (!id) {
      return NextResponse.json({ error: "Advice log ID is required" }, { status: 400 });
    }

    const adviceLog = await prisma.adviceLog.update({
      where: { id },
      data: { helpful },
    });

    return NextResponse.json(adviceLog);
  } catch (error) {
    console.error("Update advice log error:", error);
    return NextResponse.json({ error: "Failed to update advice log" }, { status: 500 });
  }
}
