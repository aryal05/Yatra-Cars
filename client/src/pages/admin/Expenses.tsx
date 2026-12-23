import { useState } from "react";
import {
  Search,
  ChevronDown,
  ChevronUp,
  Filter,
  Calendar,
  Download,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import AdminLayout from "./AdminLayout";
import { cn, formatCurrency, formatCurrencyShort } from "./utils";
import { chartColors } from "./config";

interface Expense {
  id: string;
  name: string;
  category: string;
  categoryColor: string;
  quantity: number;
  amount: number;
  date: string;
  status: "Completed" | "Pending";
}

const statsCards = [
  {
    label: "Balance",
    value: "Rs. 15.58L",
    change: "+4.82%",
    changeType: "positive",
    bgColor: "bg-blue-50",
  },
  {
    label: "Income",
    value: "Rs. 25.70L",
    change: "+2.73%",
    changeType: "positive",
    bgColor: "bg-green-50",
  },
  {
    label: "Expenses",
    value: "Rs. 14.57L",
    change: "-5.70%",
    changeType: "negative",
    bgColor: "bg-red-50",
  },
];

const expenseBreakdown = [
  { name: "Vehicle Maintenance", percentage: 30, amount: 300000, color: "#E85C4C" },
  { name: "Staff Salaries", percentage: 25, amount: 250000, color: "#3B82F6" },
  { name: "Fuel", percentage: 20, amount: 200000, color: "#F59E0B" },
  { name: "Insurance", percentage: 15, amount: 150000, color: "#10B981" },
  { name: "Office Supplies", percentage: 5, amount: 50000, color: "#8B5CF6" },
  { name: "Marketing", percentage: 5, amount: 50000, color: "#EC4899" },
];

// Format amount in lakhs for display
const formatAmount = (amount: number) => {
  if (amount >= 100000) {
    return `Rs. ${(amount / 100000).toFixed(1)}L`;
  }
  return `Rs. ${(amount / 1000).toFixed(0)}K`;
};

const expenses: Expense[] = [
  {
    id: "1",
    name: "Oil Change",
    category: "Vehicle Maintenance",
    categoryColor: "bg-gray-800",
    quantity: 1,
    amount: 10000,
    date: "2024-08-01",
    status: "Completed",
  },
  {
    id: "2",
    name: "Fuel Purchase",
    category: "Fuel",
    categoryColor: "bg-yellow-500",
    quantity: 50,
    amount: 200000,
    date: "2024-08-03",
    status: "Pending",
  },
  {
    id: "3",
    name: "Insurance Payment",
    category: "Insurance",
    categoryColor: "bg-red-500",
    quantity: 1,
    amount: 150000,
    date: "2024-08-05",
    status: "Completed",
  },
  {
    id: "4",
    name: "Office Supplies Purchase",
    category: "Office Supplies",
    categoryColor: "bg-red-400",
    quantity: 20,
    amount: 20000,
    date: "2024-08-06",
    status: "Completed",
  },
  {
    id: "5",
    name: "Marketing Campaign",
    category: "Marketing",
    categoryColor: "bg-green-500",
    quantity: 1,
    amount: 50000,
    date: "2024-08-07",
    status: "Completed",
  },
];

const cashflowData = [
  { month: "Jan", income: 1200000, expense: 800000, fullMonth: "January 2028" },
  { month: "Feb", income: 1400000, expense: 900000, fullMonth: "February 2028" },
  { month: "Mar", income: 1300000, expense: 1000000, fullMonth: "March 2028" },
  { month: "Apr", income: 1500000, expense: 1100000, fullMonth: "April 2028" },
  { month: "May", income: 1845000, expense: 1420000, fullMonth: "May 2028" },
  { month: "Jun", income: 1600000, expense: 1200000, fullMonth: "June 2028" },
  { month: "Jul", income: 1500000, expense: 1100000, fullMonth: "July 2028" },
  { month: "Aug", income: 1400000, expense: 1000000, fullMonth: "August 2028" },
  { month: "Sep", income: 1300000, expense: 950000, fullMonth: "September 2028" },
  { month: "Oct", income: 1250000, expense: 900000, fullMonth: "October 2028" },
  { month: "Nov", income: 1200000, expense: 850000, fullMonth: "November 2028" },
  { month: "Dec", income: 1300000, expense: 900000, fullMonth: "December 2028" },
];

type SortField = "name" | "category" | "quantity" | "amount" | "date" | "status";
type SortDirection = "asc" | "desc";

// Custom tooltip for cashflow chart
const CashflowTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white shadow-lg text-xs px-4 py-3 rounded-lg border border-gray-100">
        <p className="text-gray-400 mb-2 font-medium">{payload[0].payload.fullMonth}</p>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full bg-[#2D3748]" />
          <span className="text-gray-600">Income</span>
          <span className="font-bold text-gray-800">Rs. {payload[0].value.toLocaleString('en-IN')}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#E85C4C]" />
          <span className="text-gray-600">Expense</span>
          <span className="font-bold text-gray-800">Rs. {payload[1].value.toLocaleString('en-IN')}</span>
        </div>
      </div>
    );
  }
  return null;
};

