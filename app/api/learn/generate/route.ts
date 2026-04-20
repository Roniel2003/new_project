import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  console.log("=== AI LESSON GENERATION START ===");
  try {
    const body = await req.json();
    const { userId, completedLessonId } = body;
    console.log("Request:", { userId, completedLessonId });

    if (!userId || !completedLessonId) {
      console.log("Missing required fields");
      return NextResponse.json(
        { error: "userId and completedLessonId are required" },
        { status: 400 }
      );
    }

    // Get the completed lesson progress
    console.log("Fetching completed lesson progress...");
    const completedLesson = await prisma.interactiveLessonProgress.findUnique({
      where: {
        userId_lessonId: { userId, lessonId: completedLessonId },
      },
    });
    console.log("Completed lesson found:", !!completedLesson);

    if (!completedLesson) {
      console.log("ERROR: Completed lesson not found in database");
      return NextResponse.json(
        { error: "Completed lesson not found" },
        { status: 404 }
      );
    }

    // Get all user's lesson progress for broader context
    console.log("Fetching all lesson progress...");
    const allLessonProgress = await prisma.interactiveLessonProgress.findMany({
      where: { userId, completed: true },
    });
    console.log("Total completed lessons:", allLessonProgress.length);

    // Get mastery skills
    console.log("Fetching mastery skills...");
    const masterySkills = await prisma.masterySkill.findMany({
      where: { userId },
    });
    console.log("Mastery skills found:", masterySkills.length);

    // Analyze performance
    console.log("Analyzing performance...");
    const performanceAnalysis = analyzePerformance(
      completedLesson,
      allLessonProgress,
      masterySkills
    );
    console.log("Performance analysis:", performanceAnalysis);

    // Generate new lesson using AI
    console.log("Calling OpenAI to generate lesson...");
    const generatedLesson = await generateLessonWithAI(
      performanceAnalysis,
      completedLessonId
    );
    console.log("Lesson generated:", generatedLesson.title);

    // Store the generated lesson (upsert to prevent duplicates)
    console.log("Storing generated lesson...");
    const storedLesson = await prisma.aIGeneratedLesson.upsert({
      where: {
        userId_lessonId: {
          userId,
          lessonId: generatedLesson.id,
        },
      },
      update: {
        title: generatedLesson.title,
        category: generatedLesson.category,
        description: generatedLesson.description,
        content: generatedLesson.content,
        clauses: generatedLesson.clauses,
        decisionNodes: generatedLesson.decisionNodes,
        xpReward: generatedLesson.xpReward,
        masterySkills: generatedLesson.masterySkills,
        performanceInsights: performanceAnalysis,
      },
      create: {
        userId,
        lessonId: generatedLesson.id,
        title: generatedLesson.title,
        category: generatedLesson.category,
        description: generatedLesson.description,
        content: generatedLesson.content,
        clauses: generatedLesson.clauses,
        decisionNodes: generatedLesson.decisionNodes,
        xpReward: generatedLesson.xpReward,
        masterySkills: generatedLesson.masterySkills,
        basedOnLessonId: completedLessonId,
        performanceInsights: performanceAnalysis,
      },
    });

    return NextResponse.json({
      lesson: generatedLesson,
      insights: performanceAnalysis,
      message: "New personalized lesson generated based on your performance!",
    });
  } catch (error: any) {
    console.error("Generate lesson error:", error);
    return NextResponse.json(
      { error: "Failed to generate lesson", details: error.message },
      { status: 500 }
    );
  }
}

function analyzePerformance(
  completedLesson: any,
  allLessons: any[],
  masterySkills: any[]
): any {
  const exploredClauses = completedLesson.exploredClauses as string[];
  const decisions = completedLesson.decisions as Record<string, string>;
  
  // Calculate exploration rate
  const explorationRate = exploredClauses.length;
  
  // Analyze decision patterns
  const decisionCount = Object.keys(decisions).length;
  
  // Identify skill gaps
  const skillLevels = masterySkills.reduce((acc: any, skill: any) => {
    acc[skill.skillName] = skill.level;
    return acc;
  }, {});
  
  const weakestSkill = masterySkills.length > 0
    ? masterySkills.reduce((min, skill) => 
        skill.level < min.level ? skill : min
      )
    : null;
  
  const strongestSkill = masterySkills.length > 0
    ? masterySkills.reduce((max, skill) => 
        skill.level > max.level ? skill : max
      )
    : null;

  // Calculate average XP per lesson
  const avgXP = allLessons.length > 0
    ? allLessons.reduce((sum, lesson) => sum + lesson.xpEarned, 0) / allLessons.length
    : 0;

  return {
    totalLessonsCompleted: allLessons.length,
    lastLessonXP: completedLesson.xpEarned,
    averageXP: Math.round(avgXP),
    explorationThoroughness: explorationRate >= 5 ? "thorough" : "quick",
    decisionsMade: decisionCount,
    weakestSkill: weakestSkill?.skillName || "Risk Assessment",
    strongestSkill: strongestSkill?.skillName || "Clause Recognition",
    skillLevels,
    recommendedFocus: weakestSkill?.skillName || "Risk Assessment",
    learningStyle: avgXP > 150 ? "detail-oriented" : "efficiency-focused",
  };
}

