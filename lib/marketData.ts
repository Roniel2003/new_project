// Real NBA/NFL market data for negotiation scenarios

export const NBA_SALARY_CAP_2024 = 136_021_000;
export const NBA_LUXURY_TAX_2024 = 165_294_000;
export const NBA_MINIMUM_SALARY = 1_119_563;

export const NFL_SALARY_CAP_2024 = 255_400_000;
export const NFL_MINIMUM_SALARY = 795_000;

export interface PlayerComparable {
  name: string;
  position: string;
  years: number;
  totalValue: number;
  avgAnnual: number;
  guaranteed: number;
  team: string;
  year: number;
}

export const NBA_ROOKIE_COMPARABLES: PlayerComparable[] = [
  {
    name: "Victor Wembanyama",
    position: "C",
    years: 4,
    totalValue: 55_174_238,
    avgAnnual: 13_793_560,
    guaranteed: 55_174_238,
    team: "San Antonio Spurs",
    year: 2023
  },
  {
    name: "Chet Holmgren",
    position: "PF/C",
    years: 4,
    totalValue: 37_333_320,
    avgAnnual: 9_333_330,
    guaranteed: 37_333_320,
    team: "Oklahoma City Thunder",
    year: 2022
  },
  {
    name: "Paolo Banchero",
    position: "PF",
    years: 4,
    totalValue: 50_157_960,
    avgAnnual: 12_539_490,
    guaranteed: 50_157_960,
    team: "Orlando Magic",
    year: 2022
  }
];

export const NFL_ROOKIE_COMPARABLES: PlayerComparable[] = [
  {
    name: "Bryce Young",
    position: "QB",
    years: 4,
    totalValue: 37_955_480,
    avgAnnual: 9_488_870,
    guaranteed: 37_955_480,
    team: "Carolina Panthers",
    year: 2023
  },
  {
    name: "C.J. Stroud",
    position: "QB",
    years: 4,
    totalValue: 36_277_980,
    avgAnnual: 9_069_495,
    guaranteed: 36_277_980,
    team: "Houston Texans",
    year: 2023
  },
  {
    name: "Bijan Robinson",
    position: "RB",
    years: 4,
    totalValue: 21_667_156,
    avgAnnual: 5_416_789,
    guaranteed: 21_667_156,
    team: "Atlanta Falcons",
    year: 2023
  }
];

export const NIL_DEAL_RANGES = {
  tier1: { min: 100_000, max: 1_000_000, description: "Top-tier college athletes" },
  tier2: { min: 25_000, max: 100_000, description: "Strong regional presence" },
  tier3: { min: 5_000, max: 25_000, description: "Emerging athletes" }
};

export const OVERSEAS_SALARY_RANGES = {
  euroleague: { min: 500_000, max: 4_000_000, currency: "EUR" },
  chinaCBA: { min: 1_000_000, max: 3_000_000, currency: "USD" },
  australiaNBL: { min: 100_000, max: 500_000, currency: "AUD" }
};

export interface ScenarioConfig {
  id: string;
  label: string;
  description: string;
  sport: string;
  difficulty: "easy" | "medium" | "hard";
  marketContext: {
    salaryCap?: number;
    typicalRange: { min: number; max: number };
    comparables: PlayerComparable[];
    keyFactors: string[];
  };
  negotiationGoals: {
    ideal: string;
    acceptable: string;
    walkaway: string;
  };
  commonPitfalls: string[];
}

