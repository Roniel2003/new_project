import { NextResponse } from "next/server";
import { requireWhopUser } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    await requireWhopUser();
    const { scenario, userMessage } = await req.json();

    const responses: Record<string, string> = {
      rookie: "We're prepared to offer a 2-year deal at $850K per year with performance incentives. What are your client's expectations?",
      nil: "Our NIL package includes social media rights and local endorsements. We value this partnership at $50K annually. How does that align with your client's brand goals?",
      overseas: "For the overseas contract, we're offering €400K for the season plus housing. The FIBA regulations require certain clauses. What's most important to your client?"
    };

    const tips: Record<string, string> = {
      rookie: "Try anchoring higher on guaranteed money before discussing incentives. Rookie deals often have more room for negotiation on bonuses than base salary.",
      nil: "Focus on exclusivity terms and duration. NIL deals should preserve your client's ability to pursue other opportunities. Ask about usage rights and approval processes.",
      overseas: "International contracts require attention to tax implications, housing quality, and buyout clauses for NBA opportunities. Don't forget about travel accommodations for family."
    };

    return NextResponse.json({
      scenario,
      aiReply: responses[scenario as keyof typeof responses] || "Let's discuss the terms. What matters most to your client?",
      coachingTip: tips[scenario as keyof typeof tips] || "Remember to prioritize your client's long-term interests over short-term gains.",
    });
  } catch (error) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
