import { useState } from "react";
import {
  Search,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Filter,
  Edit,
  Clock,
  Car,
  Star,
} from "lucide-react";
import AdminLayout from "./AdminLayout";
import { cn } from "./utils";

interface Driver {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: "On Duty" | "Sick Leave" | "Half-Day Leave";
  avatar: string;
}

const drivers: Driver[] = [
  {
    id: "1",
    name: "John Adams",
    email: "john.adams@example.com",
    phone: "111-222-3333",
    status: "On Duty",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
  },
  {
    id: "2",
    name: "Emily Brown",
    email: "emily.brown@example.com",
    phone: "222-333-4444",
    status: "Sick Leave",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    id: "3",
    name: "Michael Clark",
    email: "michael.clark@example.com",
    phone: "333-444-5555",
    status: "On Duty",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
  {
    id: "4",
    name: "Sarah Davis",
    email: "sarah.davis@example.com",
    phone: "444-555-6666",
    status: "Half-Day Leave",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
  },
  {
    id: "5",
    name: "James Evans",
    email: "james.evans@example.com",
    phone: "555-666-7777",
    status: "On Duty",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
  },
  {
    id: "6",
    name: "Laura Fisher",
    email: "laura.fisher@example.com",
    phone: "666-777-8888",
    status: "On Duty",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
  },
  {
    id: "7",
    name: "Robert Gray",
    email: "robert.gray@example.com",
    phone: "777-888-9999",
    status: "Sick Leave",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80",
  },
  {
    id: "8",
    name: "Jessica Harris",
    email: "jessica.harris@example.com",
    phone: "888-999-0000",
    status: "On Duty",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80",
  },
  {
    id: "9",
    name: "Daniel Jackson",
    email: "daniel.jackson@example.com",
    phone: "999-000-111",
    status: "On Duty",
    avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&q=80",
  },
  {
    id: "10",
    name: "Olivia King",
    email: "olivia.king@example.com",
    phone: "000-111-2222",
    status: "On Duty",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80",
  },
  {
    id: "11",
    name: "David Lee",
    email: "david.lee@example.com",
    phone: "111-222-3334",
    status: "Half-Day Leave",
    avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&q=80",
  },
];

const scheduleData = [
  { day: "Tue, 1 Aug", client: "Alice Johnson", time: "10:00 AM", car: "Toyota Corolla" },
  { day: "Thu, 3 Aug", client: "Bob Smith", time: "11:00 AM", car: "Honda Civic" },
  { day: "Mon, 7 Aug", client: "Charlie Davis", time: "2:00 PM", car: "Ford Focus" },
  { day: "Thu, 10 Aug", client: "Diana White", time: "1:00 PM", car: "Chevrolet Malibu" },
];

const calendarDays = [
  [30, 1, 2, 3, 4, 5, 6],
  [7, 8, 9, 10, 11, 12, 13],
  [14, 15, 16, 17, 18, 19, 20],
  [21, 22, 23, 24, 25, 26, 27],
  [28, 29, 30, 31, 1, 2, 3],
];

const highlightedDays = [7, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 28, 29];
const selectedDays = [1, 3, 7, 10];

type SortField = "name" | "email" | "phone" | "status";
type SortDirection = "asc" | "desc";

export default function Drivers() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(drivers[8]);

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

  const getStatusColor = (status: Driver["status"]) => {
    switch (status) {
      case "On Duty":
        return "bg-green-100 text-green-700";
      case "Sick Leave":
        return "bg-red-100 text-red-700";
      case "Half-Day Leave":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const filteredDrivers = drivers.filter((driver) =>
    driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    driver.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="flex gap-6">
        {/* Main Content */}
        <div className="flex-1 space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search for driver"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm w-full focus:outline-none focus:ring-2 focus:ring-[#E85C4C]/20 focus:border-[#E85C4C]"
              />
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 text-sm text-gray-600 bg-white px-3 py-2 rounded-lg border border-gray-200">
                <Filter className="w-4 h-4" />
                Status
                <ChevronDown className="w-4 h-4" />
              </button>
              <button className="bg-[#E85C4C] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#d54d3e] transition-colors">
                Add Driver
              </button>
            </div>
          </div>

          {/* Drivers Table */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left">
                      <button
                        onClick={() => handleSort("name")}
                        className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase"
                      >
                        Name
                        <SortIcon field="name" />
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left">
                      <button
                        onClick={() => handleSort("email")}
                        className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase"
                      >
                        Email
                        <SortIcon field="email" />
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left">
                      <button
                        onClick={() => handleSort("phone")}
                        className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase"
                      >
                        Phone No.
                        <SortIcon field="phone" />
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
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredDrivers.map((driver) => (
                    <tr
                      key={driver.id}
                      onClick={() => setSelectedDriver(driver)}
                      className={cn(
                        "hover:bg-gray-50 cursor-pointer transition-colors",
                        selectedDriver?.id === driver.id && "bg-blue-50"
                      )}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={driver.avatar}
                            alt={driver.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <span className="text-sm font-medium text-gray-800">
                            {driver.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {driver.email}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {driver.phone}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={cn(
                            "text-xs font-medium px-3 py-1 rounded-full",
                            getStatusColor(driver.status)
                          )}
                        >
                          {driver.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Results per page</span>
                <select className="text-sm border border-gray-200 rounded px-2 py-1">
                  <option>8</option>
                  <option>10</option>
                  <option>20</option>
                </select>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-2 hover:bg-gray-100 rounded text-gray-400">
                  Prev
                </button>
                <button className="w-8 h-8 bg-[#E85C4C] text-white rounded text-sm font-medium">
                  1
                </button>
                <button className="w-8 h-8 hover:bg-gray-100 rounded text-sm text-gray-600">
                  2
                </button>
                <button className="w-8 h-8 hover:bg-gray-100 rounded text-sm text-gray-600">
                  3
                </button>
                <button className="w-8 h-8 hover:bg-gray-100 rounded text-sm text-gray-600">
                  4
                </button>
                <button className="w-8 h-8 hover:bg-gray-100 rounded text-sm text-gray-600">
                  5
                </button>
                <button className="p-2 hover:bg-gray-100 rounded text-gray-600">
                  Next &gt;
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Driver Detail Sidebar */}
        {selectedDriver && (
          <div className="w-80 space-y-6 hidden xl:block">
            {/* Driver Info Card */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedDriver.avatar}
                    alt={selectedDriver.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {selectedDriver.name}
                    </h3>
                    <span
                      className={cn(
                        "text-xs font-medium px-2 py-0.5 rounded-full",
                        getStatusColor(selectedDriver.status)
                      )}
                    >
                      {selectedDriver.status}
                    </span>
                  </div>
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <Edit className="w-4 h-4 text-gray-500" />
                </button>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <span className="text-gray-400">✉</span>
                  {selectedDriver.email}
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <span className="text-gray-400">📞</span>
                  {selectedDriver.phone}
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <span className="text-gray-400">📍</span>
                  123 Elm Street
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-100">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-center gap-1 text-gray-500 mb-1">
                    <Clock className="w-4 h-4" />
                    <span className="text-xs">Work Hours</span>
                  </div>
                  <p className="text-xl font-bold text-gray-800">248 hours</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-center gap-1 text-gray-500 mb-1">
                    <Star className="w-4 h-4" />
                    <span className="text-xs">Work Performance</span>
                  </div>
                  <p className="text-xl font-bold text-gray-800">4.5</p>
                  <span className="text-xs text-green-500 bg-green-100 px-2 py-0.5 rounded">
                    Excellent
                  </span>
                </div>
              </div>
            </div>

            {/* Calendar */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">August 2028</h3>
                <div className="flex items-center gap-1">
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <ChevronLeft className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <ChevronRight className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-xs">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div key={day} className="py-2 text-gray-400 font-medium">
                    {day}
                  </div>
                ))}
                {calendarDays.flat().map((day, index) => {
                  const isCurrentMonth = index >= 1 && index <= 31;
                  const isHighlighted = highlightedDays.includes(day) && isCurrentMonth;
                  const isSelected = selectedDays.includes(day) && isCurrentMonth;
                  return (
                    <button
                      key={index}
                      className={cn(
                        "py-2 rounded-lg text-sm transition-colors",
                        !isCurrentMonth && "text-gray-300",
                        isCurrentMonth && !isHighlighted && !isSelected && "text-gray-700 hover:bg-gray-100",
                        isHighlighted && !isSelected && "bg-red-50 text-red-600",
                        isSelected && "bg-[#E85C4C] text-white"
                      )}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Schedule */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Schedule</h3>
                <button className="text-gray-400 hover:text-gray-600">•••</button>
              </div>

              <div className="space-y-4">
                {scheduleData.map((item, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="text-xs text-gray-400 w-16 pt-1">
                      {item.day}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">
                        {item.client}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                        <Clock className="w-3 h-3" />
                        {item.time}
                        <Car className="w-3 h-3 ml-2" />
                        {item.car}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
