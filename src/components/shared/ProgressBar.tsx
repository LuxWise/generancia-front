interface ProgressBarProps {
  value: number;
  max?: number;
  color?: "green" | "blue" | "orange" | "red";
  height?: "sm" | "md";
}

const COLOR_MAP = {
  green: "bg-accent-green",
  blue: "bg-accent-blue",
  orange: "bg-accent-orange",
  red: "bg-accent-red",
};

export function ProgressBar({ value, max = 100, color = "green", height = "sm" }: ProgressBarProps) {
  const pct = Math.min(100, (value / max) * 100);
  const h = height === "sm" ? "h-1.5" : "h-2";

  return (
    <div className={`w-full rounded-full bg-bg-surface ${h}`}>
      <div
        className={`${h} rounded-full transition-all ${COLOR_MAP[color]}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
