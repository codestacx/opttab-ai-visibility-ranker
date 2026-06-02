"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { TopFilterBar } from "@/components/layout/TopFilterBar";
import {
  getBrandLeaderboard,
  getCategoryVisibility,
  getIndustryOverview,
  getPromptEvidence
} from "@/lib/data-service";
import {
  dashboardFiltersFromSearchParams,
  dashboardFiltersToSearchParams
} from "@/lib/filter-query";
import type { Brand, DashboardFilters } from "@/lib/types";
import { BrandLeaderboard } from "./BrandLeaderboard";
import { CategoryVisibilityChart } from "./CategoryVisibilityChart";
import { KpiGrid } from "./KpiGrid";
import { PromptEvidenceDrawer } from "./PromptEvidenceDrawer";

export function EcommerceDashboard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);

  const filters = useMemo(
    () => dashboardFiltersFromSearchParams(searchParams),
    [searchParams]
  );
  const overview = useMemo(() => getIndustryOverview(filters), [filters]);
  const brands = useMemo(() => getBrandLeaderboard(filters), [filters]);
  const categories = useMemo(() => getCategoryVisibility(filters), [filters]);
  const evidence = useMemo(
    () => getPromptEvidence({ ...filters, brandId: selectedBrand?.id }),
    [filters, selectedBrand]
  );

  const updateFilters = (nextFilters: DashboardFilters) => {
    const params = dashboardFiltersToSearchParams(nextFilters);
    const query = params.toString();
    setSelectedBrand(null);
    router.replace(query ? `/index/ecommerce?${query}` : "/index/ecommerce", { scroll: false });
  };

  return (
    <DashboardShell>
      <TopFilterBar filters={filters} onChange={updateFilters} />
      <main className="space-y-5 px-4 py-5 sm:px-6 xl:px-8">
        <section className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
          <div className="space-y-5">
            <KpiGrid overview={overview} />
            <BrandLeaderboard brands={brands} onSelectBrand={setSelectedBrand} />
          </div>

          <div className="rounded-lg border border-border-subtle bg-surface-secondary p-4 shadow-panel">
            <div className="text-xs font-medium uppercase tracking-[0.16em] text-text-tertiary">
              Readout
            </div>
            <h2 className="mt-2 text-lg font-semibold text-text-primary">Why this score moved</h2>
            <div className="mt-4 space-y-3 text-sm leading-6 text-text-secondary">
              <p>
                Zalando leads because it appears most consistently in marketplace, delivery, and
                Netherlands/Germany recommendation prompts.
              </p>
              <p>
                ASOS has the strongest UK skew, while Zara has high recognition but weaker
                recommendation evidence in sustainability prompts.
              </p>
              <p>
                The evidence drawer is the audit trail: every score can be inspected down to prompt,
                model, country, persona, intent, position, sentiment, and answer excerpt.
              </p>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-border bg-surface-tertiary p-3">
                <div className="text-2xl font-semibold text-text-primary">12</div>
                <div className="mt-1 text-xs text-text-secondary">Evidence examples</div>
              </div>
              <div className="rounded-lg border border-border bg-surface-tertiary p-3">
                <div className="text-2xl font-semibold text-text-primary">4</div>
                <div className="mt-1 text-xs text-text-secondary">Tracked AI models</div>
              </div>
            </div>
          </div>
        </section>

        <CategoryVisibilityChart
          brands={brands}
          categories={categories}
          onSelectBrand={setSelectedBrand}
        />
      </main>

      <PromptEvidenceDrawer
        brand={selectedBrand}
        evidence={evidence}
        onClose={() => setSelectedBrand(null)}
        open={Boolean(selectedBrand)}
      />
    </DashboardShell>
  );
}
