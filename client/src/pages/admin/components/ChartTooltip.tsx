import { formatCurrency } from "../utils";

interface TooltipPayload {
  name: string;
  value: number;
  payload: any;
  color?: string;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
  labelKey?: string;
  valueFormatter?: (value: number) => string;
  showCurrency?: boolean;
}

export function ChartTooltip({
  active,
  payload,
  label,
  labelKey = "fullMonth",
  valueFormatter,
  showCurrency = true,
}: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const displayLabel = labelKey && payload[0]?.payload?.[labelKey] 
    ? payload[0].payload[labelKey] 
    : label;

  const formatValue = (value: number) => {
    if (valueFormatter) return valueFormatter(value);
    if (showCurrency) return formatCurrency(value);
    return value.toLocaleString("en-IN");
  };

  return (
    <div className="bg-[#2D3748] text-white text-xs px-4 py-3 rounded-lg shadow-lg">
      {displayLabel && (
        <p className="text-gray-300 mb-2 font-medium">{displayLabel}</p>
      )}
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2 mb-1 last:mb-0">
          {entry.color && (
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
          )}
          <span className="text-gray-300 capitalize">
            {entry.name.replace(/([A-Z])/g, " $1").trim()}:
          </span>
          <span className="font-bold">{formatValue(entry.value)}</span>
        </div>
      ))}
    </div>
  );
}

// Simple single-value tooltip
interface SimpleTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  labelKey?: string;
  showCurrency?: boolean;
}

export function SimpleChartTooltip({
  active,
  payload,
  labelKey = "fullMonth",
  showCurrency = true,
}: SimpleTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const data = payload[0];
  const label = labelKey && data?.payload?.[labelKey] 
    ? data.payload[labelKey] 
    : data.name;

  return (
    <div className="bg-[#2D3748] text-white text-xs px-3 py-2 rounded-lg shadow-lg">
      <p className="text-gray-300">{label}</p>
      <p className="font-bold text-lg">
        {showCurrency ? formatCurrency(data.value) : data.value.toLocaleString("en-IN")}
      </p>
    </div>
  );
}

// Pie chart tooltip
interface PieTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  showCurrency?: boolean;
  showPercentage?: boolean;
}

export function PieChartTooltip({
  active,
  payload,
  showCurrency = true,
  showPercentage = true,
}: PieTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const data = payload[0];
  const amount = data.payload?.amount;

  return (
    <div className="bg-[#2D3748] text-white text-xs px-3 py-2 rounded-lg shadow-lg">
      <p className="font-medium">{data.name}</p>
      {amount !== undefined && showCurrency && (
        <p className="font-bold text-lg">{formatCurrency(amount)}</p>
      )}
      {showPercentage && (
        <p className="text-gray-300">{data.value}%</p>
      )}
    </div>
  );
}