export const NEGOTIATION_SCENARIOS: Record<string, ScenarioConfig> = {
  "rookie-nba-easy": {
    id: "rookie-nba-easy",
    label: "NBA Rookie Deal - Lottery Pick",
    description: "First-round pick (Top 10) negotiation with clear rookie scale",
    sport: "basketball",
    difficulty: "easy",
    marketContext: {
      salaryCap: NBA_SALARY_CAP_2024,
      typicalRange: { min: 8_000_000, max: 13_000_000 },
      comparables: NBA_ROOKIE_COMPARABLES,
      keyFactors: [
        "Rookie scale is predetermined",
        "Focus on team options vs player options",
        "Negotiate around standard terms",
        "Build relationship for future extension"
      ]
    },
    negotiationGoals: {
      ideal: "4-year deal with team option in year 3, player option in year 4",
      acceptable: "Standard 4-year rookie scale with team options",
      walkaway: "Terms that deviate significantly from rookie scale"
    },
    commonPitfalls: [
      "Trying to negotiate above rookie scale (not possible)",
      "Not understanding team vs player options",
      "Ignoring relationship building for future"
    ]
  },
  "rookie-nfl-medium": {
    id: "rookie-nfl-medium",
    label: "NFL Rookie Deal - First Round QB",
    description: "High-pressure QB negotiation with performance expectations",
    sport: "football",
    difficulty: "medium",
    marketContext: {
      salaryCap: NFL_SALARY_CAP_2024,
      typicalRange: { min: 30_000_000, max: 40_000_000 },
      comparables: NFL_ROOKIE_COMPARABLES,
      keyFactors: [
        "Fully guaranteed rookie contracts",
        "Fifth-year option considerations",
        "Offset language negotiations",
        "Performance escalators"
      ]
    },
    negotiationGoals: {
      ideal: "Full guarantees, no offset language, favorable fifth-year terms",
      acceptable: "Standard guarantees with limited offset language",
      walkaway: "Unfavorable offset terms that hurt future earnings"
    },
    commonPitfalls: [
      "Not negotiating offset language",
      "Ignoring fifth-year option implications",
      "Missing injury protection details"
    ]
  },
  "nil-deal-easy": {
    id: "nil-deal-easy",
    label: "NIL Deal - Regional Brand",
    description: "Name, Image, Likeness deal with local business",
    sport: "multi",
    difficulty: "easy",
    marketContext: {
      typicalRange: NIL_DEAL_RANGES.tier2,
      comparables: [],
      keyFactors: [
        "Usage rights and approval processes",
        "Exclusivity vs portfolio approach",
        "Duration and renewal terms",
        "Social media requirements"
      ]
    },
    negotiationGoals: {
      ideal: "Non-exclusive, 1-year deal with approval rights, $75K+",
      acceptable: "Limited exclusivity, approval on major campaigns, $50K+",
      walkaway: "Full exclusivity that blocks other opportunities"
    },
    commonPitfalls: [
      "Signing exclusive deals too early",
      "Not retaining approval rights",
      "Undervaluing social media requirements"
    ]
  },
  "overseas-hard": {
    id: "overseas-hard",
    label: "EuroLeague Contract - Established Player",
    description: "International deal with NBA buyout clause negotiations",
    sport: "basketball",
    difficulty: "hard",
    marketContext: {
      typicalRange: OVERSEAS_SALARY_RANGES.euroleague,
      comparables: [],
      keyFactors: [
        "NBA buyout clause structure",
        "Tax implications across countries",
        "Housing and relocation packages",
        "Cultural and language considerations",
        "FIBA windows and national team play"
      ]
    },
    negotiationGoals: {
      ideal: "€2M+ with reasonable NBA buyout, full housing, tax assistance",
      acceptable: "€1.5M+ with structured buyout, housing allowance",
      walkaway: "Prohibitive buyout that blocks NBA return"
    },
    commonPitfalls: [
      "Not negotiating buyout clause early",
      "Ignoring tax implications",
      "Missing housing quality details",
      "Not considering family relocation needs"
    ]
  }
};

export function getScenarioByDifficulty(difficulty: "easy" | "medium" | "hard"): ScenarioConfig[] {
  return Object.values(NEGOTIATION_SCENARIOS).filter(s => s.difficulty === difficulty);
}

export function formatCurrency(amount: number, currency: string = "USD"): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getComparableContext(scenario: string): string {
  const config = NEGOTIATION_SCENARIOS[scenario];
  if (!config || !config.marketContext.comparables || config.marketContext.comparables.length === 0) return "";
  
  return config.marketContext.comparables.map((comp: PlayerComparable) => 
    `${comp.name} (${comp.position}): ${comp.years}yr/${formatCurrency(comp.totalValue)} with ${comp.team}`
  ).join("\n");
}
