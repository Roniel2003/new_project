import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET - Fetch user's interactive lesson progress
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    // Get learning progress
    let learningProgress = await prisma.learningProgress.findUnique({
      where: { userId },
    });

    if (!learningProgress) {
      learningProgress = await prisma.learningProgress.create({
        data: { userId },
      });
    }

    // Get lesson progress
    const lessonProgress = await prisma.interactiveLessonProgress.findMany({
      where: { userId },
    });

    // Get mastery skills
    const masterySkills = await prisma.masterySkill.findMany({
      where: { userId },
    });

    // Get badges
    const badges = await prisma.badge.findMany({
      where: { userId },
    });

    return NextResponse.json({
      learningProgress,
      lessonProgress,
      masterySkills,
      badges,
    });
  } catch (error) {
    console.error("Fetch interactive progress error:", error);
    return NextResponse.json({ error: "Failed to fetch progress" }, { status: 500 });
  }
}

// POST - Complete an interactive lesson
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { userId, lessonId, exploredClauses, decisions, xpEarned, masterySkills } = body;

    if (!userId || !lessonId) {
      return NextResponse.json(
        { error: "userId and lessonId are required" },
        { status: 400 }
      );
    }

    // Update or create lesson progress
    const lessonProgress = await prisma.interactiveLessonProgress.upsert({
      where: {
        userId_lessonId: { userId, lessonId },
      },
      update: {
        completed: true,
        exploredClauses,
        decisions,
        xpEarned,
        completedAt: new Date(),
      },
      create: {
        userId,
        lessonId,
        completed: true,
        exploredClauses,
        decisions,
        xpEarned,
        completedAt: new Date(),
      },
    });

    // Update learning progress (XP and level)
    const learningProgress = await prisma.learningProgress.upsert({
      where: { userId },
      update: {
        xp: { increment: xpEarned },
      },
      create: {
        userId,
        xp: xpEarned,
      },
    });

    // Calculate new level (every 500 XP = 1 level)
    const newLevel = Math.floor(learningProgress.xp / 500) + 1;
    if (newLevel > learningProgress.level) {
      await prisma.learningProgress.update({
        where: { userId },
        data: { level: newLevel },
      });
    }

    // Update mastery skills
    if (masterySkills && Array.isArray(masterySkills)) {
      for (const skillName of masterySkills) {
        await prisma.masterySkill.upsert({
          where: {
            userId_skillName: { userId, skillName },
          },
          update: {
            level: { increment: 1 },
          },
          create: {
            userId,
            skillName,
            level: 1,
            maxLevel: 5,
          },
        });
      }
    }

    // Check and award badges
    await checkAndAwardBadges(userId);

    return NextResponse.json({
      lessonProgress,
      learningProgress: {
        ...learningProgress,
        level: newLevel,
      },
    });
  } catch (error) {
    console.error("Complete lesson error:", error);
    return NextResponse.json({ error: "Failed to complete lesson" }, { status: 500 });
  }
}

// Helper function to check and award badges
async function checkAndAwardBadges(userId: string) {
  const lessonProgress = await prisma.interactiveLessonProgress.findMany({
    where: { userId },
  });

  const totalClausesExplored = lessonProgress.reduce((sum, lesson) => {
    const clauses = lesson.exploredClauses as string[];
    return sum + (clauses?.length || 0);
  }, 0);

  const totalDecisions = lessonProgress.reduce((sum, lesson) => {
    const decisions = lesson.decisions as Record<string, string>;
    return sum + Object.keys(decisions || {}).length;
  }, 0);

  // Clause Spotter Badge
  await prisma.badge.upsert({
    where: {
      userId_badgeId: { userId, badgeId: "clause-spotter" },
    },
    update: {
      progress: totalClausesExplored,
      earned: totalClausesExplored >= 10,
      earnedAt: totalClausesExplored >= 10 ? new Date() : null,
    },
    create: {
      userId,
      badgeId: "clause-spotter",
      name: "Clause Spotter",
      description: "Explore 10 contract clauses",
      icon: "🔍",
      progress: totalClausesExplored,
      requirement: 10,
      earned: totalClausesExplored >= 10,
      earnedAt: totalClausesExplored >= 10 ? new Date() : null,
    },
  });

  // Strategic Negotiator Badge
  await prisma.badge.upsert({
    where: {
      userId_badgeId: { userId, badgeId: "strategic-negotiator" },
    },
    update: {
      progress: totalDecisions,
      earned: totalDecisions >= 5,
      earnedAt: totalDecisions >= 5 ? new Date() : null,
    },
    create: {
      userId,
      badgeId: "strategic-negotiator",
      name: "Strategic Negotiator",
      description: "Make 5 strategic decisions",
      icon: "🎯",
      progress: totalDecisions,
      requirement: 5,
      earned: totalDecisions >= 5,
      earnedAt: totalDecisions >= 5 ? new Date() : null,
    },
  });

  // Compliance Hawk Badge (based on mastery skill)
  const complianceSkill = await prisma.masterySkill.findUnique({
    where: {
      userId_skillName: { userId, skillName: "Risk Assessment" },
    },
  });

  if (complianceSkill) {
    await prisma.badge.upsert({
      where: {
        userId_badgeId: { userId, badgeId: "compliance-hawk" },
      },
      update: {
        progress: complianceSkill.level,
        earned: complianceSkill.level >= 3,
        earnedAt: complianceSkill.level >= 3 ? new Date() : null,
      },
      create: {
        userId,
        badgeId: "compliance-hawk",
        name: "Compliance Hawk",
        description: "Reach level 3 in Risk Assessment",
        icon: "🦅",
        progress: complianceSkill.level,
        requirement: 3,
        earned: complianceSkill.level >= 3,
        earnedAt: complianceSkill.level >= 3 ? new Date() : null,
      },
    });
  }
}
