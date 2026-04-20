import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { 
  generateCounterpartyResponse, 
  getInitialDealState, 
  getOpeningMessage,
  type NegotiationContext 
} from "@/lib/negotiationAI";

export async function POST(req: Request) {
  try {
    // Validate OpenAI API key
    if (!process.env.OPENAI_API_KEY) {
      console.error("OPENAI_API_KEY is not set in environment variables");
      return NextResponse.json(
        { error: "OpenAI API key not configured. Please add OPENAI_API_KEY to your .env file." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { sessionId, userMessage, action, scenario, difficulty, counterpartyMode, userId } = body;

    // Action: Start new session
    if (action === "start") {
      try {
        console.log("Starting negotiation with:", { scenario, difficulty, counterpartyMode, userId });
        
        const initialDealState = getInitialDealState();
        console.log("Initial deal state created");
        
        const openingMessage = getOpeningMessage(scenario, counterpartyMode || "balanced");
        console.log("Opening message generated:", openingMessage.substring(0, 50) + "...");

        // Create session in database
        const session = await prisma.negotiationSession.create({
          data: {
            userId: userId || "demo-user",
            scenario,
            difficulty: difficulty || "easy",
            counterpartyMode: counterpartyMode || "balanced",
            phase: "opening",
            dealState: initialDealState as any,
            skillsUsed: "",
          },
        });
        console.log("Session created with ID:", session.id);

        // Save opening message (async, don't wait for response)
        prisma.negotiationMessage.create({
          data: {
            sessionId: session.id,
            role: "counterparty",
            content: openingMessage,
          },
        }).catch(err => console.error("Failed to save opening message:", err));

        // Return immediately
        return NextResponse.json({
          sessionId: session.id,
          message: {
            role: "counterparty",
            content: openingMessage,
          },
          dealState: initialDealState,
        });
      } catch (startError: any) {
        console.error("Error in start action:", startError);
        return NextResponse.json(
          { error: `Failed to start negotiation: ${startError.message}` },
          { status: 500 }
        );
      }
    }

    // Action: Send message in existing session
    if (action === "message" && sessionId && userMessage) {
      try {
        console.log("Processing message for session:", sessionId);
        
        // Get session from database
        const session = await prisma.negotiationSession.findUnique({
          where: { id: sessionId },
          include: {
            messages: {
              orderBy: { createdAt: "asc" },
            },
          },
        });

        if (!session) {
          return NextResponse.json({ error: "Session not found" }, { status: 404 });
        }

        console.log("Session found, building context...");

        // Build conversation history
        const conversationHistory = session.messages.map((m: any) => ({
          role: m.role === "user" ? "user" : "assistant",
          content: m.content,
        }));

        // Build negotiation context
        const context: NegotiationContext = {
          scenario: session.scenario,
          difficulty: session.difficulty as "easy" | "medium" | "hard",
          counterpartyMode: session.counterpartyMode as "hardball" | "balanced" | "collaborative",
          conversationHistory,
          dealState: session.dealState as any,
          userSkillLevel: 1,
        };

        console.log("Generating AI response...");

        // Generate AI response
        const aiResponse = await generateCounterpartyResponse(context, userMessage);
        
        console.log("AI response generated successfully");

        // Save user message
        await prisma.negotiationMessage.create({
          data: {
            sessionId: session.id,
            role: "user",
            content: userMessage,
            tacticUsed: aiResponse.coachingFeedback.tacticsUsed.join(", "),
            moveQuality: aiResponse.coachingFeedback.moveQuality,
          },
        });

        // Save counterparty response with coaching
        await prisma.negotiationMessage.create({
          data: {
            sessionId: session.id,
            role: "counterparty",
            content: aiResponse.counterpartyReply,
            coaching: JSON.stringify(aiResponse.coachingFeedback),
          },
        });

        // Update session state
        const existingSkills = session.skillsUsed ? session.skillsUsed.split(",").filter(Boolean) : [];
        const newSkills = [...new Set([...existingSkills, ...aiResponse.coachingFeedback.tacticsUsed])];
        
        await prisma.negotiationSession.update({
          where: { id: session.id },
          data: {
            dealState: aiResponse.updatedDealState as any,
            phase: aiResponse.updatedDealState.phase,
            skillsUsed: newSkills.join(","),
          },
        });

        return NextResponse.json({
          counterpartyMessage: {
            role: "counterparty",
            content: aiResponse.counterpartyReply,
          },
          coaching: aiResponse.coachingFeedback,
          dealState: aiResponse.updatedDealState,
        });
      } catch (messageError: any) {
        console.error("Error processing message:", messageError);
        return NextResponse.json(
          { error: `Failed to send message: ${messageError.message}` },
          { status: 500 }
        );
      }
    }

    // Action: Complete negotiation
    if (action === "complete" && sessionId) {
      const session = await prisma.negotiationSession.findUnique({
        where: { id: sessionId },
        include: { messages: true },
      });

      if (!session) {
        return NextResponse.json({ error: "Session not found" }, { status: 404 });
      }

      // Mark as completed
      await prisma.negotiationSession.update({
        where: { id: sessionId },
        data: {
          completed: true,
          dealQualityScore: (session.dealState as any).dealProgress || 0,
        },
      });

      return NextResponse.json({
        success: true,
        finalScore: (session.dealState as any).dealProgress || 0,
      });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("Negotiation API error:", error);
    return NextResponse.json(
      { error: "Internal server error", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}

// GET: Retrieve session history
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get("sessionId");
    const userId = searchParams.get("userId");

    if (sessionId) {
      // Get specific session
      const session = await prisma.negotiationSession.findUnique({
        where: { id: sessionId },
        include: {
          messages: {
            orderBy: { createdAt: "asc" },
          },
        },
      });

      return NextResponse.json(session);
    }

    if (userId) {
      // Get user's sessions
      const sessions = await prisma.negotiationSession.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 10,
      });

      return NextResponse.json(sessions);
    }

    return NextResponse.json({ error: "Missing sessionId or userId" }, { status: 400 });
  } catch (error) {
    console.error("Get session error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
