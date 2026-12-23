// Admin Panel Configuration
// This file contains all theme colors, settings, and constants for the admin panel
// Change these values to customize the look and feel of your admin panel

export const adminConfig = {
  // Brand Info
  brand: {
    name: "Wheelzie",
    logo: null, // Set to image URL if you have a logo
  },

  // Theme Colors
  colors: {
    primary: "#E85C4C", // Coral red - main accent color
    primaryHover: "#d54d3e",
    primaryLight: "#FEF2F0",
    secondary: "#2D3748", // Dark slate - secondary color
    secondaryHover: "#1a202c",
  },

  // Currency Settings
  currency: {
    symbol: "Rs.",
    code: "NPR",
    locale: "en-IN", // Indian number formatting (lakhs system)
  },

  // Date Format
  dateFormat: "MMM d, yyyy", // e.g., "Aug 1, 2028"

  // Sidebar Navigation Items
  // You can add, remove, or reorder items here
  navigation: [
    { icon: "LayoutDashboard", label: "Dashboard", path: "/admin" },
    { icon: "CalendarDays", label: "Bookings", path: "/admin/bookings" },
    { icon: "Car", label: "Units", path: "/admin/units" },
    { icon: "Calendar", label: "Calendar", path: "/admin/calendar" },
    { icon: "Users", label: "Clients", path: "/admin/clients" },
    { icon: "UserCog", label: "Drivers", path: "/admin/drivers" },
    {
      icon: "DollarSign",
      label: "Financials",
      path: "/admin/financials",
      submenu: [
        { label: "Payments", path: "/admin/payments" },
        { label: "Expenses", path: "/admin/expenses" },
      ],
    },
    { icon: "MapPin", label: "Tracking", path: "/admin/tracking" },
    { icon: "MessageSquare", label: "Messages", path: "/admin/messages", badge: 5 },
  ],
} as const;

// Chart Colors - used across all charts
export const chartColors = {
  primary: "#E85C4C",
  secondary: "#2D3748",
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
  info: "#3B82F6",
  purple: "#8B5CF6",
  pink: "#EC4899",
  gray: "#E5E7EB",
  lightPrimary: "#FECACA",
};

// Status Colors Map
export const statusColors = {
  // Booking Status
  Returned: { bg: "bg-green-100", text: "text-green-700" },
  Ongoing: { bg: "bg-blue-100", text: "text-blue-700" },
  Cancelled: { bg: "bg-red-100", text: "text-red-700" },
  
  // Payment Status
  Paid: { bg: "bg-green-100", text: "text-green-700" },
  Pending: { bg: "bg-orange-100", text: "text-orange-700" },
  Overdue: { bg: "bg-red-100", text: "text-red-700" },
  
  // Vehicle Status
  Available: { bg: "bg-green-100", text: "text-green-700", dot: "bg-green-500" },
  Unavailable: { bg: "bg-gray-100", text: "text-gray-700", dot: "bg-gray-400" },
  Maintenance: { bg: "bg-yellow-100", text: "text-yellow-700", dot: "bg-yellow-500" },
  
  // Driver Status
  Active: { bg: "bg-green-100", text: "text-green-700" },
  "On Trip": { bg: "bg-blue-100", text: "text-blue-700" },
  "Off Duty": { bg: "bg-gray-100", text: "text-gray-700" },
  
  // General
  Completed: { bg: "bg-green-100", text: "text-green-700" },
  "In Progress": { bg: "bg-blue-100", text: "text-blue-700" },
  Draft: { bg: "bg-gray-100", text: "text-gray-700" },
};

export type StatusType = keyof typeof statusColors;
