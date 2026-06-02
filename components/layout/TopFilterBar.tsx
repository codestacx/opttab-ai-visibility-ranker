"use client";

import { RotateCcw } from "lucide-react";
import { aiModels, countries, dateRanges, defaultFilters, languages } from "@/lib/filters";
import type { DashboardFilters } from "@/lib/types";

type TopFilterBarProps = {
  filters: DashboardFilters;
  onChange: (filters: DashboardFilters) => void;
};

export function TopFilterBar({ filters, onChange }: TopFilterBarProps) {
  const updateFilter = <K extends keyof DashboardFilters>(key: K, value: DashboardFilters[K]) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="sticky top-0 z-30 border-b border-border-subtle bg-surface-primary/88 px-4 py-3 backdrop-blur-xl sm:px-6 xl:px-8">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <div className="text-xs font-medium uppercase tracking-[0.2em] text-accent-primary">
            Industry intelligence
          </div>
          <h1 className="mt-1 text-2xl font-semibold tracking-normal text-text-primary sm:text-3xl">
            Ecommerce AI Visibility Index
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Industry"
            className="h-10 rounded-lg border border-border bg-surface-secondary px-3 text-sm text-text-primary"
            value={filters.industry}
            onChange={() => updateFilter("industry", "ecommerce")}
          >
            <option value="ecommerce">Ecommerce</option>
          </select>
          <select
            aria-label="Country"
            className="h-10 rounded-lg border border-border bg-surface-secondary px-3 text-sm text-text-primary"
            value={filters.country}
            onChange={(event) => updateFilter("country", event.target.value as DashboardFilters["country"])}
          >
            {countries.map((country) => (
              <option key={country.value} value={country.value}>
                {country.label}
              </option>
            ))}
          </select>
          <select
            aria-label="Language"
            className="h-10 rounded-lg border border-border bg-surface-secondary px-3 text-sm text-text-primary"
            value={filters.language}
            onChange={(event) =>
              updateFilter("language", event.target.value as DashboardFilters["language"])
            }
          >
            {languages.map((language) => (
              <option key={language.value} value={language.value}>
                {language.label}
              </option>
            ))}
          </select>
          <select
            aria-label="AI model"
            className="h-10 rounded-lg border border-border bg-surface-secondary px-3 text-sm text-text-primary"
            value={filters.aiModel}
            onChange={(event) => updateFilter("aiModel", event.target.value as DashboardFilters["aiModel"])}
          >
            {aiModels.map((model) => (
              <option key={model.value} value={model.value}>
                {model.label}
              </option>
            ))}
          </select>
          <select
            aria-label="Date range"
            className="h-10 rounded-lg border border-border bg-surface-secondary px-3 text-sm text-text-primary"
            value={filters.dateRange}
            onChange={(event) =>
              updateFilter("dateRange", event.target.value as DashboardFilters["dateRange"])
            }
          >
            {dateRanges.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
          <button
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface-secondary px-3 text-sm text-text-secondary transition hover:border-accent-primary/50 hover:text-text-primary"
            onClick={() => onChange(defaultFilters)}
            type="button"
          >
            <RotateCcw size={15} />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
