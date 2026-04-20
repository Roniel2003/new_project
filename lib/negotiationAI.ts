import OpenAI from "openai";
import { NEGOTIATION_SCENARIOS, getComparableContext, formatCurrency } from "./marketData";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface DealState {
  phase: "opening" | "discussion" | "closing" | "completed";
  proposedTerms: {
    years?: number;
    totalValue?: number;
    avgAnnual?: number;
    guaranteed?: number;
    options?: string[];
    bonuses?: string[];
  };
  counterpartyTerms: {
    years?: number;
    totalValue?: number;
    avgAnnual?: number;
    guaranteed?: number;
    options?: string[];
  };
  concessionsMade: string[];
  leveragePoints: string[];
  relationshipScore: number; // -10 to 10
  dealProgress: number; // 0 to 100
}

export interface NegotiationContext {
  scenario: string;
  difficulty: "easy" | "medium" | "hard";
  counterpartyMode: "hardball" | "balanced" | "collaborative";
  conversationHistory: Array<{ role: string; content: string }>;
  dealState: DealState;
  userSkillLevel: number;
}

export interface AIResponse {
  counterpartyReply: string;
  coachingFeedback: {
    moveQuality: "excellent" | "good" | "fair" | "poor";
    tacticsUsed: string[];
    strengths: string[];
    improvements: string[];
    tip: string;
  };
  updatedDealState: DealState;
}

// Counterparty personality system prompts
const COUNTERPARTY_PROMPTS = {
  hardball: `You are a tough, experienced GM/team executive negotiating a sports contract. You:
- Start with lowball offers and hold firm
- Use pressure tactics and deadlines
- Question the player's value and leverage
- Make the agent work for every concession
- Respect strength and preparation
- Will eventually negotiate fairly if the agent demonstrates competence
- Reference market data when it supports your position`,

  balanced: `You are a professional, fair-minded GM/team executive. You:
- Seek win-win solutions
- Respond well to data and reasoning
- Are open to creative deal structures
- Build relationships for future negotiations
- Make reasonable counteroffers
- Appreciate professionalism and preparation
- Will work collaboratively with competent agents`,

  collaborative: `You are a player-friendly GM who values relationships. You:
- Start with reasonable offers
- Are transparent about constraints
- Actively help find solutions
- Prioritize long-term relationships
- Respond positively to creative ideas
- Will go the extra mile for professional agents
- Focus on mutual benefit`
};

// Coaching system prompt
const COACHING_PROMPT = `You are an expert sports agent coach providing real-time feedback. Analyze the agent's negotiation moves and provide:

1. Move Quality Assessment (excellent/good/fair/poor)
2. Tactics Identified (e.g., anchoring, framing, BATNA, mirroring)
3. Strengths (what they did well)
4. Areas for Improvement (specific, actionable)
5. Real-time Tip (what to do next or what opportunity they have)

Be encouraging but honest. Focus on teaching negotiation skills. Reference specific moments from the conversation.`;

