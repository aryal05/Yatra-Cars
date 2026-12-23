import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  CalendarDays,
  Car,
  Calendar,
  Users,
  UserCog,
  DollarSign,
  MapPin,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Search,
  Settings,
  Bell,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { cn } from "./utils";
import { adminConfig } from "./config";
import "./admin.css";

interface AdminLayoutProps {
  children: React.ReactNode;
}

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/admin" },
  { icon: CalendarDays, label: "Bookings", path: "/admin/bookings" },
  { icon: Car, label: "Units", path: "/admin/units" },
  { icon: Calendar, label: "Calendar", path: "/admin/calendar" },
  { icon: Users, label: "Clients", path: "/admin/clients" },
  { icon: UserCog, label: "Drivers", path: "/admin/drivers" },
  {
    icon: DollarSign,
    label: "Financials",
    path: "/admin/financials",
    submenu: [
      { label: "Payments", path: "/admin/payments" },
      { label: "Expenses", path: "/admin/expenses" },
    ],
  },
  { icon: MapPin, label: "Tracking", path: "/admin/tracking" },
  { icon: MessageSquare, label: "Messages", path: "/admin/messages", badge: 5 },
];

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [location] = useLocation();
  const [financialsOpen, setFinancialsOpen] = useState(
    location.includes("/admin/payments") || location.includes("/admin/expenses")
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/admin") return location === "/admin";
    return location.startsWith(path);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-100 flex flex-col transform transition-transform duration-300 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-100">
          <Link href="/admin" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#E85C4C] rounded-full flex items-center justify-center">
              <Car className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-800">{adminConfig.brand.name}</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto admin-scrollbar">
          <ul className="space-y-1">
            {sidebarItems.map((item) => (
              <li key={item.label}>
                {item.submenu ? (
                  <div>
                    <button
                      onClick={() => setFinancialsOpen(!financialsOpen)}
                      className={cn(
                        "w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                        isActive(item.path) ||
                          item.submenu.some((sub) => isActive(sub.path))
                          ? "bg-[#FEF2F0] text-[#E85C4C]"
                          : "text-gray-600 hover:bg-gray-50"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-5 h-5" />
                        {item.label}
                      </div>
                      {financialsOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                    {financialsOpen && (
                      <ul className="ml-12 mt-1 space-y-1">
                        {item.submenu.map((sub) => (
                          <li key={sub.path}>
                            <Link
                              href={sub.path}
                              className={cn(
                                "block px-4 py-2 rounded-lg text-sm transition-colors",
                                isActive(sub.path)
                                  ? "text-[#E85C4C] font-medium"
                                  : "text-gray-500 hover:text-gray-700"
                              )}
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.path}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors relative",
                      isActive(item.path)
                        ? "bg-[#FEF2F0] text-[#E85C4C]"
                        : "text-gray-600 hover:bg-gray-50"
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                    {item.badge && (
                      <span className="absolute right-4 w-5 h-5 bg-[#E85C4C] text-white text-xs rounded-full flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-100">
          <button className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:text-gray-800 text-sm font-medium w-full">
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
            <h1 className="text-xl font-semibold text-gray-800 hidden sm:block">
              {sidebarItems.find(
                (item) =>
                  isActive(item.path) ||
                  item.submenu?.some((sub) => isActive(sub.path))
              )?.label ||
                sidebarItems
                  .flatMap((item) => item.submenu || [])
                  .find((sub) => isActive(sub.path))?.label ||
                "Dashboard"}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-[#E85C4C]/20 focus:border-[#E85C4C]"
              />
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-lg relative">
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E85C4C] rounded-full" />
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80"
                alt="Admin"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-gray-800">
                  Abram Schleifer
                </p>
                <p className="text-xs text-gray-500">Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6 min-w-0">{children}</main>
      </div>
    </div>
  );
}
