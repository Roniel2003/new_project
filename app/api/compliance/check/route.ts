import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { actionText } = await req.json();

    if (!actionText || actionText.trim().length === 0) {
      return NextResponse.json({ error: "Action text is required" }, { status: 400 });
    }

    // Use OpenAI for intelligent compliance analysis
    if (process.env.OPENAI_API_KEY) {
      const prompt = `You are a sports agent compliance expert. Analyze the following action and determine if it complies with NCAA rules, FIBA regulations, and professional sports agent standards.

Action: "${actionText}"

Classify this action as one of:
- ALLOWED: Fully compliant, no issues
- RISKY: Potentially problematic, requires caution or additional verification
- PROHIBITED: Clear violation of rules

Provide:
1. Classification (ALLOWED/RISKY/PROHIBITED)
2. Clear, specific reason explaining why
3. Safer alternative or best practice (if applicable)
4. Specific rules or regulations that apply

Consider:
- NCAA amateurism rules and NIL regulations
- Agent certification requirements
- Timing of contact with athletes
- Permissible vs impermissible benefits
- State-specific agent laws
- Professional league rules (NBA, NFL, etc.)

Return ONLY valid JSON in this format:
{
  "classification": "ALLOWED|RISKY|PROHIBITED",
  "reason": "Detailed explanation of the compliance status",
  "saferAlternative": "Recommended alternative approach or null if not applicable",
  "rulesApplied": ["List of specific rules/regulations that apply"]
}`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [
          {
            role: "system",
            content: "You are an expert in sports agent compliance, NCAA regulations, and professional sports rules. Provide clear, actionable compliance guidance. Return only valid JSON.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.3,
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(completion.choices[0].message.content || "{}");
      return NextResponse.json(result);
    }

    // Fallback to rule-based system if no OpenAI key
    const lowerText = actionText.toLowerCase();
    
    let classification = "ALLOWED";
    let reason = "This action appears to be compliant with standard regulations based on the information provided.";
    let saferAlternative = null;
    let rulesApplied = ["General agent conduct standards"];

    if (lowerText.includes("meal") || lowerText.includes("dinner") || lowerText.includes("restaurant")) {
      classification = "RISKY";
      reason = "Providing meals to potential clients may trigger NCAA amateurism violations or agent certification issues depending on the athlete's eligibility status and jurisdiction.";
      saferAlternative = "Meet in a neutral location like a coffee shop where the athlete pays for their own items, or wait until after they've officially declared professional status.";
      rulesApplied = ["NCAA Bylaw 12.3.1 - Permissible Benefits", "Agent certification standards"];
    } else if (lowerText.includes("money") || lowerText.includes("cash") || lowerText.includes("payment") || lowerText.includes("pay")) {
      classification = "PROHIBITED";
      reason = "Direct payments to amateur athletes violate NCAA rules and most sports governing bodies' regulations. This could result in loss of eligibility for the athlete and loss of agent certification.";
      saferAlternative = "Focus on education and relationship-building. Provide value through career guidance, contract education, and professional development without any financial inducements. Wait until the athlete has turned professional.";
      rulesApplied = ["NCAA Bylaw 12.1.2 - Amateurism", "NFLPA Agent Regulations", "NBPA Agent Regulations"];
    } else if (lowerText.includes("gift") || lowerText.includes("present")) {
      classification = "RISKY";
      reason = "Gifts to athletes may be considered impermissible benefits under NCAA rules and could jeopardize eligibility. The value and timing matter significantly.";
      saferAlternative = "Provide informational materials, educational resources, or arrange meetings with industry professionals instead of physical gifts.";
      rulesApplied = ["NCAA Bylaw 16.11.2 - Impermissible Benefits"];
    } else if (lowerText.includes("contract") && lowerText.includes("sign")) {
      classification = "RISKY";
      reason = "Timing of contract signing is critical. Signing before eligibility expires can cause violations. State laws vary significantly on when agents can sign athletes.";
      saferAlternative = "Ensure the athlete has officially declared for the draft or turned professional. Verify state-specific agent laws and NCAA/league rules before proceeding. Document the athlete's eligibility status.";
      rulesApplied = ["NCAA Bylaw 12.3.1.2 - Agent Representation", "State agent licensing laws", "Uniform Athlete Agents Act"];
    } else if (lowerText.includes("college") && (lowerText.includes("contact") || lowerText.includes("meet"))) {
      classification = "RISKY";
      reason = "Contact with college athletes who have remaining eligibility is heavily regulated. The nature, timing, and purpose of contact all matter.";
      saferAlternative = "Only contact athletes who have officially declared for the draft or exhausted eligibility. Document all communications and ensure compliance with state laws.";
      rulesApplied = ["NCAA Agent Certification Program", "State agent laws"];
    }

    return NextResponse.json({
      classification,
      reason,
      saferAlternative,
      rulesApplied,
    });
  } catch (error) {
    console.error("Compliance check error:", error);
    return NextResponse.json({ error: "Failed to check compliance" }, { status: 500 });
  }
}
