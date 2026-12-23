import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  User,
} from "lucide-react";
import AdminLayout from "./AdminLayout";
import { cn } from "./utils";

interface CalendarEvent {
  id: string;
  time: string;
  car: string;
  client: string;
  type: "pickup" | "return";
  day: number;
  color: string;
}

const events: CalendarEvent[] = [
  { id: "1", time: "8:00 AM", car: "Ford Focus", client: "Michael Brown", type: "pickup", day: 14, color: "bg-blue-100 text-blue-700" },
  { id: "2", time: "9:00 AM", car: "Kia Soul", client: "Oliver Scott", type: "pickup", day: 15, color: "bg-blue-100 text-blue-700" },
  { id: "3", time: "9:00 AM", car: "Toyota Corolla", client: "Alice Johnson", type: "return", day: 15, color: "bg-red-100 text-red-700" },
  { id: "4", time: "9:30 AM", car: "BMW X5", client: "Charlie Davis", type: "pickup", day: 18, color: "bg-blue-100 text-blue-700" },
  { id: "5", time: "9:00 AM", car: "Chevrolet Malibu", client: "Nancy Davis", type: "pickup", day: 18, color: "bg-blue-100 text-blue-700" },
  { id: "6", time: "10:00 AM", car: "Toyota Corolla", client: "Alice Johnson", type: "pickup", day: 16, color: "bg-red-100 text-red-700" },
  { id: "7", time: "10:00 AM", car: "Nissan Altima", client: "Oliver Scott", type: "return", day: 16, color: "bg-blue-100 text-blue-700" },
  { id: "8", time: "10:00 AM", car: "Honda Civic", client: "Bob Smith", type: "pickup", day: 18, color: "bg-blue-100 text-blue-700" },
  { id: "9", time: "11:00 AM", car: "Chevrolet Malibu", client: "Helen Martinez", type: "pickup", day: 16, color: "bg-red-100 text-red-700" },
  { id: "10", time: "12:30 PM", car: "Audi Q7", client: "Kyle Thompson", type: "pickup", day: 17, color: "bg-gray-100 text-gray-700 border-2 border-gray-300" },
  { id: "11", time: "1:00 PM", car: "Hyundai Elantra", client: "Jane Wilson", type: "pickup", day: 14, color: "bg-red-100 text-red-700" },
  { id: "12", time: "1:30 PM", car: "Mercedes C-Class", client: "Fiona Brown", type: "pickup", day: 16, color: "bg-blue-100 text-blue-700" },
  { id: "13", time: "2:00 PM", car: "Hyundai Elantra", client: "George Clark", type: "return", day: 16, color: "bg-blue-100 text-blue-700" },
  { id: "14", time: "2:30 AM", car: "Toyota Corolla", client: "Michael Brown", type: "return", day: 19, color: "bg-blue-100 text-blue-700" },
  { id: "15", time: "3:00 PM", car: "Ford Focus", client: "Kyle Thompson", type: "return", day: 16, color: "bg-red-100 text-red-700" },
  { id: "16", time: "4:00 PM", car: "Kia Soul", client: "Diana White", type: "return", day: 18, color: "bg-blue-100 text-blue-700" },
];

const timeSlots = [
  "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 AM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
];

const weekDays = [
  { day: 14, name: "Mon" },
  { day: 15, name: "Tue" },
  { day: 16, name: "Wed" },
  { day: 17, name: "Thu" },
  { day: 18, name: "Fri" },
  { day: 19, name: "Sat" },
];

