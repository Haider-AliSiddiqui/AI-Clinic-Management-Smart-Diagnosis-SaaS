"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Search,
  Filter,
  Plus,
  ChevronLeft,
  ChevronRight,
  Users,
  Stethoscope,
  Phone,
  Video,
  MapPin,
  CheckCircle,
  XCircle,
  AlertCircle,
  MoreVertical,
  Download,
  RefreshCw,
  Grid3X3,
  List,
  CalendarDays,
  ArrowRight,
} from "lucide-react";
import {
  Card,
  Avatar,
  Button,
  Input,
  Modal,
  StatusBadge,
  Table,
} from "../components/ui";

// Mock Data
const appointments = [
  {
    id: 1,
    patient: "Muhammad Ali",
    doctor: "Dr. Sarah Ahmed",
    specialty: "Cardiologist",
    date: "2025-01-16",
    time: "09:00 AM",
    type: "Follow-up",
    status: "confirmed",
    phone: "+92 300 1234567",
  },
  {
    id: 2,
    patient: "Fatima Khan",
    doctor: "Dr. Ahmad Raza",
    specialty: "General Physician",
    date: "2025-01-16",
    time: "09:30 AM",
    type: "New Patient",
    status: "pending",
    phone: "+92 300 2345678",
  },
  {
    id: 3,
    patient: "Ahmad Hassan",
    doctor: "Dr. Sarah Ahmed",
    specialty: "Cardiologist",
    date: "2025-01-16",
    time: "10:00 AM",
    type: "Consultation",
    status: "completed",
    phone: "+92 300 3456789",
  },
  {
    id: 4,
    patient: "Sara Ahmed",
    doctor: "Dr. Maryam Sultana",
    specialty: "Pediatrician",
    date: "2025-01-16",
    time: "10:30 AM",
    type: "Follow-up",
    status: "confirmed",
    phone: "+92 300 4567890",
  },
  {
    id: 5,
    patient: "Omer Farooq",
    doctor: "Dr. Ahmad Raza",
    specialty: "General Physician",
    date: "2025-01-16",
    time: "11:00 AM",
    type: "Emergency",
    status: "cancelled",
    phone: "+92 300 5678901",
  },
  {
    id: 6,
    patient: "Bilal Shah",
    doctor: "Dr. Sarah Ahmed",
    specialty: "Cardiologist",
    date: "2025-01-17",
    time: "02:00 PM",
    type: "Follow-up",
    status: "confirmed",
    phone: "+92 300 6789012",
  },
  {
    id: 7,
    patient: "Aisha Malik",
    doctor: "Dr. Ali Hassan",
    specialty: "Dermatologist",
    date: "2025-01-17",
    time: "03:00 PM",
    type: "Consultation",
    status: "pending",
    phone: "+92 300 7890123",
  },
  {
    id: 8,
    patient: "Hassan Khan",
    doctor: "Dr. Maryam Sultana",
    specialty: "Pediatrician",
    date: "2025-01-18",
    time: "10:00 AM",
    type: "Checkup",
    status: "confirmed",
    phone: "+92 300 8901234",
  },
];

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Ahmed",
    specialty: "Cardiologist",
    available: ["09:00", "09:30", "10:00", "10:30", "11:00"],
  },
  {
    id: 2,
    name: "Dr. Ahmad Raza",
    specialty: "General Physician",
    available: ["09:00", "10:00", "11:00", "02:00", "03:00"],
  },
  {
    id: 3,
    name: "Dr. Maryam Sultana",
    specialty: "Pediatrician",
    available: ["10:30", "11:00", "02:00"],
  },
  {
    id: 4,
    name: "Dr. Ali Hassan",
    specialty: "Dermatologist",
    available: ["09:00", "09:30", "03:00", "03:30"],
  },
];

const timeSlots = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
];

// Calendar helpers
const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

