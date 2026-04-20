import { NextResponse } from "next/server";

export async function GET() {
  const hasKey = !!process.env.OPENAI_API_KEY;
  const keyLength = process.env.OPENAI_API_KEY?.length || 0;
  
  return NextResponse.json({
    hasOpenAIKey: hasKey,
    keyLength: keyLength,
    keyPrefix: process.env.OPENAI_API_KEY?.substring(0, 10) || "none",
  });
}
