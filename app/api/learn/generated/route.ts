import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET - Fetch user's AI-generated lessons
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    const generatedLessons = await prisma.aIGeneratedLesson.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    // Transform to match InteractiveLesson format
    const lessons = generatedLessons.map((lesson) => ({
      id: lesson.lessonId,
      title: lesson.title,
      category: lesson.category,
      description: lesson.description,
      content: lesson.content,
      clauses: lesson.clauses,
      decisionNodes: lesson.decisionNodes,
      xpReward: lesson.xpReward,
      masterySkills: lesson.masterySkills,
      isAIGenerated: true,
      basedOnLessonId: lesson.basedOnLessonId,
      performanceInsights: lesson.performanceInsights,
      createdAt: lesson.createdAt,
    }));

    return NextResponse.json(lessons);
  } catch (error) {
    console.error("Fetch generated lessons error:", error);
    return NextResponse.json({ error: "Failed to fetch generated lessons" }, { status: 500 });
  }
}
