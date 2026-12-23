import { cn, getStatusColors } from "../utils";

interface StatusBadgeProps {
  status: string;
  className?: string;
  size?: "sm" | "md";
}

export function StatusBadge({ status, className, size = "md" }: StatusBadgeProps) {
  const colors = getStatusColors(status);

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-full",
        colors.bg,
        colors.text,
        size === "sm" && "px-2 py-0.5 text-xs",
        size === "md" && "px-3 py-1 text-xs",
        className
      )}
    >
      {status}
    </span>
  );
}

interface StatusDotProps {
  status: string;
  className?: string;
}

export function StatusDot({ status, className }: StatusDotProps) {
  const colors = getStatusColors(status);

  return (
    <div
      className={cn(
        "w-2 h-2 rounded-full",
        colors.dot || colors.bg.replace("bg-", "bg-").replace("-100", "-500"),
        className
      )}
    />
  );
}
