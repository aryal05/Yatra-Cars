import { useState } from "react";
import {
  CalendarDays,
  TrendingUp,
  TrendingDown,
  Search,
  ChevronDown,
  ChevronUp,
  Check,
  X,
  Filter,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
} from "recharts";
import AdminLayout from "./AdminLayout";
import { cn } from "./utils";
import { chartColors } from "./config";

interface Booking {
  id: string;
  bookingDate: string;
  clientName: string;
  carModel: string;
  carType: string;
  plan: string;
  startDate: string;
  endDate: string;
  hasDriver: boolean;
  payment: string;
  paymentStatus: "Paid" | "Pending";
  status: "Returned" | "Ongoing" | "Cancelled";
}

const statsCards = [
  {
    label: "Upcoming Bookings",
    value: "145",
    change: "+2.97%",
    changeType: "positive",
    sparkline: [30, 40, 35, 50, 45, 60, 55],
    bgColor: "bg-blue-50",
  },
  {
    label: "Pending Bookings",
    value: "106",
    change: "+1.72%",
    changeType: "positive",
    sparkline: [20, 25, 30, 28, 35, 40, 38],
    bgColor: "bg-purple-50",
  },
  {
    label: "Canceled Bookings",
    value: "86",
    change: "-4.02%",
    changeType: "negative",
    sparkline: [50, 45, 40, 35, 30, 25, 28],
    sparklineColor: "#E85C4C",
    bgColor: "bg-red-50",
  },
  {
    label: "Completed Bookings",
    value: "298",
    change: "+3.15%",
    changeType: "positive",
    sparkline: [40, 45, 50, 55, 60, 65, 70],
    bgColor: "bg-green-50",
  },
];

const bookings: Booking[] = [
  {
    id: "BK-WZ1001",
    bookingDate: "Aug 1, 2028",
    clientName: "Alice Johnson",
    carModel: "Toyota Corolla",
    carType: "Sedan",
    plan: "2 Days",
    startDate: "Aug 1, 2028",
    endDate: "Aug 2, 2028",
    hasDriver: false,
    payment: "Rs. 5,000",
    paymentStatus: "Paid",
    status: "Returned",
  },
  {
    id: "BK-WZ1002",
    bookingDate: "Aug 1, 2028",
    clientName: "Bob Smith",
    carModel: "Honda Civic",
    carType: "Sedan",
    plan: "7 Days",
    startDate: "Aug 1, 2028",
    endDate: "Aug 8, 2028",
    hasDriver: true,
    payment: "Rs. 35,000",
    paymentStatus: "Pending",
    status: "Ongoing",
  },
  {
    id: "BK-WZ1003",
    bookingDate: "Aug 2, 2028",
    clientName: "Charlie Davis",
    carModel: "Ford Focus",
    carType: "Hatchback",
    plan: "31 Days",
    startDate: "Aug 2, 2028",
    endDate: "Sep 3, 2028",
    hasDriver: false,
    payment: "Rs. 1,00,000",
    paymentStatus: "Paid",
    status: "Ongoing",
  },
  {
    id: "BK-WZ1004",
    bookingDate: "Aug 2, 2028",
    clientName: "Diana White",
    carModel: "Chevrolet Malibu",
    carType: "Sedan",
    plan: "1 Day",
    startDate: "Aug 2, 2028",
    endDate: "Aug 3, 2028",
    hasDriver: true,
    payment: "Rs. 5,000",
    paymentStatus: "Paid",
    status: "Returned",
  },
  {
    id: "BK-WZ1005",
    bookingDate: "Aug 3, 2028",
    clientName: "Edward Green",
    carModel: "Nissan Altima",
    carType: "Sedan",
    plan: "8 Days",
    startDate: "Aug 3, 2028",
    endDate: "Aug 10, 2028",
    hasDriver: false,
    payment: "Rs. 35,000",
    paymentStatus: "Pending",
    status: "Cancelled",
  },
  {
    id: "BK-WZ1006",
    bookingDate: "Aug 3, 2028",
    clientName: "Fiona Brown",
    carModel: "BMW X5",
    carType: "SUV",
    plan: "32 Days",
    startDate: "Aug 3, 2028",
    endDate: "Sep 3, 2028",
    hasDriver: true,
    payment: "Rs. 1,50,000",
    paymentStatus: "Paid",
    status: "Ongoing",
  },
  {
    id: "BK-WZ1007",
    bookingDate: "Aug 4, 2028",
    clientName: "George Clark",
    carModel: "Audi Q7",
    carType: "SUV",
    plan: "2 Days",
    startDate: "Aug 4, 2028",
    endDate: "Aug 5, 2028",
    hasDriver: false,
    payment: "Rs. 7,000",
    paymentStatus: "Paid",
    status: "Returned",
  },
  {
    id: "BK-WZ1008",
    bookingDate: "Aug 4, 2028",
    clientName: "Helen Martinez",
    carModel: "Mazda 3",
    carType: "Sedan",
    plan: "7 Days",
    startDate: "Aug 4, 2028",
    endDate: "Aug 11, 2028",
    hasDriver: true,
    payment: "Rs. 45,000",
    paymentStatus: "Pending",
    status: "Cancelled",
  },
  {
    id: "BK-WZ1009",
    bookingDate: "Aug 5, 2028",
    clientName: "Ivan Rodriguez",
    carModel: "Hyundai Elantra",
    carType: "Sedan",
    plan: "31 Days",
    startDate: "Aug 5, 2028",
    endDate: "Sep 5, 2028",
    hasDriver: false,
    payment: "Rs. 1,20,000",
    paymentStatus: "Paid",
    status: "Ongoing",
  },
];