async function generateLessonWithAI(
  performance: any,
  basedOnLessonId: string
): Promise<any> {
  console.log("Starting OpenAI generation with timeout...");
  
  const prompt = `You are an expert sports agent educator creating personalized interactive lessons. Based on the user's performance analysis, generate a NEW interactive lesson that addresses their learning needs.

PERFORMANCE ANALYSIS:
- Total Lessons Completed: ${performance.totalLessonsCompleted}
- Last Lesson XP: ${performance.lastLessonXP}
- Average XP: ${performance.averageXP}
- Exploration Style: ${performance.explorationThoroughness}
- Weakest Skill: ${performance.weakestSkill}
- Strongest Skill: ${performance.strongestSkill}
- Recommended Focus: ${performance.recommendedFocus}
- Learning Style: ${performance.learningStyle}

INSTRUCTIONS:
1. Create a lesson that specifically targets their weakest skill: "${performance.weakestSkill}"
2. Build on their strongest skill: "${performance.strongestSkill}"
3. Match their learning style: ${performance.learningStyle}
4. Make it progressively more challenging than their last lesson
5. Use real sports agent scenarios (NFL, NBA, MLB, Soccer, etc.)

LESSON STRUCTURE REQUIREMENTS:
- Title: Engaging and specific to the contract/negotiation scenario
- Category: contracts, negotiation, compliance, or business_development
- Description: 2-3 sentences explaining what they'll learn
- Content: Detailed markdown lesson content (300-500 words) with:
  * Introduction to the scenario
  * Key concepts and frameworks
  * Industry context and best practices
- 4-5 Contract Clauses, each with:
  * title: Brief clause name
  * text: Actual contract language (legal style)
  * plainEnglish: Simple explanation
  * riskLevel: "low", "medium", or "high"
  * riskRationale: Why this risk level (2-3 sentences)
  * negotiationAngles: Array of 4 specific negotiation strategies
  * realWorldConsequence: Real example with dollar amounts
  * seniorAgentPerspective: What experienced agents do (2-3 sentences)
- 2 Decision Nodes, each with:
  * scenario: Brief decision point title
  * context: Detailed scenario setup (3-4 sentences)
  * 4 choices, each with:
    - text: The strategic choice
    - consequence: What happens (2-3 sentences)
    - leverageAnalysis: Leverage implications (2 sentences)
    - relationshipImpact: Effect on relationships (2 sentences)
    - riskLevel: "low", "medium", or "high"
    - seniorAgentComparison: What veterans do (2 sentences)
    - xpReward: 10-55 based on quality (10=poor, 30=okay, 50=excellent, 55=masterful)
- xpReward: 100-150 (higher for advanced lessons)
- masterySkills: Array of 2-3 skills this lesson develops

Focus areas based on weakest skill:
- "Clause Recognition": Complex multi-layered clauses with hidden implications
- "Risk Assessment": High-stakes scenarios with compliance and legal risks
- "Strategic Negotiation": Multi-party negotiations with competing interests

Return ONLY valid JSON in this exact format:
{
  "id": "generated-lesson-[unique-id]",
  "title": "Lesson Title",
  "category": "contracts",
  "description": "Lesson description",
  "content": "# Markdown Content\\n\\nDetailed lesson...",
  "clauses": [
    {
      "id": "clause-1",
      "title": "Clause Title",
      "text": "Contract language...",
      "plainEnglish": "Simple explanation...",
      "riskLevel": "medium",
      "riskRationale": "Risk explanation...",
      "negotiationAngles": ["Strategy 1", "Strategy 2", "Strategy 3", "Strategy 4"],
      "realWorldConsequence": "Real example with numbers...",
      "seniorAgentPerspective": "What veterans do..."
    }
  ],
  "decisionNodes": [
    {
      "id": "decision-1",
      "scenario": "Decision Title",
      "context": "Scenario setup...",
      "choices": [
        {
          "id": "choice-1",
          "text": "Strategic choice...",
          "consequence": "What happens...",
          "leverageAnalysis": "Leverage implications...",
          "relationshipImpact": "Relationship effects...",
          "riskLevel": "low",
          "seniorAgentComparison": "What veterans do...",
          "xpReward": 50
        }
      ]
    }
  ],
  "xpReward": 120,
  "masterySkills": ["Skill 1", "Skill 2"]
}`;

  // Create timeout promise (90 seconds)
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error("AI generation timeout after 90 seconds")), 90000);
  });

  // Race between OpenAI call and timeout
  const completion = await Promise.race([
    openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert sports agent educator who creates detailed, realistic interactive lessons. Always return valid JSON only.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
      max_tokens: 6000,
    }),
    timeoutPromise
  ]) as any;

  let content = completion.choices[0].message.content || "{}";
  console.log("Raw AI response length:", content.length);
  
  // Extract JSON from markdown code blocks if present
  const jsonMatch = content.match(/```(?:json)?\s*(\{[\s\S]*\})\s*```/);
  if (jsonMatch) {
    content = jsonMatch[1];
    console.log("Extracted JSON from code block");
  }
  
  // Remove any leading/trailing whitespace
  content = content.trim();
  
  // Parse and validate the generated lesson
  try {
    const lesson = JSON.parse(content);
    console.log("Successfully parsed lesson:", lesson.title);
    
    // Ensure all required fields exist
    if (!lesson.id) lesson.id = `generated-lesson-${Date.now()}`;
    if (!lesson.clauses) lesson.clauses = [];
    if (!lesson.decisionNodes) lesson.decisionNodes = [];
    if (!lesson.xpReward) lesson.xpReward = 100;
    if (!lesson.masterySkills) lesson.masterySkills = [performance.weakestSkill];
    
    return lesson;
  } catch (error) {
    console.error("Failed to parse AI response. First 500 chars:", content.substring(0, 500));
    console.error("Parse error:", error);
    throw new Error("AI generated invalid lesson format");
  }
}
