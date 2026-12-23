import { useState } from "react";
import {
  Search,
  Filter,
  Plus,
  MessageSquare,
  Clock,
  MapPin,
  Car,
} from "lucide-react";
import AdminLayout from "./AdminLayout";
import { cn } from "./utils";

interface Vehicle {
  id: string;
  driver: string;
  car: string;
  carId: string;
  status: "On Trip" | "Returned";
  avatar: string;
  carImage: string;
}

const vehicles: Vehicle[] = [
  {
    id: "1",
    driver: "Helen Martinez",
    car: "Aston Martin",
    carId: "CB-1234",
    status: "Returned",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    carImage: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=200&q=80",
  },
  {
    id: "2",
    driver: "Bob Smith",
    car: "Hyundai Sonata",
    carId: "CB-2345",
    status: "On Trip",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    carImage: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=200&q=80",
  },
  {
    id: "3",
    driver: "Diana White",
    car: "Chevrolet Bolt",
    carId: "CB2345",
    status: "On Trip",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    carImage: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=200&q=80",
  },
  {
    id: "4",
    driver: "Edward Green",
    car: "VW Amarok",
    carId: "CB-3456",
    status: "Returned",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    carImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80",
  },
  {
    id: "5",
    driver: "Fiona Brown",
    car: "BMW LX3",
    carId: "CB-4567",
    status: "On Trip",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
    carImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=200&q=80",
  },
  {
    id: "6",
    driver: "George Clark",
    car: "Audi Q7",
    carId: "CB-5678",
    status: "On Trip",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80",
    carImage: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=200&q=80",
  },
  {
    id: "7",
    driver: "Helen Martinez",
    car: "Nissan Ariya",
    carId: "CB-6789",
    status: "Returned",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80",
    carImage: "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=200&q=80",
  },
  {
    id: "8",
    driver: "Laura King",
    car: "Kia EV5",
    carId: "CB-7890",
    status: "On Trip",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80",
    carImage: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=200&q=80",
  },
  {
    id: "9",
    driver: "Ivan Rodriguez",
    car: "Range Rover Velar",
    carId: "CB-8901",
    status: "On Trip",
    avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&q=80",
    carImage: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=200&q=80",
  },
];

