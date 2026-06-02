import { brands } from "@/data/brands";
import { categories } from "@/data/categories";
import { promptEvidence } from "@/data/promptEvidence";
import { normalizeDashboardFilters } from "@/lib/filter-query";
import { getModelConsistency } from "@/lib/scoring";
import type {
  Brand,
  CategoryVisibility,
  DashboardFilters,
  IndustryOverview,
  PromptEvidence
} from "@/lib/types";

function withDefaults(filters?: Partial<DashboardFilters>): DashboardFilters {
  return normalizeDashboardFilters(filters);
}

function matchesEvidenceFilters(evidence: PromptEvidence, filters: DashboardFilters) {
  return (
    (filters.country === "all" || evidence.country === filters.country) &&
    (filters.language === "all" || evidence.language === filters.language) &&
    (filters.aiModel === "all" || evidence.aiModel === filters.aiModel)
  );
}

function adjustedBrandScore(brand: Brand, filters: DashboardFilters) {
  let score = brand.avScore;

  if (filters.country !== "all") {
    score = score * 0.55 + brand.countryScores[filters.country] * 0.45;
  }

  if (filters.aiModel !== "all") {
    score = score * 0.58 + brand.modelScores[filters.aiModel] * 0.42;
  }

  if (filters.dateRange === "7d") {
    score += brand.trend7d[brand.trend7d.length - 1] - brand.avScore;
  }

  if (filters.dateRange === "90d") {
    score -= 2;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}

export function getBrandLeaderboard(filtersInput?: Partial<DashboardFilters>) {
  const filters = withDefaults(filtersInput);

  return brands
    .map((brand) => ({
      ...brand,
      avScore: adjustedBrandScore(brand, filters)
    }))
    .sort((a, b) => b.avScore - a.avScore)
    .map((brand, index) => ({
      ...brand,
      rank: index + 1
    }));
}

export function getPromptEvidence(filtersInput?: Partial<DashboardFilters> & { brandId?: string }) {
  const filters = withDefaults(filtersInput);

  return promptEvidence.filter((evidence) => {
    const brandMatch = !filtersInput?.brandId || evidence.brandId === filtersInput.brandId;
    return brandMatch && matchesEvidenceFilters(evidence, filters);
  });
}

export function getCategoryVisibility(filtersInput?: Partial<DashboardFilters>) {
  const filters = withDefaults(filtersInput);
  const modelPenalty = filters.aiModel === "all" ? 0 : 2;
  const countryBoost = filters.country === "NL" || filters.country === "DE" ? 2 : 0;
  const dateAdjustment = filters.dateRange === "7d" ? 1 : filters.dateRange === "90d" ? -2 : 0;

  return categories.map<CategoryVisibility>((category) => ({
    ...category,
    avScore: Math.max(0, Math.min(100, category.avScore + countryBoost + dateAdjustment - modelPenalty))
  }));
}

export function getIndustryOverview(filtersInput?: Partial<DashboardFilters>): IndustryOverview {
  const filters = withDefaults(filtersInput);
  const leaderboard = getBrandLeaderboard(filters);
  const categoryVisibility = getCategoryVisibility(filters);
  const evidence = getPromptEvidence(filters);

  const overallScore = Math.round(
    leaderboard.reduce((total, brand) => total + brand.avScore, 0) / leaderboard.length
  );
  const mentioned = evidence.filter((item) => item.brandMentioned).length;
  const coverageGap = evidence.length === 0 ? 0 : Math.round(100 - (mentioned / evidence.length) * 100);
  const modelConsensus = Math.round(
    leaderboard.reduce((total, brand) => total + getModelConsistency(brand), 0) / leaderboard.length
  );
  const mostContestedCategory = [...categoryVisibility].sort(
    (a, b) => b.contestedScore - a.contestedScore
  )[0]?.name;

  return {
    overallScore,
    overallDelta: filters.dateRange === "7d" ? 3 : filters.dateRange === "90d" ? -1 : 2,
    topBrand: leaderboard[0]?.name ?? "Unknown",
    coverageGap,
    modelConsensus,
    mostContestedCategory: mostContestedCategory ?? "Unknown"
  };
}
