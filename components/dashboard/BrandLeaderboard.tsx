"use client";

import { ChevronRight } from "lucide-react";
import type { Brand } from "@/lib/types";
import { getTrendDelta } from "@/lib/scoring";
import { ModelConsistencyPill } from "./ModelConsistencyPill";
import { ScoreBar } from "./ScoreBar";
import { TrendSparkline } from "./TrendSparkline";

type BrandLeaderboardProps = {
  brands: Brand[];
  onSelectBrand: (brand: Brand) => void;
};

export function BrandLeaderboard({ brands, onSelectBrand }: BrandLeaderboardProps) {
  return (
    <section className="rounded-lg border border-border-subtle bg-surface-secondary shadow-panel">
      <div className="flex flex-col gap-2 border-b border-border-subtle px-4 py-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">Brand leaderboard</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Ranked by mention coverage, recommendation rate, position, sentiment, and model consistency.
          </p>
        </div>
        <span className="rounded-full border border-border bg-surface-tertiary px-3 py-1 text-xs text-text-secondary">
          Evidence-backed
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] border-collapse text-left">
          <thead className="text-xs uppercase tracking-[0.14em] text-text-tertiary">
            <tr>
              <th className="px-4 py-3 font-medium">Rank</th>
              <th className="px-4 py-3 font-medium">Brand</th>
              <th className="px-4 py-3 font-medium">AI Visibility</th>
              <th className="px-4 py-3 font-medium">Share of Voice</th>
              <th className="px-4 py-3 font-medium">Top Category</th>
              <th className="px-4 py-3 font-medium">Countries</th>
              <th className="px-4 py-3 font-medium">Model Consistency</th>
              <th className="px-4 py-3 font-medium">7-day Trend</th>
              <th className="px-4 py-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {brands.map((brand) => {
              const trendDelta = getTrendDelta(brand.trend7d);
              const podium =
                brand.rank === 1
                  ? "bg-accent-primary/[0.08]"
                  : brand.rank <= 3
                    ? "bg-surface-tertiary/55"
                    : "bg-transparent";

              return (
                <tr
                  className={`cursor-pointer transition hover:bg-accent-primary/[0.07] ${podium}`}
                  key={brand.id}
                  onClick={() => onSelectBrand(brand)}
                >
                  <td className="px-4 py-4">
                    <span
                      className={[
                        "inline-flex h-8 w-8 items-center justify-center rounded-lg border text-sm font-semibold",
                        brand.rank === 1
                          ? "border-accent-primary/45 bg-accent-primary/15 text-accent-primary"
                          : brand.rank <= 3
                            ? "border-accent-warning/35 bg-accent-warning/10 text-accent-warning"
                            : "border-border bg-surface-secondary text-text-secondary"
                      ].join(" ")}
                    >
                      {brand.rank}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="font-semibold text-text-primary">{brand.name}</div>
                    <div className="mt-1 text-xs text-text-tertiary">{brand.recommendationRate}% recommended</div>
                  </td>
                  <td className="px-4 py-4">
                    <ScoreBar
                      tone={brand.avScore >= 75 ? "success" : brand.avScore >= 62 ? "primary" : "warning"}
                      value={brand.avScore}
                    />
                  </td>
                  <td className="px-4 py-4 text-sm text-text-secondary">{brand.shareOfVoice}%</td>
                  <td className="px-4 py-4 text-sm text-text-secondary">{brand.topCategory}</td>
                  <td className="px-4 py-4">
                    <div className="flex gap-1">
                      {Object.entries(brand.countryScores)
                        .sort((a, b) => b[1] - a[1])
                        .slice(0, 3)
                        .map(([country]) => (
                          <span
                            className="rounded-md border border-border bg-surface-tertiary px-2 py-1 text-xs text-text-secondary"
                            key={country}
                          >
                            {country}
                          </span>
                        ))}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <ModelConsistencyPill brand={brand} />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <TrendSparkline values={brand.trend7d} />
                      <span
                        className={
                          trendDelta >= 0 ? "text-xs text-accent-success" : "text-xs text-accent-danger"
                        }
                      >
                        {trendDelta >= 0 ? "+" : ""}
                        {trendDelta}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <button
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-tertiary px-3 py-2 text-xs text-text-secondary transition hover:border-accent-primary/50 hover:text-text-primary"
                      onClick={(event) => {
                        event.stopPropagation();
                        onSelectBrand(brand);
                      }}
                      type="button"
                    >
                      Evidence
                      <ChevronRight size={14} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
