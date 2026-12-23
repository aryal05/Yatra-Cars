import { useState } from "react";
import {
  Search,
  ChevronDown,
  ChevronUp,
  Filter,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import AdminLayout from "./AdminLayout";
import { cn, formatCurrency } from "./utils";

interface Invoice {
  id: string;
  clientName: string;
  carModel: string;
  ratePerDay: number;
  rentalPeriod: string;
  amount: number;
  dueDate: string;
  status: "Completed" | "Awaiting" | "Overdue";
}

const statsCards = [
  {
    label: "Completed Payment",
    value: "Rs. 22,45,000",
    count: "350 Invoices",
    change: "+3.77%",
    changeType: "positive",
    icon: DollarSign,
    bgColor: "bg-[#2D3748]",
  },
  {
    label: "Awaiting Payment",
    value: "Rs. 15,30,000",
    count: "28 Invoices",
    change: "-1.08%",
    changeType: "negative",
    icon: DollarSign,
    bgColor: "bg-[#2D3748]",
  },
  {
    label: "Overdue",
    value: "Rs. 12,73,000",
    count: "180 Invoices",
    change: "+3.48%",
    changeType: "positive",
    icon: DollarSign,
    bgColor: "bg-[#2D3748]",
  },
];

const invoices: Invoice[] = [
  {
    id: "INV-WZ1001",
    clientName: "Alice Johnson",
    carModel: "Toyota Corolla",
    ratePerDay: 5000,
    rentalPeriod: "3 Days",
    amount: 15000,
    dueDate: "2024-08-05",
    status: "Completed",
  },
  {
    id: "INV-WZ1002",
    clientName: "Bob Smith",
    carModel: "Honda Civic",
    ratePerDay: 4500,
    rentalPeriod: "5 Days",
    amount: 22500,
    dueDate: "2024-08-06",
    status: "Awaiting",
  },
  {
    id: "INV-WZ1003",
    clientName: "Charlie Davis",
    carModel: "Ford Focus",
    ratePerDay: 5500,
    rentalPeriod: "2 Days",
    amount: 11000,
    dueDate: "2024-08-07",
    status: "Overdue",
  },
  {
    id: "INV-WZ1004",
    clientName: "Diana White",
    carModel: "Chevrolet Malibu",
    ratePerDay: 6000,
    rentalPeriod: "1 Day",
    amount: 6000,
    dueDate: "2024-08-08",
    status: "Completed",
  },
  {
    id: "INV-WZ1005",
    clientName: "Edward Green",
    carModel: "Nissan Altima",
    ratePerDay: 5000,
    rentalPeriod: "4 Days",
    amount: 20000,
    dueDate: "2024-08-09",
    status: "Awaiting",
  },
  {
    id: "INV-WZ1006",
    clientName: "Fiona Brown",
    carModel: "BMW X5",
    ratePerDay: 12000,
    rentalPeriod: "3 Days",
    amount: 36000,
    dueDate: "2024-08-10",
    status: "Overdue",
  },
];

type SortField = "id" | "clientName" | "ratePerDay" | "amount" | "dueDate" | "status";
type SortDirection = "asc" | "desc";

export default function Payments() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<SortField>("dueDate");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [selectedInvoices, setSelectedInvoices] = useState<string[]>([]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const toggleSelectInvoice = (id: string) => {
    if (selectedInvoices.includes(id)) {
      setSelectedInvoices(selectedInvoices.filter((i) => i !== id));
    } else {
      setSelectedInvoices([...selectedInvoices, id]);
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

  const getStatusColor = (status: Invoice["status"]) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700";
      case "Awaiting":
        return "bg-yellow-100 text-yellow-700";
      case "Overdue":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {statsCards.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-xs text-gray-400">{stat.count}</p>
                </div>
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
                  <span className="text-gray-400 ml-1">from last week</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Invoice Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="p-6 border-b border-gray-100">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search invoice, client name, etc"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm w-full focus:outline-none focus:ring-2 focus:ring-[#E85C4C]/20 focus:border-[#E85C4C]"
                  />
                </div>
                <button className="flex items-center gap-2 text-sm text-gray-600 bg-white px-3 py-2 rounded-lg border border-gray-200">
                  <Calendar className="w-4 h-4" />
                  1 Aug - 20 Aug 2028
                  <ChevronDown className="w-4 h-4" />
                </button>
                <button className="flex items-center gap-2 text-sm text-gray-600 bg-white px-3 py-2 rounded-lg border border-gray-200">
                  <Filter className="w-4 h-4" />
                  Status
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
              <button className="bg-[#E85C4C] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#d54d3e] transition-colors">
                Create Invoice
              </button>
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
                      onClick={() => handleSort("id")}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase"
                    >
                      Invoice ID
                      <SortIcon field="id" />
                    </button>
                  </th>
                  <th className="px-6 py-4 text-left">
                    <button
                      onClick={() => handleSort("clientName")}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase"
                    >
                      Client Name
                      <SortIcon field="clientName" />
                    </button>
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">
                    Car Model
                  </th>
                  <th className="px-6 py-4 text-left">
                    <button
                      onClick={() => handleSort("ratePerDay")}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase"
                    >
                      Rate per Day
                      <SortIcon field="ratePerDay" />
                    </button>
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">
                    Rental Period
                  </th>
                  <th className="px-6 py-4 text-left">
                    <button
                      onClick={() => handleSort("amount")}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase"
                    >
                      Amount
                      <SortIcon field="amount" />
                    </button>
                  </th>
                  <th className="px-6 py-4 text-left">
                    <button
                      onClick={() => handleSort("dueDate")}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase"
                    >
                      Due Date
                      <SortIcon field="dueDate" />
                    </button>
                  </th>
                  <th className="px-6 py-4 text-left">
                    <button
                      onClick={() => handleSort("status")}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase"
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
                {invoices.map((invoice) => (
                  <tr key={invoice.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedInvoices.includes(invoice.id)}
                        onChange={() => toggleSelectInvoice(invoice.id)}
                        className="w-4 h-4 rounded border-gray-300 text-[#E85C4C] focus:ring-[#E85C4C]"
                      />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {invoice.id}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">
                      {invoice.clientName}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {invoice.carModel}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      Rs. {invoice.ratePerDay.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {invoice.rentalPeriod}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">
                      Rs. {invoice.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {invoice.dueDate}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={cn(
                          "text-xs font-medium px-3 py-1 rounded-full",
                          getStatusColor(invoice.status)
                        )}
                      >
                        {invoice.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {invoice.status === "Completed" ? (
                          <>
                            <button className="text-sm text-gray-500 hover:text-gray-700">
                              View
                            </button>
                            <button className="text-sm text-gray-500 hover:text-gray-700">
                              Delete
                            </button>
                          </>
                        ) : (
                          <>
                            <button className="text-sm text-gray-500 hover:text-gray-700">
                              Edit
                            </button>
                            <button className="text-sm text-gray-500 hover:text-gray-700">
                              Delete
                            </button>
                          </>
                        )}
                      </div>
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