// Custom tooltip for pie chart
const PieTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const amount = payload[0].payload.amount;
    const formatted = amount >= 100000 
      ? `Rs. ${(amount / 100000).toFixed(1)}L` 
      : `Rs. ${(amount / 1000).toFixed(0)}K`;
    return (
      <div className="bg-[#2D3748] text-white text-xs px-3 py-2 rounded-lg shadow-lg">
        <p className="font-medium">{payload[0].name}</p>
        <p className="font-bold text-lg">{formatted}</p>
        <p className="text-gray-300">{payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

export default function Expenses() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [selectedExpenses, setSelectedExpenses] = useState<string[]>([]);
  const [activePieIndex, setActivePieIndex] = useState<number | null>(null);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const toggleSelectExpense = (id: string) => {
    if (selectedExpenses.includes(id)) {
      setSelectedExpenses(selectedExpenses.filter((e) => e !== id));
    } else {
      setSelectedExpenses([...selectedExpenses, id]);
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

  const getStatusColor = (status: Expense["status"]) => {
    switch (status) {
      case "Completed":
        return "text-green-600";
      case "Pending":
        return "text-orange-500";
      default:
        return "text-gray-600";
    }
  };

  return (
    <AdminLayout>
      <div className="flex gap-4 xl:gap-6 w-full max-w-full">
        {/* Main Content */}
        <div className="flex-1 space-y-6 min-w-0">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {statsCards.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                    <span className="text-lg">💰</span>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600 transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <div className="flex items-end justify-between mt-2">
                  <p className="text-xl font-bold text-gray-800">{stat.value}</p>
                  <span
                    className={cn(
                      "text-xs font-medium flex items-center gap-1",
                      stat.changeType === "positive" ? "text-green-500" : "text-red-500"
                    )}
                  >
                    {stat.changeType === "positive" ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {stat.change}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-1">from last week</p>
              </div>
            ))}
          </div>

          {/* Cashflow Chart */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Cashflow</h3>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#2D3748]" />
                    <span className="text-sm text-gray-500">Income</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#E85C4C]" />
                    <span className="text-sm text-gray-500">Expense</span>
                  </div>
                </div>
              </div>
              <button className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                This Year
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={cashflowData}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2D3748" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#2D3748" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#E85C4C" stopOpacity={0.2} />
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
                  <Tooltip content={<CashflowTooltip />} cursor={{ stroke: "#E85C4C", strokeWidth: 1, strokeDasharray: "5 5" }} />
                  <Area
                    type="monotone"
                    dataKey="income"
                    stroke="#2D3748"
                    strokeWidth={2}
                    fill="url(#incomeGradient)"
                    activeDot={{ r: 6, fill: "#2D3748", stroke: "white", strokeWidth: 2 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="expense"
                    stroke="#E85C4C"
                    strokeWidth={2}
                    fill="url(#expenseGradient)"
                    activeDot={{ r: 6, fill: "#E85C4C", stroke: "white", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="p-6 border-b border-gray-100">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  Recent Transactions
                </h3>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search invoice, client name, etc"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-[#E85C4C]/20 focus:border-[#E85C4C]"
                    />
                  </div>
                  <button className="flex items-center gap-2 text-sm text-gray-600 bg-white px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                    <Filter className="w-4 h-4" />
                    Status
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <button className="flex items-center gap-2 text-sm text-gray-600 bg-white px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                    <Calendar className="w-4 h-4" />
                    1 - 20 August 2028
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <button className="flex items-center gap-2 bg-[#E85C4C] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#d54d3e] transition-colors">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-gray-300 text-[#E85C4C] focus:ring-[#E85C4C]"
                      />
                    </th>
                    <th className="px-6 py-4 text-left">
                      <button
                        onClick={() => handleSort("name")}
                        className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase hover:text-gray-700"
                      >
                        Expenses
                        <SortIcon field="name" />
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left">
                      <button
                        onClick={() => handleSort("category")}
                        className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase hover:text-gray-700"
                      >
                        Category
                        <SortIcon field="category" />
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left">
                      <button
                        onClick={() => handleSort("quantity")}
                        className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase hover:text-gray-700"
                      >
                        Quantity
                        <SortIcon field="quantity" />
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left">
                      <button
                        onClick={() => handleSort("amount")}
                        className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase hover:text-gray-700"
                      >
                        Amount
                        <SortIcon field="amount" />
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left">
                      <button
                        onClick={() => handleSort("date")}
                        className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase hover:text-gray-700"
                      >
                        Date
                        <SortIcon field="date" />
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left">
                      <button
                        onClick={() => handleSort("status")}
                        className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase hover:text-gray-700"
                      >
                        Status
                        <SortIcon field="status" />
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {expenses.map((expense) => (
                    <tr key={expense.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <input
                          type="checkbox"
                          checked={selectedExpenses.includes(expense.id)}
                          onChange={() => toggleSelectExpense(expense.id)}
                          className="w-4 h-4 rounded border-gray-300 text-[#E85C4C] focus:ring-[#E85C4C]"
                        />
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-800">
                        {expense.name}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded ${expense.categoryColor}`} />
                          <span className="text-sm text-gray-600">{expense.category}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {expense.quantity}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-800">
                        Rs. {expense.amount.toLocaleString('en-IN')}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {expense.date}
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn("text-sm font-medium", getStatusColor(expense.status))}>
                          {expense.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                            Edit
                          </button>
                          <button className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-64 space-y-6 hidden xl:block flex-shrink-0">
          {/* Expense Breakdown */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-gray-800">
                Expense Breakdown
              </h3>
              <button className="text-gray-400 hover:text-gray-600 transition-colors">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between mb-2">
              <button className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded-lg hover:bg-gray-100 transition-colors">
                This Week
                <ChevronDown className="w-3 h-3" />
              </button>
            </div>

            {/* Interactive Donut Chart */}
            <div className="h-36 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={activePieIndex !== null ? 58 : 54}
                    paddingAngle={2}
                    dataKey="percentage"
                    onMouseEnter={(_, index) => setActivePieIndex(index)}
                    onMouseLeave={() => setActivePieIndex(null)}
                  >
                    {expenseBreakdown.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color}
                        style={{ 
                          cursor: "pointer", 
                          transition: "all 0.2s ease",
                          transform: activePieIndex === index ? "scale(1.05)" : "scale(1)",
                          transformOrigin: "center"
                        }}
                        stroke={activePieIndex === index ? "white" : "none"}
                        strokeWidth={activePieIndex === index ? 2 : 0}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<PieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <p className="text-[9px] text-gray-500">Total Expenses</p>
                <p className="text-sm font-bold text-gray-800">Rs. 10L</p>
              </div>
            </div>

            {/* Legend */}
            <div className="space-y-1.5 mt-2">
              {expenseBreakdown.map((item, index) => (
                <div 
                  key={item.name} 
                  className={cn(
                    "flex items-center justify-between py-1 px-1.5 rounded cursor-pointer transition-all",
                    activePieIndex === index ? "bg-gray-100" : "hover:bg-gray-50"
                  )}
                  onMouseEnter={() => setActivePieIndex(index)}
                  onMouseLeave={() => setActivePieIndex(null)}
                >
                  <div className="flex items-center gap-1.5 min-w-0 flex-1">
                    <div
                      className="w-2 h-2 rounded flex-shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-[11px] text-gray-600 truncate">{item.name}</span>
                  </div>
                  <span className="text-[11px] font-medium text-gray-800 flex-shrink-0 ml-1">
                    {formatAmount(item.amount)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
