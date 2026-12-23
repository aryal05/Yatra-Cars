import { ReactNode } from "react";
import { cn } from "../utils";

interface PageHeaderProps {
  title?: string;
  description?: string;
  children?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  description,
  children,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6",
        className
      )}
    >
      <div>
        {title && (
          <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
        )}
        {description && (
          <p className="text-sm text-gray-500 mt-1">{description}</p>
        )}
        {children}
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </div>
  );
}
