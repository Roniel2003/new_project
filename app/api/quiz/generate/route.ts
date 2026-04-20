import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { category, difficulty } = await req.json();

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "OpenAI API key not configured" }, { status: 500 });
    }

    const prompt = `Generate a sports agent education quiz with the following specifications:

Category: ${category || "general sports agency"}
Difficulty: ${difficulty || "medium"}

Create a quiz with 5-6 multiple choice questions. Each question should have:
- A clear, specific question about sports agent practices
- 4 answer options
- The index of the correct answer (0-3)
- A detailed explanation of why the answer is correct

Topics can include: contract negotiation, salary cap management, compliance rules, player representation, endorsement deals, international contracts, etc.

Return ONLY valid JSON in this exact format:
{
  "title": "Quiz Title",
  "category": "contracts|negotiation|compliance|business|marketing",
  "difficulty": "easy|medium|hard",
  "passingScore": 70,
  "questions": [
    {
      "id": "q1",
      "question": "Question text?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "explanation": "Detailed explanation",
      "difficulty": "easy|medium|hard"
    }
  ]
}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content: "You are an expert sports agent educator. Generate high-quality, realistic quiz questions that test practical knowledge. Return only valid JSON, no markdown formatting.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.8,
      response_format: { type: "json_object" },
    });

    const quizData = JSON.parse(completion.choices[0].message.content || "{}");

    // Save to database
    const savedQuiz = await prisma.aiGeneratedQuiz.create({
      data: {
        title: quizData.title,
        category: quizData.category,
        difficulty: quizData.difficulty,
        passingScore: quizData.passingScore,
        questions: quizData.questions,
      },
    });

    return NextResponse.json({
      id: savedQuiz.id,
      ...quizData,
    });
  } catch (error) {
    console.error("Quiz generation error:", error);
    return NextResponse.json({ error: "Failed to generate quiz" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const quizzes = await prisma.aiGeneratedQuiz.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(quizzes);
  } catch (error) {
    console.error("Quiz fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch quizzes" }, { status: 500 });
  }
}
