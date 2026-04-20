import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET - Fetch user's lesson progress
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    const progress = await prisma.lessonProgress.findMany({
      where: { userId },
    });

    return NextResponse.json(progress);
  } catch (error) {
    console.error("Lesson progress fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch lesson progress" }, { status: 500 });
  }
}

// POST - Update lesson progress (mark sections read, save quiz answers)
export async function POST(req: Request) {
  console.log("=== SAVE LESSON PROGRESS START ===");
  try {
    const body = await req.json();
    const { userId, lessonId, sectionsRead, quizAnswers, completed } = body;
    
    console.log("Request body:", { userId, lessonId, sectionsRead, quizAnswers, completed });

    if (!userId || !lessonId) {
      console.error("Missing required fields");
      return NextResponse.json({ error: "userId and lessonId are required" }, { status: 400 });
    }

    console.log("Attempting to upsert lesson progress...");
    const progress = await prisma.lessonProgress.upsert({
      where: {
        userId_lessonId: { userId, lessonId },
      },
      update: {
        sectionsRead: JSON.stringify(sectionsRead || []),
        quizAnswers: JSON.stringify(quizAnswers || {}),
        completed: completed || false,
        completedAt: completed ? new Date() : null,
      },
      create: {
        userId,
        lessonId,
        sectionsRead: JSON.stringify(sectionsRead || []),
        quizAnswers: JSON.stringify(quizAnswers || {}),
        completed: completed || false,
        completedAt: completed ? new Date() : null,
      },
    });

    console.log("Lesson progress saved successfully:", progress);
    return NextResponse.json({ success: true, progress });
  } catch (error) {
    console.error("Lesson progress save error:", error);
    console.error("Error details:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ 
      error: "Failed to save lesson progress",
      details: error instanceof Error ? error.message : "Unknown error"
    }, { status: 500 });
  }
}
