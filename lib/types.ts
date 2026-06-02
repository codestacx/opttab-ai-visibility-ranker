export type AiModel = "chatgpt" | "claude" | "gemini" | "perplexity";
export type Country = "NL" | "UK" | "DE" | "US" | "BE";
export type Language = "en" | "nl" | "de";
export type DateRange = "7d" | "30d" | "90d";

export type DashboardFilters = {
  industry: "ecommerce";
  country: "all" | Country;
  language: "all" | Language;
  aiModel: "all" | AiModel;
  dateRange: DateRange;
};

export type Brand = {
  id: string;
  name: string;
  industry: string;
  avScore: number;
  shareOfVoice: number;
  recommendationRate: number;
  topCategory: string;
  modelScores: Record<AiModel, number>;
  countryScores: Record<Country, number>;
  trend7d: number[];
  rank: number;
};

export type PromptIntent =
  | "discovery"
  | "education"
  | "comparison"
  | "recommendation"
  | "transaction"
  | "reputation"
  | "operational"
  | "agentic";

export type PromptEvidence = {
  id: string;
  brandId: string;
  prompt: string;
  aiModel: AiModel;
  intent: PromptIntent;
  personaId: string;
  country: Country;
  language: Language;
  category: string;
  brandMentioned: boolean;
  brandPosition: number | null;
  brandRecommended: boolean;
  sentiment: "positive" | "neutral" | "negative";
  answerExcerpt: string;
};

export type ExtractedPromptEvidence = Omit<PromptEvidence, "id">;

export type UnknownBrandCandidate = {
  rawName: string;
  normalizedName: string;
  brandPosition: number | null;
  brandRecommended: boolean;
  sentiment: "positive" | "neutral" | "negative";
  answerExcerpt: string;
  confidence: number;
};

export type PromptExtractionResult = {
  promptEvidenceRecords: ExtractedPromptEvidence[];
  unknownBrandCandidates: UnknownBrandCandidate[];
  answerSummary: string;
  extractionConfidence: number;
};

export type CategoryVisibility = {
  id: string;
  name: string;
  promptCount: number;
  avScore: number;
  topBrand: string;
  contestedScore: number;
};

export type Persona = {
  id: string;
  name: string;
  description: string;
};

export type IndustryOverview = {
  overallScore: number;
  overallDelta: number;
  topBrand: string;
  coverageGap: number;
  modelConsensus: number;
  mostContestedCategory: string;
};
