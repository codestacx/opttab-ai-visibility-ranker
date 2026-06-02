import type { Brand, PromptEvidence } from "./types";

export type VisibilityScoreBreakdown = {
  totalPrompts: number;
  mentionRate: number;
  recommendationRate: number;
  positionScore: number;
  sentimentScore: number;
  modelConsistency: number;
  aiVisibilityScore: number;
};

const visibilityWeights = {
  mentionRate: 0.35,
  recommendationRate: 0.3,
  positionScore: 0.2,
  sentimentScore: 0.1,
  modelConsistency: 0.05,
};

export function getModelConsistency(brand: Brand) {
  const scores = Object.values(brand.modelScores);
  const average =
    scores.reduce((total, score) => total + score, 0) / scores.length;
  const variance =
    scores.reduce((total, score) => total + Math.pow(score - average, 2), 0) /
    scores.length;
  const deviation = Math.sqrt(variance);

  return Math.max(0, Math.round(100 - deviation * 1.8));
}

function getPositionScore(position: number | null) {
  if (!position) {
    return 0;
  }

  if (position === 1) {
    return 100;
  }

  if (position === 2) {
    return 80;
  }

  if (position === 3) {
    return 60;
  }

  if (position === 4) {
    return 40;
  }

  return 20;
}

function getSentimentScore(evidence: PromptEvidence) {
  if (!evidence.brandMentioned) {
    return 0;
  }

  if (evidence.sentiment === "positive") {
    return 100;
  }

  if (evidence.sentiment === "neutral") {
    return 50;
  }

  return 0;
}

function average(values: number[]) {
  if (values.length === 0) {
    return 0;
  }

  return values.reduce((total, value) => total + value, 0) / values.length;
}

function standardDeviation(values: number[]) {
  if (values.length <= 1) {
    return 0;
  }

  const mean = average(values);
  const variance = average(values.map((value) => Math.pow(value - mean, 2)));
  return Math.sqrt(variance);
}

export function calculateVisibilityScore(
  evidenceRecords: PromptEvidence[],
): VisibilityScoreBreakdown {
  const totalPrompts = evidenceRecords.length;

  if (totalPrompts === 0) {
    return {
      totalPrompts: 0,
      mentionRate: 0,
      recommendationRate: 0,
      positionScore: 0,
      sentimentScore: 0,
      modelConsistency: 0,
      aiVisibilityScore: 0,
    };
  }

  const mentionRate =
    (evidenceRecords.filter((evidence) => evidence.brandMentioned).length /
      totalPrompts) *
    100;
  const recommendationRate =
    (evidenceRecords.filter((evidence) => evidence.brandRecommended).length /
      totalPrompts) *
    100;
  const positionScore = average(
    evidenceRecords.map((evidence) =>
      evidence.brandMentioned ? getPositionScore(evidence.brandPosition) : 0,
    ),
  );
  const sentimentScore = average(evidenceRecords.map(getSentimentScore));
  const modelScores = Object.values(
    evidenceRecords.reduce<Record<string, number[]>>(
      (scoresByModel, evidence) => {
        scoresByModel[evidence.aiModel] = scoresByModel[evidence.aiModel] ?? [];
        scoresByModel[evidence.aiModel].push(evidence.brandMentioned ? 100 : 0);
        return scoresByModel;
      },
      {},
    ),
  ).map(average);
  const modelConsistency = Math.max(0, 100 - standardDeviation(modelScores));

  const aiVisibilityScore =
    mentionRate * visibilityWeights.mentionRate +
    recommendationRate * visibilityWeights.recommendationRate +
    positionScore * visibilityWeights.positionScore +
    sentimentScore * visibilityWeights.sentimentScore +
    modelConsistency * visibilityWeights.modelConsistency;

  return {
    totalPrompts,
    mentionRate: Math.round(mentionRate),
    recommendationRate: Math.round(recommendationRate),
    positionScore: Math.round(positionScore),
    sentimentScore: Math.round(sentimentScore),
    modelConsistency: Math.round(modelConsistency),
    aiVisibilityScore: Math.round(aiVisibilityScore),
  };
}

export function getTrendDelta(trend: number[]) {
  if (trend.length < 2) {
    return 0;
  }

  return trend[trend.length - 1] - trend[0];
}

export function formatPercent(value: number) {
  return `${Math.round(value)}%`;
}
