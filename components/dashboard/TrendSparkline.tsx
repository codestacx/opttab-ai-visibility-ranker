type TrendSparklineProps = {
  values: number[];
};

export function TrendSparkline({ values }: TrendSparklineProps) {
  const width = 88;
  const height = 32;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width;
      const y = height - ((value - min) / range) * (height - 6) - 3;
      return `${x},${y}`;
    })
    .join(" ");

  const positive = values[values.length - 1] >= values[0];

  return (
    <svg aria-label="7-day trend" className="h-8 w-24" role="img" viewBox={`0 0 ${width} ${height}`}>
      <polyline
        fill="none"
        points={points}
        stroke={positive ? "#00D4AA" : "#FF4D6A"}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
    </svg>
  );
}
