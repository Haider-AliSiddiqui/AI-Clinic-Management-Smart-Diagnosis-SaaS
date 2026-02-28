"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Stethoscope,
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Brain,
  CreditCard,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  ChevronDown,
  Sparkles,
  Heart,
  ClipboardList,
  UserPlus,
  Clock,
  Activity,
  BarChart3,
  Building2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

// Sidebar Navigation Items
const getNavItems = (role) => {
  const commonItems = [
    { icon: Settings, label: "Settings", href: "/settings" },
  ];

  const roleItems = {
    admin: [
      { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard/admin" },
      { icon: Users, label: "Patients", href: "/patients" },
      { icon: Stethoscope, label: "Doctors", href: "/doctors" },
      { icon: Calendar, label: "Appointments", href: "/appointments" },
      { icon: BarChart3, label: "Analytics", href: "/analytics" },
      { icon: CreditCard, label: "Subscription", href: "/subscription" },
      { icon: Building2, label: "Clinics", href: "/clinics" },
      ...commonItems,
    ],
    doctor: [
      { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard/doctor" },
      { icon: Calendar, label: "My Schedule", href: "/schedule" },
      { icon: Users, label: "Patients", href: "/patients" },
      { icon: FileText, label: "Prescriptions", href: "/prescriptions" },
      { icon: Brain, label: "AI Diagnosis", href: "/ai-diagnosis" },
      { icon: Activity, label: "Analytics", href: "/doctor/analytics" },
      ...commonItems,
    ],
    receptionist: [
      {
        icon: LayoutDashboard,
        label: "Dashboard",
        href: "/dashboard/receptionist",
      },
      { icon: UserPlus, label: "Register Patient", href: "/patients/new" },
      { icon: Calendar, label: "Appointments", href: "/appointments" },
      { icon: Users, label: "Patient List", href: "/patients" },
      { icon: Clock, label: "Daily Schedule", href: "/schedule" },
      ...commonItems,
    ],
    patient: [
      { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard/patient" },
      { icon: Calendar, label: "My Appointments", href: "/appointments" },
      { icon: FileText, label: "Prescriptions", href: "/prescriptions" },
      { icon: Heart, label: "Health Records", href: "/records" },
      { icon: Brain, label: "AI Insights", href: "/ai-diagnosis" },
      ...commonItems,
    ],
  };

  return roleItems[role] || roleItems.patient;
};

// Role Colors
const roleColors = {
  admin: { bg: "bg-amber-500", text: "text-amber-600", label: "Admin" },
  doctor: { bg: "bg-purple-500", text: "text-purple-600", label: "Doctor" },
  receptionist: {
    bg: "bg-cyan-500",
    text: "text-cyan-600",
    label: "Receptionist",
  },
  patient: { bg: "bg-green-500", text: "text-green-600", label: "Patient" },
};

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Use AuthContext for user data
  const { user, userRole, logout } = useAuth();
  
  // Get current role from auth context, fallback to patient if not set
  const currentRole = userRole || "patient";
  const navItems = getNavItems(currentRole);
  const colors = roleColors[currentRole];

  // Get user display name
  const userName = user?.displayName || user?.name || user?.email?.split('@')[0] || "User";
  const userEmail = user?.email || "";

  // Mock notifications
  const notifications = [
    {
      id: 1,
      title: "New Appointment",
      message: "Muhammad Ali booked an appointment for 2:00 PM",
      time: "5 min ago",
      unread: true,
    },
    {
      id: 2,
      title: "Prescription Ready",
      message: "Prescription for Ahmad Khan is ready",
      time: "1 hour ago",
      unread: true,
    },
    {
      id: 3,
      title: "Lab Results",
      message: "Lab results for Fatima Ahmed are ready",
      time: "2 hours ago",
      unread: false,
    },
  ];

  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleLogout = () => {
    // In real app, would sign out from Firebase
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 p-6 border-b border-slate-100">
          <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl">
            <Stethoscope className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-slate-800">AI Clinic</h1>
            <p className="text-xs text-slate-500">Management System</p>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto lg:hidden p-2 hover:bg-slate-100 rounded-xl"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* Role Badge */}
        <div className="px-6 py-4">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${colors.bg} bg-opacity-10`}
          >
            <span className={`w-2 h-2 rounded-full ${colors.bg}`} />
            <span className={`text-sm font-medium ${colors.text}`}>
              {colors.label}
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="px-4 pb-6 overflow-y-auto h-[calc(100vh-180px)]">
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md shadow-blue-500/20"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-800"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* User Section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-100 bg-white">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:pl-72">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-lg border-b border-slate-200">
          <div className="flex items-center justify-between px-4 lg:px-8 py-4">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-xl"
            >
              <Menu className="w-6 h-6 text-slate-600" />
            </button>

            {/* Search */}
            <div className="hidden md:flex items-center gap-3 flex-1 max-w-md">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search patients, appointments..."
                  className="w-full pl-12 pr-4 py-2.5 bg-slate-100 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3">
              {/* AI Quick Action */}
              <Link
                href="/ai-diagnosis"
                className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-violet-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span className="font-medium text-sm">AI Assist</span>
              </Link>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => {
                    setNotificationsOpen(!notificationsOpen);
                    setProfileOpen(false);
                  }}
                  className="relative p-2.5 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  <Bell className="w-5 h-5 text-slate-600" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {/* Notifications Dropdown */}
                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                    <div className="p-4 border-b border-slate-100">
                      <h3 className="font-semibold text-slate-800">
                        Notifications
                      </h3>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 border-b border-slate-50 hover:bg-slate-50 cursor-pointer ${
                            notification.unread ? "bg-blue-50/50" : ""
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            {notification.unread && (
                              <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                            )}
                            <div className={notification.unread ? "" : "ml-5"}>
                              <p className="font-medium text-slate-800 text-sm">
                                {notification.title}
                              </p>
                              <p className="text-slate-500 text-sm">
                                {notification.message}
                              </p>
                              <p className="text-slate-400 text-xs mt-1">
                                {notification.time}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 border-t border-slate-100">
                      <button className="w-full text-center text-sm text-blue-600 font-medium hover:text-blue-700">
                        View All Notifications
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setProfileOpen(!profileOpen);
                    setNotificationsOpen(false);
                  }}
                  className="flex items-center gap-3 p-1.5 pr-4 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  <div className="w-9 h-9 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white font-semibold">
                    {userName.charAt(0)}
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium text-slate-800">
                      {userName}
                    </p>
                    <p className="text-xs text-slate-500">{colors.label}</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>

                {/* Profile Dropdown */}
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
                    <div className="p-4 border-b border-slate-100">
                      <p className="font-semibold text-slate-800">
                        {userName}
                      </p>
                      <p className="text-sm text-slate-500">{userEmail}</p>
                    </div>
                    <div className="p-2">
                      <Link
                        href="/profile"
                        className="flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-100 rounded-xl"
                      >
                        <Users className="w-4 h-4" />
                        <span className="text-sm">My Profile</span>
                      </Link>
                      <Link
                        href="/settings"
                        className="flex items-center gap-3 px-4 py-2.5 text-slate-600 hover:bg-slate-100 rounded-xl"
                      >
                        <Settings className="w-4 h-4" />
                        <span className="text-sm">Settings</span>
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-2.5 text-red-600 hover:bg-red-50 rounded-xl"
                      >
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm">Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 lg:p-8">{children}</main>
      </div>

      {/* Click outside to close dropdowns */}
      {(notificationsOpen || profileOpen) && (
        <div
          className="fixed inset-0 z-20"
          onClick={() => {
            setNotificationsOpen(false);
            setProfileOpen(false);
          }}
        />
      )}
    </div>
  );
}
