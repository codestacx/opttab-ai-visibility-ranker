import type { AiModel, Country, DashboardFilters, Language } from "./types";

export const defaultFilters: DashboardFilters = {
  industry: "ecommerce",
  country: "all",
  language: "all",
  aiModel: "all",
  dateRange: "30d"
};

export const countries: Array<{ value: "all" | Country; label: string }> = [
  { value: "all", label: "All countries" },
  { value: "NL", label: "Netherlands" },
  { value: "UK", label: "United Kingdom" },
  { value: "DE", label: "Germany" },
  { value: "US", label: "United States" },
  { value: "BE", label: "Belgium" }
];

export const languages: Array<{ value: "all" | Language; label: string }> = [
  { value: "all", label: "All languages" },
  { value: "en", label: "English" },
  { value: "nl", label: "Dutch" },
  { value: "de", label: "German" }
];

export const aiModels: Array<{ value: "all" | AiModel; label: string }> = [
  { value: "all", label: "All models" },
  { value: "chatgpt", label: "ChatGPT" },
  { value: "claude", label: "Claude" },
  { value: "gemini", label: "Gemini" },
  { value: "perplexity", label: "Perplexity" }
];

export const dateRanges = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" }
] as const;
