import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { userId, quizId, score, passed, answers } = await req.json();

    if (!userId || !quizId || score === undefined || passed === undefined) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const progress = await prisma.quizProgress.upsert({
      where: {
        userId_quizId: {
          userId,
          quizId,
        },
      },
      update: {
        score,
        passed,
        answers,
        completedAt: new Date(),
      },
      create: {
        userId,
        quizId,
        score,
        passed,
        answers,
      },
    });

    return NextResponse.json(progress);
  } catch (error) {
    console.error("Quiz progress save error:", error);
    return NextResponse.json({ error: "Failed to save quiz progress" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    const progress = await prisma.quizProgress.findMany({
      where: { userId },
      orderBy: { completedAt: "desc" },
    });

    return NextResponse.json(progress);
  } catch (error) {
    console.error("Quiz progress fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch quiz progress" }, { status: 500 });
  }
}