const bookingsOverviewData = [
  { month: "Jan", done: 400, cancelled: 100, fullMonth: "January 2028" },
  { month: "Feb", done: 450, cancelled: 120, fullMonth: "February 2028" },
  { month: "Mar", done: 500, cancelled: 80, fullMonth: "March 2028" },
  { month: "Apr", done: 480, cancelled: 90, fullMonth: "April 2028" },
  { month: "May", done: 520, cancelled: 100, fullMonth: "May 2028" },
  { month: "Jun", done: 586, cancelled: 110, fullMonth: "June 2028" },
  { month: "Jul", done: 550, cancelled: 95, fullMonth: "July 2028" },
  { month: "Aug", done: 480, cancelled: 85, fullMonth: "August 2028" },
  { month: "Sep", done: 420, cancelled: 75, fullMonth: "September 2028" },
  { month: "Oct", done: 380, cancelled: 70, fullMonth: "October 2028" },
  { month: "Nov", done: 350, cancelled: 65, fullMonth: "November 2028" },
  { month: "Dec", done: 400, cancelled: 80, fullMonth: "December 2028" },
];

type SortField = "id" | "bookingDate" | "clientName" | "plan" | "startDate" | "payment" | "status";
type SortDirection = "asc" | "desc";

// Custom tooltip for bookings overview
const BookingsOverviewTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#2D3748] text-white text-xs px-4 py-3 rounded-lg shadow-lg">
        <p className="text-gray-300 mb-2">{payload[0].payload.fullMonth}</p>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full bg-[#FECACA]" />
          <span className="text-gray-300">Done:</span>
          <span className="font-bold">{payload[0].value}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#2D3748] border border-white" />
          <span className="text-gray-300">Cancelled:</span>
          <span className="font-bold">{payload[1]?.value || 0}</span>
        </div>
      </div>
    );
  }
  return null;
};

