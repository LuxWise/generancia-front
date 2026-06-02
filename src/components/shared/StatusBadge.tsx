type BadgeVariant = "success" | "warning" | "error" | "info" | "neutral";

interface StatusBadgeProps {
  label: string;
  variant: BadgeVariant;
}

const VARIANT_STYLES: Record<BadgeVariant, string> = {
  success: "bg-accent-green/15 text-accent-green",
  warning: "bg-accent-orange/15 text-accent-orange",
  error: "bg-accent-red/15 text-accent-red",
  info: "bg-accent-blue/15 text-accent-blue",
  neutral: "bg-bg-surface text-text-secondary",
};

export function StatusBadge({ label, variant }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-sm px-2 py-0.5 font-display text-[11px] font-semibold ${VARIANT_STYLES[variant]}`}
    >
      {label}
    </span>
  );
}
