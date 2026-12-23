import { useState } from "react";
import {
  DollarSign,
  CalendarDays,
  Car,
  TrendingUp,
  TrendingDown,
  Plus,
  ChevronDown,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import AdminLayout from "./AdminLayout";
import { cn, formatCurrency } from "./utils";
import { chartColors } from "./config";

// Mock data
const statsCards = [
  {
    label: "Total Revenue",
    value: "Rs. 8,45,000",
    change: "+2.86%",
    changeType: "positive",
    icon: DollarSign,
    bgColor: "bg-blue-50",
    iconColor: "text-blue-500",
  },
  {
    label: "New Bookings",
    value: "386",
    change: "+1.73%",
    changeType: "positive",
    icon: CalendarDays,
    bgColor: "bg-purple-50",
    iconColor: "text-purple-500",
  },
  {
    label: "Rented Cars",
    value: "214 Unit",
    change: "-2.86%",
    changeType: "negative",
    icon: Car,
    bgColor: "bg-green-50",
    iconColor: "text-green-500",
  },
  {
    label: "Available Cars",
    value: "89 Unit",
    change: "+3.45%",
    changeType: "positive",
    icon: Car,
    bgColor: "bg-orange-50",
    iconColor: "text-orange-500",
  },
];

const carTypes = [
  {
    name: "Sedan",
    percentage: 30,
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=200&q=80",
  },
  {
    name: "SUV",
    percentage: 25,
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=200&q=80",
  },
  {
    name: "Hatchback",
    percentage: 20,
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=200&q=80",
  },
  {
    name: "Convertible",
    percentage: 10,
    image:
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=200&q=80",
  },
  {
    name: "Truck",
    percentage: 10,
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80",
  },
  {
    name: "Minivan",
    percentage: 5,
    image:
      "https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=200&q=80",
  },
];

const reminders = [
  {
    text: "Inspect and service the fleet vehicles.",
    date: "2028-06-10",
    type: "maintenance",
  },
  {
    text: "Update the car rental pricing plans for the upcoming season.",
    date: "2028-06-12",
    type: "pricing",
  },
  {
    text: "Review customer feedback and implement improvements.",
    date: "2028-06-15",
    type: "review",
  },
];

const earningsData = [
  { month: "Jan", value: 800000, fullMonth: "January 2028" },
  { month: "Feb", value: 1000000, fullMonth: "February 2028" },
  { month: "Mar", value: 1200000, fullMonth: "March 2028" },
  { month: "Apr", value: 1845000, fullMonth: "April 2028" },
  { month: "May", value: 1100000, fullMonth: "May 2028" },
  { month: "Jun", value: 900000, fullMonth: "June 2028" },
  { month: "Jul", value: 850000, fullMonth: "July 2028" },
  { month: "Aug", value: 950000, fullMonth: "August 2028" },
];

const bookingsData = [
  { month: "Jan", value: 600, fullMonth: "January 2028" },
  { month: "Feb", value: 750, fullMonth: "February 2028" },
  { month: "Mar", value: 850, fullMonth: "March 2028" },
  { month: "Apr", value: 985, fullMonth: "April 2028" },
  { month: "May", value: 900, fullMonth: "May 2028" },
  { month: "Jun", value: 1050, fullMonth: "June 2028" },
  { month: "Jul", value: 950, fullMonth: "July 2028" },
  { month: "Aug", value: 850, fullMonth: "August 2028" },
  { month: "Sep", value: 800, fullMonth: "September 2028" },
  { month: "Oct", value: 700, fullMonth: "October 2028" },
  { month: "Nov", value: 650, fullMonth: "November 2028" },
  { month: "Dec", value: 600, fullMonth: "December 2028" },
];

const rentStatusData = [
  { name: "Hired", value: 58, color: "#2D3748" },
  { name: "Pending", value: 24, color: "#E85C4C" },
  { name: "Cancelled", value: 18, color: "#E5E7EB" },
];

// Custom tooltip for earnings chart
const EarningsTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#2D3748] text-white text-xs px-3 py-2 rounded-lg shadow-lg">
        <p className="text-gray-300">{payload[0].payload.fullMonth}</p>
        <p className="font-bold text-lg">Rs. {payload[0].value.toLocaleString('en-IN')}</p>
      </div>
    );
  }
  return null;
};

// Custom tooltip for bookings chart
const BookingsTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#2D3748] text-white text-xs px-3 py-2 rounded-lg shadow-lg">
        <p className="text-gray-300">{payload[0].payload.fullMonth}</p>
        <p className="font-bold text-lg">{payload[0].value}</p>
      </div>
    );
  }
  return null;
};

