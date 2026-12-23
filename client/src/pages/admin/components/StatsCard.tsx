import { TrendingUp, TrendingDown, MoreHorizontal, LucideIcon } from "lucide-react";
import { cn } from "../utils";

interface StatsCardProps {
  label: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon?: LucideIcon;
  iconColor?: string;
  bgColor?: string;
  sparkline?: number[];
  sparklineColor?: string;
  showMenu?: boolean;
  onMenuClick?: () => void;
  className?: string;
}

export function StatsCard({
  label,
  value,
  change,
  changeType = "neutral",
  icon: Icon,
  iconColor = "text-gray-600",
  bgColor = "bg-gray-50",
  sparkline,
  sparklineColor = "#E85C4C",
  showMenu = false,
  onMenuClick,
  className,
}: StatsCardProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200",
        className
      )}
    >
      <div className="flex items-start justify-between">
        {Icon && (
          <div
            className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center",
              bgColor
            )}
          >
            <Icon className={cn("w-6 h-6", iconColor)} />
          </div>
        )}
        <div className="flex items-center gap-2">
          {change && (
            <span
              className={cn(
                "text-xs font-medium flex items-center gap-1",
                changeType === "positive" && "text-green-500",
                changeType === "negative" && "text-red-500",
                changeType === "neutral" && "text-gray-500"
              )}
            >
              {changeType === "positive" && <TrendingUp className="w-3 h-3" />}
              {changeType === "negative" && <TrendingDown className="w-3 h-3" />}
              {change}
            </span>
          )}
          {showMenu && (
            <button
              onClick={onMenuClick}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
            >
              <MoreHorizontal className="w-5 h-5 text-gray-400" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-end justify-between">
        <div>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
          <p className="text-sm text-gray-500 mt-1">{label}</p>
          {change && (
            <p className="text-xs text-gray-400 mt-1">from last week</p>
          )}
        </div>

        {/* Mini Sparkline */}
        {sparkline && sparkline.length > 0 && (
          <div className="flex items-end gap-0.5 h-8">
            {sparkline.map((val, i) => (
              <div
                key={i}
                className="w-1.5 rounded-t transition-all duration-300 hover:opacity-80"
                style={{
                  height: `${(val / Math.max(...sparkline)) * 100}%`,
                  backgroundColor: sparklineColor,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