export default function Bookings() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<SortField>("bookingDate");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [activeBarIndex, setActiveBarIndex] = useState<number | null>(null);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ChevronDown className="w-3 h-3 opacity-30" />;
    return sortDirection === "asc" ? (
      <ChevronUp className="w-3 h-3" />
    ) : (
      <ChevronDown className="w-3 h-3" />
    );
  };

  const getStatusColor = (status: Booking["status"]) => {
    switch (status) {
      case "Returned":
        return "bg-green-100 text-green-700";
      case "Ongoing":
        return "bg-blue-100 text-blue-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statsCards.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-8 h-8 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                  <CalendarDays className="w-4 h-4 text-gray-600" />
                </div>
                <span className="text-sm text-gray-500">{stat.label}</span>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                  <p
                    className={cn(
                      "text-xs font-medium flex items-center gap-1 mt-1",
                      stat.changeType === "positive"
                        ? "text-green-500"
                        : "text-red-500"
                    )}
                  >
                    {stat.changeType === "positive" ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {stat.change}
                    <span className="text-gray-400 ml-1">from last week</span>
                  </p>
                </div>
                {/* Mini sparkline */}
                <div className="flex items-end gap-0.5 h-8">
                  {stat.sparkline.map((val, i) => (
                    <div
                      key={i}
                      className="w-1.5 rounded-t transition-all duration-300 hover:opacity-80"
                      style={{ 
                        height: `${(val / 70) * 100}%`, 
                        backgroundColor: stat.sparklineColor || "#E85C4C" 
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bookings Overview Chart */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                Bookings Overview
              </h3>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#FECACA]" />
                  <span className="text-sm text-gray-500">Done</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#2D3748]" />
                  <span className="text-sm text-gray-500">Cancelled</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-gray-500">Done Bookings</p>
                <p className="text-2xl font-bold text-[#E85C4C]">586</p>
              </div>
              <button className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                Last 8 Month
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={bookingsOverviewData}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                onMouseMove={(e: any) => {
                  if (e.activeTooltipIndex !== undefined) {
                    setActiveBarIndex(e.activeTooltipIndex);
                  }
                }}
                onMouseLeave={() => setActiveBarIndex(null)}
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
                <Tooltip content={<BookingsOverviewTooltip />} cursor={{ fill: "rgba(232, 92, 76, 0.1)" }} />
                <Bar dataKey="done" stackId="a" radius={[0, 0, 0, 0]} maxBarSize={30}>
                  {bookingsOverviewData.map((entry, index) => (
                    <Cell
                      key={`cell-done-${index}`}
                      fill={index === activeBarIndex ? "#E85C4C" : "#FECACA"}
                      style={{ transition: "all 0.2s ease" }}
                    />
                  ))}
                </Bar>
                <Bar dataKey="cancelled" stackId="a" radius={[4, 4, 0, 0]} maxBarSize={30}>
                  {bookingsOverviewData.map((entry, index) => (
                    <Cell
                      key={`cell-cancelled-${index}`}
                      fill={index === activeBarIndex ? "#1a202c" : "#2D3748"}
                      style={{ transition: "all 0.2s ease" }}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Car Bookings Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="p-6 border-b border-gray-100">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <h3 className="text-lg font-semibold text-gray-800">Car Bookings</h3>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:flex-initial">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search client name, car, etc"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-[#E85C4C]/20 focus:border-[#E85C4C]"
                  />
                </div>
                <button className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
                  <Filter className="w-4 h-4" />
                  Car Type
                  <ChevronDown className="w-4 h-4" />
                </button>
                <button className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
                  <Filter className="w-4 h-4" />
                  Status
                  <ChevronDown className="w-4 h-4" />
                </button>
                <button className="bg-[#E85C4C] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#d54d3e] transition-colors">
                  Add Booking
                </button>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">
                    <button
                      onClick={() => handleSort("id")}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase hover:text-gray-700"
                    >
                      Booking ID
                      <SortIcon field="id" />
                    </button>
                  </th>
                  <th className="px-6 py-3 text-left">
                    <button
                      onClick={() => handleSort("bookingDate")}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase hover:text-gray-700"
                    >
                      Booking Date
                      <SortIcon field="bookingDate" />
                    </button>
                  </th>
                  <th className="px-6 py-3 text-left">
                    <button
                      onClick={() => handleSort("clientName")}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase hover:text-gray-700"
                    >
                      Client Name
                      <SortIcon field="clientName" />
                    </button>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Car Model
                  </th>
                  <th className="px-6 py-3 text-left">
                    <button
                      onClick={() => handleSort("plan")}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase hover:text-gray-700"
                    >
                      Plan
                      <SortIcon field="plan" />
                    </button>
                  </th>
                  <th className="px-6 py-3 text-left">
                    <button
                      onClick={() => handleSort("startDate")}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase hover:text-gray-700"
                    >
                      Date
                      <SortIcon field="startDate" />
                    </button>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Driver
                  </th>
                  <th className="px-6 py-3 text-left">
                    <button
                      onClick={() => handleSort("payment")}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase hover:text-gray-700"
                    >
                      Payment
                      <SortIcon field="payment" />
                    </button>
                  </th>
                  <th className="px-6 py-3 text-left">
                    <button
                      onClick={() => handleSort("status")}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase hover:text-gray-700"
                    >
                      Status
                      <SortIcon field="status" />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {booking.id}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {booking.bookingDate}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">
                      {booking.clientName}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-800">
                          {booking.carModel}
                        </span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                          {booking.carType}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {booking.plan}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      <span>{booking.startDate}</span>
                      <span className="text-gray-400 mx-1">to</span>
                      <span>{booking.endDate}</span>
                    </td>
                    <td className="px-6 py-4">
                      {booking.hasDriver ? (
                        <Check className="w-5 h-5 text-green-500" />
                      ) : (
                        <X className="w-5 h-5 text-red-400" />
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-800">
                          {booking.payment}
                        </span>
                        <span
                          className={cn(
                            "text-xs",
                            booking.paymentStatus === "Paid"
                              ? "text-green-500"
                              : "text-orange-500"
                          )}
                        >
                          {booking.paymentStatus}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={cn(
                          "text-xs font-medium px-3 py-1 rounded-full",
                          getStatusColor(booking.status)
                        )}
                      >
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