export default function Tracking() {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(vehicles[2]);
  const [searchQuery, setSearchQuery] = useState("");

  const getStatusColor = (status: Vehicle["status"]) => {
    switch (status) {
      case "On Trip":
        return "bg-green-100 text-green-700";
      case "Returned":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const filteredVehicles = vehicles.filter(
    (v) =>
      v.driver.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.car.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="flex gap-6 h-[calc(100vh-140px)]">
        {/* Vehicle List */}
        <div className="w-80 bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col">
          {/* Search */}
          <div className="p-4 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search for client or car"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E85C4C]/20 focus:border-[#E85C4C]"
              />
            </div>
            <button className="w-full mt-3 flex items-center justify-center gap-2 text-sm text-gray-600">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>

          {/* Vehicle List */}
          <div className="flex-1 overflow-y-auto p-2">
            {filteredVehicles.map((vehicle) => (
              <button
                key={vehicle.id}
                onClick={() => setSelectedVehicle(vehicle)}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-xl transition-colors mb-2",
                  selectedVehicle?.id === vehicle.id
                    ? "bg-[#FEF2F0] border-2 border-[#E85C4C]/20"
                    : "hover:bg-gray-50 border-2 border-transparent"
                )}
              >
                <img
                  src={vehicle.carImage}
                  alt={vehicle.car}
                  className="w-16 h-12 object-cover rounded-lg"
                />
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold text-gray-800">
                    {vehicle.driver}
                  </p>
                  <p className="text-xs text-gray-500">CB {vehicle.car}</p>
                </div>
                <span
                  className={cn(
                    "text-xs font-medium px-2 py-1 rounded-full",
                    getStatusColor(vehicle.status)
                  )}
                >
                  {vehicle.status}
                </span>
              </button>
            ))}
          </div>

          {/* Add Car Button */}
          <div className="p-4 border-t border-gray-100">
            <button className="w-full bg-[#E85C4C] text-white py-3 rounded-lg text-sm font-medium hover:bg-[#d54d3e] transition-colors flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" />
              Add Car
            </button>
          </div>
        </div>

        {/* Map and Details */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Selected Vehicle Info */}
          {selectedVehicle && (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center gap-6">
                {/* Client */}
                <div className="flex items-center gap-3">
                  <img
                    src={selectedVehicle.avatar}
                    alt={selectedVehicle.driver}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      {selectedVehicle.driver}
                    </p>
                    <span
                      className={cn(
                        "text-xs font-medium px-2 py-0.5 rounded-full",
                        getStatusColor(selectedVehicle.status)
                      )}
                    >
                      {selectedVehicle.status}
                    </span>
                  </div>
                </div>

                <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Send a Message
                </button>

                {/* Car */}
                <div className="flex items-center gap-3 ml-auto">
                  <img
                    src={selectedVehicle.carImage}
                    alt={selectedVehicle.car}
                    className="w-20 h-14 object-cover rounded-lg"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      {selectedVehicle.car}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                      <span className="flex items-center gap-1">
                        <Car className="w-3 h-3" />
                        Car Type: <span className="font-medium">SUV</span>
                      </span>
                      <span className="flex items-center gap-1">
                        Car Number:{" "}
                        <span className="font-medium">{selectedVehicle.carId}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Rent Info */}
                <div className="border-l border-gray-200 pl-6">
                  <h4 className="text-sm font-semibold text-gray-800 mb-2">
                    Rent Info
                  </h4>
                  <div className="space-y-1 text-xs text-gray-500">
                    <div className="flex items-center gap-2">
                      <span>Driver</span>
                      <span className="text-gray-800">-</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      <span>Start Date</span>
                      <span className="text-gray-800">Wed, 2 Aug 2028</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      <span>End Date</span>
                      <span className="text-gray-800">Thu, 3 Aug 2028</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      <span>Trip Time</span>
                      <span className="text-gray-800">12 hours 38 minutes</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3 h-3" />
                      <span>Total Distance</span>
                      <span className="text-gray-800">180 miles</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Map */}
          <div className="flex-1 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden relative">
            {/* Map placeholder with street view styling */}
            <div className="w-full h-full bg-gray-100 relative">
              <svg
                viewBox="0 0 800 600"
                className="w-full h-full"
                style={{ background: "#E8E4DF" }}
              >
                {/* Streets grid */}
                <defs>
                  <pattern
                    id="grid"
                    width="100"
                    height="100"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 100 0 L 0 0 0 100"
                      fill="none"
                      stroke="white"
                      strokeWidth="8"
                    />
                  </pattern>
                </defs>
                <rect width="800" height="600" fill="url(#grid)" />

                {/* Main roads */}
                <line
                  x1="0"
                  y1="300"
                  x2="800"
                  y2="300"
                  stroke="white"
                  strokeWidth="16"
                />
                <line
                  x1="400"
                  y1="0"
                  x2="400"
                  y2="600"
                  stroke="white"
                  strokeWidth="16"
                />

                {/* Route line */}
                <path
                  d="M 200 100 L 200 200 L 350 200 L 350 350 L 500 350 L 500 500"
                  fill="none"
                  stroke="#2D3748"
                  strokeWidth="4"
                  strokeDasharray="8,4"
                />

                {/* Car marker */}
                <circle cx="500" cy="500" r="12" fill="#E85C4C" />
                <circle cx="500" cy="500" r="8" fill="white" />
                <circle cx="500" cy="500" r="4" fill="#E85C4C" />

                {/* Street labels */}
                <text x="150" y="290" className="text-xs" fill="#666">
                  W 3rd St
                </text>
                <text x="550" y="290" className="text-xs" fill="#666">
                  E 3rd St
                </text>
                <text
                  x="410"
                  y="150"
                  className="text-xs"
                  fill="#666"
                  transform="rotate(90, 410, 150)"
                >
                  S Broadway
                </text>

                {/* District labels */}
                <text
                  x="250"
                  y="400"
                  className="text-sm font-bold"
                  fill="#999"
                >
                  DOWNTOWN
                </text>
                <text
                  x="250"
                  y="415"
                  className="text-sm font-bold"
                  fill="#999"
                >
                  LOS ANGELES
                </text>
                <text x="600" y="200" className="text-xs" fill="#999">
                  BUNKER HILL
                </text>
                <text x="100" y="500" className="text-xs" fill="#999">
                  FINANCIAL DISTRICT
                </text>
                <text x="550" y="450" className="text-xs" fill="#999">
                  JEWELRY DISTRICT
                </text>
              </svg>

              {/* Map attribution */}
              <div className="absolute bottom-2 right-2 text-xs text-gray-500 bg-white/80 px-2 py-1 rounded">
                Map Data © OpenStreetMap
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
