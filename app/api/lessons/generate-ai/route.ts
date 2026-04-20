import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// POST - Generate new AI lesson based on user's completed lessons and quiz performance
export async function POST(req: Request) {
  console.log("=== AI LESSON GENERATION (STATIC LESSONS) START ===");
  try {
    const { userId } = await req.json();

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    console.log("Fetching user progress...");
    
    // Get all completed lessons
    const lessonProgress = await prisma.lessonProgress.findMany({
      where: { userId, completed: true },
    });

    // Get all quiz results
    const quizProgress = await prisma.quizProgress.findMany({
      where: { userId },
      orderBy: { completedAt: "desc" },
    });

    console.log(`Found ${lessonProgress.length} completed lessons and ${quizProgress.length} quiz attempts`);

    // Analyze performance
    const averageQuizScore = quizProgress.length > 0
      ? quizProgress.reduce((sum, q) => sum + q.score, 0) / quizProgress.length
      : 0;

    const weakCategories = analyzeWeakCategories(quizProgress);
    const strongCategories = analyzeStrongCategories(quizProgress);

    console.log("Performance analysis:", {
      averageQuizScore,
      weakCategories,
      strongCategories,
    });

    // Generate AI lesson based on performance
    const prompt = `You are an expert sports agent educator. Based on the user's performance, create a new advanced lesson.

User Performance Summary:
- Completed all 6 foundational lessons (Contract Fundamentals, Negotiation Strategies, NCAA Compliance, Salary Cap, Brand Building, International Deals)
- Average quiz score: ${averageQuizScore.toFixed(1)}%
- Weak areas: ${weakCategories.join(", ") || "None identified"}
- Strong areas: ${strongCategories.join(", ") || "All areas"}

Create a NEW advanced lesson that:
1. Builds on the foundational knowledge
2. Focuses on ${weakCategories.length > 0 ? `improving weak areas (${weakCategories[0]})` : "advanced integration of all concepts"}
3. Includes real-world case studies and scenarios
4. Challenges the user with complex situations

Return a JSON object with this structure:
{
  "title": "Lesson title",
  "category": "contracts|negotiation|compliance|business|marketing",
  "difficulty": "advanced",
  "duration": "25 min",
  "introduction": "Brief introduction",
  "sections": [
    {
      "title": "Section title",
      "content": "Detailed content with real examples (3-4 paragraphs)",
      "keyPoints": ["point 1", "point 2", "point 3", "point 4"],
      "quiz": [
        {
          "question": "Complex scenario-based question",
          "options": ["option 1", "option 2", "option 3", "option 4"],
          "correctAnswer": 0,
          "explanation": "Detailed explanation"
        },
        {
          "question": "Another complex question",
          "options": ["option 1", "option 2", "option 3", "option 4"],
          "correctAnswer": 1,
          "explanation": "Detailed explanation"
        }
      ]
    }
  ],
  "summary": "Lesson summary",
  "resources": [
    {"name": "Resource name", "url": "https://example.com"}
  ]
}

Create 3 sections with 2 quiz questions each. Make it challenging and practical.`;

    console.log("Calling OpenAI API...");
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are an expert sports agent educator creating advanced lessons. Always return valid JSON.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.8,
      response_format: { type: "json_object" },
    });

    const lessonContent = JSON.parse(completion.choices[0].message.content || "{}");
    console.log("AI lesson generated:", lessonContent.title);

    // Generate unique lesson ID
    const lessonId = `ai-lesson-${Date.now()}`;

    // Save the AI-generated lesson
    const aiLesson = await prisma.aIGeneratedLesson.create({
      data: {
        userId,
        lessonId,
        title: lessonContent.title,
        category: lessonContent.category,
        description: lessonContent.introduction,
        content: JSON.stringify(lessonContent),
        clauses: [],
        decisionNodes: [],
        xpReward: 200,
        masterySkills: weakCategories,
        basedOnLessonId: "all-foundational-lessons",
        performanceInsights: {
          averageQuizScore,
          weakCategories,
          strongCategories,
        },
      },
    });

    console.log("AI lesson saved to database");

    return NextResponse.json({
      success: true,
      lesson: {
        id: lessonId,
        ...lessonContent,
      },
    });
  } catch (error) {
    console.error("AI lesson generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate AI lesson", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}

// Helper function to analyze weak categories
function analyzeWeakCategories(quizProgress: any[]): string[] {
  const categoryScores: Record<string, { total: number; count: number }> = {};

  quizProgress.forEach((quiz) => {
    const category = quiz.quizId.split("-")[0]; // Extract category from quiz ID
    if (!categoryScores[category]) {
      categoryScores[category] = { total: 0, count: 0 };
    }
    categoryScores[category].total += quiz.score;
    categoryScores[category].count += 1;
  });

  const averages = Object.entries(categoryScores).map(([category, data]) => ({
    category,
    average: data.total / data.count,
  }));

  return averages
    .filter((a) => a.average < 75)
    .sort((a, b) => a.average - b.average)
    .map((a) => a.category);
}

// Helper function to analyze strong categories
function analyzeStrongCategories(quizProgress: any[]): string[] {
  const categoryScores: Record<string, { total: number; count: number }> = {};

  quizProgress.forEach((quiz) => {
    const category = quiz.quizId.split("-")[0];
    if (!categoryScores[category]) {
      categoryScores[category] = { total: 0, count: 0 };
    }
    categoryScores[category].total += quiz.score;
    categoryScores[category].count += 1;
  });

  const averages = Object.entries(categoryScores).map(([category, data]) => ({
    category,
    average: data.total / data.count,
  }));

  return averages
    .filter((a) => a.average >= 85)
    .sort((a, b) => b.average - a.average)
    .map((a) => a.category);
}

// GET - Fetch all AI-generated lessons for a user
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    const aiLessons = await prisma.aIGeneratedLesson.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    // Parse the content JSON for each lesson
    const formattedLessons = aiLessons.map((lesson) => ({
      id: lesson.lessonId,
      ...JSON.parse(lesson.content),
      createdAt: lesson.createdAt,
    }));

    return NextResponse.json(formattedLessons);
  } catch (error) {
    console.error("Fetch AI lessons error:", error);
    return NextResponse.json({ error: "Failed to fetch AI lessons" }, { status: 500 });
  }
}