export default function CalendarPage() {
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(events.find(e => e.id === "10") || null);
  const [filter, setFilter] = useState<"all" | "pickup" | "return">("all");

  const filteredEvents = events.filter(e => {
    if (filter === "all") return true;
    return e.type === filter;
  });

  const getEventsForDayAndTime = (day: number, time: string) => {
    return filteredEvents.filter(e => e.day === day && e.time === time);
  };

  return (
    <AdminLayout>
      <div className="flex gap-6 h-[calc(100vh-140px)]">
        {/* Calendar */}
        <div className="flex-1 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
          {/* Calendar Header */}
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="px-3 py-1.5 bg-gray-100 text-gray-600 text-sm rounded-lg hover:bg-gray-200">
                Today
              </button>
              <div className="flex items-center gap-2">
                <button className="p-1 hover:bg-gray-100 rounded">
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-1 hover:bg-gray-100 rounded">
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              <h2 className="text-lg font-semibold text-gray-800">August 2028</h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFilter("all")}
                className={cn(
                  "px-4 py-1.5 text-sm rounded-lg transition-colors",
                  filter === "all" ? "bg-[#E85C4C] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                )}
              >
                All
              </button>
              <button
                onClick={() => setFilter("pickup")}
                className={cn(
                  "px-4 py-1.5 text-sm rounded-lg transition-colors",
                  filter === "pickup" ? "bg-[#E85C4C] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                )}
              >
                Pickup
              </button>
              <button
                onClick={() => setFilter("return")}
                className={cn(
                  "px-4 py-1.5 text-sm rounded-lg transition-colors",
                  filter === "return" ? "bg-[#E85C4C] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                )}
              >
                Return
              </button>
              <button className="px-4 py-1.5 text-sm bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">
                Week
              </button>
            </div>
          </div>

          {/* Legend */}
          <div className="px-4 py-2 border-b border-gray-100 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-blue-200" />
              <span className="text-sm text-gray-500">Pickup</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-red-200" />
              <span className="text-sm text-gray-500">Return</span>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="flex-1 overflow-auto">
            <div className="min-w-[800px]">
              {/* Day Headers */}
              <div className="grid grid-cols-7 border-b border-gray-100 sticky top-0 bg-white z-10">
                <div className="p-3 text-sm text-gray-500 border-r border-gray-100">
                  UTC +1
                </div>
                {weekDays.map((d) => (
                  <div key={d.day} className="p-3 text-center border-r border-gray-100 last:border-r-0">
                    <p className="text-2xl font-bold text-gray-800">{d.day}</p>
                    <p className="text-sm text-gray-500">{d.name}</p>
                  </div>
                ))}
              </div>

              {/* Time Grid */}
              {timeSlots.map((time) => (
                <div key={time} className="grid grid-cols-7 border-b border-gray-100 min-h-[80px]">
                  <div className="p-3 text-sm text-gray-400 border-r border-gray-100">
                    {time}
                  </div>
                  {weekDays.map((d) => {
                    const dayEvents = getEventsForDayAndTime(d.day, time);
                    return (
                      <div key={d.day} className="p-1 border-r border-gray-100 last:border-r-0">
                        {dayEvents.map((event) => (
                          <button
                            key={event.id}
                            onClick={() => setSelectedEvent(event)}
                            className={cn(
                              "w-full p-2 rounded-lg text-left mb-1 transition-all hover:shadow-md",
                              event.color,
                              selectedEvent?.id === event.id && "ring-2 ring-offset-1 ring-gray-400"
                            )}
                          >
                            <p className="text-xs font-medium truncate">{event.time}</p>
                            <p className="text-xs font-semibold truncate">{event.car}</p>
                            <div className="flex items-center gap-1 mt-1">
                              <User className="w-3 h-3" />
                              <span className="text-xs truncate">{event.client}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Schedule Detail Sidebar */}
        {selectedEvent && (
          <div className="w-80 bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800">Schedule Detail</h3>
              <button
                onClick={() => setSelectedEvent(null)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Agenda */}
              <div>
                <p className="text-sm text-gray-500 mb-1">Agenda</p>
                <p className="text-lg font-semibold text-gray-800">
                  Car {selectedEvent.type === "pickup" ? "Pickup" : "Return"} at {selectedEvent.time}
                </p>
              </div>

              {/* Client Info */}
              <div>
                <p className="text-sm text-gray-500 mb-3">Client Info</p>
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
                    alt={selectedEvent.client}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-800">{selectedEvent.client}</p>
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Driver</span>
                  <span className="text-sm text-gray-800">None</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Start Date</span>
                  <span className="text-sm text-gray-800">Thu, 17 Aug 2028</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">End Date</span>
                  <span className="text-sm text-gray-800">Fri, 18 Aug 2028</span>
                </div>
                <div className="flex items-start justify-between">
                  <span className="text-sm text-gray-500">Notes</span>
                  <span className="text-sm text-gray-800 text-right max-w-[150px]">
                    Client requested a child safety seat.
                  </span>
                </div>
              </div>

              {/* Car Info */}
              <div className="pt-6 border-t border-gray-100">
                <p className="text-sm text-gray-500 mb-3">Car Info</p>
                <div className="bg-gray-50 rounded-xl p-4">
                  <img
                    src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=300&q=80"
                    alt={selectedEvent.car}
                    className="w-full h-32 object-contain mb-4"
                  />
                  <h4 className="text-lg font-semibold text-gray-800">{selectedEvent.car === "Audi Q7" ? "Audi Q7" : selectedEvent.car}</h4>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Car Type</span>
                      <span className="text-gray-800">SUV</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Car Number</span>
                      <span className="text-gray-800">CX2345</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Transmission</span>
                      <span className="text-gray-800">Automatic</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