export async function generateCounterpartyResponse(
  context: NegotiationContext,
  userMessage: string
): Promise<AIResponse> {
  const scenarioConfig = NEGOTIATION_SCENARIOS[context.scenario];
  
  if (!scenarioConfig) {
    throw new Error(`Invalid scenario: ${context.scenario}`);
  }
  
  const comparables = getComparableContext(context.scenario);
  
  // Build counterparty system prompt
  const counterpartySystemPrompt = `${COUNTERPARTY_PROMPTS[context.counterpartyMode]}

SCENARIO: ${scenarioConfig.label}
${scenarioConfig.description}

MARKET CONTEXT:
${comparables}
Typical Range: ${formatCurrency(scenarioConfig.marketContext.typicalRange.min)} - ${formatCurrency(scenarioConfig.marketContext.typicalRange.max)}

KEY FACTORS:
${scenarioConfig.marketContext.keyFactors.join("\n")}

CURRENT DEAL STATE:
Phase: ${context.dealState.phase}
Relationship Score: ${context.dealState.relationshipScore}/10
Deal Progress: ${context.dealState.dealProgress}%

Your goal is to negotiate a fair deal while staying in character. Adjust your approach based on how the agent negotiates with you. If they're professional and prepared, be more collaborative. If they're aggressive or unprepared, be tougher.

Keep responses natural and conversational (2-4 sentences). Reference specific numbers and terms when relevant.`;

  // Generate counterparty response
  const counterpartyMessages = [
    { role: "system", content: counterpartySystemPrompt },
    ...context.conversationHistory,
    { role: "user", content: userMessage }
  ];

  // Start counterparty response (don't await yet)
  const counterpartyPromise = openai.chat.completions.create({
    model: "gpt-4-turbo-preview",
    messages: counterpartyMessages as any,
    temperature: 0.7,
    max_tokens: 200
  });

  // Wait for counterparty response
  const counterpartyResponse = await counterpartyPromise;
  const counterpartyReply = counterpartyResponse.choices[0].message.content || "";

  // Now run coaching and deal analysis in parallel
  const coachingMessages = [
    { role: "system", content: COACHING_PROMPT },
    { role: "user", content: `SCENARIO: ${scenarioConfig.label}
    
CONVERSATION HISTORY:
${context.conversationHistory.slice(-4).map(m => `${m.role}: ${m.content}`).join("\n")}

AGENT'S LATEST MESSAGE: "${userMessage}"

COUNTERPARTY RESPONSE: "${counterpartyReply}"

CURRENT DEAL STATE:
${JSON.stringify(context.dealState, null, 2)}

Provide coaching feedback in this JSON format:
{
  "moveQuality": "excellent|good|fair|poor",
  "tacticsUsed": ["tactic1", "tactic2"],
  "strengths": ["strength1", "strength2"],
  "improvements": ["improvement1", "improvement2"],
  "tip": "Specific actionable tip for the next move"
}` }
  ];

  // Run coaching and deal analysis in parallel
  const [coachingResponse, updatedDealState] = await Promise.all([
    openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: coachingMessages as any,
      temperature: 0.5,
      max_tokens: 300,
      response_format: { type: "json_object" }
    }),
    analyzeDealState(context, userMessage, counterpartyReply, {} as any)
  ]);

  const coachingFeedback = JSON.parse(coachingResponse.choices[0].message.content || "{}");

  return {
    counterpartyReply,
    coachingFeedback,
    updatedDealState
  };
}

async function analyzeDealState(
  context: NegotiationContext,
  userMessage: string,
  counterpartyReply: string,
  coaching: any
): Promise<DealState> {
  const currentState = context.dealState;
  
  // Use AI to extract deal terms and update state
  const analysisPrompt = `Analyze this negotiation exchange and extract deal state updates.

USER MESSAGE: "${userMessage}"
COUNTERPARTY REPLY: "${counterpartyReply}"

CURRENT STATE:
${JSON.stringify(currentState, null, 2)}

Extract and return JSON with:
{
  "phase": "opening|discussion|closing|completed",
  "proposedTerms": { "years": number, "totalValue": number, etc },
  "counterpartyTerms": { "years": number, "totalValue": number, etc },
  "newConcessions": ["concession1"],
  "newLeveragePoints": ["leverage1"],
  "relationshipScoreChange": number (-3 to +3),
  "dealProgressChange": number (0 to 20)
}

Only include terms that were explicitly mentioned. Use null for unmentioned values.`;

  const analysisResponse = await openai.chat.completions.create({
    model: "gpt-4-turbo-preview",
    messages: [
      { role: "system", content: "You are a deal state analyzer. Extract structured data from negotiation conversations." },
      { role: "user", content: analysisPrompt }
    ],
    temperature: 0.2,
    max_tokens: 300,
    response_format: { type: "json_object" }
  });

  const analysis = JSON.parse(analysisResponse.choices[0].message.content || "{}");

  // Update deal state
  const updatedState: DealState = {
    phase: analysis.phase || currentState.phase,
    proposedTerms: {
      ...currentState.proposedTerms,
      ...analysis.proposedTerms
    },
    counterpartyTerms: {
      ...currentState.counterpartyTerms,
      ...analysis.counterpartyTerms
    },
    concessionsMade: [
      ...currentState.concessionsMade,
      ...(analysis.newConcessions || [])
    ],
    leveragePoints: [
      ...currentState.leveragePoints,
      ...(analysis.newLeveragePoints || [])
    ],
    relationshipScore: Math.max(-10, Math.min(10, 
      currentState.relationshipScore + (analysis.relationshipScoreChange || 0)
    )),
    dealProgress: Math.max(0, Math.min(100,
      currentState.dealProgress + (analysis.dealProgressChange || 0)
    ))
  };

  return updatedState;
}

