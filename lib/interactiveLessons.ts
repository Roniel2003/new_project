// Interactive Lessons Data Structure with Clause Explorer and Decision Nodes

export type RiskLevel = "low" | "medium" | "high";

export interface ClauseAnalysis {
  id: string;
  title: string;
  text: string;
  plainEnglish: string;
  riskLevel: RiskLevel;
  riskRationale: string;
  negotiationAngles: string[];
  realWorldConsequence: string;
  seniorAgentPerspective: string;
}

export interface DecisionChoice {
  id: string;
  text: string;
  consequence: string;
  leverageAnalysis: string;
  relationshipImpact: string;
  riskLevel: RiskLevel;
  seniorAgentComparison: string;
  xpReward: number;
}

export interface DecisionNode {
  id: string;
  scenario: string;
  context: string;
  choices: DecisionChoice[];
}

export interface InteractiveLesson {
  id: string;
  title: string;
  category: string;
  description: string;
  content: string;
  clauses: ClauseAnalysis[];
  decisionNodes: DecisionNode[];
  xpReward: number;
  masterySkills: string[];
}

// Sample Interactive Lesson: NBA Rookie Contract
export const INTERACTIVE_LESSONS: InteractiveLesson[] = [
  {
    id: "nba-rookie-contract",
    title: "NBA Rookie Contract Analysis",
    category: "contracts",
    description: "Learn to analyze and negotiate rookie scale contracts with interactive clause exploration and strategic decision-making.",
    content: `
# NBA Rookie Contract Fundamentals

When representing a first-round NBA draft pick, you're working within the **rookie scale** — a predetermined salary structure based on draft position. However, there's still significant room for negotiation on non-salary terms.

## Key Areas of Focus

1. **Contract Length & Team Options** - Understanding the 2+2 structure
2. **Signing Bonus Structure** - Payment timing and tax implications  
3. **Performance Incentives** - Achievable vs. stretch goals
4. **Off-Court Protections** - Injury guarantees and conduct clauses

Your job as an agent is to maximize security and flexibility within the rookie scale framework.
    `,
    clauses: [
      {
        id: "term-length",
        title: "Contract Term & Team Options",
        text: "This Agreement shall be for a period of two (2) years, with Team holding options for Years 3 and 4 at the rookie scale amount. Team must exercise each option by October 31st of the preceding year.",
        plainEnglish: "The team controls whether your client plays years 3 and 4. They decide based on performance, not the player.",
        riskLevel: "medium",
        riskRationale: "Team options limit player leverage. If the player exceeds expectations, they're locked into below-market salary. If they underperform, the team can decline and the player hits free agency early without proving value.",
        negotiationAngles: [
          "Push for player option in Year 4 instead of team option",
          "Negotiate early termination clause tied to All-Star selection",
          "Add performance escalators that increase option year salary",
          "Request trade kicker if team exercises options"
        ],
        realWorldConsequence: "Example: If your client becomes an All-Star in Year 2, they're stuck earning rookie scale in Year 3 while peers signed to max extensions. You've cost them $15M+ in earnings.",
        seniorAgentPerspective: "Experienced agents know rookie scale terms are mostly fixed, but they fight hard on option language. Even small wins like 'team must exercise by September 1st instead of October 31st' give the player more certainty for planning."
      },
      {
        id: "signing-bonus",
        title: "Signing Bonus Payment Schedule",
        text: "Player shall receive 120% of Year 1 salary as signing bonus, payable in equal installments on July 15, October 15, January 15, and April 15.",
        plainEnglish: "Your client gets a 20% premium paid over 4 installments throughout the first year.",
        riskLevel: "low",
        riskRationale: "Signing bonuses are guaranteed money, which is good. However, the payment schedule affects cash flow and tax planning.",
        negotiationAngles: [
          "Request 50% upfront payment to maximize immediate liquidity",
          "Negotiate payment in July of Year 0 (before season) for tax advantages",
          "Ask for interest on deferred payments",
          "Structure payments to align with endorsement income for tax optimization"
        ],
        realWorldConsequence: "A $5M signing bonus paid over 12 months vs. 50% upfront could mean $125K+ in lost investment returns. Tax timing can save another $200K depending on state residency.",
        seniorAgentPerspective: "Top agents coordinate with financial advisors before negotiating payment schedules. They're thinking about tax brackets, investment opportunities, and cash flow for the player's lifestyle setup."
      },
      {
        id: "performance-incentives",
        title: "Performance Incentives",
        text: "Player may earn up to $500,000 in Likely To Be Earned (LTBE) incentives based on: (a) Games Played: $200K for 70+ games; (b) All-Star Selection: $300K.",
        plainEnglish: "Your client can earn an extra $500K if they stay healthy and make the All-Star team.",
        riskLevel: "medium",
        riskRationale: "The incentives sound good but are actually problematic. 70 games is difficult for rookies (load management, injuries). All-Star selection for a rookie is extremely rare. These are 'Unlikely To Be Earned' in reality.",
        negotiationAngles: [
          "Lower games played threshold to 60 games (more achievable)",
          "Add incentives for Rookie of the Year voting (top 3 = $250K)",
          "Include team performance bonuses (playoffs = $150K)",
          "Negotiate 'Unlikely To Be Earned' incentives that don't count against cap"
        ],
        realWorldConsequence: "If incentives are too hard to achieve, they're worthless. A rookie making All-Star is <5% probability. You've negotiated fake money that makes the team look generous but pays nothing.",
        seniorAgentPerspective: "Smart agents push for tiered, achievable incentives. Instead of '$300K for All-Star', negotiate '$100K for 15 PPG, $150K for 18 PPG, $250K for All-Star'. This creates multiple paths to earn."
      },
      {
        id: "injury-protection",
        title: "Injury Guarantee Clause",
        text: "In the event Player suffers a basketball-related injury rendering him unable to perform, Team shall continue to pay salary for the remainder of the contract term, provided injury occurred during Team-sanctioned activities.",
        plainEnglish: "If your client gets hurt playing basketball for the team, they still get paid. But only for team activities.",
        riskLevel: "high",
        riskRationale: "This clause has a massive loophole: 'Team-sanctioned activities'. Offseason workouts, pickup games, training with personal coaches — all excluded. One ACL tear in July and the contract could be voided.",
        negotiationAngles: [
          "Expand to 'basketball-related activities' without 'team-sanctioned' limitation",
          "Add offseason workout protection",
          "Include independent medical evaluation rights",
          "Negotiate guaranteed money regardless of injury cause"
        ],
        realWorldConsequence: "Real case: A lottery pick tore his ACL in an offseason workout. Team argued it wasn't sanctioned. Player lost $8M in salary and had to sue. Case settled for $3M after 2 years.",
        seniorAgentPerspective: "This is where elite agents earn their fee. They know injury protection is the most important clause in rookie contracts. They'll walk away from a deal over this language because one injury can end a career and financial security."
      },
      {
        id: "conduct-clause",
        title: "Morals & Conduct Clause",
        text: "Player agrees to conduct himself on and off the court according to the highest standards of honesty, citizenship, and sportsmanship. Any conduct deemed detrimental to the Team or League may result in contract termination and forfeiture of remaining salary.",
        plainEnglish: "If your client does anything the team considers bad behavior, they can cut him and stop paying.",
        riskLevel: "high",
        riskRationale: "'Detrimental conduct' is vague and gives teams enormous power. Social media posts, protests, personal relationships — anything could be deemed 'detrimental'. No due process defined.",
        negotiationAngles: [
          "Define 'detrimental conduct' with specific examples",
          "Add arbitration requirement before termination",
          "Limit to criminal convictions, not allegations",
          "Negotiate guaranteed money that survives conduct termination",
          "Add 'cure period' where player can remedy behavior before termination"
        ],
        realWorldConsequence: "Teams have used morals clauses to terminate contracts over tweets, protests, and personal disputes. Players lost millions with no recourse because the language was too broad.",
        seniorAgentPerspective: "Top agents treat morals clauses like landmines. They negotiate specific definitions, appeal processes, and guaranteed money carve-outs. They know young players will make mistakes and protect against career-ending overreactions."
      }
    ],
    decisionNodes: [
      {
        id: "decision-1",
        scenario: "Team Options Negotiation",
        context: "You're negotiating your lottery pick client's rookie contract. The team offers standard 2+2 structure with team options in years 3 and 4. Your client is projected to be a future All-Star. What's your move?",
        choices: [
          {
            id: "accept-standard",
            text: "Accept the standard 2+2 structure and focus negotiations elsewhere",
            consequence: "You've locked your client into 4 years of below-market salary if he becomes a star. He'll resent this when peers get max extensions.",
            leverageAnalysis: "You gave up leverage without getting anything in return. Team options are the most team-friendly term in rookie contracts.",
            relationshipImpact: "Team is happy with easy negotiation, but your client will blame you in 2 years when he's underpaid.",
            riskLevel: "high",
            seniorAgentComparison: "A veteran agent would never accept this without a fight. They'd use this as leverage to win on other terms or at minimum get performance escalators.",
            xpReward: 10
          },
          {
            id: "push-player-option",
            text: "Push hard for a player option in Year 4",
            consequence: "Team refuses. This is a non-starter for lottery picks. You've damaged the relationship and gained nothing.",
            leverageAnalysis: "You overplayed your hand. Player options in Year 4 are reserved for superstars with leverage. A rookie has none.",
            relationshipImpact: "Team sees you as unrealistic and difficult. Future negotiations will be harder.",
            riskLevel: "medium",
            seniorAgentComparison: "Experienced agents know when to push and when to pivot. They'd test this but retreat quickly when met with resistance.",
            xpReward: 20
          },
          {
            id: "negotiate-escalators",
            text: "Accept team options but negotiate performance escalators that increase option year salaries",
            consequence: "Team agrees to 15% salary increase in Year 3 if client makes All-Rookie team, 25% if All-Star. You've created upside within the structure.",
            leverageAnalysis: "Smart play. You acknowledged reality (team options are standard) but created value. If client performs, he earns more. If not, baseline is unchanged.",
            relationshipImpact: "Team respects your pragmatism. You're seen as reasonable but effective.",
            riskLevel: "low",
            seniorAgentComparison: "This is exactly what top agents do. They work within constraints to create wins. You've protected your client's upside without burning bridges.",
            xpReward: 50
          },
          {
            id: "trade-for-injury",
            text: "Accept team options in exchange for expanded injury protection",
            consequence: "Team agrees. You've prioritized long-term security over short-term salary flexibility. If client gets injured, he's protected.",
            leverageAnalysis: "You made a strategic trade. Team options hurt if client is great, but injury protection helps if he's hurt. You bet on health risk over performance risk.",
            relationshipImpact: "Team sees you as thoughtful and willing to compromise. Good foundation for future deals.",
            riskLevel: "low",
            seniorAgentComparison: "Veteran agents often make this trade for injury-prone players or positions with high injury rates. It's a defensible strategy if you explain the logic to your client.",
            xpReward: 45
          }
        ]
      },
      {
        id: "decision-2",
        scenario: "Signing Bonus Payment Structure",
        context: "Team offers 120% signing bonus paid in 4 equal quarterly installments. Your client wants maximum cash upfront for a house down payment and investment opportunities. What do you negotiate?",
        choices: [
          {
            id: "accept-quarterly",
            text: "Accept the quarterly payment structure as offered",
            consequence: "Your client has to wait 9 months for the full bonus. He misses investment opportunities and pays more in rent while waiting for house down payment.",
            leverageAnalysis: "You didn't even try. Payment timing is one of the easiest things to negotiate because it doesn't cost the team anything.",
            relationshipImpact: "Team is happy but your client is frustrated. He hired you to fight for him.",
            riskLevel: "medium",
            seniorAgentComparison: "No experienced agent would accept this without asking. It's a basic negotiation that shows you're paying attention to client needs.",
            xpReward: 10
          },
          {
            id: "demand-full-upfront",
            text: "Demand 100% of signing bonus paid upfront on contract signing",
            consequence: "Team refuses. Their accounting department has policies against lump sum payments. You've created friction over something they can't give.",
            leverageAnalysis: "You pushed too hard on something that doesn't matter to you but matters to them. Bad negotiation strategy.",
            relationshipImpact: "Team sees you as inflexible. You've used up goodwill on a losing battle.",
            riskLevel: "high",
            seniorAgentComparison: "Smart agents pick their battles. They'd know that 100% upfront is unlikely and would ask for something achievable.",
            xpReward: 15
          },
          {
            id: "negotiate-50-upfront",
            text: "Negotiate 50% upfront, 50% in two payments over 6 months",
            consequence: "Team agrees. Your client gets $2.5M immediately for house and investments, with the rest coming in manageable chunks. Perfect balance.",
            leverageAnalysis: "You found the middle ground. Team's accounting can handle this, and your client gets most of what he needs upfront.",
            relationshipImpact: "Team appreciates your reasonableness. You've shown you can find win-win solutions.",
            riskLevel: "low",
            seniorAgentComparison: "This is textbook negotiation. You identified your client's real need (upfront cash), found a compromise the team can accept, and closed the deal. Well done.",
            xpReward: 50
          },
          {
            id: "negotiate-tax-timing",
            text: "Negotiate payment in December of Year 0 to defer taxes to next year",
            consequence: "Team agrees. Your client saves $400K in taxes by deferring income to a year when he has more deductions and can plan better.",
            leverageAnalysis: "Advanced move. You're thinking about tax strategy, not just cash flow. This shows sophistication.",
            relationshipImpact: "Team's finance department is impressed. You're seen as a strategic thinker.",
            riskLevel: "low",
            seniorAgentComparison: "Only the best agents think about tax timing. You've demonstrated you're working with financial advisors and thinking holistically about your client's wealth.",
            xpReward: 55
          }
        ]
      }
    ],
    xpReward: 100,
    masterySkills: ["Clause Recognition", "Risk Assessment", "Strategic Negotiation"]
  }
];