export default function AppointmentsPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState("calendar");
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const filteredAppointments = appointments.filter((apt) => {
    const matchesSearch =
      apt.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.doctor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || apt.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getAppointmentsForDay = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return filteredAppointments.filter((apt) => apt.date === dateStr);
  };

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const getStatusIcon = (status) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "pending":
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      case "completed":
        return <CheckCircle className="w-4 h-4 text-blue-500" />;
      case "cancelled":
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-800">
            Appointment Management
          </h1>
          <p className="text-slate-500 mt-1">
            Schedule and manage all appointments
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" icon={Download}>
            Export
          </Button>
          <Button icon={Plus} onClick={() => setShowBookingModal(true)}>
            New Appointment
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-slate-800">
                {appointments.length}
              </p>
              <p className="text-sm text-slate-500">Total</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-slate-800">
                {appointments.filter((a) => a.status === "confirmed").length}
              </p>
              <p className="text-sm text-slate-500">Confirmed</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-slate-800">
                {appointments.filter((a) => a.status === "pending").length}
              </p>
              <p className="text-sm text-slate-500">Pending</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Clock className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-slate-800">
                {appointments.filter((a) => a.status === "completed").length}
              </p>
              <p className="text-sm text-slate-500">Completed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters & View Toggle */}
      <div className="flex flex-col md:flex-row gap-4 justify-between">
        <div className="flex gap-4">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search appointments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none"
          >
            <option value="all">All Status</option>
            <option value="confirmed">Confirmed</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode("calendar")}
            className={`p-3 rounded-xl border-2 ${viewMode === "calendar" ? "border-blue-500 bg-blue-50" : "border-slate-200"}`}
          >
            <CalendarDays
              className={`w-5 h-5 ${viewMode === "calendar" ? "text-blue-600" : "text-slate-400"}`}
            />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-3 rounded-xl border-2 ${viewMode === "list" ? "border-blue-500 bg-blue-50" : "border-slate-200"}`}
          >
            <List
              className={`w-5 h-5 ${viewMode === "list" ? "text-blue-600" : "text-slate-400"}`}
            />
          </button>
        </div>
      </div>

      {/* Calendar View */}
      {viewMode === "calendar" && (
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-slate-800">
              {monthNames[month]} {year}
            </h3>
            <div className="flex gap-2">
              <button
                onClick={prevMonth}
                className="p-2 hover:bg-slate-100 rounded-xl"
              >
                <ChevronLeft className="w-5 h-5 text-slate-600" />
              </button>
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-slate-100 rounded-xl"
              >
                <ChevronRight className="w-5 h-5 text-slate-600" />
              </button>
            </div>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-2 mb-4">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div
                key={day}
                className="text-center text-sm font-semibold text-slate-500 py-2"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="min-h-[100px] p-2" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const dayAppointments = getAppointmentsForDay(day);
              const isToday =
                day === new Date().getDate() &&
                month === new Date().getMonth() &&
                year === new Date().getFullYear();

              return (
                <div
                  key={day}
                  className={`min-h-[100px] p-2 rounded-xl border transition-all ${
                    isToday
                      ? "bg-blue-50 border-blue-300"
                      : "border-slate-200 hover:border-blue-300"
                  }`}
                >
                  <p
                    className={`text-sm font-semibold mb-2 ${
                      isToday ? "text-blue-600" : "text-slate-700"
                    }`}
                  >
                    {day}
                  </p>
                  <div className="space-y-1">
                    {dayAppointments.slice(0, 2).map((apt) => (
                      <div
                        key={apt.id}
                        className={`text-xs p-1 rounded truncate cursor-pointer ${
                          apt.status === "confirmed"
                            ? "bg-green-100 text-green-700"
                            : apt.status === "pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : apt.status === "completed"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-red-100 text-red-700"
                        }`}
                      >
                        {apt.time} - {apt.patient}
                      </div>
                    ))}
                    {dayAppointments.length > 2 && (
                      <p className="text-xs text-slate-500">
                        +{dayAppointments.length - 2} more
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* List View */}
      {viewMode === "list" && (
        <Card>
          <Table
            columns={[
              {
                header: "Patient",
                render: (row) => (
                  <div className="flex items-center gap-3">
                    <Avatar name={row.patient} size="sm" />
                    <div>
                      <p className="font-medium text-slate-800">
                        {row.patient}
                      </p>
                      <p className="text-xs text-slate-500">{row.phone}</p>
                    </div>
                  </div>
                ),
              },
              {
                header: "Doctor",
                render: (row) => (
                  <div>
                    <p className="font-medium text-slate-800">{row.doctor}</p>
                    <p className="text-xs text-slate-500">{row.specialty}</p>
                  </div>
                ),
              },
              { header: "Date", key: "date" },
              { header: "Time", key: "time" },
              { header: "Type", key: "type" },
              {
                header: "Status",
                render: (row) => <StatusBadge status={row.status} />,
              },
              {
                header: "Actions",
                render: (row) => (
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost">
                      View
                    </Button>
                    {row.status === "pending" && (
                      <Button size="sm" variant="success">
                        Confirm
                      </Button>
                    )}
                    {row.status === "confirmed" && (
                      <Button size="sm" variant="secondary">
                        Check In
                      </Button>
                    )}
                  </div>
                ),
              },
            ]}
            data={filteredAppointments}
          />
        </Card>
      )}

      {/* Booking Modal */}
      <Modal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        title="Book New Appointment"
        size="lg"
      >
        <div className="space-y-4">
          <Input
            label="Patient Name"
            placeholder="Search or enter patient name..."
            icon={Users}
          />

          <div className="grid md:grid-cols-2 gap-4">
            <Input label="Appointment Date" type="date" icon={Calendar} />
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Select Doctor
              </label>
              <select className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none bg-white">
                {doctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.name} - {doctor.specialty}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Select Time
            </label>
            <div className="grid grid-cols-4 gap-2">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  className="px-3 py-2 rounded-xl border-2 border-slate-200 text-sm font-medium text-slate-700 hover:border-blue-500 hover:text-blue-600 transition-colors"
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Appointment Type
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {[
                "New Patient",
                "Follow-up",
                "Consultation",
                "Emergency",
                "Checkup",
              ].map((type) => (
                <button
                  key={type}
                  className="px-3 py-2 rounded-xl border-2 border-slate-200 text-sm font-medium text-slate-700 hover:border-blue-500 hover:text-blue-600 transition-colors"
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <Input
            label="Reason for Visit"
            placeholder="Describe the symptoms or reason..."
          />

          <div className="flex gap-3 pt-4">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => setShowBookingModal(false)}
            >
              Cancel
            </Button>
            <Button className="flex-1" icon={CheckCircle}>
              Book Appointment
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
