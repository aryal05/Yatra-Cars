import { Link } from "wouter";
import {
  ArrowLeft,
  ChevronDown,
  Edit,
  Trash2,
  Settings2,
  Fuel,
  Users,
  Gauge,
  Zap,
  Check,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import AdminLayout from "./AdminLayout";

const carImages = [
  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80",
  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=200&q=80",
  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=200&q=80",
  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=200&q=80",
];

const carFeatures = [
  "Air Conditioning",
  "AM/FM Radio with CD Player",
  "Bluetooth Connectivity",
  "USB Charging Ports",
  "Backup Camera",
  "Spacious Trunk",
  "Cruise Control",
  "Advanced Safety Features (e.g., Lane Departure Warning, Automatic Emergency Braking)",
  "Keyless Entry",
  "Power Windows and Locks",
];

const reminders = [
  {
    title: "Scheduled Maintenance for Toyota Corolla",
    date: "2028-06-10",
    time: "11:00 AM",
  },
  {
    title: "Unit Return for Honda Civic",
    date: "2028-06-12",
    time: "02:00 PM",
  },
  {
    title: "Tire Replacement for BMW X5",
    date: "2028-06-15",
    time: "09:00 AM",
  },
  {
    title: "Oil Change for Audi Q7",
    date: "2028-06-15",
    time: "3:30 AM",
  },
];

const activityData = [
  { month: "Jan", km: 45, fullMonth: "January 2028" },
  { month: "Feb", km: 55, fullMonth: "February 2028" },
  { month: "Mar", km: 65, fullMonth: "March 2028" },
  { month: "Apr", km: 50, fullMonth: "April 2028" },
  { month: "May", km: 40, fullMonth: "May 2028" },
  { month: "Jun", km: 35, fullMonth: "June 2028" },
  { month: "Jul", km: 30, fullMonth: "July 2028" },
  { month: "Aug", km: 45, fullMonth: "August 2028" },
];

// Custom tooltip for activity chart
const ActivityTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white shadow-lg text-xs px-4 py-3 rounded-lg border border-gray-100">
        <p className="text-gray-400 mb-1">Traveled on {payload[0].payload.fullMonth}</p>
        <p className="font-bold text-xl text-gray-800">{payload[0].value} Km</p>
      </div>
    );
  }
  return null;
};

export default function UnitDetail() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm">
          <Link href="/admin/units" className="text-gray-500 hover:text-gray-700 transition-colors">
            Units
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-800">Unit Details</span>
        </div>

        {/* Back button and title */}
        <div className="flex items-center gap-3">
          <Link
            href="/admin/units"
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </Link>
          <h1 className="text-xl font-semibold text-gray-800">Unit Details</h1>
        </div>

        <div className="flex gap-6">
          {/* Main Content */}
          <div className="flex-1 space-y-6">
            {/* Car Images */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
              <div className="flex gap-6">
                {/* Main Image */}
                <div className="flex-1">
                  <img
                    src={carImages[0]}
                    alt="Audi A6"
                    className="w-full h-80 object-contain rounded-lg bg-gray-50"
                  />
                </div>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-4 mt-4">
                {carImages.slice(1).map((img, index) => (
                  <button
                    key={index}
                    className="w-24 h-20 rounded-lg overflow-hidden border-2 border-transparent hover:border-[#E85C4C] transition-colors"
                  >
                    <img
                      src={img}
                      alt={`View ${index + 2}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Car Info */}
              <div className="mt-6 flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500">Sedan</p>
                  <h2 className="text-2xl font-bold text-gray-800 mt-1">
                    Audi A6
                  </h2>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded">
                      Available
                    </span>
                    <span className="text-sm text-gray-500">12 Unit</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm transition-colors">
                    <Edit className="w-4 h-4" />
                    Edit
                  </button>
                  <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <Trash2 className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div>
                  <p className="text-3xl font-bold text-gray-800">Rs. 5,000</p>
                  <p className="text-sm text-gray-500">/Days</p>
                </div>
              </div>

              {/* About */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  About
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Audi A6 is a luxurious and sophisticated sedan, ideal for both
                  daily commutes and extended journeys. Renowned for its powerful
                  performance and advanced technology features, the A6 provides a
                  refined driving experience with exceptional comfort.
                </p>
              </div>

              {/* Specifications */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Specifications
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Settings2 className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Transmission</p>
                      <p className="text-sm font-medium text-gray-800">
                        Automatic
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Users className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Capacity</p>
                      <p className="text-sm font-medium text-gray-800">
                        5 seats
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Gauge className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Range</p>
                      <p className="text-sm font-medium text-gray-800">
                        400 miles on a full tank
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Fuel className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Fuel</p>
                      <p className="text-sm font-medium text-gray-800">
                        Gasoline
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Gauge className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Top Speed</p>
                      <p className="text-sm font-medium text-gray-800">
                        120 mph
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Zap className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Acceleration</p>
                      <p className="text-sm font-medium text-gray-800">
                        8.0 seconds (0-60 mph)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-96 space-y-6 hidden xl:block">
            {/* Activity Chart */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Activity</h3>
                <button className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                  Last 8 Months
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
              <div className="mb-4">
                <p className="text-sm text-gray-500">Total Traveled this Year</p>
                <p className="text-3xl font-bold text-gray-800">489 Km</p>
              </div>
              {/* Interactive Activity Line Chart */}
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={activityData}
                    margin={{ top: 5, right: 5, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#E85C4C" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#E85C4C" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9CA3AF", fontSize: 10 }}
                    />
                    <YAxis hide />
                    <Tooltip content={<ActivityTooltip />} cursor={{ stroke: "#E85C4C", strokeWidth: 1, strokeDasharray: "5 5" }} />
                    <Area
                      type="monotone"
                      dataKey="km"
                      stroke="#E85C4C"
                      strokeWidth={2}
                      fill="url(#activityGradient)"
                      activeDot={{ r: 6, fill: "#E85C4C", stroke: "white", strokeWidth: 2 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Car Features */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Car Features
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {carFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2 hover:bg-gray-50 p-2 rounded-lg transition-colors -mx-2">
                    <Check className="w-4 h-4 text-[#E85C4C] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reminders */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Reminders</h3>
                <button className="text-sm text-[#E85C4C] hover:underline">
                  View All
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {reminders.map((reminder, index) => (
                  <div
                    key={index}
                    className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm">
                      <span className="text-[#E85C4C] text-xs">!</span>
                    </div>
                    <p className="text-xs text-gray-700 font-medium line-clamp-2">
                      {reminder.title}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">{reminder.date}</p>
                    <p className="text-xs text-gray-400">{reminder.time}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
