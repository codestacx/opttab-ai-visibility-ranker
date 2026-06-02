type ScoreBarProps = {
  value: number;
  tone?: "primary" | "success" | "warning" | "danger";
};

const tones = {
  primary: "from-accent-primary to-[#9A9CFF]",
  success: "from-accent-success to-[#65F0D7]",
  warning: "from-accent-warning to-[#FFD27D]",
  danger: "from-accent-danger to-[#FF8AA0]"
};

export function ScoreBar({ value, tone = "primary" }: ScoreBarProps) {
  return (
    <div className="flex min-w-[8rem] items-center gap-3">
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-tertiary">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${tones[tone]}`}
          style={{ width: `${Math.max(4, Math.min(100, value))}%` }}
        />
      </div>
      <span className="w-9 text-right text-sm font-semibold text-text-primary">{value}</span>
    </div>
  );
}
