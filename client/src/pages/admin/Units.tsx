import { useState } from "react";
import { Link } from "wouter";
import {
  Search,
  ChevronDown,
  Filter,
  Grid3X3,
  List,
  Plus,
  MoreHorizontal,
  Users,
  Fuel,
  Settings2,
} from "lucide-react";
import AdminLayout from "./AdminLayout";
import { cn, formatCurrency } from "./utils";

interface Car {
  id: string;
  name: string;
  type: string;
  pricePerDay: number;
  image: string;
  status: "Available" | "Unavailable" | "Maintenance";
  availableUnits: number;
  transmission: string;
  seats: number;
  fuelType: string;
}

const cars: Car[] = [
  {
    id: "1",
    name: "Aston Martin",
    type: "Convertible",
    pricePerDay: 12000,
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&q=80",
    status: "Unavailable",
    availableUnits: 0,
    transmission: "Automatic",
    seats: 2,
    fuelType: "Petrol",
  },
  {
    id: "2",
    name: "Hyundai Sonata",
    type: "Sedan",
    pricePerDay: 4500,
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&q=80",
    status: "Available",
    availableUnits: 8,
    transmission: "Manual",
    seats: 5,
    fuelType: "Petrol",
  },
  {
    id: "3",
    name: "Nissan Ariya",
    type: "Hatchback",
    pricePerDay: 5500,
    image: "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=400&q=80",
    status: "Maintenance",
    availableUnits: 3,
    transmission: "Automatic",
    seats: 5,
    fuelType: "Hybrid",
  },
  {
    id: "4",
    name: "Range Rover Velar",
    type: "SUV",
    pricePerDay: 14000,
    image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=400&q=80",
    status: "Available",
    availableUnits: 5,
    transmission: "Automatic",
    seats: 7,
    fuelType: "Diesel",
  },
  {
    id: "5",
    name: "BMW LX3",
    type: "SUV",
    pricePerDay: 12000,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&q=80",
    status: "Available",
    availableUnits: 4,
    transmission: "Automatic",
    seats: 5,
    fuelType: "Hybrid",
  },
  {
    id: "6",
    name: "Audi Q7",
    type: "SUV",
    pricePerDay: 13000,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&q=80",
    status: "Available",
    availableUnits: 3,
    transmission: "Automatic",
    seats: 7,
    fuelType: "Diesel",
  },
];

export default function Units() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");

  const getStatusColor = (status: Car["status"]) => {
    switch (status) {
      case "Available":
        return "bg-green-500";
      case "Unavailable":
        return "bg-gray-400";
      case "Maintenance":
        return "bg-yellow-500";
      default:
        return "bg-gray-400";
    }
  };

  const getStatusBadgeColor = (status: Car["status"]) => {
    switch (status) {
      case "Available":
        return "bg-green-100 text-green-700";
      case "Unavailable":
        return "bg-gray-100 text-gray-700";
      case "Maintenance":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search client name, car, etc"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm w-full focus:outline-none focus:ring-2 focus:ring-[#E85C4C]/20 focus:border-[#E85C4C]"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 text-sm text-gray-600 bg-white px-3 py-2 rounded-lg border border-gray-200">
              <Filter className="w-4 h-4" />
              Car Type
              <ChevronDown className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 text-sm text-gray-600 bg-white px-3 py-2 rounded-lg border border-gray-200">
              <Filter className="w-4 h-4" />
              Status
              <ChevronDown className="w-4 h-4" />
            </button>
            <div className="flex items-center bg-white border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode("list")}
                className={cn(
                  "p-2 transition-colors",
                  viewMode === "list" ? "bg-gray-100" : "hover:bg-gray-50"
                )}
              >
                <List className="w-4 h-4 text-gray-600" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "p-2 transition-colors",
                  viewMode === "grid" ? "bg-gray-100" : "hover:bg-gray-50"
                )}
              >
                <Grid3X3 className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <button className="flex items-center gap-2 bg-[#E85C4C] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#d54d3e] transition-colors">
              <Plus className="w-4 h-4" />
              Add Unit
            </button>
          </div>
        </div>

        {/* Car Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => (
            <Link
              key={car.id}
              href={`/admin/units/${car.id}`}
              className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {car.name}
                    </h3>
                    <p className="text-sm text-gray-500">{car.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-gray-800">
                      Rs. {car.pricePerDay.toLocaleString('en-IN')}
                    </p>
                    <p className="text-xs text-gray-500">/days</p>
                  </div>
                </div>

                <div className="relative h-40 my-4">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <span
                    className={cn(
                      "text-xs font-medium px-2 py-1 rounded",
                      getStatusBadgeColor(car.status)
                    )}
                  >
                    {car.status}
                  </span>
                  {car.availableUnits > 0 && (
                    <span className="text-xs text-gray-500">
                      {car.availableUnits} Unit
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Settings2 className="w-4 h-4" />
                      {car.transmission}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {car.seats} seats
                    </div>
                    <div className="flex items-center gap-1">
                      <Fuel className="w-4 h-4" />
                      {car.fuelType}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex border-t border-gray-100">
                <button className="flex-1 py-3 bg-[#E85C4C] text-white text-sm font-medium hover:bg-[#d54d3e] transition-colors">
                  Select Car
                </button>
                <button className="px-4 py-3 border-l border-gray-100 hover:bg-gray-50 transition-colors">
                  <MoreHorizontal className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
