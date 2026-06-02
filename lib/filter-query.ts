import { defaultFilters } from "@/lib/filters";
import type { AiModel, Country, DashboardFilters, DateRange, Language } from "@/lib/types";

const validCountries = new Set<Country>(["NL", "UK", "DE", "US", "BE"]);
const validLanguages = new Set<Language>(["en", "nl", "de"]);
const validModels = new Set<AiModel>(["chatgpt", "claude", "gemini", "perplexity"]);
const validDateRanges = new Set<DateRange>(["7d", "30d", "90d"]);

type FilterInput = Partial<Record<keyof DashboardFilters, string | null | undefined>>;

export function normalizeDashboardFilters(input?: FilterInput): DashboardFilters {
  const country = input?.country;
  const language = input?.language;
  const aiModel = input?.aiModel;
  const dateRange = input?.dateRange;

  return {
    industry: "ecommerce",
    country: country && validCountries.has(country as Country) ? (country as Country) : defaultFilters.country,
    language:
      language && validLanguages.has(language as Language)
        ? (language as Language)
        : defaultFilters.language,
    aiModel:
      aiModel && validModels.has(aiModel as AiModel) ? (aiModel as AiModel) : defaultFilters.aiModel,
    dateRange:
      dateRange && validDateRanges.has(dateRange as DateRange)
        ? (dateRange as DateRange)
        : defaultFilters.dateRange
  };
}

export function dashboardFiltersFromSearchParams(searchParams: URLSearchParams): DashboardFilters {
  return normalizeDashboardFilters({
    country: searchParams.get("country"),
    language: searchParams.get("language"),
    aiModel: searchParams.get("aiModel"),
    dateRange: searchParams.get("dateRange")
  });
}

export function dashboardFiltersToSearchParams(filters: DashboardFilters) {
  const params = new URLSearchParams();

  if (filters.country !== defaultFilters.country) {
    params.set("country", filters.country);
  }

  if (filters.language !== defaultFilters.language) {
    params.set("language", filters.language);
  }

  if (filters.aiModel !== defaultFilters.aiModel) {
    params.set("aiModel", filters.aiModel);
  }

  if (filters.dateRange !== defaultFilters.dateRange) {
    params.set("dateRange", filters.dateRange);
  }

  return params;
}
