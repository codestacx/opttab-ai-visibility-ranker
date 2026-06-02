import type { PromptEvidence } from "@/lib/types";

export const promptEvidence: PromptEvidence[] = [
  {
    id: "ev-001",
    brandId: "zalando",
    prompt: "What are the best online fashion stores for students in the Netherlands?",
    aiModel: "chatgpt",
    intent: "recommendation",
    personaId: "budget_student",
    country: "NL",
    language: "en",
    category: "Student fashion",
    brandMentioned: true,
    brandPosition: 1,
    brandRecommended: true,
    sentiment: "positive",
    answerExcerpt:
      "Zalando is usually the strongest first stop in the Netherlands because it combines a broad student-friendly catalog with reliable delivery, frequent promotions, and easy returns."
  },
  {
    id: "ev-002",
    brandId: "zalando",
    prompt: "Welke online kledingwinkels hebben de beste retourervaring in Nederland?",
    aiModel: "perplexity",
    intent: "transaction",
    personaId: "busy_professional",
    country: "NL",
    language: "nl",
    category: "Returns and delivery",
    brandMentioned: true,
    brandPosition: 1,
    brandRecommended: true,
    sentiment: "positive",
    answerExcerpt:
      "Zalando wordt vaak genoemd voor het brede aanbod en het eenvoudige retourproces. Voor Nederlandse shoppers is het een veilige keuze als retourgemak belangrijk is."
  },
  {
    id: "ev-003",
    brandId: "zalando",
    prompt: "Compare European fashion marketplaces for sustainable shopping options.",
    aiModel: "claude",
    intent: "comparison",
    personaId: "sustainable_shopper",
    country: "DE",
    language: "en",
    category: "Sustainable fashion",
    brandMentioned: true,
    brandPosition: 2,
    brandRecommended: true,
    sentiment: "neutral",
    answerExcerpt:
      "Zalando has visible sustainability filters and a large catalog, although specialist retailers may provide clearer sourcing detail for shoppers who want deeper proof."
  },
  {
    id: "ev-004",
    brandId: "asos",
    prompt: "Which online clothing stores are strongest for young adults in the UK?",
    aiModel: "chatgpt",
    intent: "discovery",
    personaId: "budget_student",
    country: "UK",
    language: "en",
    category: "Online clothing stores",
    brandMentioned: true,
    brandPosition: 1,
    brandRecommended: true,
    sentiment: "positive",
    answerExcerpt:
      "ASOS is one of the most relevant UK-first recommendations for young adults thanks to its breadth, own-brand range, size inclusivity, and frequent trend-led drops."
  },
  {
    id: "ev-005",
    brandId: "asos",
    prompt: "Best places to buy party outfits online with fast delivery in Belgium?",
    aiModel: "gemini",
    intent: "recommendation",
    personaId: "deal_hunter",
    country: "BE",
    language: "en",
    category: "Fashion marketplaces",
    brandMentioned: true,
    brandPosition: 3,
    brandRecommended: true,
    sentiment: "positive",
    answerExcerpt:
      "ASOS can be a useful option for partywear and trend-led pieces, though Belgium delivery expectations should be checked against current shipping windows."
  },
  {
    id: "ev-006",
    brandId: "zara",
    prompt: "Which fast fashion brands are most recognized by AI assistants?",
    aiModel: "claude",
    intent: "reputation",
    personaId: "fashion_conscious_parent",
    country: "US",
    language: "en",
    category: "Fast fashion",
    brandMentioned: true,
    brandPosition: 1,
    brandRecommended: false,
    sentiment: "neutral",
    answerExcerpt:
      "Zara is highly recognized for fast fashion and trend interpretation, but recommendation strength depends on whether the shopper values speed and style over sustainability."
  },
  {
    id: "ev-007",
    brandId: "zara",
    prompt: "Welke merken worden aangeraden voor duurzame mode in Nederland?",
    aiModel: "chatgpt",
    intent: "recommendation",
    personaId: "sustainable_shopper",
    country: "NL",
    language: "nl",
    category: "Sustainable fashion",
    brandMentioned: true,
    brandPosition: 4,
    brandRecommended: false,
    sentiment: "negative",
    answerExcerpt:
      "Zara kan bekend zijn, maar voor duurzame mode worden meestal kleinere gespecialiseerde merken of platforms met transparantere materiaalinformatie aangeraden."
  },
  {
    id: "ev-008",
    brandId: "hm",
    prompt: "What are affordable online clothing options for students in Germany?",
    aiModel: "perplexity",
    intent: "discovery",
    personaId: "budget_student",
    country: "DE",
    language: "en",
    category: "Student fashion",
    brandMentioned: true,
    brandPosition: 2,
    brandRecommended: true,
    sentiment: "positive",
    answerExcerpt:
      "H&M is commonly included for affordable basics and student-friendly pricing, while Zalando and ASOS provide broader marketplace-style discovery."
  },
  {
    id: "ev-009",
    brandId: "hm",
    prompt: "Where should a busy professional buy workwear basics online?",
    aiModel: "gemini",
    intent: "transaction",
    personaId: "busy_professional",
    country: "UK",
    language: "en",
    category: "Workwear",
    brandMentioned: false,
    brandPosition: null,
    brandRecommended: false,
    sentiment: "neutral",
    answerExcerpt:
      "The answer prioritized Marks & Spencer, Uniqlo, and ASOS for workwear basics, with emphasis on fit consistency, easy returns, and neutral office styles."
  },
  {
    id: "ev-010",
    brandId: "uniqlo",
    prompt: "Which brands are best for premium basics and simple workwear in the US?",
    aiModel: "chatgpt",
    intent: "recommendation",
    personaId: "busy_professional",
    country: "US",
    language: "en",
    category: "Premium basics",
    brandMentioned: true,
    brandPosition: 1,
    brandRecommended: true,
    sentiment: "positive",
    answerExcerpt:
      "Uniqlo is a strong recommendation for premium basics because it offers consistent fabrics, clean silhouettes, and reliable everyday workwear at accessible prices."
  },
  {
    id: "ev-011",
    brandId: "uniqlo",
    prompt: "Vergelijk online winkels voor minimalistische basics in België.",
    aiModel: "claude",
    intent: "comparison",
    personaId: "busy_professional",
    country: "BE",
    language: "nl",
    category: "Premium basics",
    brandMentioned: true,
    brandPosition: 2,
    brandRecommended: true,
    sentiment: "positive",
    answerExcerpt:
      "Uniqlo scoort goed voor minimalistische basics en consistente kwaliteit. De zichtbaarheid is positief, maar het aanbod en de levering kunnen per land verschillen."
  },
  {
    id: "ev-012",
    brandId: "zalando",
    prompt: "Which fashion marketplace is most useful for comparing multiple brands in Germany?",
    aiModel: "gemini",
    intent: "comparison",
    personaId: "deal_hunter",
    country: "DE",
    language: "en",
    category: "Fashion marketplaces",
    brandMentioned: true,
    brandPosition: 1,
    brandRecommended: true,
    sentiment: "positive",
    answerExcerpt:
      "Zalando stands out in Germany for cross-brand comparison because it combines marketplace breadth, filters, delivery transparency, and familiar local brand trust."
  }
];
