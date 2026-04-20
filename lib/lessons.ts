// Lesson content for sports agent education

export type Lesson = {
  id: string;
  title: string;
  category: "contracts" | "negotiation" | "compliance" | "business" | "marketing";
  difficulty: "beginner" | "intermediate" | "advanced";
  duration: string;
  content: {
    introduction: string;
    sections: {
      title: string;
      content: string;
      keyPoints: string[];
      quiz: {
        question: string;
        options: string[];
        correctAnswer: number;
        explanation: string;
      }[];
    }[];
    summary: string;
    resources: {
      name: string;
      url: string;
    }[];
  };
};

export const LESSONS: Lesson[] = [
  {
    id: "contract-basics",
    title: "Contract Fundamentals",
    category: "contracts",
    difficulty: "beginner",
    duration: "15 min",
    content: {
      introduction: "Understanding the basic structure and key components of sports contracts is essential for any agent. This lesson covers the fundamental elements you'll encounter in every deal.",
      sections: [
        {
          title: "Contract Structure",
          content: "Sports contracts follow a standard structure with specific sections that protect both parties. Understanding this structure is crucial for effective representation.\n\nThe opening section identifies all parties to the agreement - the player (principal), the team or organization, and often the agent. This section must include full legal names, addresses, and any relevant entity information. Ambiguity here can lead to enforceability issues.\n\nThe term section defines the contract duration, start and end dates, and any renewal or extension options. In professional sports, multi-year deals often include team options, player options, or mutual options that affect the contract's longevity. Understanding how these options work and when they must be exercised is critical.\n\nCompensation structure is typically the most complex section. It breaks down base salary (often year-by-year for multi-year deals), signing bonuses, roster bonuses, workout bonuses, and performance incentives. Each type of compensation has different tax implications and salary cap treatments.\n\nPerformance clauses tie additional compensation to specific achievements - games played, statistics achieved, awards won, or team success. These must be carefully drafted to be measurable and verifiable.\n\nTermination provisions outline conditions under which either party can end the contract early. This includes injury clauses, performance-based termination, conduct clauses, and buyout provisions. The interplay between guaranteed money and termination rights is often a key negotiation point.",
          keyPoints: [
            "Always identify all parties clearly with full legal names and addresses",
            "Term length defines the contract duration, with options affecting total commitment",
            "Compensation includes base salary, bonuses, and incentives with different cap treatments",
            "Termination clauses must balance protection for both player and team",
            "Performance clauses require clear, measurable, and verifiable metrics"
          ],
          quiz: [
            {
              question: "Why is it critical to use full legal names in the parties section of a sports contract?",
              options: [
                "It makes the contract look more professional",
                "It prevents enforceability issues and ensures the right entities are bound",
                "It's required by league rules only",
                "It helps with marketing purposes"
              ],
              correctAnswer: 1,
              explanation: "Using full legal names and proper entity identification prevents enforceability issues. If parties aren't clearly identified, courts may find the contract ambiguous or unenforceable. This is especially important when dealing with corporations, LLCs, or players with common names."
            },
            {
              question: "What's the key difference between a team option and a player option in a contract term?",
              options: [
                "Team options are always more valuable than player options",
                "A team option gives the team unilateral control to extend; a player option gives the player that control",
                "Player options are not allowed in professional sports",
                "They are the same thing with different names"
              ],
              correctAnswer: 1,
              explanation: "A team option allows the team to unilaterally decide whether to extend the contract for an additional year (or years) at predetermined terms. A player option gives that power to the player instead. These options significantly affect contract value and security for both sides."
            }
          ]
        },
        {
          title: "Guaranteed vs Non-Guaranteed Money",
          content: "The distinction between guaranteed and non-guaranteed money is perhaps the most critical concept in sports contract negotiation. This difference can mean millions of dollars and determines a player's true financial security.\n\nGuaranteed money is compensation that must be paid regardless of injury, performance decline, or roster changes. Once a contract is signed, this money is owed to the player even if they're cut, injured, or underperform. There are different types of guarantees: fully guaranteed (paid no matter what), guaranteed for injury (paid if injured), and guaranteed for skill (paid unless cut for performance reasons).\n\nNon-guaranteed money appears in the contract but can be voided under certain conditions. In the NFL, most base salaries beyond the first year are non-guaranteed, meaning teams can release players without owing future years' salaries. This creates significant risk for players.\n\nSigning bonuses are almost always fully guaranteed and paid upfront (or in installments over the first year). They're also prorated over the contract length for salary cap purposes, which creates strategic opportunities in contract structuring.\n\nRoster bonuses are guaranteed if the player is on the roster on a specific date. Workout bonuses are guaranteed if the player participates in offseason programs. Understanding when different bonuses become guaranteed is crucial for both negotiation and roster management.\n\nThe guaranteed money at signing versus total contract value distinction is critical. A '$100 million contract' might only have $30 million guaranteed, meaning the player's real security is much less than headlines suggest. As an agent, you must focus on guaranteed money as the true measure of a deal's value.",
          keyPoints: [
            "Guaranteed money must be paid regardless of injury, performance, or roster status",
            "Different guarantee types: fully guaranteed, injury guaranteed, skill guaranteed",
            "NFL contracts typically have far less guaranteed money than NBA contracts",
            "Signing bonuses are fully guaranteed and prorated for cap purposes",
            "Focus on guaranteed money at signing, not total contract value, for true security"
          ],
          quiz: [
            {
              question: "A player signs a 4-year, $40M contract with $20M guaranteed at signing. What does this mean?",
              options: [
                "The player will definitely earn all $40M over 4 years",
                "The player is guaranteed $20M even if cut tomorrow, but the other $20M is at risk",
                "The team must pay $20M per year for 4 years",
                "The player gets $20M now and might get more later"
              ],
              correctAnswer: 1,
              explanation: "Guaranteed at signing means the player will receive that $20M no matter what happens - injury, poor performance, or being cut. The remaining $20M is likely non-guaranteed base salary in future years that the team can void by releasing the player. This is why agents focus on guaranteed money as the real value of a contract."
            },
            {
              question: "Why are signing bonuses strategically valuable beyond being guaranteed money?",
              options: [
                "They're not taxed the same way as salary",
                "They prorate over the contract for cap purposes, allowing teams to spread the cap hit",
                "Players can invest them immediately",
                "They don't count against the salary cap"
              ],
              correctAnswer: 1,
              explanation: "Signing bonuses prorate over the contract length (up to 5 years) for salary cap purposes. A $10M signing bonus on a 5-year deal only counts $2M per year against the cap. This allows teams to pay players upfront while managing cap space, making it a valuable negotiation tool for both sides."
            }
          ]
        },
        {
          title: "Performance Incentives",
          content: "Performance incentives align player compensation with on-field achievement while managing team risk. When structured properly, they create win-win scenarios where players earn more by performing better, and teams pay premiums only for proven production.\n\nIncentives can be based on individual statistics (yards, touchdowns, batting average), playing time (games started, snaps played), team success (playoffs, championships), or awards (Pro Bowl, All-Star, MVP). The key is making them specific, measurable, and verifiable through official league statistics.\n\nIn the NFL, incentives are classified as 'Likely To Be Earned' (LTBE) or 'Not Likely To Be Earned' (NLTBE) based on whether the player achieved them the previous season. LTBE incentives count against the current year's salary cap, while NLTBE incentives don't count until earned. This classification significantly affects contract structuring.\n\nIncentive thresholds must be carefully negotiated. Setting them too high makes them unachievable and worthless to the player. Setting them too low means the team pays for performance they would have gotten anyway. The sweet spot is slightly above expected performance - rewarding excellence without being impossible.\n\nInjury protection in incentive clauses is crucial. If a player gets injured in week 10 and can't hit their 'games played' incentive, should they still earn it? Some contracts include injury waivers that pay incentives if the player was on pace before injury. Others are strict - no achievement, no payment.\n\nEscalator clauses are special incentives that increase base salary in future years based on current year performance. For example, making the Pro Bowl might trigger a $2M salary increase next year. These can dramatically change a contract's value and must be carefully tracked.",
          keyPoints: [
            "Likely vs unlikely incentives (LTBE vs NLTBE) have different salary cap treatments",
            "Incentives must be specific, measurable, and verifiable through official statistics",
            "Threshold setting is critical - too high is worthless, too low wastes team money",
            "Injury protection clauses can preserve incentive value if player was on pace",
            "Escalator clauses can increase future year salaries based on current performance"
          ],
          quiz: [
            {
              question: "A running back rushed for 1,200 yards last season. His new contract includes a $500K bonus for 1,000 yards. How is this classified for cap purposes?",
              options: [
                "Not Likely To Be Earned (NLTBE) - doesn't count against cap until earned",
                "Likely To Be Earned (LTBE) - counts against cap immediately",
                "It depends on the team's preference",
                "Incentives never count against the salary cap"
              ],
              correctAnswer: 1,
              explanation: "Since the player achieved 1,200 yards last season (exceeding the 1,000 yard threshold), this incentive is classified as Likely To Be Earned (LTBE). LTBE incentives count against the current year's salary cap immediately. If he hadn't reached 1,000 yards last year, it would be NLTBE and wouldn't count until earned."
            },
            {
              question: "Why might an agent negotiate for injury protection in a 'games played' incentive?",
              options: [
                "To make the contract look bigger in the media",
                "To protect the player's earning potential if they're on pace but get injured",
                "Because all incentives must have injury protection by league rule",
                "To reduce the team's salary cap hit"
              ],
              correctAnswer: 1,
              explanation: "Injury protection clauses ensure that if a player is on pace to hit an incentive but suffers a season-ending injury, they still earn it (or a prorated portion). For example, if a player needs 16 games played but gets injured in game 12 while having played all previous games, an injury waiver might still pay the bonus. This protects players from losing money due to circumstances beyond their control."
            }
          ]
        }
      ],
      summary: "Contract fundamentals form the foundation of your work as an agent. Master these basics before moving to advanced negotiation tactics. Always read contracts thoroughly and understand every clause before advising clients.",
      resources: [
        {
          name: "NFL CBA - Collective Bargaining Agreement",
          url: "https://www.nflpa.com/"
        },
        {
          name: "NBA Collective Bargaining Agreement",
          url: "https://www.nbpa.com/"
        },
        {
          name: "NFLPA Contract Advisors",
          url: "https://www.nflpa.com/agents"
        }
      ]
    }
  },
  {
    id: "negotiation-tactics",
    title: "Negotiation Strategies",
    category: "negotiation",
    difficulty: "intermediate",
    duration: "20 min",
    content: {
      introduction: "Effective negotiation requires strategy, preparation, and psychological insight. Learn the tactics used by top agents to secure the best deals for their clients.",
      sections: [
        {
          title: "Anchoring",
          content: "Anchoring is one of the most powerful psychological tactics in negotiation. The first number mentioned in a negotiation - the anchor - disproportionately influences the final outcome by setting the reference point for all subsequent discussions.\n\nResearch shows that even arbitrary anchors affect negotiations. When you start with a high (but defensible) number, the other party's counteroffers tend to be higher than if you'd started lower. This is because the anchor creates a mental framework that's hard to escape.\n\nThe key to effective anchoring is making it defensible. You can't just throw out a random high number - you need comparable deals, market data, and logical arguments to support it. For example, 'My client is seeking $15M per year based on these three comparable players who signed for $12-14M, plus his superior performance metrics in X, Y, and Z categories.'\n\nTiming matters. The first person to mention a specific number often gains an advantage, but only if they've done their homework. If you anchor without preparation, the other side will dismantle your position with better data.\n\nBe prepared for counteranchoring. Sophisticated negotiators will try to reset the anchor with their own number. When this happens, don't immediately compromise to the middle. Instead, defend your anchor with additional evidence and slowly make strategic concessions.\n\nRange anchoring can be even more effective than single-point anchoring. Instead of '$15M per year,' try '$15-17M per year.' This makes your position seem more reasonable while still anchoring high. The other party often focuses on the lower end of your range, which is still above where you might have anchored with a single number.",
          keyPoints: [
            "The first number mentioned disproportionately influences the final outcome",
            "Anchors must be defensible with comparable deals and performance data",
            "Range anchoring ($15-17M) can be more effective than single-point anchoring",
            "Prepare for counteranchoring and defend your position with evidence",
            "Never anchor without thorough market research and comparables"
          ],
          quiz: [
            {
              question: "Why is it critical that your anchor be defensible with data and comparables?",
              options: [
                "Because league rules require it",
                "An unsupported anchor will be easily dismantled and damage your credibility",
                "It makes the negotiation take longer",
                "Defensible anchors are always accepted immediately"
              ],
              correctAnswer: 1,
              explanation: "An anchor without supporting evidence will be quickly torn apart by the other side, and worse, it damages your credibility for the rest of the negotiation. When you anchor at $15M, you need to immediately back it up with comparable players' deals, performance metrics, and market analysis. Otherwise, you're just making noise."
            },
            {
              question: "What is the strategic advantage of range anchoring (e.g., '$15-17M') versus single-point anchoring?",
              options: [
                "It shows you're uncertain about your client's value",
                "It makes your position seem more reasonable while still anchoring high, and opponents often focus on the lower end",
                "Ranges are required in all professional sports negotiations",
                "It prevents the other side from making a counteroffer"
              ],
              correctAnswer: 1,
              explanation: "Range anchoring appears more reasonable and flexible than a single number, which reduces resistance. Paradoxically, the other party often gravitates toward the lower end of your range, which is still higher than where you might have anchored with a single point. A $15-17M range often results in better outcomes than anchoring at $15M flat."
            }
          ]
        },
        {
          title: "BATNA - Best Alternative to Negotiated Agreement",
          content: "Your BATNA - Best Alternative to a Negotiated Agreement - is the foundation of your negotiating power. It's what you'll do if this deal falls through, and it determines whether you can walk away from a bad offer.\n\nA strong BATNA gives you confidence and leverage. If your client has three other teams interested at similar money, you can push harder in negotiations because you have real alternatives. If your client has no other offers, you're negotiating from weakness.\n\nThe key is to develop your BATNA before negotiations begin. For free agents, this means creating a market - talking to multiple teams, generating interest, and ideally getting competing offers. For contract extensions, it might mean being willing to play out the current deal and hit free agency later.\n\nNever reveal a weak BATNA. If you have no other offers, don't admit it. Instead, focus on your client's value, market comparables, and future potential. Saying 'This is our only offer' destroys your leverage instantly.\n\nConversely, you can strengthen your position by improving the other side's perception of your BATNA. Leaked interest from other teams, public statements about exploring options, or strategic timing (negotiating during free agency when alternatives are visible) all enhance your perceived BATNA.\n\nUnderstand the other side's BATNA too. If a team has no good alternatives at your client's position, they need this deal more than they're letting on. If they have three other players they're targeting, your leverage is weaker. Researching their roster needs, cap space, and other negotiations gives you insight into their BATNA.\n\nThe reservation price - the worst deal you'll accept - should be based on your BATNA. If your BATNA is a $10M offer from another team, you shouldn't accept less than $10M here (unless there are other factors like preferred location, winning team, etc.).",
          keyPoints: [
            "BATNA is your leverage - what you'll do if this deal fails",
            "Develop your BATNA before negotiations by creating a market and generating alternatives",
            "Never reveal a weak BATNA; it destroys your negotiating position",
            "Research the other side's BATNA to understand their pressure points",
            "Your reservation price should be based on your BATNA, not arbitrary numbers"
          ],
          quiz: [
            {
              question: "Your client is a free agent with one offer for $8M. A team offers $7M. What should you do?",
              options: [
                "Accept the $7M because it's close to your other offer",
                "Reject it because your BATNA (the $8M offer) is better, unless other factors justify accepting less",
                "Tell them you have no other offers to build trust",
                "Counter at $15M to anchor high"
              ],
              correctAnswer: 1,
              explanation: "Your BATNA is the $8M offer - that's your alternative if this negotiation fails. You should reject $7M because you have a better option, unless there are compelling non-financial reasons (better team, preferred city, more playing time, etc.). Your BATNA sets your reservation price - the minimum you'll accept."
            },
            {
              question: "Why is it strategically important to research the other team's BATNA?",
              options: [
                "It's not important - focus only on your own position",
                "Understanding their alternatives reveals how much they need this deal and where their pressure points are",
                "League rules require sharing BATNA information",
                "It helps you make friends with the GM"
              ],
              correctAnswer: 1,
              explanation: "Knowing the other side's BATNA reveals their leverage. If they have no good alternatives at your client's position and are up against the cap or roster deadlines, they need this deal more than they're admitting. If they're talking to three other players, your leverage is weaker. This intelligence shapes your entire strategy."
            }
          ]
        },
        {
          title: "Creating Value",
          content: "The best negotiations aren't zero-sum games where one side wins and the other loses. Elite agents create value by finding solutions that make both parties better off - expanding the pie rather than just dividing it.\n\nValue creation starts with understanding underlying interests, not just positions. A team's position might be 'We can only pay $12M per year,' but their underlying interest might be 'We need cap flexibility in year 3 to sign our quarterback.' Your client's position might be '$15M per year,' but their underlying interest might be 'Financial security and respect.'\n\nOnce you understand interests, you can trade items that have different values to each party. Maybe the team values cap space in year 3 more than year 1, so you structure a deal with a higher year 1 salary and lower year 3 salary. Your client gets more guaranteed money upfront (security), and the team gets cap flexibility later (their real need).\n\nContract structure is a powerful value-creation tool. Signing bonuses, roster bonuses, option years, incentives, and trade clauses can all be configured to meet different needs. A player might value a no-trade clause highly but it costs the team nothing financially. The team might value an option year for flexibility, and the player accepts it in exchange for higher guaranteed money.\n\nNon-monetary terms create value too. Playing time guarantees, position flexibility, input on coaching staff, family accommodations, or marketing opportunities might matter more to a player than an extra $500K, but cost the team little.\n\nBuilding long-term relationships creates future value. If you earn a reputation for creative problem-solving and fair dealing, teams will come back to you with opportunities. If you're known for scorched-earth tactics, you'll win some battles but lose the war.\n\nThe key is asking questions and listening. 'What matters most to you in this deal?' 'What are your constraints?' 'What would make this a win for your organization?' These questions reveal opportunities for value creation that positional bargaining misses.",
          keyPoints: [
            "Focus on underlying interests (why they want something) not just positions (what they say they want)",
            "Trade items that have different values to each party to expand the pie",
            "Contract structure (bonuses, options, incentives) is a powerful value-creation tool",
            "Non-monetary terms (no-trade clauses, playing time, family accommodations) can create value at low cost",
            "Long-term relationships and reputation create future opportunities and value"
          ],
          quiz: [
            {
              question: "A team says they can only pay $12M/year but you want $15M. What's the value-creation approach?",
              options: [
                "Immediately walk away since they won't meet your number",
                "Ask about their underlying constraints and explore creative structures that meet both parties' real needs",
                "Accept $12M to maintain the relationship",
                "Threaten to go to another team"
              ],
              correctAnswer: 1,
              explanation: "The value-creation approach is to understand WHY they're at $12M. Is it cap space? Cash flow? Future commitments? Then explore structures that address their real constraint while meeting your client's needs. Maybe they can do $15M if it's structured with more signing bonus (spreads cap hit) or backloaded (defers cap hit). You're solving their problem while getting your number."
            },
            {
              question: "Why might a no-trade clause be a good value-creation tool in negotiations?",
              options: [
                "It costs the team money so they'll reject it",
                "The player might value it highly for family stability, but it costs the team nothing financially",
                "No-trade clauses are illegal in professional sports",
                "It makes the contract harder to understand"
              ],
              correctAnswer: 1,
              explanation: "A no-trade clause can be extremely valuable to a player (family stability, control over career, preferred city) but costs the team zero dollars. It does limit roster flexibility, but if the team isn't planning to trade the player anyway, it's a 'free' concession that creates real value for the player. This is classic value creation - trading items with different values to each party."
            }
          ]
        }
      ],
      summary: "Master these core negotiation tactics and you'll be equipped to handle most deal-making scenarios. Remember: preparation and relationship-building are just as important as tactics.",
      resources: [
        {
          name: "Getting to Yes - Fisher & Ury",
          url: "https://www.amazon.com/Getting-Yes-Negotiating-Agreement-Without/dp/0143118757"
        },
        {
          name: "Never Split the Difference - Chris Voss",
          url: "https://www.amazon.com/Never-Split-Difference-Negotiating-Depended/dp/0062407805"
        },
        {
          name: "Sports Agent Negotiation Case Studies",
          url: "https://www.forbes.com/sites/sportsmoney/"
        }
      ]
    }
  },
  {
    id: "ncaa-compliance",
    title: "NCAA Compliance Rules",
    category: "compliance",
    difficulty: "beginner",
    duration: "18 min",
    content: {
      introduction: "NCAA compliance rules are complex and constantly evolving. Violations can end careers and result in severe penalties. This lesson covers the essential rules every agent must know.",
      sections: [
        {
          title: "Amateurism Rules",
          content: "NCAA amateurism rules have historically governed what benefits student-athletes can receive while maintaining their eligibility. The 2021 NIL (Name, Image, and Likeness) policy changes revolutionized college athletics, but understanding both the old and new frameworks is essential.\n\nPre-NIL, student-athletes could not receive any compensation for their athletic performance or use of their name, image, or likeness. This meant no endorsement deals, no paid appearances, and no compensation for autographs or social media posts. Violations could result in loss of eligibility, forfeiture of games, and NCAA sanctions against the school.\n\nThe NIL era changed this dramatically. Student-athletes can now profit from their personal brand through endorsement deals, social media sponsorships, autograph signings, camps and clinics, and personal appearances. However, these deals must be genuine NIL transactions - not disguised pay-for-play or recruiting inducements.\n\nCore restrictions remain: Athletes still cannot receive benefits from professional teams or agents while maintaining eligibility. They cannot be paid directly for athletic performance by the school or boosters. Recruiting inducements are still prohibited - NIL deals cannot be contingent on attending a specific school.\n\nEducational expenses are generally permissible and include tuition, fees, room, board, books, and supplies. Schools can also provide cost-of-attendance stipends that cover additional living expenses. Academic achievement awards and certain insurance policies are also allowed.\n\nThe key distinction is between compensation for athletic performance (still prohibited unless through official NIL channels) and compensation for use of name, image, and likeness (now permitted with restrictions). Agents must understand this nuance to advise clients properly.",
          keyPoints: [
            "Pre-NIL rules prohibited any compensation for athletic performance or use of NIL",
            "Current rules allow NIL deals but prohibit pay-for-play and recruiting inducements",
            "Benefits from professional teams or agents during eligibility remain prohibited",
            "Educational expenses and cost-of-attendance stipends are permissible",
            "NIL deals must be genuine transactions, not disguised recruiting tools"
          ],
          quiz: [
            {
              question: "A booster offers a recruit a $50K NIL deal if they commit to State University. Is this permissible?",
              options: [
                "Yes, NIL deals are now fully allowed",
                "No, this is a recruiting inducement disguised as an NIL deal and violates NCAA rules",
                "Yes, as long as it's documented properly",
                "It depends on the state's NIL laws"
              ],
              correctAnswer: 1,
              explanation: "This is a classic recruiting inducement disguised as an NIL deal. NIL compensation cannot be contingent on attending a specific school - that's pay-for-play and remains prohibited. The deal must be for genuine use of the athlete's NIL, not as a recruiting tool. This would likely result in NCAA violations and loss of eligibility."
            },
            {
              question: "What's the key difference between permissible NIL deals and prohibited pay-for-play?",
              options: [
                "There is no difference - they're the same thing now",
                "NIL deals compensate for use of name/image/likeness; pay-for-play compensates for athletic performance",
                "Pay-for-play is only prohibited in football",
                "NIL deals must be under $10,000"
              ],
              correctAnswer: 1,
              explanation: "The critical distinction is what's being compensated. NIL deals pay for the use of an athlete's name, image, or likeness (endorsements, appearances, social media). Pay-for-play compensates for athletic performance or attendance at a school. NIL is now permitted; pay-for-play remains prohibited. The deal must have genuine NIL value, not be a disguised payment for playing."
            }
          ]
        },
        {
          title: "Agent Contact Rules",
          content: "Agent contact rules are among the most strictly enforced NCAA regulations. Violations can result in loss of agent certification, NCAA sanctions, and even criminal charges in some states. Understanding these rules is non-negotiable for anyone entering the sports agent profession.\n\nThe fundamental rule: No contact with student-athletes who have remaining eligibility. This means you cannot recruit, solicit, or market your services to athletes who are still playing college sports. Even casual conversations about representation can be violations if the athlete hasn't formally declared for the draft.\n\nAthletes must officially declare for the professional draft and forfeit their remaining eligibility before they can sign with an agent. In football and basketball, there are specific declaration deadlines and processes. Once declared, the athlete can sign a Standard Representation Agreement with a certified agent.\n\nProviding benefits to athletes or their families is strictly prohibited and is one of the most common violations. This includes cash, loans, gifts, free services, travel expenses, or anything of value. Even small benefits like meals or transportation can trigger violations. The only exception is after the athlete has signed with you and declared for the draft.\n\nDocumentation is critical. Keep detailed records of all communications, including when contact was initiated, what was discussed, and the athlete's eligibility status at the time. If an athlete contacts you first, document it. If you're unsure about their status, verify with the school's compliance office.\n\nSome states have additional laws regulating agent conduct. The Uniform Athlete Agents Act (UAAA), adopted by most states, creates criminal penalties for providing false or misleading information, giving improper inducements, or contacting athletes before they're eligible.\n\nThe consequences of violations are severe: loss of agent certification, being banned from recruiting at schools, NCAA sanctions against the school and athlete, and potential criminal charges. One violation can end your career before it starts.",
          keyPoints: [
            "Zero contact with athletes who have remaining eligibility - no exceptions",
            "Athletes must officially declare for draft and forfeit eligibility before signing",
            "Providing any benefits to athletes or families before declaration is prohibited",
            "Document all communications with dates, content, and eligibility verification",
            "State laws (UAAA) add criminal penalties for violations beyond NCAA sanctions"
          ],
          quiz: [
            {
              question: "A college junior reaches out to you asking about representation. What should you do?",
              options: [
                "Sign them immediately since they contacted you first",
                "Explain they must declare for the draft and forfeit eligibility before you can represent them, and document the contact",
                "Offer them a small loan to build the relationship",
                "Ignore them completely"
              ],
              correctAnswer: 1,
              explanation: "Even if the athlete contacts you first, you cannot represent them or provide benefits while they have remaining eligibility. You should explain the rules, tell them to contact you after they officially declare for the draft, and document this conversation. Providing benefits or signing them now would be a serious violation that could end your career and their eligibility."
            },
            {
              question: "Why is documentation of all athlete communications so critical for agents?",
              options: [
                "It's not important - verbal agreements are fine",
                "It protects you if there are later questions about timing, eligibility status, or who initiated contact",
                "The NCAA requires daily reports from all agents",
                "It helps with tax purposes only"
              ],
              correctAnswer: 1,
              explanation: "Detailed documentation protects you if violations are alleged. You need proof of when contact occurred, the athlete's eligibility status, who initiated contact, and what was discussed. If an athlete later claims you contacted them improperly or provided benefits, your contemporaneous records are your defense. Without documentation, it's your word against theirs."
            }
          ]
        },
        {
          title: "NIL Compliance",
          content: "The NIL landscape is complex because athletes must navigate three layers of rules: NCAA policy, state laws, and individual school policies. Each layer adds requirements and restrictions, and compliance requires understanding all three.\n\nNCAA NIL Policy (effective July 2021) allows athletes to profit from their NIL while maintaining eligibility, but with key restrictions. Deals cannot be contingent on enrollment at a particular school or continued athletic participation. They must be for genuine NIL value - actual endorsements, appearances, social media posts, etc. The school cannot arrange or facilitate deals as recruiting inducements.\n\nState NIL laws vary significantly. Some states allow almost unrestricted NIL activity. Others prohibit deals with certain industries (alcohol, gambling, cannabis). Some require disclosure to the school. Some have specific contract requirements. Athletes competing in states with different laws must comply with the most restrictive applicable law.\n\nInstitutional policies add another layer. Schools can prohibit deals that conflict with existing school sponsorships, require pre-approval of deals, mandate disclosure, or restrict certain types of activities. Some schools provide NIL education and resources; others take a hands-off approach.\n\nDisclosure requirements vary widely. Some schools require athletes to report all NIL deals and earnings. Others only require disclosure of deals above a certain threshold. Some states mandate public disclosure. Failure to disclose when required can result in eligibility issues.\n\nTax implications are significant. NIL income is taxable, and athletes are responsible for paying estimated taxes quarterly. They may need to form LLCs or other entities for liability protection and tax efficiency. Many athletes don't understand these obligations and face tax problems later.\n\nCollective bargaining considerations: Professional leagues may have rules about NIL deals for drafted players. Some leagues require disclosure or approval of certain deals. Understanding how NIL transitions to professional status is important for long-term planning.",
          keyPoints: [
            "Three layers of rules: NCAA policy, state laws, and school policies - must comply with all",
            "NIL deals must be for genuine value, not recruiting inducements or pay-for-play",
            "State laws vary significantly on disclosure, prohibited industries, and contract requirements",
            "School policies may require pre-approval, disclosure, or restrict conflicting sponsorships",
            "Tax obligations are significant - NIL income is taxable and may require quarterly estimated payments"
          ],
          quiz: [
            {
              question: "An athlete in California gets an NIL deal offer from a cannabis company. The NCAA allows it, but what else must they consider?",
              options: [
                "Nothing - if the NCAA allows it, they can sign",
                "They must check California state law and their school's policy, which may prohibit cannabis-related deals",
                "They only need to check with their coach",
                "Cannabis deals are automatically prohibited everywhere"
              ],
              correctAnswer: 1,
              explanation: "Even if NCAA policy permits a deal, state law and school policy may prohibit it. Many states and schools specifically ban NIL deals with alcohol, gambling, and cannabis companies. The athlete must comply with all three layers of rules. Signing a deal that violates state law or school policy could result in loss of eligibility, even if the NCAA would allow it."
            },
            {
              question: "Why are tax implications a critical consideration for NIL deals?",
              options: [
                "NIL income isn't taxable for student-athletes",
                "Athletes are responsible for paying taxes on NIL income, often requiring quarterly estimated payments and potentially forming business entities",
                "The school handles all tax obligations for athletes",
                "Taxes only apply to deals over $100,000"
              ],
              correctAnswer: 1,
              explanation: "NIL income is fully taxable, and athletes are responsible for paying estimated taxes quarterly if they earn above certain thresholds. Many athletes don't realize this and face large tax bills and penalties later. They may need to form LLCs for liability protection and tax efficiency. Agents must ensure clients understand and meet these obligations or work with tax professionals."
            }
          ]
        }
      ],
      summary: "NCAA compliance is non-negotiable. When in doubt, consult with compliance officers and legal counsel. The rules change frequently, so stay updated through official NCAA channels.",
      resources: [
        {
          name: "NCAA Division I Manual",
          url: "https://www.ncaa.org/sports"
        },
        {
          name: "State NIL Legislation Database",
          url: "https://www.ncaa.org/news"
        },
        {
          name: "NCAA Compliance Resources",
          url: "https://www.ncaa.org/"
        }
      ]
    }
  },
  {
    id: "salary-cap",
    title: "Understanding Salary Caps",
    category: "business",
    difficulty: "intermediate",
    duration: "25 min",
    content: {
      introduction: "Salary cap management is crucial for structuring deals that work for both players and teams. Understanding cap mechanics gives you a significant advantage in negotiations.",
      sections: [
        {
          title: "Hard Cap vs Soft Cap",
          content: "Understanding the difference between hard and soft salary caps is fundamental to contract negotiation strategy. The NFL and NBA use fundamentally different systems that create entirely different negotiating environments.\n\nThe NFL operates under a hard salary cap - teams absolutely cannot exceed the cap limit. There are no exceptions, no luxury tax options, no ways around it. If a team is at the cap, they cannot sign additional players without creating cap space through cuts, restructures, or trades. This creates a zero-sum environment where every dollar to one player is a dollar unavailable for another.\n\nThe hard cap makes timing critical. Teams with cap space in free agency have leverage because space is scarce. Teams over the cap must make painful decisions - cutting veterans, restructuring deals, or passing on talent. As an agent, you need to know which teams have cap space and which are constrained.\n\nThe NBA uses a soft cap - teams can exceed the cap using various exceptions. The mid-level exception, bi-annual exception, and bird rights allow teams to sign players even when over the cap. This creates more flexibility but also more complexity. A team 'over the cap' might still be able to offer your client a deal.\n\nHowever, the NBA's luxury tax discourages excessive spending. Teams that exceed the tax threshold pay penalties that increase dramatically with each dollar over. Repeat offenders pay even more. This creates a soft ceiling - teams can go over, but it gets prohibitively expensive.\n\nCap space itself is a valuable asset. Teams with space can absorb bad contracts in trades for draft picks or young players. They can offer max contracts to free agents. They have flexibility to make moves. Understanding which teams have space and how they plan to use it is critical intelligence for negotiations.\n\nThe apron system in the NBA adds another layer. Teams above the first or second apron face additional restrictions on trades, signings, and roster moves. This creates de facto hard caps at certain levels even in a soft cap system.",
          keyPoints: [
            "NFL hard cap: Absolute limit, no exceptions, creates zero-sum environment",
            "NBA soft cap: Can exceed via exceptions, but luxury tax creates soft ceiling",
            "Timing matters - teams with cap space have leverage in free agency",
            "Luxury tax penalties increase dramatically for repeat offenders",
            "Cap space is a tradeable asset - teams use it to acquire picks and players"
          ],
          quiz: [
            {
              question: "An NFL team is $2M under the cap and wants to sign your client for $5M. What must happen?",
              options: [
                "They can sign him using an exception",
                "They must create $3M in cap space through cuts, restructures, or trades before signing",
                "They can exceed the cap and pay a luxury tax",
                "The league will grant them additional cap space"
              ],
              correctAnswer: 1,
              explanation: "In the NFL's hard cap system, teams cannot exceed the cap under any circumstances. If they're $2M under and need $5M, they must create an additional $3M in space. This means cutting players, restructuring existing contracts to reduce current year cap hits, or trading players. There are no exceptions or luxury tax options in the NFL."
            },
            {
              question: "Why might an NBA team over the cap still be able to sign your client?",
              options: [
                "The NBA doesn't enforce the salary cap",
                "They can use exceptions like the mid-level exception or bird rights to sign players even when over the cap",
                "Being over the cap is illegal and they'd face sanctions",
                "They can only sign minimum contracts when over the cap"
              ],
              correctAnswer: 1,
              explanation: "The NBA's soft cap allows teams to exceed the cap using various exceptions. The mid-level exception, bi-annual exception, and bird rights (for re-signing own players) all allow signings above the cap. However, luxury tax penalties apply, and teams above the apron face additional restrictions. Understanding which exceptions a team has available is crucial for NBA negotiations."
            }
          ]
        },
        {
          title: "Cap Hits and Proration",
          content: "Contract structure dramatically affects salary cap impact, and understanding these mechanics allows you to create deals that work for both sides. The same total dollars can have vastly different cap implications depending on how the deal is structured.\n\nSigning bonus proration is one of the most powerful tools in NFL contract structuring. A signing bonus counts against the cap, but it's prorated (spread evenly) over the length of the contract, up to five years. A $10M signing bonus on a 5-year deal counts only $2M per year against the cap, even though the player receives the full $10M upfront.\n\nThis creates strategic opportunities. Teams can pay players immediately while deferring cap impact. Players get guaranteed money upfront. It's win-win, except for one catch: if the player is cut, all remaining prorated bonus accelerates to the current year's cap as 'dead money.'\n\nRestructuring converts base salary into signing bonus to create immediate cap space. If a player has a $10M base salary, the team can convert $8M to a signing bonus, pay it immediately, and prorate it over remaining years. This creates $6-7M in immediate cap space but increases future cap hits and guaranteed money.\n\nDead money is the cap charge for players no longer on the roster. When a player is cut, any remaining prorated signing bonus accelerates to the current year. This is why teams sometimes keep underperforming players - cutting them would create massive dead money hits.\n\nBackloading contracts defers cap impact to future years. A deal might pay $5M, $8M, $12M, $15M over four years. Early years have lower cap hits, giving the team flexibility now. But this creates future cap problems and makes the player more likely to be cut before expensive later years.\n\nFrontloading does the opposite - high cap hits early, lower later. This is rare but can work when a team has temporary cap space and wants to lock in a player long-term at a lower future cap cost.\n\nVoid years are contract years that automatically void, used to spread cap hits. A 3-year deal with 2 void years spreads the signing bonus over 5 years for cap purposes, but the player only plays 3. The remaining cap hits become dead money when the years void, but it defers the cap impact.",
          keyPoints: [
            "Signing bonuses prorate over contract length (max 5 years), creating immediate cap relief",
            "Restructuring converts salary to bonus for immediate cap space but increases future obligations",
            "Dead money (remaining prorated bonus) hits cap when players are cut",
            "Backloading defers cap impact but makes players vulnerable to being cut before expensive years",
            "Void years spread cap hits over phantom years, deferring but not eliminating cap charges"
          ],
          quiz: [
            {
              question: "A player signs a 4-year, $20M deal with a $8M signing bonus. What's the annual cap hit from the bonus?",
              options: [
                "$8M in year 1, $0 in other years",
                "$2M per year for 4 years",
                "$4M per year for 2 years",
                "It doesn't count against the cap"
              ],
              correctAnswer: 1,
              explanation: "Signing bonuses prorate evenly over the contract length. An $8M bonus over 4 years = $2M per year cap hit. The player receives the full $8M upfront, but the cap charge spreads over all 4 years. This is why signing bonuses are powerful - immediate payment to the player, deferred cap impact for the team."
            },
            {
              question: "Why is dead money a critical consideration when structuring contracts?",
              options: [
                "Dead money doesn't actually affect the cap",
                "If a player is cut, remaining prorated bonus accelerates to current year, potentially crippling cap space",
                "Dead money only applies to retired players",
                "Teams can avoid dead money by trading players"
              ],
              correctAnswer: 1,
              explanation: "Dead money is the remaining prorated signing bonus that accelerates to the current year's cap when a player is cut. If a player has $12M in remaining prorated bonus and is cut, that $12M hits the cap immediately. This can devastate a team's cap situation and is why teams sometimes keep underperforming players - the dead money hit from cutting them is worse than keeping them."
            }
          ]
        },
        {
          title: "Exceptions and Special Rules",
          content: "Both leagues have special rules and exceptions that create opportunities for deals even when teams appear capped out. Mastering these exceptions is what separates good agents from great ones.\n\nNBA Mid-Level Exception (MLE) allows teams over the cap to sign players for approximately $12M (taxpayer MLE) or $5M (non-taxpayer MLE), depending on their cap situation. This is often how quality role players get signed by contending teams that are over the cap. Knowing which teams have their MLE available and which have used it is critical intelligence.\n\nThe Bi-Annual Exception allows teams to sign a player for approximately $4M every other year. It's smaller than the MLE but provides another tool for over-the-cap teams to add talent.\n\nBird Rights allow teams to re-sign their own free agents even when over the cap, with no limit on salary. This is why teams can offer their own players more than other teams - they can exceed the cap to keep them. Early Bird and Non-Bird rights are variations with different rules and limits.\n\nNFL Minimum Salary Benefit helps teams sign veterans at lower cap costs. For players with 4-6 years of experience, only a portion of their minimum salary counts against the cap. This makes veteran minimum signings attractive for teams needing depth.\n\nRookie Wage Scale in both leagues provides cost certainty. Draft picks have slotted salaries based on draft position, eliminating holdouts and making it easy to project rookie cap hits. This is why draft picks are so valuable - you know exactly what they'll cost.\n\nPerformance-Based Pay in the NFL rewards players who outperform their contracts. Players on minimum salaries who play significant snaps earn additional compensation from a league-wide pool. This doesn't affect individual team caps but provides extra earnings for overachieving players.\n\nVeteran extensions in the NFL can be structured to reduce cap hits in the extension years, even if the player is already under contract. This creates opportunities to lock up players long-term while managing the cap.\n\nThe NBA's stretch provision allows teams to spread a player's remaining salary over twice the remaining years plus one. This reduces the annual cap hit but extends the pain. It's useful for clearing immediate cap space but creates long-term dead money.",
          keyPoints: [
            "NBA Mid-Level Exception allows over-cap teams to sign players for ~$5-12M depending on tax status",
            "Bird Rights let teams re-sign own players with no cap limit, giving them advantage over other teams",
            "NFL Minimum Salary Benefit reduces cap hit for veteran minimum contracts",
            "Rookie wage scales provide cost certainty, making draft picks valuable assets",
            "Understanding which exceptions teams have available creates deal opportunities"
          ],
          quiz: [
            {
              question: "An NBA team is $20M over the cap. Can they sign your client to a $10M deal?",
              options: [
                "No, they're over the cap and cannot sign anyone",
                "Yes, if they have their Mid-Level Exception available or are re-signing their own player with Bird Rights",
                "Only if the player accepts the veteran minimum",
                "Yes, but they must trade a player first"
              ],
              correctAnswer: 1,
              explanation: "Even though the team is over the cap, they can use the Mid-Level Exception (if available) to sign a player for around $10M, or use Bird Rights if re-signing their own free agent. The soft cap system allows these exceptions specifically so teams can add talent even when over the cap. This is why understanding which exceptions each team has is crucial for NBA negotiations."
            },
            {
              question: "Why are Bird Rights so valuable in NBA negotiations?",
              options: [
                "They allow teams to trade players more easily",
                "They let teams re-sign their own free agents with no cap limit, allowing them to offer more than other teams",
                "They reduce the luxury tax penalty",
                "They're not actually valuable"
              ],
              correctAnswer: 1,
              explanation: "Bird Rights allow teams to exceed the cap to re-sign their own free agents with no salary limit. This means they can offer max contracts or more than other teams, even when over the cap. It's why teams often have an advantage in keeping their own players - they can legally offer more money. Understanding whether a team has Bird Rights on your client affects your negotiating strategy significantly."
            }
          ]
        }
      ],
      summary: "Salary cap expertise separates good agents from great ones. Study each league's CBA thoroughly and stay updated on rule changes. Use cap knowledge to create win-win deals.",
      resources: [
        {
          name: "NFLPA Salary Cap Resources",
          url: "https://www.nflpa.com/"
        },
        {
          name: "NBA Players Association",
          url: "https://www.nbpa.com/"
        },
        {
          name: "Spotrac - Contract Database",
          url: "https://www.spotrac.com/"
        }
      ]
    }
  },
  {
    id: "brand-building",
    title: "Building Your Client's Brand",
    category: "marketing",
    difficulty: "intermediate",
    duration: "22 min",
    content: {
      introduction: "Modern sports agents must be brand managers. Off-field earnings often exceed playing salaries for top athletes. Learn how to build and monetize your client's personal brand.",
      sections: [
        {
          title: "Social Media Strategy",
          content: "Social media has become the primary platform for athlete brand building, often more valuable than traditional media. A strong, authentic social presence can generate millions in endorsement opportunities and create direct connections with fans that translate to long-term earning potential.\n\nAuthenticity is the foundation of effective social media. Fans can instantly detect manufactured personas or corporate-speak. Athletes who share genuine moments, personality, and values build deeper connections than those posting perfect but sterile content. This doesn't mean oversharing - it means being real within appropriate boundaries.\n\nConsistency matters more than perfection. Regular posting keeps you relevant in followers' feeds and algorithms. An athlete posting 3-4 times per week with authentic content will outperform someone posting once a month with professionally produced content. The algorithm rewards consistency and engagement.\n\nPlatform selection should match your target audience and content style. Instagram is visual and lifestyle-focused, great for fashion, fitness, and aspirational content. Twitter/X is conversational and news-driven, ideal for personality and real-time engagement. TikTok skews younger and rewards creativity and humor. LinkedIn is professional networking. YouTube allows long-form storytelling. Don't try to be everywhere - dominate 1-2 platforms that fit your brand.\n\nContent strategy should align with brand values and goals. If you're building a fitness brand, share workout content. If you're focused on community impact, highlight charitable work. If you're entertaining, be funny. The content should feel natural to who the athlete is, not forced to chase trends.\n\nEngagement is more valuable than follower count. 100K engaged followers who comment, share, and care about your content are worth more than 1M passive followers. Brands pay for influence and engagement, not just numbers. Respond to comments, ask questions, create conversations.\n\nMonetization comes through sponsored posts, affiliate marketing, and brand partnerships. Athletes with 50K+ engaged followers can command $1K-10K per sponsored post. Those with millions can earn $50K-100K+ per post. But authenticity matters - followers will abandon you if every post is an ad.",
          keyPoints: [
            "Authenticity builds deeper connections than perfect but sterile content",
            "Consistency (3-4 posts/week) matters more than perfection for algorithm and engagement",
            "Choose 1-2 platforms that match your audience and content style rather than spreading thin",
            "Content should align with brand values and feel natural, not forced",
            "Engagement rate is more valuable than follower count for monetization"
          ],
          quiz: [
            {
              question: "Your client has 500K followers but low engagement. A brand wants to pay based on engagement rate. What should you focus on?",
              options: [
                "Getting more followers to increase the total number",
                "Creating more authentic, engaging content that generates comments and shares, even if follower growth slows",
                "Buying engagement to inflate the numbers",
                "Posting less frequently to seem more exclusive"
              ],
              correctAnswer: 1,
              explanation: "Engagement rate (likes, comments, shares per post) is more valuable than raw follower count for brand deals. Brands pay for influence and action, not passive followers. Focus on creating authentic content that resonates with the existing audience. Better to have 500K engaged followers than 2M passive ones. Quality engagement drives higher sponsorship rates."
            },
            {
              question: "Why is platform selection more important than being on every platform?",
              options: [
                "It's not - athletes should be on every platform possible",
                "Focusing on 1-2 platforms that match your audience and content style allows you to dominate rather than spread thin",
                "Most platforms don't allow athlete accounts",
                "It saves time only"
              ],
              correctAnswer: 1,
              explanation: "Trying to maintain presence on every platform dilutes your effort and results in mediocre performance everywhere. Better to dominate Instagram and TikTok with great content than have weak presence on six platforms. Choose platforms where your target audience lives and where your content style fits naturally. Quality over quantity applies to platforms too."
            }
          ]
        },
        {
          title: "Endorsement Deals",
          content: "Endorsement deals can exceed playing salary for elite athletes and provide income streams that last beyond their playing careers. However, securing and structuring these deals requires sophisticated negotiation and brand management.\n\nBrand fit is the foundation of successful endorsements. The brand's values, target audience, and image must align with your client's personal brand. A mismatch creates authenticity problems and can damage both parties. Nike and Jordan worked because both represented excellence and aspiration. A luxury watch brand and a player known for frugality wouldn't work.\n\nUsage rights are the most negotiated aspect of endorsement deals. Exclusivity determines whether the athlete can work with competing brands. Category exclusivity (no other shoe brands) is different from full exclusivity (no other brands at all). Duration defines how long the brand can use the athlete's image. Media rights specify where content can be used - social media, TV, print, digital, international markets.\n\nCompensation structures vary widely. Flat fees are simple but don't reward performance. Royalties (percentage of sales) align incentives but require trust in reporting. Hybrid deals combine guaranteed money with performance bonuses. Equity stakes in the brand can create long-term wealth if the company succeeds.\n\nPerformance clauses tie compensation to on-field success or brand metrics. These should be realistic and achievable. Tying bonuses to MVP awards is fine for superstars but unfair for role players. Tying to team success (playoffs, championships) is reasonable. Sales-based bonuses should have verifiable metrics.\n\nMorality clauses protect brands from reputational damage if the athlete engages in criminal activity, scandal, or behavior that damages the brand. These are standard but negotiable. You can negotiate the definition of triggering events, cure periods, and whether the brand must prove actual damage. Some deals have no morality clause for established stars.\n\nImage rights and approval are critical. Does the athlete approve all content before publication? Can the brand create new content or only use existing footage? Can they use the athlete's image after the deal ends? These terms protect the athlete's long-term brand value.\n\nTerm and renewal options affect deal value. A 5-year deal with guaranteed money provides security. A 2-year deal with mutual options provides flexibility. Auto-renewal clauses can lock athletes into below-market deals if they break out.",
          keyPoints: [
            "Brand fit (values, audience, image alignment) is essential for authentic partnerships",
            "Usage rights (exclusivity, duration, media, geography) are heavily negotiated and affect deal value",
            "Compensation can be flat fees, royalties, hybrid, or equity - each has tradeoffs",
            "Performance clauses should be realistic and tied to achievable metrics",
            "Morality clauses are negotiable - define triggering events, cure periods, and damage requirements"
          ],
          quiz: [
            {
              question: "A shoe brand offers $2M/year with category exclusivity. What does this mean for your client?",
              options: [
                "They can work with any other brands except competing shoe companies",
                "They cannot work with any other brands at all",
                "They must wear only that brand's shoes in games",
                "The deal is only for shoes, not apparel"
              ],
              correctAnswer: 0,
              explanation: "Category exclusivity means the athlete cannot endorse competing brands in that specific category (shoes), but can work with brands in other categories (watches, cars, drinks, etc.). This is different from full exclusivity, which would prohibit all other endorsements. Category exclusivity is common and allows athletes to maximize endorsement income across multiple non-competing brands."
            },
            {
              question: "Why are image rights and content approval important in endorsement negotiations?",
              options: [
                "They're not important - brands can use any content they want",
                "They protect the athlete's long-term brand value by controlling how their image is used and ensuring content aligns with their brand",
                "They only matter for retired athletes",
                "They're only relevant for social media posts"
              ],
              correctAnswer: 1,
              explanation: "Image rights and approval protect the athlete's brand. Without approval rights, a brand could create content that damages the athlete's image or contradicts their values. Without limiting usage rights, brands could use the athlete's image forever, even after the deal ends, potentially conflicting with new partnerships. These protections preserve long-term brand value and control."
            }
          ]
        },
        {
          title: "Community Engagement",
          content: "Community engagement is often overlooked in brand building, but it creates authentic connections, positive PR, and business opportunities that can last a lifetime. The key is genuine involvement in causes that matter to the athlete, not performative charity for headlines.\n\nAuthenticity is critical. Fans and media can tell when community work is genuine versus a PR stunt. An athlete who grew up in poverty starting a food bank resonates. An athlete with no connection to education randomly visiting a school once feels hollow. Choose causes that connect to the athlete's life story, values, or community.\n\nLocal community ties are especially valuable. The city where an athlete plays becomes their market. Strong local connections translate to fan loyalty, local business partnerships, and political capital. Players who invest in their communities - opening businesses, supporting local charities, attending community events - become beloved figures who transcend sports.\n\nYouth programs create long-term brand value. Kids who attend your client's basketball camp or meet them at a school visit become lifelong fans. These programs also generate positive media coverage, demonstrate community commitment, and create content for social media. They're investments in future fan base and brand loyalty.\n\nDocumentation serves multiple purposes. Photos and videos from charitable work provide content for social media and PR. Financial records of donations are necessary for tax deductions. Impact metrics (meals served, kids helped, money raised) demonstrate real results to sponsors and media. Proper documentation turns good deeds into brand assets.\n\nFoundations and nonprofits provide structure for charitable work. A personal foundation allows the athlete to direct giving, involve family, and create a lasting legacy. It also provides tax benefits and professional management of charitable activities. However, foundations require overhead and administration - sometimes direct giving or partnerships with existing nonprofits are more efficient.\n\nCorporate partnerships around causes create win-win scenarios. A company sponsors your client's charity event, getting brand exposure while supporting a good cause. Your client gets funding and resources for their charitable work while strengthening their community brand. These partnerships can be more valuable than traditional endorsements.\n\nPost-career opportunities often stem from community work. Athletes who build strong community connections become coaches, commentators, business owners, or politicians in those communities. The relationships and reputation built through authentic community engagement create opportunities long after playing days end.",
          keyPoints: [
            "Choose causes that genuinely connect to the athlete's life story and values for authenticity",
            "Local community ties translate to fan loyalty, business opportunities, and long-term market presence",
            "Youth programs build lifelong fans and generate positive PR and content",
            "Document charitable work for social media content, PR, tax purposes, and impact metrics",
            "Community engagement creates post-career opportunities (coaching, business, media, politics)"
          ],
          quiz: [
            {
              question: "Why is authenticity more important than scale in community engagement?",
              options: [
                "It's not - bigger donations always look better",
                "Fans and media can tell when work is genuine vs. performative, and authentic engagement builds deeper connections and loyalty",
                "Authenticity only matters for social media",
                "Scale is the only thing that matters for tax deductions"
              ],
              correctAnswer: 1,
              explanation: "Authentic community engagement that connects to an athlete's story and values creates real relationships and loyalty. A player who grew up poor running a food bank in their hometown resonates deeply. Random large donations to unrelated causes feel like PR stunts. Fans reward authenticity with loyalty, media coverage is more positive, and the athlete builds genuine community ties that last beyond their career."
            },
            {
              question: "How does community engagement create post-career opportunities?",
              options: [
                "It doesn't - it's only valuable during playing career",
                "Strong community relationships and reputation open doors to coaching, business, media, and political opportunities in that market",
                "Community work is only for tax purposes",
                "It only helps with endorsement deals"
              ],
              correctAnswer: 1,
              explanation: "Athletes who build authentic community connections often transition into coaching, local business ownership, broadcasting, or even politics in those communities. The relationships, reputation, and goodwill built through years of genuine community engagement create opportunities that last decades after retirement. Many successful post-career transitions stem from community work during playing days."
            }
          ]
        }
      ],
      summary: "Brand building is a long-term investment that pays dividends throughout and after an athletic career. Start early, be authentic, and think strategically about every public appearance.",
      resources: [
        {
          name: "Athlete Brand Management Guide",
          url: "https://www.forbes.com/sites/sportsmoney/"
        },
        {
          name: "Social Media Best Practices for Athletes",
          url: "https://www.opendorse.com/blog/"
        },
        {
          name: "Endorsement Deal Case Studies",
          url: "https://www.sportspromedia.com/"
        }
      ]
    }
  },
  {
    id: "international-deals",
    title: "International Contracts",
    category: "contracts",
    difficulty: "advanced",
    duration: "30 min",
    content: {
      introduction: "International contracts involve additional complexity: different legal systems, tax implications, cultural considerations, and buyout clauses. This lesson prepares you for global deal-making.",
      sections: [
        {
          title: "EuroLeague Contracts",
          content: "European basketball contracts operate under fundamentally different structures than NBA deals. Understanding these differences is essential for advising clients on overseas opportunities and negotiating favorable terms.\n\nNet salary versus gross salary is the most critical distinction. European contracts typically quote net salary - what the player actually receives after taxes. The team pays all taxes on behalf of the player. A €1M net contract might cost the team €1.5-2M gross depending on the country's tax rate. This is opposite to US contracts, which quote gross salary before taxes.\n\nThis creates negotiation complexity. When comparing a €1M net European offer to a $1.2M NBA offer, you must calculate the NBA offer's net (after US taxes, agent fees, etc.) to make a true comparison. The European net might actually be higher take-home pay despite lower nominal value.\n\nNBA out-clauses are critical for players with NBA aspirations. These clauses allow the player to terminate the European contract if they receive an NBA offer, usually by paying a buyout (often 1-2 months salary). Without an out-clause, the player is locked in for the full term, potentially missing NBA opportunities.\n\nPerks and benefits are typically more comprehensive in European deals. Teams often provide housing (apartment or house), a car, flights home during breaks, and sometimes family accommodations. These benefits can be worth $50-100K+ annually and should be factored into total compensation.\n\nBuyout clauses work differently than NBA contracts. If an NBA team wants to sign your client mid-contract, they often must pay the buyout to the European team. Negotiating reasonable buyout amounts (or NBA out-clauses that waive buyouts) is crucial. Excessive buyouts can prevent NBA teams from signing your client.\n\nContract guarantees are generally stronger in Europe. Once signed, the full contract is typically guaranteed regardless of injury or performance. However, teams sometimes try to include performance clauses or injury escape provisions - these should be negotiated carefully.\n\nPayment schedules vary by league and team. Some pay monthly, others have different structures. Payment reliability can be an issue with smaller teams or leagues - research the team's financial stability and payment history before signing.",
          keyPoints: [
            "Net salary (after-tax) vs gross salary - European contracts quote net, US quotes gross",
            "NBA out-clauses are critical for players with NBA aspirations, usually requiring buyout payment",
            "Perks (housing, car, flights) can add $50-100K+ in value and should be negotiated",
            "Buyout clauses must be reasonable or they prevent NBA teams from signing your client",
            "European contracts are typically fully guaranteed but payment reliability varies by team"
          ],
          quiz: [
            {
              question: "Your client has a €800K net European offer and a $1M NBA offer. How should you compare them?",
              options: [
                "The NBA offer is clearly better because $1M > €800K",
                "Calculate the NBA offer's net after taxes and fees, then compare to the €800K net European offer plus perks",
                "European offers are always worse than NBA offers",
                "Just take whichever number is higher"
              ],
              correctAnswer: 1,
              explanation: "European contracts quote net (after-tax) salary while NBA contracts quote gross (before-tax). A $1M NBA offer might net $550-600K after federal/state taxes, agent fees, and expenses. The €800K European net offer might actually provide more take-home pay, especially when you add housing, car, and other perks worth $50-100K. Always compare net-to-net, not gross-to-net."
            },
            {
              question: "Why is an NBA out-clause critical in European contracts?",
              options: [
                "It's not important - players should commit fully to European teams",
                "It allows the player to leave for the NBA (usually with a buyout), preventing them from being locked out of NBA opportunities",
                "It's only important for superstars",
                "European teams always include them automatically"
              ],
              correctAnswer: 1,
              explanation: "Without an NBA out-clause, a player is locked into the European contract for its full term. If an NBA opportunity arises, they cannot take it without the European team's consent. An out-clause (usually requiring a 1-2 month salary buyout) allows the player to leave for the NBA. This is essential for players using Europe as a stepping stone or backup plan. Always negotiate this clause for clients with NBA aspirations."
            }
          ]
        },
        {
          title: "Tax Implications",
          content: "International taxation is one of the most complex aspects of overseas contracts and can dramatically affect a player's actual earnings. Mistakes in tax planning can cost hundreds of thousands of dollars and create legal problems in multiple countries.\n\nHost country tax rates vary enormously. Spain taxes income at 45-47% for high earners. Greece offers special tax rates for athletes (around 20%). Russia has a flat 13% tax. Turkey offers tax exemptions for foreign athletes. These differences can make a €1M contract in Greece worth significantly more net than €1M in Spain.\n\nUS citizens face worldwide taxation - they must pay US taxes on all income regardless of where it's earned. This creates potential double taxation: paying taxes in the host country and again in the US. However, the Foreign Earned Income Exclusion (FEIE) allows exclusion of approximately $120K of foreign income, and foreign tax credits can offset US taxes paid on foreign income.\n\nTax treaties between the US and host countries are critical. These treaties often prevent double taxation by allowing foreign taxes paid to credit against US tax liability. However, treaty provisions vary by country. Some have favorable treaties, others don't. Understanding the specific treaty is essential for tax planning.\n\nTiming of income recognition matters. If a player earns income in one country but is paid in another, or earns in one tax year but receives payment in another, it can affect tax obligations. Signing bonuses, deferred compensation, and payment schedules should be structured with tax implications in mind.\n\nState taxes add another layer for US citizens. Some states (California, New York) tax worldwide income of residents. Others (Texas, Florida) have no state income tax. A player's state residency status during overseas play affects their total tax burden.\n\nSocial security and pension contributions vary by country. Some countries require contributions to their social security systems. These contributions may or may not provide future benefits to foreign players. Totalization agreements between countries can prevent double social security taxation.\n\nProfessional tax advice is not optional - it's essential. International tax law is too complex for general accountants. You need specialists in international athlete taxation who understand both countries' tax systems, treaties, and athlete-specific rules. The cost of expert advice is far less than the cost of tax mistakes.",
          keyPoints: [
            "Host country tax rates vary enormously (13% in Russia to 47% in Spain) - dramatically affects net earnings",
            "US citizens pay US taxes on worldwide income but can use FEIE and foreign tax credits to reduce double taxation",
            "Tax treaties between US and host country are critical for preventing double taxation",
            "State residency status affects total tax burden - some states tax worldwide income, others don't",
            "Professional international tax specialists are essential - mistakes can cost hundreds of thousands"
          ],
          quiz: [
            {
              question: "Your US citizen client signs a €1M contract in Spain (45% tax rate). What are their US tax obligations?",
              options: [
                "None - they're playing overseas so no US taxes",
                "They must file US taxes on worldwide income but can use foreign tax credits for Spanish taxes paid to reduce US liability",
                "They pay full US taxes plus Spanish taxes with no relief",
                "Only if they return to the US"
              ],
              correctAnswer: 1,
              explanation: "US citizens must pay US taxes on worldwide income regardless of where they live or work. However, foreign tax credits allow them to offset US taxes with foreign taxes paid. If they pay 45% in Spain and owe 37% to the US, the Spanish taxes cover the US obligation. They still must file US returns and may owe additional if US rates exceed foreign rates. This is why tax treaties and planning are critical."
            },
            {
              question: "Why might a €1M contract in Greece be worth more than €1M in Spain?",
              options: [
                "Greek teams always pay more bonuses",
                "Greece offers special low tax rates for athletes (~20%) while Spain taxes at 45-47%, dramatically affecting net income",
                "The euro is worth more in Greece",
                "It's not - they're the same"
              ],
              correctAnswer: 1,
              explanation: "Tax rates dramatically affect net earnings. Greece offers special tax rates for foreign athletes around 20%, while Spain taxes high earners at 45-47%. On a €1M gross contract, Greece nets ~€800K while Spain nets ~€530-550K - a difference of €250K+. When comparing international offers, you must consider tax rates, not just nominal salary. This is why tax planning is crucial for international deals."
            }
          ]
        },
        {
          title: "Cultural Considerations",
          content: "Cultural adaptation is often the difference between successful and failed international experiences. Technical skills get players overseas, but cultural fit determines whether they thrive or struggle. Agents must prepare clients for realities beyond basketball.\n\nResearch is essential before signing. What's the city like? Is it a major cosmopolitan city (Barcelona, Madrid, Istanbul) or a smaller town? What's the expat community like? Are there English speakers? What's the climate? What's the cost of living? These factors affect daily quality of life more than salary differences.\n\nLanguage barriers impact everything. Daily tasks like grocery shopping, banking, or seeing a doctor become challenges. Team communication suffers if the player can't understand coaches or teammates. Social isolation is common when players can't communicate with locals. Some teams provide translators; others don't. Language classes should be part of the preparation.\n\nPlaying style differences between EuroLeague and NBA are significant. European basketball emphasizes team play, fundamentals, and execution over athleticism. There's more structure, less isolation play, and different defensive schemes. Players who succeed are those who adapt their game, not those who try to impose NBA-style play.\n\nCoaching culture differs dramatically. European coaches often have more authority and demand more respect than NBA coaches. They may be less tolerant of individualism or questioning. Players accustomed to NBA player empowerment may struggle with European coaching hierarchy.\n\nFamily considerations are critical. Is the player married? Do they have children? Will family come or stay in the US? International schools for children can be excellent but expensive. Spousal employment may be restricted by visa rules. Family separation creates stress that affects performance.\n\nRacism and discrimination exist in some markets. While most European cities are cosmopolitan and welcoming, some players face racist fan behavior or social discrimination. Research the specific market's history and culture. Some players thrive in certain markets but struggle in others.\n\nContract and legal protections vary by country. Labor laws, contract enforcement, and legal recourse differ. Some countries strongly protect workers; others favor employers. Understanding local legal systems and having local legal representation is important.\n\nThe goal is informed decision-making. Some players love international experiences and thrive overseas. Others are miserable and want to return home immediately. Proper preparation and realistic expectations are key to successful international careers.",
          keyPoints: [
            "Research city lifestyle, expat community, and cost of living - quality of life matters as much as salary",
            "Language barriers affect daily life, team communication, and social integration - preparation is essential",
            "European playing style emphasizes team play and fundamentals over athleticism - adaptation required",
            "Family considerations (children's schools, spousal employment, separation) critically affect success",
            "Cultural fit and realistic expectations determine whether players thrive or struggle overseas"
          ],
          quiz: [
            {
              question: "A player receives equal offers from Barcelona and a small Russian city. What factors beyond salary should you consider?",
              options: [
                "Nothing - equal money means equal value",
                "City lifestyle, language barriers, expat community, family considerations, cultural fit, and quality of life",
                "Only the team's win-loss record",
                "Just the contract length"
              ],
              correctAnswer: 1,
              explanation: "Barcelona offers cosmopolitan lifestyle, large expat community, easier cultural adaptation, better international schools, and higher quality of life. A small Russian city may offer isolation, severe language barriers, harsh climate, and family separation. These factors dramatically affect player happiness and performance. Equal money doesn't mean equal value when quality of life differs significantly. Always consider the full picture."
            },
            {
              question: "Why is cultural adaptation often more important than basketball skills for international success?",
              options: [
                "It's not - basketball skills are all that matter",
                "Players who can't adapt culturally become isolated, unhappy, and underperform, regardless of talent",
                "Cultural adaptation only matters for role players",
                "Teams don't care about cultural fit"
              ],
              correctAnswer: 1,
              explanation: "Many talented players fail overseas not because they can't play, but because they can't adapt culturally. Language barriers, social isolation, family stress, and cultural differences create unhappiness that affects performance. Players who adapt culturally tend to thrive and extend their careers. Those who don't often return home early. Technical skills get you there; cultural adaptation determines if you stay and succeed."
            }
          ]
        }
      ],
      summary: "International deals can be lucrative and career-enhancing, but they require specialized knowledge. Partner with local agents or legal experts when needed, and always prioritize your client's well-being.",
      resources: [
        {
          name: "FIBA Basketball Resources",
          url: "https://www.fiba.basketball/"
        },
        {
          name: "International Tax Guide for Athletes",
          url: "https://www.irs.gov/individuals/international-taxpayers"
        },
        {
          name: "EuroLeague Basketball",
          url: "https://www.euroleaguebasketball.net/euroleague"
        }
      ]
    }
  }
];

export function getLessonsByCategory(category: Lesson["category"]): Lesson[] {
  return LESSONS.filter(lesson => lesson.category === category);
}

export function getLessonsByDifficulty(difficulty: Lesson["difficulty"]): Lesson[] {
  return LESSONS.filter(lesson => lesson.difficulty === difficulty);
}

export function getLessonById(id: string): Lesson | undefined {
  return LESSONS.find(lesson => lesson.id === id);
}
