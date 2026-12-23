import { useState } from "react";
import {
  Search,
  Star,
  Archive,
  Trash2,
  MoreHorizontal,
  Phone,
  Mail,
} from "lucide-react";
import AdminLayout from "./AdminLayout";
import { cn } from "./utils";

interface Message {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  preview: string;
  content: string;
  time: string;
  date: string;
  status: "New" | "Replied" | "Urgent";
  isStarred: boolean;
  initials: string;
  initialsColor: string;
  travelType?: string;
  packageInterest?: string;
}

const messages: Message[] = [
  {
    id: "1",
    name: "John Smith",
    email: "john.smith@email.com",
    phone: "+977 980-1234567",
    subject: "Inquiry about Muktinath Tour",
    preview: "Hi, I am interested in booking the Muktinath ...",
    content: "Hi, I am interested in booking the Muktinath pilgrimage tour. The group size would be 4 people. Can you provide a quote? We are planning to travel in July and would like to know about the accommodation options and what is included in the package.",
    time: "10:30 AM",
    date: "2026-06-21",
    status: "New",
    isStarred: true,
    initials: "JS",
    initialsColor: "bg-blue-500",
    travelType: "Pilgrimage",
    packageInterest: "Muktinath Tour",
  },
  {
    id: "2",
    name: "Emily Brown",
    email: "emily.brown@email.com",
    phone: "+977 980-2345678",
    subject: "Follow-up on Everest Trek Booking",
    preview: "Hello, I wanted to follow up on the Everest B...",
    content: "Hello, I wanted to follow up on the Everest Base Camp trek booking we discussed last week. I have a few more questions about the itinerary and would like to confirm the dates.",
    time: "3:45 PM",
    date: "2026-06-20",
    status: "Replied",
    isStarred: false,
    initials: "EB",
    initialsColor: "bg-green-500",
    travelType: "Trekking",
    packageInterest: "Everest Trek",
  },
  {
    id: "3",
    name: "Michael Chen",
    email: "michael.chen@email.com",
    phone: "+977 980-3456789",
    subject: "Urgent: Group Booking for Corporate...",
    preview: "We have a corporate of 25 people look...",
    content: "We have a corporate group of 25 people looking to book a team building retreat. We need transportation for the entire group and would like to discuss package options.",
    time: "9:15 AM",
    date: "2026-06-21",
    status: "Urgent",
    isStarred: true,
    initials: "MC",
    initialsColor: "bg-purple-500",
    travelType: "Corporate",
    packageInterest: "Group Package",
  },
  {
    id: "4",
    name: "Sarah Wilson",
    email: "sarah.wilson@email.com",
    phone: "+977 980-4567890",
    subject: "Wedding Transportation Inquiry",
    preview: "Hi, we are looking for wedding transportation...",
    content: "Hi, we are looking for wedding transportation services for our upcoming wedding in September. We need vehicles for the bride, groom, and wedding party.",
    time: "2:30 PM",
    date: "2026-06-19",
    status: "New",
    isStarred: false,
    initials: "SW",
    initialsColor: "bg-pink-500",
    travelType: "Wedding",
    packageInterest: "Special Event",
  },
  {
    id: "5",
    name: "David Lee",
    email: "david.lee@email.com",
    phone: "+977 980-5678901",
    subject: "Airport Transfer Request",
    preview: "Need airport transfer for family of 5...",
    content: "Need airport transfer for a family of 5 from Tribhuvan International Airport to our hotel in Thamel. Flight arrives at 2:00 PM on June 25th.",
    time: "11:00 AM",
    date: "2026-06-18",
    status: "Replied",
    isStarred: true,
    initials: "DL",
    initialsColor: "bg-orange-500",
    travelType: "Transfer",
    packageInterest: "Airport Service",
  },
  {
    id: "6",
    name: "Lisa Anderson",
    email: "lisa.anderson@email.com",
    phone: "+977 980-6789012",
    subject: "Long-term Rental Inquiry",
    preview: "Looking for a monthly rental option...",
    content: "Looking for a monthly rental option for a business trip. I need a reliable vehicle for 3 months starting from July 1st.",
    time: "4:00 PM",
    date: "2026-06-17",
    status: "New",
    isStarred: false,
    initials: "LA",
    initialsColor: "bg-teal-500",
    travelType: "Business",
    packageInterest: "Long-term Rental",
  },
];

const stats = [
  { label: "Total Messages", value: 6, color: "bg-green-500" },
  { label: "Unread", value: 2, color: "bg-red-500" },
  { label: "Urgent", value: 2, color: "bg-red-500" },
  { label: "Starred", value: 3, color: "bg-green-500" },
];

type FilterType = "All" | "Unread" | "Starred" | "Urgent" | "Replied";

