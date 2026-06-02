import type { AiModel, Country, Language, PromptIntent } from "@/lib/types";

export type ExtractionBrand = {
  id: string;
  name: string;
  aliases?: string[];
};

export type PromptExtractionInput = {
  prompt: string;
  rawAnswer: string;
  aiModel: AiModel;
  intent: PromptIntent;
  personaId: string;
  country: Country;
  language: Language;
  category: string;
  targetBrand?: ExtractionBrand;
  trackedBrands?: ExtractionBrand[];
  includeUnknownCandidates?: boolean;
  maxUnknownCandidates?: number;
};

const promptEvidenceSchema = {
  promptEvidenceRecords: [
    {
      brandId: "string from targetBrand/trackedBrands only",
      prompt: "original buyer prompt",
      aiModel: "chatgpt | claude | gemini | perplexity",
      intent:
        "discovery | education | comparison | recommendation | transaction | reputation | operational | agentic",
      personaId: "persona identifier",
      country: "NL | UK | DE | US | BE",
      language: "en | nl | de",
      category: "taxonomy category name",
      brandMentioned: "boolean",
      brandPosition: "number or null",
      brandRecommended: "boolean",
      sentiment: "positive | neutral | negative",
      answerExcerpt: "short quote or paraphrased excerpt from the raw answer"
    }
  ],
  unknownBrandCandidates: [
    {
      rawName: "brand name as written in answer",
      normalizedName: "normalized candidate name",
      brandPosition: "number or null",
      brandRecommended: "boolean",
      sentiment: "positive | neutral | negative",
      answerExcerpt: "short supporting excerpt",
      confidence: "number between 0 and 1"
    }
  ],
  answerSummary: "brief neutral summary of the answer",
  extractionConfidence: "number between 0 and 1"
};

function formatBrandList(brands: ExtractionBrand[] = []) {
  if (brands.length === 0) {
    return "None provided.";
  }

  return brands
    .map((brand) => {
      const aliases = brand.aliases?.length ? ` aliases: ${brand.aliases.join(", ")}` : "";
      return `- ${brand.id}: ${brand.name}${aliases}`;
    })
    .join("\n");
}

export function buildPromptEvidenceExtractionPrompt(input: PromptExtractionInput) {
  const trackedBrands = input.trackedBrands ?? [];
  const includeUnknownCandidates = input.includeUnknownCandidates ?? false;
  const maxUnknownCandidates = input.maxUnknownCandidates ?? 0;

  return `You are an AI visibility extraction engine.

Convert the raw AI answer into structured brand visibility data.

Return only valid JSON matching this schema:
${JSON.stringify(promptEvidenceSchema, null, 2)}

Context:
- prompt: ${JSON.stringify(input.prompt)}
- aiModel: ${input.aiModel}
- intent: ${input.intent}
- personaId: ${input.personaId}
- country: ${input.country}
- language: ${input.language}
- category: ${JSON.stringify(input.category)}
- targetBrand: ${input.targetBrand ? `${input.targetBrand.id}: ${input.targetBrand.name}` : "None provided."}
- trackedBrands:
${formatBrandList(trackedBrands)}
- includeUnknownCandidates: ${includeUnknownCandidates}
- maxUnknownCandidates: ${maxUnknownCandidates}

Rules:
1. Always create promptEvidenceRecords only for targetBrand and trackedBrands.
2. If targetBrand is provided, evaluate it even if trackedBrands is empty.
3. If trackedBrands are provided, evaluate every tracked brand, including brands not mentioned in the raw answer.
4. Do not create promptEvidenceRecords for unknown brands.
5. For unmentioned tracked brands, set brandMentioned=false, brandRecommended=false, brandPosition=null, sentiment="neutral", and answerExcerpt="".
6. brandPosition is the recommendation/list order in the answer when clear. Use null if unclear or absent.
7. brandRecommended is true only when the answer presents the brand as a suitable option, recommendation, or positive choice.
8. Sentiment must reflect the raw answer's stance toward that brand: positive, neutral, or negative.
9. answerExcerpt must be short and grounded in the raw answer. Do not invent evidence.
10. Unknown brands are optional. If includeUnknownCandidates=false or maxUnknownCandidates=0, return [].
11. If unknown candidates are enabled, return at most maxUnknownCandidates clearly named brand/company candidates that are actually present in the raw answer.
12. Unknown candidates are discovery signals only. They must not appear in promptEvidenceRecords.
13. Do not include generic product categories, publishers, blogs, countries, or vague phrases as unknown brands.
14. Use the exact prompt, aiModel, intent, personaId, country, language, and category values from Context in every promptEvidenceRecords item.
15. Return JSON only. No markdown, commentary, or extra keys.

Raw AI answer:
${JSON.stringify(input.rawAnswer)}`;
}
