import { useState } from "react";
import {
  Search,
  ChevronDown,
  ChevronUp,
  FileText,
} from "lucide-react";
import AdminLayout from "./AdminLayout";
import { cn } from "./utils";

interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  documents: string[];
  points: number;
  avatar: string;
}

const clients: Client[] = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice.johnson@example.com",
    phone: "123-456-7890",
    address: "123 Maple Street",
    documents: ["Alice's Residence Card", "Alice's License"],
    points: 120,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    id: "2",
    name: "Bob Smith",
    email: "bob.smith@example.com",
    phone: "234-567-8901",
    address: "456 Oak Avenue",
    documents: ["Bob's Residence Card", "Bob's License"],
    points: 85,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
  {
    id: "3",
    name: "Charlie Davis",
    email: "charlie.davis@example.com",
    phone: "345-678-9012",
    address: "789 Pine Road",
    documents: ["Charlie's Residence Card", "Charlie's License"],
    points: 200,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
  },
  {
    id: "4",
    name: "Diana White",
    email: "diana.white@example.com",
    phone: "456-789-0123",
    address: "101 Birch Lane",
    documents: ["Diana's Residence Card", "Diana's License"],
    points: 160,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
  },
  {
    id: "5",
    name: "Edward Green",
    email: "edward.green@example.com",
    phone: "567-890-1234",
    address: "202 Cedar Street",
    documents: ["Edward's Residence Card", "Edward's License"],
    points: 140,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
  },
  {
    id: "6",
    name: "Fiona Brown",
    email: "fiona.brown@example.com",
    phone: "678-901-2345",
    address: "303 Elm Avenue",
    documents: ["Fiona's Residence Card", "Fiona's License"],
    points: 160,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
  },
  {
    id: "7",
    name: "George Clark",
    email: "george.clark@example.com",
    phone: "789-012-3456",
    address: "404 Spruce Road",
    documents: ["George's Residence Card", "George's License"],
    points: 90,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80",
  },
  {
    id: "8",
    name: "Helen Martinez",
    email: "helen.martinez@example.com",
    phone: "890-123-4567",
    address: "505 Willow Lane",
    documents: ["Helen's Residence Card", "Helen's License"],
    points: 170,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80",
  },
  {
    id: "9",
    name: "Ivan Rodriguez",
    email: "ivan.rodriguez@example.com",
    phone: "901-234-5678",
    address: "606 Walnut Street",
    documents: ["Ivan's Residence Card", "Ivan's License"],
    points: 130,
    avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&q=80",
  },
];

type SortField = "name" | "phone" | "address" | "points";
type SortDirection = "asc" | "desc";

export default function Clients() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [selectedClients, setSelectedClients] = useState<string[]>([]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const toggleSelectClient = (id: string) => {
    if (selectedClients.includes(id)) {
      setSelectedClients(selectedClients.filter((c) => c !== id));
    } else {
      setSelectedClients([...selectedClients, id]);
    }
  };

  const toggleSelectAll = () => {
    if (selectedClients.length === clients.length) {
      setSelectedClients([]);
    } else {
      setSelectedClients(clients.map((c) => c.id));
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

  const filteredClients = clients.filter((client) =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search for client"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm w-full focus:outline-none focus:ring-2 focus:ring-[#E85C4C]/20 focus:border-[#E85C4C]"
            />
          </div>
          <button className="bg-[#E85C4C] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#d54d3e] transition-colors">
            Add Client
          </button>
        </div>

        {/* Clients Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left">
                    <input
                      type="checkbox"
                      checked={selectedClients.length === clients.length}
                      onChange={toggleSelectAll}
                      className="w-4 h-4 rounded border-gray-300 text-[#E85C4C] focus:ring-[#E85C4C]"
                    />
                  </th>
                  <th className="px-6 py-4 text-left">
                    <button
                      onClick={() => handleSort("name")}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase"
                    >
                      Client
                      <SortIcon field="name" />
                    </button>
                  </th>
                  <th className="px-6 py-4 text-left">
                    <button
                      onClick={() => handleSort("phone")}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase"
                    >
                      Phone
                      <SortIcon field="phone" />
                    </button>
                  </th>
                  <th className="px-6 py-4 text-left">
                    <button
                      onClick={() => handleSort("address")}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase"
                    >
                      Address
                      <SortIcon field="address" />
                    </button>
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">
                    Documents
                  </th>
                  <th className="px-6 py-4 text-left">
                    <button
                      onClick={() => handleSort("points")}
                      className="flex items-center gap-1 text-xs font-medium text-gray-500 uppercase"
                    >
                      Points
                      <SortIcon field="points" />
                    </button>
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredClients.map((client) => (
                  <tr
                    key={client.id}
                    className={cn(
                      "hover:bg-gray-50 transition-colors",
                      selectedClients.includes(client.id) && "bg-red-50"
                    )}
                  >
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedClients.includes(client.id)}
                        onChange={() => toggleSelectClient(client.id)}
                        className="w-4 h-4 rounded border-gray-300 text-[#E85C4C] focus:ring-[#E85C4C]"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={client.avatar}
                          alt={client.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <p className="text-sm font-medium text-gray-800">
                            {client.name}
                          </p>
                          <p className="text-xs text-gray-500">{client.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {client.phone}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {client.address}
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        {client.documents.map((doc, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-1 text-xs text-blue-600 hover:underline cursor-pointer"
                          >
                            <FileText className="w-3 h-3" />
                            {doc}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">
                      {client.points}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="text-sm text-gray-500 hover:text-gray-700">
                          Edit
                        </button>
                        <button className="text-sm text-red-500 hover:text-red-700">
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
    </AdminLayout>
  );
}
