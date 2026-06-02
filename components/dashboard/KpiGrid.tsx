import { Activity, Gauge, Medal, Radar, TriangleAlert } from "lucide-react";
import type { IndustryOverview } from "@/lib/types";
import { KpiCard } from "./KpiCard";

type KpiGridProps = {
  overview: IndustryOverview;
};

export function KpiGrid({ overview }: KpiGridProps) {
  return (
    <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
      <KpiCard
        delta={`+${overview.overallDelta} pts in selected range`}
        icon={Gauge}
        label="Overall AI Visibility"
        value={`${overview.overallScore}`}
      />
      <KpiCard
        delta="Leader across filtered prompts"
        icon={Medal}
        label="Top Brand"
        tone="success"
        value={overview.topBrand}
      />
      <KpiCard
        delta="Prompts with no tracked brand mention"
        icon={TriangleAlert}
        label="Coverage Gap"
        tone={overview.coverageGap > 25 ? "warning" : "success"}
        value={`${overview.coverageGap}%`}
      />
      <KpiCard
        delta="Average cross-model consistency"
        icon={Radar}
        label="AI Model Consensus"
        value={`${overview.modelConsensus}%`}
      />
      <KpiCard
        delta="Highest competitor volatility"
        icon={Activity}
        label="Most Contested"
        tone="warning"
        value={overview.mostContestedCategory}
      />
    </section>
  );
}
