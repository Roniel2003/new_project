// Quiz system for sports agent education

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: "easy" | "medium" | "hard";
};

export type Quiz = {
  id: string;
  title: string;
  category: "contracts" | "negotiation" | "compliance" | "business" | "marketing";
  difficulty: "easy" | "medium" | "hard";
  passingScore: number;
  questions: QuizQuestion[];
};

export const QUIZZES: Quiz[] = [
  {
    id: "contract-basics-quiz",
    title: "Contract Fundamentals Quiz",
    category: "contracts",
    difficulty: "easy",
    passingScore: 70,
    questions: [
      {
        id: "q1",
        question: "What is the key difference between guaranteed and non-guaranteed money in sports contracts?",
        options: [
          "Guaranteed money is paid over time, non-guaranteed is paid upfront",
          "Guaranteed money is paid regardless of injury or performance, non-guaranteed can be voided",
          "Guaranteed money counts against the salary cap, non-guaranteed doesn't",
          "There is no difference, they are the same thing"
        ],
        correctAnswer: 1,
        explanation: "Guaranteed money provides financial security as it must be paid regardless of injury or performance issues. Non-guaranteed money can be voided under certain conditions, leaving the player without that compensation.",
        difficulty: "easy"
      },
      {
        id: "q2",
        question: "Which of the following is typically fully guaranteed in most sports contracts?",
        options: [
          "Base salary",
          "Performance bonuses",
          "Signing bonus",
          "Roster bonuses"
        ],
        correctAnswer: 2,
        explanation: "Signing bonuses are typically fully guaranteed and paid upfront or in installments, regardless of what happens with the player's performance or roster status.",
        difficulty: "easy"
      },
      {
        id: "q3",
        question: "What should you always do before advising a client to sign a contract?",
        options: [
          "Compare it to similar players' contracts only",
          "Check the team's salary cap situation",
          "Read and understand every clause thoroughly",
          "Get approval from the player's family"
        ],
        correctAnswer: 2,
        explanation: "While all options may be helpful, the most critical responsibility is to read and understand every clause thoroughly to protect your client's interests and identify any problematic terms.",
        difficulty: "easy"
      },
      {
        id: "q4",
        question: "Performance incentives in contracts should be:",
        options: [
          "As difficult as possible to maximize team value",
          "Realistic and achievable based on player ability",
          "Only based on team success, not individual stats",
          "Avoided entirely as they complicate contracts"
        ],
        correctAnswer: 1,
        explanation: "Performance incentives should be realistic and achievable to motivate the player while being fair. Unrealistic incentives serve no purpose and can damage the player-team relationship.",
        difficulty: "medium"
      },
      {
        id: "q5",
        question: "Which league typically has more guaranteed money in contracts?",
        options: [
          "NFL",
          "NBA",
          "MLB",
          "They all have the same amount"
        ],
        correctAnswer: 1,
        explanation: "NBA contracts are typically fully guaranteed, while NFL contracts often have limited guarantees. MLB also has fully guaranteed contracts, but NBA is known for its player-friendly guaranteed structure.",
        difficulty: "medium"
      }
    ]
  },
  {
    id: "negotiation-tactics-quiz",
    title: "Negotiation Strategies Quiz",
    category: "negotiation",
    difficulty: "medium",
    passingScore: 75,
    questions: [
      {
        id: "q1",
        question: "What is 'anchoring' in negotiation?",
        options: [
          "Refusing to move from your initial position",
          "Setting the initial offer to influence the negotiation range",
          "Tying the deal to specific performance metrics",
          "Waiting for the other side to make the first offer"
        ],
        correctAnswer: 1,
        explanation: "Anchoring is the practice of setting the initial offer, which becomes the reference point for all subsequent discussions. The first number mentioned often heavily influences the final outcome.",
        difficulty: "easy"
      },
      {
        id: "q2",
        question: "What does BATNA stand for?",
        options: [
          "Best Alternative To Negotiated Agreement",
          "Basic Agreement Terms and Negotiation Approach",
          "Balanced Approach To New Agreements",
          "Binding Arbitration Terms and Negotiation Act"
        ],
        correctAnswer: 0,
        explanation: "BATNA stands for Best Alternative To Negotiated Agreement. It's what you'll do if the current negotiation fails, and it represents your leverage in the negotiation.",
        difficulty: "easy"
      },
      {
        id: "q3",
        question: "When should you reveal your BATNA to the other party?",
        options: [
          "Always at the start of negotiations to establish credibility",
          "Only when your BATNA is strong and improves your position",
          "Never, it should always remain confidential",
          "Only after the other side reveals theirs"
        ],
        correctAnswer: 1,
        explanation: "You should only reveal your BATNA when it's strong and improves your negotiating position. Revealing a weak BATNA undermines your leverage.",
        difficulty: "medium"
      },
      {
        id: "q4",
        question: "What is the best approach to creating value in negotiations?",
        options: [
          "Focus solely on getting the highest possible salary",
          "Identify what matters most to each side and trade items of different value",
          "Split everything 50/50 to be fair",
          "Make the other side give up as much as possible"
        ],
        correctAnswer: 1,
        explanation: "Value creation comes from identifying what matters most to each party and trading items that have different values to each side. This creates win-win outcomes rather than zero-sum battles.",
        difficulty: "medium"
      },
      {
        id: "q5",
        question: "If a team makes a lowball initial offer, what's the best response?",
        options: [
          "Walk away immediately to show you're serious",
          "Accept it to maintain a good relationship",
          "Counter with data supporting a higher valuation without getting emotional",
          "Make an equally unrealistic counter-offer"
        ],
        correctAnswer: 2,
        explanation: "The professional approach is to counter with objective data (comparables, performance metrics) that support your valuation. Stay calm and factual rather than emotional or retaliatory.",
        difficulty: "medium"
      },
      {
        id: "q6",
        question: "What's more important than negotiation tactics?",
        options: [
          "Having a law degree",
          "Preparation and relationship-building",
          "Being aggressive and demanding",
          "Having celebrity clients"
        ],
        correctAnswer: 1,
        explanation: "While tactics are important, preparation (knowing comparables, understanding needs) and relationship-building create the foundation for successful long-term negotiations.",
        difficulty: "easy"
      }
    ]
  },
  {
    id: "ncaa-compliance-quiz",
    title: "NCAA Compliance Quiz",
    category: "compliance",
    difficulty: "medium",
    passingScore: 80,
    questions: [
      {
        id: "q1",
        question: "Under current NCAA rules, can student-athletes profit from their Name, Image, and Likeness (NIL)?",
        options: [
          "No, it's completely prohibited",
          "Yes, with no restrictions",
          "Yes, but with specific restrictions and compliance requirements",
          "Only if they're in their final year of eligibility"
        ],
        correctAnswer: 2,
        explanation: "NIL deals are now allowed, but they must comply with NCAA, state, and institutional rules. Deals cannot be contingent on enrollment or constitute pay-for-play.",
        difficulty: "easy"
      },
      {
        id: "q2",
        question: "When can an agent legally contact a student-athlete who still has remaining eligibility?",
        options: [
          "Anytime, as long as it's not on campus",
          "Only after they declare for the draft",
          "After their junior year",
          "Never, it's always prohibited"
        ],
        correctAnswer: 1,
        explanation: "Agents cannot contact athletes who have remaining eligibility. Athletes must declare for the draft before agent representation is permitted.",
        difficulty: "easy"
      },
      {
        id: "q3",
        question: "What happens if an agent provides benefits to a student-athlete or their family?",
        options: [
          "Nothing, it's allowed under NIL rules",
          "The agent can lose certification and face legal consequences",
          "Only the athlete faces penalties",
          "It's fine as long as it's under $1,000"
        ],
        correctAnswer: 1,
        explanation: "Providing benefits to athletes or their families is a serious violation that can result in loss of agent certification, legal consequences, and penalties for the athlete and school.",
        difficulty: "medium"
      },
      {
        id: "q4",
        question: "What is NOT allowed under current NIL rules?",
        options: [
          "Athletes appearing in local business commercials",
          "Athletes selling autographed merchandise",
          "NIL deals contingent on enrolling at a specific school",
          "Athletes promoting products on social media"
        ],
        correctAnswer: 2,
        explanation: "NIL deals cannot be contingent on enrollment at a particular institution, as this would constitute an improper recruiting inducement. The other activities are generally permissible under NIL rules.",
        difficulty: "medium"
      },
      {
        id: "q5",
        question: "What should you do if you're unsure whether an action violates NCAA rules?",
        options: [
          "Proceed anyway and deal with consequences later",
          "Ask other agents what they think",
          "Consult with compliance officers and legal counsel",
          "Check social media to see what others are doing"
        ],
        correctAnswer: 2,
        explanation: "When in doubt, always consult with compliance officers and legal counsel. NCAA rules are complex and change frequently, so professional guidance is essential.",
        difficulty: "easy"
      },
      {
        id: "q6",
        question: "How often do NCAA compliance rules change?",
        options: [
          "Never, they're set in stone",
          "Every 10 years",
          "Frequently, requiring ongoing education",
          "Only when there's a major scandal"
        ],
        correctAnswer: 2,
        explanation: "NCAA rules change frequently, especially in recent years with NIL developments. Agents must stay updated through official NCAA channels and continuing education.",
        difficulty: "easy"
      }
    ]
  },
  {
    id: "salary-cap-quiz",
    title: "Salary Cap Mastery Quiz",
    category: "business",
    difficulty: "hard",
    passingScore: 75,
    questions: [
      {
        id: "q1",
        question: "What's the key difference between NFL and NBA salary caps?",
        options: [
          "NFL has a higher cap than NBA",
          "NFL has a hard cap, NBA has a soft cap with exceptions",
          "NBA has a hard cap, NFL has a soft cap",
          "There is no difference"
        ],
        correctAnswer: 1,
        explanation: "The NFL operates under a hard salary cap that teams cannot exceed, while the NBA has a soft cap that allows teams to exceed it through various exceptions.",
        difficulty: "easy"
      },
      {
        id: "q2",
        question: "How do signing bonuses affect the salary cap in the NFL?",
        options: [
          "They don't count against the cap",
          "They count fully in the year they're paid",
          "They prorate over the length of the contract",
          "They only count if the player is released"
        ],
        correctAnswer: 2,
        explanation: "NFL signing bonuses prorate (spread evenly) over the length of the contract, up to 5 years. This allows teams to reduce the immediate cap hit.",
        difficulty: "medium"
      },
      {
        id: "q3",
        question: "What is 'dead money' in salary cap terms?",
        options: [
          "Money paid to retired players",
          "Bonus money that still counts against the cap after a player is released",
          "Money that doesn't count against the cap",
          "Guaranteed money that was never paid"
        ],
        correctAnswer: 1,
        explanation: "Dead money refers to remaining prorated bonus money that accelerates and counts against the cap when a player is released, even though they're no longer on the team.",
        difficulty: "medium"
      },
      {
        id: "q4",
        question: "What is the NBA's Mid-Level Exception?",
        options: [
          "A way to sign players despite being over the salary cap",
          "A bonus for players who perform at an average level",
          "A penalty for teams that exceed the cap",
          "A minimum salary requirement"
        ],
        correctAnswer: 0,
        explanation: "The Mid-Level Exception allows teams over the salary cap to sign players for a specified amount, providing flexibility even when cap space is limited.",
        difficulty: "hard"
      },
      {
        id: "q5",
        question: "Why might a team want to 'backload' a contract?",
        options: [
          "To pay the player less overall",
          "To defer cap impact to future years",
          "To make the player happy with early money",
          "It's required by league rules"
        ],
        correctAnswer: 1,
        explanation: "Backloading a contract (higher salaries in later years) defers the cap impact, giving the team more flexibility in early years to sign other players or make moves.",
        difficulty: "hard"
      },
      {
        id: "q6",
        question: "What happens when an NBA team exceeds the luxury tax threshold?",
        options: [
          "The contract is voided",
          "They pay a tax penalty on the overage",
          "They lose draft picks",
          "Nothing, it's just a suggestion"
        ],
        correctAnswer: 1,
        explanation: "Teams that exceed the luxury tax threshold must pay a tax penalty on the amount over the threshold. Repeat offenders face escalating tax rates.",
        difficulty: "medium"
      }
    ]
  },
  {
    id: "brand-building-quiz",
    title: "Brand Building Quiz",
    category: "marketing",
    difficulty: "medium",
    passingScore: 70,
    questions: [
      {
        id: "q1",
        question: "What's the most important factor in building an athlete's social media brand?",
        options: [
          "Posting as frequently as possible",
          "Only posting professional content",
          "Authenticity and consistency",
          "Having millions of followers immediately"
        ],
        correctAnswer: 2,
        explanation: "Authenticity resonates with audiences more than perfection, and consistency maintains engagement. These factors build genuine connections with fans.",
        difficulty: "easy"
      },
      {
        id: "q2",
        question: "When negotiating an endorsement deal, what should be carefully reviewed?",
        options: [
          "Only the payment amount",
          "Usage rights, exclusivity, duration, and media channels",
          "Just the morality clause",
          "Only the termination conditions"
        ],
        correctAnswer: 1,
        explanation: "All aspects of usage rights must be negotiated: exclusivity (can they endorse competitors?), duration (how long can the brand use their image?), and media channels (where can content appear?).",
        difficulty: "medium"
      },
      {
        id: "q3",
        question: "Why is community engagement important for athlete branding?",
        options: [
          "It's required by league rules",
          "It builds authentic connections and creates positive PR",
          "It's only important for tax deductions",
          "It's not important, focus only on performance"
        ],
        correctAnswer: 1,
        explanation: "Community involvement builds authentic connections with fans, creates positive PR, and opens doors to local business partnerships. It adds depth to the athlete's brand beyond sports performance.",
        difficulty: "easy"
      },
      {
        id: "q4",
        question: "When should brand building begin for an athlete?",
        options: [
          "Only after they become a star",
          "After they sign their first major contract",
          "As early as possible, even in college",
          "Only when they're near retirement"
        ],
        correctAnswer: 2,
        explanation: "Brand building should start as early as possible. With NIL opportunities now available to college athletes, building a brand early creates momentum and opportunities.",
        difficulty: "easy"
      },
      {
        id: "q5",
        question: "What makes a good brand-athlete partnership?",
        options: [
          "The highest payment offer",
          "Alignment between brand values and athlete's authentic image",
          "Any brand willing to pay",
          "Only working with major global brands"
        ],
        correctAnswer: 1,
        explanation: "The best partnerships align brand values with the athlete's authentic image and audience. Mismatched partnerships feel inauthentic and can damage the athlete's credibility.",
        difficulty: "medium"
      }
    ]
  }
];

export function getQuizzesByCategory(category: Quiz["category"]): Quiz[] {
  return QUIZZES.filter(quiz => quiz.category === category);
}

export function getQuizzesByDifficulty(difficulty: Quiz["difficulty"]): Quiz[] {
  return QUIZZES.filter(quiz => quiz.difficulty === difficulty);
}

export function getQuizById(id: string): Quiz | undefined {
  return QUIZZES.find(quiz => quiz.id === id);
}

export function calculateScore(quiz: Quiz, answers: number[]): {
  score: number;
  passed: boolean;
  correctAnswers: number;
  totalQuestions: number;
} {
  const correctAnswers = quiz.questions.filter(
    (q, index) => q.correctAnswer === answers[index]
  ).length;
  
  const score = Math.round((correctAnswers / quiz.questions.length) * 100);
  const passed = score >= quiz.passingScore;
  
  return {
    score,
    passed,
    correctAnswers,
    totalQuestions: quiz.questions.length
  };
}
