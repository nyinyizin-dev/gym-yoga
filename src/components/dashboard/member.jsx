import React, { useState } from "react";
import {
  Home,
  Users,
  UserCheck,
  Calendar,
  CreditCard,
  Utensils,
  UserCircle,
  Video,
  Search,
  Plus,
  Phone,
  Mail,
  MoreHorizontal,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

function ResponsiveDashboard() {
  const [activeView, setActiveView] = useState("members");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "members", label: "Members", icon: Users },
    { id: "trainers", label: "Trainers", icon: UserCheck },
    { id: "event", label: "Event", icon: Calendar },
    { id: "card-reading", label: "Card Reading", icon: CreditCard },
    { id: "food", label: "Food", icon: Utensils },
    { id: "admin", label: "Admin", icon: UserCircle },
    { id: "trainers-videos", label: "Trainers Videos", icon: Video },
  ];

  const members = [
    {
      id: 1,
      name: "Narvin William",
      country: "Germany",
      date: "March 25, 2021",
      level: "VIP",
      avatar: "G",
    },
    {
      id: 2,
      name: "James Keys",
      country: "Nertherland",
      date: "March 26, 2021",
      level: "Premium",
      avatar: "H",
    },
    {
      id: 3,
      name: "Julian Hajo",
      country: "USA",
      date: "March 26, 2021",
      level: "VIP",
      avatar: "I",
    },
    {
      id: 4,
      name: "Amandia Neo",
      country: "Austria",
      date: "March 26, 2021",
      level: "Premium",
      avatar: "J",
    },
    {
      id: 5,
      name: "Jack Asin",
      country: "Australia",
      date: "March 26, 2021",
      level: "VIP",
      avatar: "K",
    },
    {
      id: 6,
      name: "Danny Ahmed",
      country: "Spain",
      date: "March 29, 2021",
      level: "Premium",
      avatar: "L",
    },
  ];

  const renderContent = () => {
    switch (activeView) {
      case "members":
        return <MembersView members={members} />;
      case "admin":
        return <AddMemberView />;
      case "trainers":
        return (
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-800">
              Trainers Coming Soon...
            </h2>
          </div>
        );
      default:
        return (
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-800">
              Dashboard Coming Soon...
            </h2>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-green-900 text-white rounded-lg"
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar - Fixed */}
      <aside
        className={`
        fixed lg:static inset-y-0 left-0 z-40
        w-64 bg-green-900 text-white p-6
        transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
        overflow-y-auto
      `}
      >
        {/* Logo */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-10 h-10 bg-white rounded-lg"></div>
          </div>
          <h1 className="text-lg font-bold">Unlock Wealth Resort</h1>
        </div>

        {/* Navigation */}
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg w-full text-left
                  transition-colors duration-200
                  ${isActive ? "bg-white text-green-900" : "hover:bg-green-800"}
                `}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="mt-auto pt-8">
          <p className="text-sm">Helen Healing Resort</p>
          <p className="text-xs text-green-300">Made with ❤️ by Helen</p>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content - Scrollable */}
      <main className="flex-1 lg:ml-0 overflow-x-hidden">
        {renderContent()}
      </main>
    </div>
  );
}

function MembersView({ members }) {
  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          Members
        </h2>
        <div className="flex items-center gap-2">
          <span className="text-sm">Helen</span>
          <span className="text-xs text-gray-500">Admin</span>
          <div className="w-10 h-10 bg-green-500 rounded-full"></div>
        </div>
      </div>

      {/* Search and Actions */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search here..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg"
          />
        </div>
        <div className="flex gap-2">
          <select className="px-4 py-2 border border-orange-500 text-orange-500 rounded-lg">
            <option>Newest</option>
            <option>Oldest</option>
          </select>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white rounded-lg">
            <Plus size={20} className="mr-2" />
            New Member
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input type="checkbox" className="rounded" />
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                  Red Name
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                  Country
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                  Level
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {members.map((member, index) => (
                <tr key={member.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="rounded" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {member.avatar}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-medium">{member.name}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-orange-500 font-mono">
                    #12345789
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm">
                    {member.date}
                  </td>
                  <td className="px-6 py-4 text-gray-600">{member.name}</td>
                  <td className="px-6 py-4 text-gray-600">{member.country}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded">
                        <Phone size={16} className="text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded">
                        <Mail size={16} className="text-gray-600" />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        member.level === "VIP"
                          ? "bg-red-400 text-white"
                          : "bg-yellow-400 text-white"
                      }`}
                    >
                      {member.level}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-2 hover:bg-gray-100 rounded">
                      <MoreHorizontal size={20} className="text-gray-600" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden divide-y">
          {members.map((member) => (
            <div key={member.id} className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {member.avatar}
                  </div>
                  <div>
                    <h3 className="font-semibold">{member.name}</h3>
                    <p className="text-sm text-gray-500">{member.country}</p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    member.level === "VIP"
                      ? "bg-red-400 text-white"
                      : "bg-yellow-400 text-white"
                  }`}
                >
                  {member.level}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">{member.date}</span>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded">
                    <Phone size={16} className="text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded">
                    <Mail size={16} className="text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 flex items-center justify-between border-t">
          <p className="text-sm text-gray-600">Showing 1-6 from 100 data</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 border rounded hover:bg-gray-50">
              ←
            </button>
            <button className="px-3 py-1 bg-orange-500 text-white rounded">
              1
            </button>
            <button className="px-3 py-1 border rounded hover:bg-gray-50">
              2
            </button>
            <button className="px-3 py-1 border rounded hover:bg-gray-50">
              3
            </button>
            <button className="px-3 py-1 border rounded hover:bg-gray-50">
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AddMemberView() {
  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-green-700">
          Add New Member
        </h2>
        <div className="flex items-center gap-2">
          <span className="text-sm">Helen</span>
          <span className="text-xs text-gray-500">Admin</span>
          <div className="w-10 h-10 bg-green-500 rounded-full"></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-6 border-b overflow-x-auto">
        <button className="px-4 py-2 font-semibold text-green-700 border-b-2 border-green-700 whitespace-nowrap">
          Add Video
        </button>
        <button className="px-4 py-2 text-gray-600 hover:text-gray-800 whitespace-nowrap">
          Add Member
        </button>
        <button className="px-4 py-2 text-gray-600 hover:text-gray-800 whitespace-nowrap">
          Add Food
        </button>
      </div>

      {/* Form */}
      <div className="space-y-6">
        {/* Member Details */}
        <Card>
          <div className="bg-green-900 text-white px-6 py-4 rounded-t-lg">
            <h3 className="font-semibold">Member Details</h3>
          </div>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Photo Upload */}
              <div className="md:col-span-2 lg:col-span-1">
                <label className="block text-sm font-medium mb-2">
                  Photo *
                </label>
                <div className="border-2 border-dashed rounded-lg p-8 text-center">
                  <p className="text-gray-400 text-sm">
                    Drag and drop or click here to select file
                  </p>
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              {/* Nickname */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Nickname
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              {/* Date & Place of Birth */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Date & Place of Birth *
                </label>
                <input
                  type="text"
                  placeholder="dd/mm/yyyy"
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              {/* Weight */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Weight *
                </label>
                <input
                  type="text"
                  placeholder="Kg"
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              {/* Telegram Phone */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Telegram Phone *
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Password *
                </label>
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              {/* WhatsApp Phone */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Whatsapp Phone *
                </label>
                <input
                  type="tel"
                  placeholder="+95123456"
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              {/* Daily Routine */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">
                  Daily Routine for weekly
                </label>
                <textarea
                  rows="4"
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Lorem ipsum..."
                ></textarea>
              </div>

              {/* Address */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">
                  Address *
                </label>
                <textarea
                  rows="4"
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Lorem ipsum..."
                ></textarea>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Medical Details */}
        <Card>
          <div className="bg-green-900 text-white px-6 py-4 rounded-t-lg">
            <h3 className="font-semibold">Medical Details</h3>
          </div>
          <CardContent className="p-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Special Request
              </label>
              <textarea
                rows="6"
                className="w-full px-4 py-2 border rounded-lg"
                placeholder="Lorem ipsum..."
              ></textarea>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-end gap-3">
          <Button
            variant="outline"
            className="border-green-600 text-green-600 hover:bg-green-50"
          >
            Save as Draft
          </Button>
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            Submit
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ResponsiveDashboard;