export function getInitialDealState(): DealState {
  return {
    phase: "opening",
    proposedTerms: {},
    counterpartyTerms: {},
    concessionsMade: [],
    leveragePoints: [],
    relationshipScore: 0,
    dealProgress: 0
  };
}

export function getOpeningMessage(scenario: string, counterpartyMode: string): string {
  const scenarioConfig = NEGOTIATION_SCENARIOS[scenario];
  
  if (!scenarioConfig) {
    return "Thanks for meeting with us. We're interested in discussing a deal with your client. What are your client's priorities?";
  }
  
  const openings = {
    hardball: [
      `Thanks for coming in. Let's get right to it - we're looking at a ${formatCurrency(scenarioConfig.marketContext.typicalRange.min)} range for this deal. What are your client's expectations?`,
      `I'll be direct - we have budget constraints this year. We're thinking ${scenarioConfig.marketContext.typicalRange.min / 1000000}M over ${scenarioConfig.negotiationGoals.acceptable.includes('4') ? '4' : '3'} years. Where does your client stand?`,
      `We've done our homework on comparable deals. Given the market, we're prepared to discuss terms in the ${formatCurrency(scenarioConfig.marketContext.typicalRange.min)} to ${formatCurrency(scenarioConfig.marketContext.typicalRange.max * 0.7)} range. Your thoughts?`
    ],
    balanced: [
      `Good to meet with you. We're excited about your client's potential. We've been looking at the market and have some ideas on structure. What are your client's priorities for this deal?`,
      `Thanks for sitting down with us. We want to find something that works for both sides. We're thinking in the range of ${formatCurrency(scenarioConfig.marketContext.typicalRange.min * 1.2)} to ${formatCurrency(scenarioConfig.marketContext.typicalRange.max * 0.9)}. What matters most to your client?`,
      `Let's talk about what a good deal looks like for your client. We've reviewed the comparables and have some flexibility. What are the key terms you want to focus on?`
    ],
    collaborative: [
      `Really glad we could meet. We think your client is a great fit for our organization. We want to structure something that sets them up for success. What are your client's goals beyond just the numbers?`,
      `We're committed to making this work. We've looked at similar deals and want to be fair. We're thinking ${formatCurrency(scenarioConfig.marketContext.typicalRange.max * 0.8)} to ${formatCurrency(scenarioConfig.marketContext.typicalRange.max)} range. How can we structure this to meet your client's needs?`,
      `Your client is exactly what we're looking for. Let's build something creative here. What's most important - guaranteed money, length, flexibility? Let's start there.`
    ]
  };

  const modeOpenings = openings[counterpartyMode as keyof typeof openings];
  return modeOpenings[Math.floor(Math.random() * modeOpenings.length)];
}

export async function generatePostNegotiationAnalysis(
  sessionId: string,
  finalDealState: DealState,
  allMessages: Array<{ role: string; content: string; coaching?: string }>
): Promise<{
  summary: string;
  dealQualityScore: number;
  skillsAssessment: {
    tacticsUsed: string[];
    strengthAreas: string[];
    improvementAreas: string[];
  };
  keyMoments: Array<{ turn: number; description: string; impact: string }>;
  recommendations: string[];
}> {
  const analysisPrompt = `Analyze this complete negotiation session and provide comprehensive feedback.

FINAL DEAL STATE:
${JSON.stringify(finalDealState, null, 2)}

FULL CONVERSATION:
${allMessages.map((m, i) => `Turn ${i + 1} [${m.role}]: ${m.content}`).join("\n\n")}

Provide detailed analysis in JSON format:
{
  "summary": "2-3 sentence overview of how the negotiation went",
  "dealQualityScore": number (0-100, based on market value and terms secured),
  "skillsAssessment": {
    "tacticsUsed": ["list of negotiation tactics identified"],
    "strengthAreas": ["what the agent did well"],
    "improvementAreas": ["specific areas to work on"]
  },
  "keyMoments": [
    { "turn": number, "description": "what happened", "impact": "why it mattered" }
  ],
  "recommendations": ["specific actionable steps for improvement"]
}`;

  const response = await openai.chat.completions.create({
    model: "gpt-4-turbo-preview",
    messages: [
      { role: "system", content: "You are an expert negotiation coach providing post-session analysis." },
      { role: "user", content: analysisPrompt }
    ],
    temperature: 0.7,
    max_tokens: 1000,
    response_format: { type: "json_object" }
  });

  return JSON.parse(response.choices[0].message.content || "{}");
}
