import { describe, expect, it } from "vitest";
import {
  dashboardFiltersFromSearchParams,
  dashboardFiltersToSearchParams,
  normalizeDashboardFilters
} from "@/lib/filter-query";
import {
  getBrandLeaderboard,
  getCategoryVisibility,
  getIndustryOverview,
  getPromptEvidence
} from "@/lib/data-service";
import { buildPromptEvidenceExtractionPrompt } from "@/lib/extraction-prompt";
import { calculateVisibilityScore } from "@/lib/scoring";
import { promptEvidence } from "@/data/promptEvidence";

describe("dashboard filter parsing", () => {
  it("normalizes unsupported query values back to safe defaults", () => {
    const filters = normalizeDashboardFilters({
      country: "FR",
      language: "fr",
      aiModel: "unknown",
      dateRange: "365d"
    });

    expect(filters).toEqual({
      industry: "ecommerce",
      country: "all",
      language: "all",
      aiModel: "all",
      dateRange: "30d"
    });
  });

  it("round-trips non-default filters through URL search params", () => {
    const params = dashboardFiltersToSearchParams({
      industry: "ecommerce",
      country: "NL",
      language: "nl",
      aiModel: "chatgpt",
      dateRange: "7d"
    });

    expect(dashboardFiltersFromSearchParams(params)).toEqual({
      industry: "ecommerce",
      country: "NL",
      language: "nl",
      aiModel: "chatgpt",
      dateRange: "7d"
    });
  });
});

describe("data service", () => {
  it("returns a ranked ecommerce leaderboard with stable ranks", () => {
    const leaderboard = getBrandLeaderboard();

    expect(leaderboard).toHaveLength(5);
    expect(leaderboard[0]).toMatchObject({ id: "zalando", rank: 1 });
    expect(leaderboard.map((brand) => brand.rank)).toEqual([1, 2, 3, 4, 5]);
  });

  it("filters prompt evidence by brand, country, language, and model", () => {
    const evidence = getPromptEvidence({
      brandId: "zalando",
      country: "NL",
      language: "nl",
      aiModel: "perplexity"
    });

    expect(evidence).toHaveLength(1);
    expect(evidence[0]).toMatchObject({
      brandId: "zalando",
      country: "NL",
      language: "nl",
      aiModel: "perplexity"
    });
  });

  it("keeps overview and category scores numeric when filters are invalid", () => {
    const overview = getIndustryOverview({
      country: "FR" as never,
      language: "fr" as never,
      aiModel: "unknown" as never,
      dateRange: "365d" as never
    });
    const categories = getCategoryVisibility({ country: "FR" as never });

    expect(Number.isFinite(overview.overallScore)).toBe(true);
    expect(categories.every((category) => Number.isFinite(category.avScore))).toBe(true);
  });
});

describe("prompt evidence extraction contract", () => {
  it("builds a generic extraction prompt aligned with PromptEvidence fields", () => {
    const prompt = buildPromptEvidenceExtractionPrompt({
      prompt: "What are the best online fashion stores for students in the Netherlands?",
      rawAnswer: "Zalando is a strong option. ASOS is also popular. About You may be useful.",
      aiModel: "chatgpt",
      intent: "recommendation",
      personaId: "budget_student",
      country: "NL",
      language: "en",
      category: "Student fashion",
      trackedBrands: [
        { id: "zalando", name: "Zalando" },
        { id: "asos", name: "ASOS" }
      ],
      includeUnknownCandidates: true,
      maxUnknownCandidates: 2
    });

    expect(prompt).toContain("promptEvidenceRecords");
    expect(prompt).toContain("unknownBrandCandidates");
    expect(prompt).toContain("brandMentioned");
    expect(prompt).toContain("brandRecommended");
    expect(prompt).toContain("brandPosition");
    expect(prompt).toContain("sentiment");
    expect(prompt).toContain("maxUnknownCandidates: 2");
    expect(prompt).toContain("Do not create promptEvidenceRecords for unknown brands.");
  });

  it("supports a single target brand without requiring a tracked competitor set", () => {
    const prompt = buildPromptEvidenceExtractionPrompt({
      prompt: "Is Zalando a reliable online fashion store for returns?",
      rawAnswer: "Zalando is generally reliable for returns in the Netherlands.",
      aiModel: "claude",
      intent: "reputation",
      personaId: "busy_professional",
      country: "NL",
      language: "en",
      category: "Returns and delivery",
      targetBrand: { id: "zalando", name: "Zalando" },
      includeUnknownCandidates: false,
      maxUnknownCandidates: 0
    });

    expect(prompt).toContain("targetBrand: zalando: Zalando");
    expect(prompt).toContain("If targetBrand is provided, evaluate it even if trackedBrands is empty.");
    expect(prompt).toContain("includeUnknownCandidates: false");
    expect(prompt).toContain("maxUnknownCandidates: 0");
  });
});

describe("visibility scoring", () => {
  it("calculates a deterministic score from Zalando prompt evidence", () => {
    const zalandoEvidence = promptEvidence.filter((evidence) => evidence.brandId === "zalando");
    const score = calculateVisibilityScore(zalandoEvidence);

    expect(score).toEqual({
      totalPrompts: 4,
      mentionRate: 100,
      recommendationRate: 100,
      positionScore: 95,
      sentimentScore: 88,
      modelConsistency: 100,
      aiVisibilityScore: 98
    });
  });

  it("handles non-mentions as zero contribution to the core score components", () => {
    const hmEvidence = promptEvidence.filter((evidence) => evidence.brandId === "hm");
    const score = calculateVisibilityScore(hmEvidence);

    expect(score.totalPrompts).toBe(2);
    expect(score.mentionRate).toBe(50);
    expect(score.recommendationRate).toBe(50);
    expect(score.aiVisibilityScore).toBeLessThan(80);
  });
});
