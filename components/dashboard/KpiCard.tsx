import type { LucideIcon } from "lucide-react";

type KpiCardProps = {
  label: string;
  value: string;
  delta: string;
  icon: LucideIcon;
  tone?: "primary" | "success" | "warning" | "danger";
};

const toneClasses = {
  primary: "border-accent-primary/25 bg-accent-primary/10 text-accent-primary",
  success: "border-accent-success/25 bg-accent-success/10 text-accent-success",
  warning: "border-accent-warning/25 bg-accent-warning/10 text-accent-warning",
  danger: "border-accent-danger/25 bg-accent-danger/10 text-accent-danger"
};

export function KpiCard({ label, value, delta, icon: Icon, tone = "primary" }: KpiCardProps) {
  return (
    <article className="rounded-lg border border-border-subtle bg-surface-secondary p-4 shadow-panel">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-text-tertiary">{label}</p>
          <div className="mt-3 text-3xl font-semibold tracking-normal text-text-primary">{value}</div>
        </div>
        <div className={`rounded-lg border p-2 ${toneClasses[tone]}`}>
          <Icon size={18} />
        </div>
      </div>
      <div className="mt-4 text-sm text-text-secondary">{delta}</div>
    </article>
  );
}