// Custom tooltip for pie chart
const PieTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#2D3748] text-white text-xs px-3 py-2 rounded-lg shadow-lg">
        <p className="font-medium">{payload[0].name}</p>
        <p className="font-bold text-lg">{payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const [activeEarningsIndex, setActiveEarningsIndex] = useState<number | null>(null);
  const [activeBookingsIndex, setActiveBookingsIndex] = useState<number | null>(null);

  return (
    <AdminLayout>
      <div className="flex gap-6">
        {/* Main Content */}
        <div className="flex-1 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {statsCards.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}
                  >
                    <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                  </div>
                  <span
                    className={`text-xs font-medium flex items-center gap-1 ${
                      stat.changeType === "positive"
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {stat.changeType === "positive" ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {stat.change}
                  </span>
                </div>
                <div className="mt-4">
                  <p className="text-2xl font-bold text-gray-800">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                  <p className="text-xs text-gray-400 mt-1">from last week</p>
                </div>
              </div>
            ))}
          </div>

          {/* Earnings Summary Chart */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800">
                Earnings Summary
              </h3>
              <button className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                Last 8 Month
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={earningsData}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                  onMouseMove={(e: any) => {
                    if (e.activeTooltipIndex !== undefined) {
                      setActiveEarningsIndex(e.activeTooltipIndex);
                    }
                  }}
                  onMouseLeave={() => setActiveEarningsIndex(null)}
                >
                  <defs>
                    <linearGradient id="earningsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#E85C4C" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#E85C4C" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                    tickFormatter={(value) => `Rs.${value / 100000}L`}
                  />
                  <Tooltip content={<EarningsTooltip />} cursor={{ stroke: "#E85C4C", strokeWidth: 1, strokeDasharray: "5 5" }} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#E85C4C"
                    strokeWidth={2}
                    fill="url(#earningsGradient)"
                    dot={(props: any) => {
                      const { cx, cy, index } = props;
                      const isActive = index === activeEarningsIndex;
                      return (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={isActive ? 6 : 4}
                          fill={isActive ? "#E85C4C" : "white"}
                          stroke="#E85C4C"
                          strokeWidth={2}
                          style={{ transition: "all 0.2s ease" }}
                        />
                      );
                    }}
                    activeDot={{ r: 8, fill: "#E85C4C", stroke: "white", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Bookings Overview Chart */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800">
                Bookings Overview
              </h3>
              <button className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                This Year
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={bookingsData}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                  onMouseMove={(e: any) => {
                    if (e.activeTooltipIndex !== undefined) {
                      setActiveBookingsIndex(e.activeTooltipIndex);
                    }
                  }}
                  onMouseLeave={() => setActiveBookingsIndex(null)}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                  />
                  <Tooltip content={<BookingsTooltip />} cursor={{ fill: "rgba(232, 92, 76, 0.1)" }} />
                  <Bar
                    dataKey="value"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={35}
                  >
                    {bookingsData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          index === activeBookingsIndex
                            ? "#E85C4C"
                            : index >= 3 && index <= 6
                            ? "#E85C4C"
                            : "#2D3748"
                        }
                        style={{ transition: "all 0.2s ease" }}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-80 space-y-6 hidden xl:block">
          {/* Rent Status */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Rent Status
              </h3>
              <button className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                This Week
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
            {/* Interactive Donut Chart */}
            <div className="h-44 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={rentStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {rentStatusData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color}
                        style={{ cursor: "pointer", transition: "all 0.2s ease" }}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<PieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 text-sm mt-4">
              {rentStatusData.map((item, index) => (
                <div key={index} className="flex items-center justify-between hover:bg-gray-50 p-2 rounded-lg transition-colors cursor-pointer">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-gray-600">{item.name}</span>
                  </div>
                  <span className="font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reminders */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Reminders</h3>
              <button className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">
              {reminders.map((reminder, index) => (
                <div
                  key={index}
                  className="flex gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-[#E85C4C] text-xs">!</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-700">{reminder.text}</p>
                    <p className="text-xs text-gray-400 mt-1">{reminder.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Car Availability */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Car Availability
              </h3>
              <button className="text-gray-400 hover:text-gray-600">•••</button>
            </div>
            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2">
                <select className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-[#E85C4C]/20 focus:border-[#E85C4C] outline-none">
                  <option>Car Type</option>
                  <option>Sedan</option>
                  <option>SUV</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="date"
                  defaultValue="2028-08-17"
                  className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#E85C4C]/20 focus:border-[#E85C4C] outline-none"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="time"
                  defaultValue="10:00"
                  className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#E85C4C]/20 focus:border-[#E85C4C] outline-none"
                />
              </div>
              <button className="w-full bg-[#E85C4C] text-white py-2.5 rounded-lg font-medium hover:bg-[#d54d3e] transition-colors">
                Check
              </button>
            </div>
          </div>

          {/* Car Types */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Car Types
            </h3>
            <div className="space-y-3">
              {carTypes.map((car, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all hover:scale-[1.02] ${
                    index === 1 ? "bg-[#FEF2F0] border border-[#E85C4C]/20" : "bg-gray-50 hover:bg-gray-100"
                  }`}
                >
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-16 h-10 object-cover rounded"
                  />
                  <span className="flex-1 text-sm font-medium text-gray-700">
                    {car.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#E85C4C] rounded-full transition-all duration-500"
                        style={{ width: `${car.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-10">
                      {car.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
