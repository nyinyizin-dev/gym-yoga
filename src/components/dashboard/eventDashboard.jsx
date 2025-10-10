import React, { useState } from "react";
import {
  Calendar,
  Users,
  Utensils,
  Video,
  CreditCard,
  UserCircle,
  Home,
  Menu,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

function Event() {
  const [selectedDate, setSelectedDate] = useState(10);
  const [selectedMonth, setSelectedMonth] = useState("January");
  const [selectedYear, setSelectedYear] = useState(2025);

  const events = [
    {
      id: 1,
      name: "Energy Healing",
      category: "Health",
      date: "January 6th, 2025",
      time: "08:00 - 10:00 AM",
      color: "bg-red-400",
    },
    {
      id: 2,
      name: "Yoga",
      category: "Training",
      date: "January 10, 2025",
      time: "08:00 - 10:00 AM",
      color: "bg-orange-400",
    },
    {
      id: 3,
      name: "Knowledge Sharing with Trainer",
      category: "Introduction class",
      date: "January 20, 2025",
      time: "08:00 - 10:00 AM",
      color: "bg-yellow-400",
    },
    {
      id: 4,
      name: "Unlearn to Zero",
      category: "Digitally Enhanced Discussion",
      date: "January 24, 2025",
      time: "08:00 - 10:00 AM",
      color: "bg-green-600",
    },
  ];

  const calendarDays = [
    { day: 31, currentMonth: false },
    ...Array.from({ length: 31 }, (_, i) => ({
      day: i + 1,
      currentMonth: true,
    })),
    ...Array.from({ length: 4 }, (_, i) => ({
      day: i + 1,
      currentMonth: false,
    })),
  ];

  const eventDays = [2, 6, 10, 15, 18, 20, 24, 29];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-green-900 text-white p-6">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-10 h-10 bg-white rounded-full"></div>
          </div>
          <h1 className="text-xl font-bold">Unlock Wealth Resort</h1>
        </div>

        <nav className="space-y-2">
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-green-800 w-full text-left">
            <Home size={20} />
            <span>Dashboard</span>
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-green-800 w-full text-left">
            <Users size={20} />
            <span>Members</span>
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-green-800 w-full text-left">
            <Users size={20} />
            <span>Trainers</span>
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white text-green-900 w-full text-left">
            <Calendar size={20} />
            <span>Event</span>
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-green-800 w-full text-left">
            <CreditCard size={20} />
            <span>Card Reading</span>
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-green-800 w-full text-left">
            <Utensils size={20} />
            <span>Food</span>
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-green-800 w-full text-left">
            <UserCircle size={20} />
            <span>Admin</span>
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-green-800 w-full text-left">
            <Video size={20} />
            <span>Trainers Videos</span>
          </button>
        </nav>

        <div className="mt-auto pt-8">
          <p className="text-sm">Helen Healing Resort</p>
          <p className="text-xs text-green-300">Made with ❤️ by Helen</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-green-700">Events</h2>
          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Search here..."
              className="px-4 py-2 border rounded-lg w-64"
            />
            <div className="flex items-center gap-2">
              <span className="text-sm">Helen</span>
              <span className="text-xs text-gray-500">Admin</span>
              <div className="w-10 h-10 bg-green-500 rounded-full"></div>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Calendar Section */}
          <div className="flex-1">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-2xl text-green-700">
                    Calendar
                  </CardTitle>
                  <div className="flex gap-2">
                    <select className="px-4 py-2 border border-green-600 text-green-700 rounded-full">
                      <option>{selectedMonth}</option>
                    </select>
                    <select className="px-4 py-2 border border-green-600 text-green-700 rounded-full">
                      <option>{selectedYear}</option>
                    </select>
                    <Button className="bg-green-600 hover:bg-green-700 text-white rounded-full">
                      + New Student
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2 mb-2">
                  {[
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ].map((day) => (
                    <div
                      key={day}
                      className="text-center text-sm font-semibold text-gray-600"
                    >
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {calendarDays.map((item, index) => {
                    const hasEvent =
                      eventDays.includes(item.day) && item.currentMonth;
                    const isSelected =
                      item.day === selectedDate && item.currentMonth;
                    const isSpecialEvent =
                      (item.day === 10 || item.day === 6) && item.currentMonth;

                    return (
                      <button
                        key={index}
                        onClick={() =>
                          item.currentMonth && setSelectedDate(item.day)
                        }
                        className={`
                          aspect-square p-2 rounded-lg border-2 relative
                          ${
                            !item.currentMonth
                              ? "text-gray-300 border-gray-200"
                              : "border-gray-300"
                          }
                          ${
                            isSelected
                              ? "bg-green-600 text-white border-green-600"
                              : ""
                          }
                          ${
                            isSpecialEvent && !isSelected
                              ? "bg-red-400 text-white"
                              : ""
                          }
                          hover:border-green-400 transition-colors
                        `}
                      >
                        <span className="text-sm font-semibold">
                          {item.day}
                        </span>
                        {hasEvent && !isSelected && !isSpecialEvent && (
                          <div className="flex gap-0.5 justify-center mt-1">
                            <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                            <div className="w-1.5 h-1.5 bg-red-400 rounded-full"></div>
                          </div>
                        )}
                        {item.day === 29 && item.currentMonth && (
                          <span className="absolute bottom-1 left-1 text-xs text-blue-600 font-semibold">
                            Below
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Schedule Details Sidebar */}
          <div className="w-80">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Schedule Details</CardTitle>
                <p className="text-sm text-gray-500">
                  Thursday, 10th Apr, 2025
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {events.map((event) => (
                    <div key={event.id} className="flex items-start gap-3">
                      <div
                        className={`w-1 h-20 ${event.color} rounded-full`}
                      ></div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">
                          {event.name}
                        </h3>
                        <p className="text-xs text-gray-500">
                          {event.category}
                        </p>
                        <div className="flex items-center gap-1 mt-1 text-xs text-gray-600">
                          <Calendar size={12} />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-1 mt-0.5 text-xs text-gray-600">
                          <span>🕐</span>
                          <span>{event.time}</span>
                        </div>
                      </div>
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
                        →
                      </div>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-6 bg-gray-200 text-gray-700 hover:bg-gray-300">
                  View More
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Event;
