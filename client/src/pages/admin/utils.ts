// Admin Panel Utilities
// Self-contained utility functions for the admin panel

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { adminConfig, statusColors, type StatusType } from "./config";

// Class name utility - combines clsx and tailwind-merge
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format currency with Indian number system (lakhs)
export function formatCurrency(amount: number, showSymbol = true): string {
  const { symbol, locale } = adminConfig.currency;
  const formatted = amount.toLocaleString(locale);
  return showSymbol ? `${symbol} ${formatted}` : formatted;
}

// Format currency in short form (K, L, Cr)
export function formatCurrencyShort(amount: number): string {
  const { symbol } = adminConfig.currency;
  
  if (amount >= 10000000) {
    return `${symbol} ${(amount / 10000000).toFixed(1)}Cr`;
  }
  if (amount >= 100000) {
    return `${symbol} ${(amount / 100000).toFixed(1)}L`;
  }
  if (amount >= 1000) {
    return `${symbol} ${(amount / 1000).toFixed(0)}K`;
  }
  return `${symbol} ${amount}`;
}

// Get status colors for badges
export function getStatusColors(status: string): { bg: string; text: string; dot?: string } {
  return statusColors[status as StatusType] || { bg: "bg-gray-100", text: "text-gray-700" };
}

// Format date
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// Format date range
export function formatDateRange(start: Date | string, end: Date | string): string {
  return `${formatDate(start)} - ${formatDate(end)}`;
}

// Format relative time
export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return formatDate(d);
}

// Generate unique ID
export function generateId(prefix = "id"): string {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
}

// Truncate text with ellipsis
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.substring(0, length) + "...";
}

// Capitalize first letter
export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// Calculate percentage change
export function calculatePercentageChange(current: number, previous: number): {
  value: number;
  type: "positive" | "negative" | "neutral";
  formatted: string;
} {
  if (previous === 0) {
    return { value: 0, type: "neutral", formatted: "0%" };
  }
  
  const change = ((current - previous) / previous) * 100;
  const type = change > 0 ? "positive" : change < 0 ? "negative" : "neutral";
  const formatted = `${change > 0 ? "+" : ""}${change.toFixed(2)}%`;
  
  return { value: change, type, formatted };
}

// Debounce function
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Sort array by key
export function sortBy<T>(
  array: T[],
  key: keyof T,
  direction: "asc" | "desc" = "asc"
): T[] {
  return [...array].sort((a, b) => {
    const aVal = a[key];
    const bVal = b[key];
    
    if (aVal < bVal) return direction === "asc" ? -1 : 1;
    if (aVal > bVal) return direction === "asc" ? 1 : -1;
    return 0;
  });
}

// Filter array by search query
export function filterBySearch<T>(
  array: T[],
  query: string,
  keys: (keyof T)[]
): T[] {
  if (!query.trim()) return array;
  
  const lowerQuery = query.toLowerCase();
  return array.filter((item) =>
    keys.some((key) => {
      const value = item[key];
      if (typeof value === "string") {
        return value.toLowerCase().includes(lowerQuery);
      }
      if (typeof value === "number") {
        return value.toString().includes(lowerQuery);
      }
      return false;
    })
  );
}

// Group array by key
export function groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
  return array.reduce((result, item) => {
    const groupKey = String(item[key]);
    if (!result[groupKey]) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
    return result;
  }, {} as Record<string, T[]>);
}

// Get initials from name
export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

// Download data as CSV
export function downloadCSV(data: any[], filename: string): void {
  if (data.length === 0) return;
  
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(","),
    ...data.map((row) =>
      headers.map((header) => {
        const value = row[header];
        // Escape quotes and wrap in quotes if contains comma
        if (typeof value === "string" && (value.includes(",") || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      }).join(",")
    ),
  ].join("\n");
  
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${filename}.csv`;
  link.click();
}