export default function Messages() {
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(messages[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");

  const filters: FilterType[] = ["All", "Unread", "Starred", "Urgent", "Replied"];

  const filteredMessages = messages.filter((msg) => {
    const matchesSearch =
      msg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.subject.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeFilter === "All") return matchesSearch;
    if (activeFilter === "Unread") return matchesSearch && msg.status === "New";
    if (activeFilter === "Starred") return matchesSearch && msg.isStarred;
    if (activeFilter === "Urgent") return matchesSearch && msg.status === "Urgent";
    if (activeFilter === "Replied") return matchesSearch && msg.status === "Replied";
    return matchesSearch;
  });

  const getStatusColor = (status: Message["status"]) => {
    switch (status) {
      case "New":
        return "bg-blue-100 text-blue-700";
      case "Replied":
        return "bg-green-100 text-green-700";
      case "Urgent":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm"
            >
              <div className={`w-12 h-1 ${stat.color} rounded mb-4`} />
              <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-6 h-[calc(100vh-300px)]">
          {/* Message List */}
          <div className="w-96 bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col">
            {/* Search */}
            <div className="p-4 border-b border-gray-100">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search messages..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E85C4C]/20 focus:border-[#E85C4C]"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2 overflow-x-auto">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    "px-3 py-1.5 text-sm rounded-full whitespace-nowrap transition-colors",
                    activeFilter === filter
                      ? "bg-green-500 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Message List */}
            <div className="flex-1 overflow-y-auto">
              {filteredMessages.map((message) => (
                <button
                  key={message.id}
                  onClick={() => setSelectedMessage(message)}
                  className={cn(
                    "w-full p-4 text-left border-b border-gray-100 hover:bg-gray-50 transition-colors",
                    selectedMessage?.id === message.id && "bg-blue-50"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 ${message.initialsColor} rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0`}
                    >
                      {message.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-gray-800 truncate">
                          {message.name}
                        </p>
                        {message.isStarred && (
                          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-sm font-medium text-gray-700 truncate mt-0.5">
                        {message.subject}
                      </p>
                      <p className="text-xs text-gray-500 truncate mt-1">
                        {message.preview}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-gray-400">
                          {message.time}
                        </span>
                        <span
                          className={cn(
                            "text-xs font-medium px-2 py-0.5 rounded-full",
                            getStatusColor(message.status)
                          )}
                        >
                          {message.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Message Detail */}
          {selectedMessage ? (
            <div className="flex-1 bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col">
              {/* Message Header */}
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <span
                  className={cn(
                    "text-xs font-medium px-3 py-1 rounded-full",
                    getStatusColor(selectedMessage.status)
                  )}
                >
                  {selectedMessage.status}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    className={cn(
                      "p-2 rounded-lg hover:bg-gray-100 transition-colors",
                      selectedMessage.isStarred && "text-yellow-400"
                    )}
                  >
                    <Star
                      className={cn(
                        "w-5 h-5",
                        selectedMessage.isStarred && "fill-yellow-400"
                      )}
                    />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <Archive className="w-5 h-5 text-gray-500" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <Trash2 className="w-5 h-5 text-gray-500" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <MoreHorizontal className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              </div>

              {/* Message Content */}
              <div className="flex-1 p-6 overflow-y-auto">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  {selectedMessage.subject}
                </h2>
                <p className="text-sm text-gray-500 mb-6">
                  {selectedMessage.date} {selectedMessage.time}
                </p>

                {/* Sender Info */}
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl mb-6">
                  <div
                    className={`w-12 h-12 ${selectedMessage.initialsColor} rounded-full flex items-center justify-center text-white text-lg font-medium`}
                  >
                    {selectedMessage.initials}
                  </div>
                  <div className="flex-1">
                    <p className="text-lg font-semibold text-gray-800">
                      {selectedMessage.name}
                    </p>
                    <div className="flex items-center gap-4 mt-1">
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Mail className="w-4 h-4" />
                        {selectedMessage.email}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Phone className="w-4 h-4" />
                        {selectedMessage.phone}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    {selectedMessage.travelType && (
                      <div className="text-xs text-gray-500 mb-1">
                        Travel Type
                        <p className="font-medium text-gray-800">
                          {selectedMessage.travelType}
                        </p>
                      </div>
                    )}
                    {selectedMessage.packageInterest && (
                      <div className="text-xs text-gray-500">
                        Package Interest
                        <p className="font-medium text-gray-800">
                          {selectedMessage.packageInterest}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Message Body */}
                <p className="text-gray-700 leading-relaxed">
                  {selectedMessage.content}
                </p>

                {/* Additional Info */}
                <div className="grid grid-cols-2 gap-4 mt-6 p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Customer Details</p>
                    <p className="text-sm font-medium text-blue-600">
                      {selectedMessage.name}
                    </p>
                    <p className="text-xs text-blue-600">
                      {selectedMessage.email}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Received</p>
                    <p className="text-sm font-medium text-red-600">
                      {selectedMessage.date}
                    </p>
                    <p className="text-xs text-red-600">{selectedMessage.time}</p>
                  </div>
                </div>
              </div>

              {/* Reply Section */}
              <div className="p-4 border-t border-gray-100">
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Type your reply..."
                    className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E85C4C]/20 focus:border-[#E85C4C]"
                  />
                  <button className="bg-[#E85C4C] text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-[#d54d3e] transition-colors">
                    Send Reply
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 bg-white rounded-xl border border-gray-100 shadow-sm flex items-center justify-center">
              <p className="text-gray-500">Select a message to view</p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
