import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// POST - Clean up duplicate AI-generated lessons
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { userId } = body;

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    // Delete all AI-generated lessons for this user
    const deleted = await prisma.aIGeneratedLesson.deleteMany({
      where: { userId },
    });

    console.log(`Deleted ${deleted.count} AI-generated lessons for user ${userId}`);

    return NextResponse.json({ 
      success: true, 
      message: `Cleaned up ${deleted.count} AI-generated lessons`,
      count: deleted.count 
    });
  } catch (error) {
    console.error("Cleanup error:", error);
    return NextResponse.json({ error: "Failed to cleanup lessons" }, { status: 500 });
  }
}
