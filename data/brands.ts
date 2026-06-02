import type { Brand } from "@/lib/types";

export const brands: Brand[] = [
  {
    id: "zalando",
    name: "Zalando",
    industry: "ecommerce",
    avScore: 82,
    shareOfVoice: 31,
    recommendationRate: 51,
    topCategory: "Fashion marketplaces",
    modelScores: { chatgpt: 84, claude: 78, gemini: 80, perplexity: 86 },
    countryScores: { NL: 87, UK: 75, DE: 88, US: 68, BE: 82 },
    trend7d: [76, 78, 80, 79, 81, 83, 82],
    rank: 1
  },
  {
    id: "asos",
    name: "ASOS",
    industry: "ecommerce",
    avScore: 76,
    shareOfVoice: 24,
    recommendationRate: 45,
    topCategory: "Online clothing stores",
    modelScores: { chatgpt: 78, claude: 74, gemini: 72, perplexity: 79 },
    countryScores: { NL: 70, UK: 86, DE: 63, US: 74, BE: 67 },
    trend7d: [73, 74, 73, 76, 75, 77, 76],
    rank: 2
  },
  {
    id: "zara",
    name: "Zara",
    industry: "ecommerce",
    avScore: 69,
    shareOfVoice: 18,
    recommendationRate: 34,
    topCategory: "Fast fashion",
    modelScores: { chatgpt: 72, claude: 65, gemini: 70, perplexity: 68 },
    countryScores: { NL: 65, UK: 71, DE: 66, US: 73, BE: 64 },
    trend7d: [67, 66, 68, 69, 70, 68, 69],
    rank: 3
  },
  {
    id: "hm",
    name: "H&M",
    industry: "ecommerce",
    avScore: 63,
    shareOfVoice: 15,
    recommendationRate: 31,
    topCategory: "Student fashion",
    modelScores: { chatgpt: 60, claude: 66, gemini: 61, perplexity: 64 },
    countryScores: { NL: 64, UK: 62, DE: 67, US: 59, BE: 61 },
    trend7d: [64, 63, 62, 63, 61, 62, 63],
    rank: 4
  },
  {
    id: "uniqlo",
    name: "Uniqlo",
    industry: "ecommerce",
    avScore: 58,
    shareOfVoice: 12,
    recommendationRate: 27,
    topCategory: "Premium basics",
    modelScores: { chatgpt: 59, claude: 61, gemini: 54, perplexity: 57 },
    countryScores: { NL: 56, UK: 58, DE: 53, US: 66, BE: 51 },
    trend7d: [55, 56, 58, 57, 59, 58, 58],
    rank: 5
  }
];
