import { getModelConsistency } from "@/lib/scoring";
import type { Brand } from "@/lib/types";

type ModelConsistencyPillProps = {
  brand: Brand;
};

export function ModelConsistencyPill({ brand }: ModelConsistencyPillProps) {
  const consistency = getModelConsistency(brand);
  const tone =
    consistency >= 88
      ? "border-accent-success/35 bg-accent-success/10 text-accent-success"
      : consistency >= 78
        ? "border-accent-primary/35 bg-accent-primary/10 text-accent-primary"
        : "border-accent-warning/35 bg-accent-warning/10 text-accent-warning";

  return (
    <span className={`inline-flex min-w-16 justify-center rounded-full border px-2.5 py-1 text-xs ${tone}`}>
      {consistency}%
    </span>
  );
}
