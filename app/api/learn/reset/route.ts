import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// POST - Reset a completed lesson so user can redo it
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { userId, lessonId } = body;

    if (!userId || !lessonId) {
      return NextResponse.json(
        { error: "userId and lessonId are required" },
        { status: 400 }
      );
    }

    // Delete the lesson progress
    await prisma.interactiveLessonProgress.deleteMany({
      where: {
        userId,
        lessonId,
      },
    });

    return NextResponse.json({ success: true, message: "Lesson reset successfully" });
  } catch (error) {
    console.error("Reset lesson error:", error);
    return NextResponse.json({ error: "Failed to reset lesson" }, { status: 500 });
  }
}
