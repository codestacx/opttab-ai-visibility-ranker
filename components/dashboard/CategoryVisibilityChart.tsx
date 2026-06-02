"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import type { Brand, CategoryVisibility } from "@/lib/types";

type CategoryVisibilityChartProps = {
  categories: CategoryVisibility[];
  brands: Brand[];
  onSelectBrand: (brand: Brand) => void;
};

export function CategoryVisibilityChart({
  categories,
  brands,
  onSelectBrand
}: CategoryVisibilityChartProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="rounded-lg border border-border-subtle bg-surface-secondary p-4 shadow-panel">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">Category visibility</h2>
          <p className="mt-1 text-sm text-text-secondary">
            AI visibility by ecommerce buying context and prompt volume.
          </p>
        </div>
        <span className="text-xs uppercase tracking-[0.16em] text-text-tertiary">
          Prompt count weighted
        </span>
      </div>

      <div className="mt-5 h-[360px] min-h-[360px]">
        {mounted ? (
          <ResponsiveContainer height="100%" width="100%">
            <BarChart data={categories} layout="vertical" margin={{ left: 16, right: 16 }}>
              <CartesianGrid horizontal={false} stroke="#1E1E2E" />
              <XAxis
                axisLine={false}
                domain={[0, 100]}
                tick={{ fill: "#8888AA", fontSize: 12 }}
                tickLine={false}
                type="number"
              />
              <YAxis
                axisLine={false}
                dataKey="name"
                tick={{ fill: "#8888AA", fontSize: 12 }}
                tickLine={false}
                type="category"
                width={136}
              />
              <Tooltip
                contentStyle={{
                  background: "#111118",
                  border: "1px solid #2A2A3E",
                  borderRadius: 8,
                  color: "#F0F0FA"
                }}
                cursor={{ fill: "rgba(108, 111, 255, 0.08)" }}
                formatter={(value, name, props) => {
                  if (name === "avScore") {
                    return [`${value}`, "AI Visibility"];
                  }

                  return [value, props.payload.topBrand];
                }}
                labelStyle={{ color: "#8888AA" }}
              />
              <Bar
                background={{ fill: "#1A1A24", radius: 6 }}
                dataKey="avScore"
                fill="#6C6FFF"
                onClick={(data) => {
                  const category = data as unknown as CategoryVisibility;
                  const matchingBrand = brands.find((brand) => brand.name === category.topBrand);
                  if (matchingBrand) {
                    onSelectBrand(matchingBrand);
                  }
                }}
                radius={[0, 6, 6, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full rounded-lg border border-border bg-surface-tertiary" />
        )}
      </div>

      <div className="mt-4 grid gap-2 md:grid-cols-2 xl:grid-cols-4">
        {categories.slice(0, 4).map((category) => (
          <button
            className="rounded-lg border border-border bg-surface-tertiary p-3 text-left transition hover:border-accent-primary/45"
            key={category.id}
            onClick={() => {
              const matchingBrand = brands.find((brand) => brand.name === category.topBrand);
              if (matchingBrand) {
                onSelectBrand(matchingBrand);
              }
            }}
            type="button"
          >
            <div className="text-xs text-text-tertiary">{category.promptCount} prompts</div>
            <div className="mt-1 text-sm font-medium text-text-primary">{category.name}</div>
            <div className="mt-2 flex items-center justify-between text-xs">
              <span className="text-text-secondary">{category.topBrand}</span>
              <span className="text-accent-primary">{category.avScore}</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
