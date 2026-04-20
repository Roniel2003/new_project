import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { LESSONS } from "@/lib/lessons";
import { QUIZZES } from "@/lib/quizzes";

// GET - Check if all lessons and quizzes are completed
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    // Get all lesson progress
    const lessonProgress = await prisma.lessonProgress.findMany({
      where: { userId },
    });

    // Get all quiz progress
    const quizProgress = await prisma.quizProgress.findMany({
      where: { userId },
    });

    // Check if all 6 static lessons are completed
    const requiredLessonIds = LESSONS.map(l => l.id);
    const completedLessonIds = lessonProgress
      .filter(p => p.completed)
      .map(p => p.lessonId);
    
    const allLessonsCompleted = requiredLessonIds.every(id => 
      completedLessonIds.includes(id)
    );

    // Check if all corresponding quizzes are passed
    const requiredQuizIds = QUIZZES.map(q => q.id);
    const passedQuizIds = quizProgress
      .filter(p => p.passed)
      .map(p => p.quizId);
    
    const allQuizzesPassed = requiredQuizIds.every(id => 
      passedQuizIds.includes(id)
    );

    // Overall completion status
    const allCompleted = allLessonsCompleted && allQuizzesPassed;

    return NextResponse.json({
      allCompleted,
      allLessonsCompleted,
      allQuizzesPassed,
      completedLessons: completedLessonIds.length,
      totalLessons: requiredLessonIds.length,
      passedQuizzes: passedQuizIds.length,
      totalQuizzes: requiredQuizIds.length,
      missingLessons: requiredLessonIds.filter(id => !completedLessonIds.includes(id)),
      missingQuizzes: requiredQuizIds.filter(id => !passedQuizIds.includes(id)),
    });
  } catch (error) {
    console.error("Check completion error:", error);
    return NextResponse.json({ error: "Failed to check completion" }, { status: 500 });
  }
}
