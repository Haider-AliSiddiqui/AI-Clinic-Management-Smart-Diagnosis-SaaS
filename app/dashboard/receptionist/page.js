"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Users,
  Calendar,
  Clock,
  Search,
  UserPlus,
  Phone,
  Video,
  MessageSquare,
  Filter,
  Download,
  ChevronLeft,
  ChevronRight,
  Plus,
  CheckCircle,
  XCircle,
  AlertCircle,
  MapPin,
  Mail,
  ArrowRight,
  RefreshCw,
  CalendarDays,
  List,
  Grid3X3,
  Bell,
  Settings,
  LogOut,
  Menu,
  Stethoscope,
  FileText,
  Activity,
  CreditCard,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  StatCard,
  Card,
  StatusBadge,
  Avatar,
  Button,
  Input,
  Modal,
  Table,
} from "../../components/ui";

// Mock Data
const todaySchedule = [
  {
    id: 1,
    time: "09:00 AM",
    patient: "Muhammad Ali",
    doctor: "Dr. Sarah Ahmed",
    status: "checked_in",
    type: "Follow-up",
  },
  {
    id: 2,
    time: "09:30 AM",
    patient: "Fatima Khan",
    doctor: "Dr. Ahmad Raza",
    status: "waiting",
    type: "New Patient",
  },
  {
    id: 3,
    time: "10:00 AM",
    patient: "Ahmad Hassan",
    doctor: "Dr. Sarah Ahmed",
    status: "confirmed",
    type: "Consultation",
  },
  {
    id: 4,
    time: "10:30 AM",
    patient: "Sara Ahmed",
    doctor: "Dr. Maryam Sultana",
    status: "pending",
    type: "Follow-up",
  },
  {
    id: 5,
    time: "11:00 AM",
    patient: "Omer Farooq",
    doctor: "Dr. Ahmad Raza",
    status: "confirmed",
    type: "Emergency",
  },
  {
    id: 6,
    time: "11:30 AM",
    patient: "Bilal Shah",
    doctor: "Dr. Sarah Ahmed",
    status: "pending",
    type: "Checkup",
  },
  {
    id: 7,
    time: "12:00 PM",
    patient: "Aisha Malik",
    doctor: "Dr. Maryam Sultana",
    status: "pending",
    type: "New Patient",
  },
];

const weeklyAppointments = [
  { day: "Mon", count: 24 },
  { day: "Tue", count: 28 },
  { day: "Wed", count: 32 },
  { day: "Thu", count: 26 },
  { day: "Fri", count: 30 },
  { day: "Sat", count: 18 },
  { day: "Sun", count: 0 },
];

const recentPatients = [
  {
    id: 1,
    name: "Bilal Ahmed",
    phone: "+92 300 1234567",
    email: "bilal@email.com",
    lastVisit: "Today",
    appointments: 5,
  },
  {
    id: 2,
    name: "Aisha Malik",
    phone: "+92 300 2345678",
    email: "aisha@email.com",
    lastVisit: "Yesterday",
    appointments: 3,
  },
  {
    id: 3,
    name: "Hassan Khan",
    phone: "+92 300 3456789",
    email: "hassan@email.com",
    lastVisit: "2 days ago",
    appointments: 8,
  },
  {
    id: 4,
    name: "Fatima Noor",
    phone: "+92 300 4567890",
    email: "fatima@email.com",
    lastVisit: "Today",
    appointments: 2,
  },
];

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Ahmed",
    specialty: "Cardiologist",
    available: true,
    nextSlot: "2:00 PM",
  },
  {
    id: 2,
    name: "Dr. Ahmad Raza",
    specialty: "General Physician",
    available: true,
    nextSlot: "1:30 PM",
  },
  {
    id: 3,
    name: "Dr. Maryam Sultana",
    specialty: "Pediatrician",
    available: false,
    nextSlot: "Tomorrow",
  },
  {
    id: 4,
    name: "Dr. Ali Hassan",
    specialty: "Dermatologist",
    available: true,
    nextSlot: "3:00 PM",
  },
];

const upcomingAppointments = [
  {
    id: 1,
    patient: "Muhammad Ali",
    doctor: "Dr. Sarah Ahmed",
    date: "Today",
    time: "02:00 PM",
    status: "confirmed",
  },
  {
    id: 2,
    patient: "Sara Ahmed",
    doctor: "Dr. Ahmad Raza",
    date: "Today",
    time: "03:30 PM",
    status: "pending",
  },
  {
    id: 3,
    patient: "Omer Farooq",
    doctor: "Dr. Sarah Ahmed",
    date: "Tomorrow",
    time: "10:00 AM",
    status: "confirmed",
  },
];

// Calendar Days
const getDaysInMonth = (year, month) => {
  return new Date(year, month + 1, 0).getDate();
};

const getFirstDayOfMonth = (year, month) => {
  return new Date(year, month, 1).getDay();
};

export default function ReceptionistDashboard() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showNewPatientModal, setShowNewPatientModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [viewMode, setViewMode] = useState("list"); // list, calendar
  const [searchQuery, setSearchQuery] = useState("");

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

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "checked_in":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "waiting":
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case "confirmed":
        return <CheckCircle className="w-4 h-4 text-blue-500" />;
      case "pending":
        return <AlertCircle className="w-4 h-4 text-orange-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-slate-400" />;
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "checked_in":
        return "Checked In";
      case "waiting":
        return "Waiting";
      case "confirmed":
        return "Confirmed";
      case "pending":
        return "Pending";
      default:
        return status;
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-800">
            Receptionist Dashboard
          </h1>
          <p className="text-slate-500 mt-1">
            Welcome back! Manage appointments and patient registrations.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" icon={RefreshCw}>
            Refresh
          </Button>
          <Button icon={UserPlus} onClick={() => setShowNewPatientModal(true)}>
            Register Patient
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Today's Appointments"
          value={todaySchedule.length}
          icon={Calendar}
          trend="up"
          trendValue="+5"
          color="blue"
        />
        <StatCard
          title="Patients Waiting"
          value={todaySchedule.filter((s) => s.status === "waiting").length}
          icon={Clock}
          color="orange"
        />
        <StatCard
          title="Checked In"
          value={todaySchedule.filter((s) => s.status === "checked_in").length}
          icon={CheckCircle}
          color="green"
        />
        <StatCard
          title="Total Patients"
          value="2,847"
          icon={Users}
          trend="up"
          trendValue="+12%"
          color="purple"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Schedule */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Schedule */}
          <Card
            title="Today's Schedule"
            action={
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg ${viewMode === "list" ? "bg-blue-100 text-blue-600" : "text-slate-400 hover:text-slate-600"}`}
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("calendar")}
                  className={`p-2 rounded-lg ${viewMode === "calendar" ? "bg-blue-100 text-blue-600" : "text-slate-400 hover:text-slate-600"}`}
                >
                  <CalendarDays className="w-4 h-4" />
                </button>
              </div>
            }
          >
            {viewMode === "list" ? (
              <div className="space-y-3">
                {todaySchedule.map((slot) => (
                  <div
                    key={slot.id}
                    className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-blue-300 transition-all"
                  >
                    <div className="text-center min-w-[70px]">
                      <p className="text-lg font-bold text-slate-800">
                        {slot.time}
                      </p>
                      <p className="text-xs text-slate-500">{slot.type}</p>
                    </div>
                    <div className="w-px h-12 bg-slate-200" />
                    <Avatar name={slot.patient} />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-slate-800">
                        {slot.patient}
                      </p>
                      <p className="text-sm text-slate-500">{slot.doctor}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(slot.status)}
                      <span
                        className={`text-sm font-medium ${
                          slot.status === "checked_in"
                            ? "text-green-600"
                            : slot.status === "waiting"
                              ? "text-yellow-600"
                              : slot.status === "confirmed"
                                ? "text-blue-600"
                                : "text-orange-600"
                        }`}
                      >
                        {getStatusLabel(slot.status)}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      {slot.status === "confirmed" && (
                        <Button size="sm" variant="success">
                          Check In
                        </Button>
                      )}
                      {slot.status === "waiting" && (
                        <Button size="sm" variant="primary">
                          Call In
                        </Button>
                      )}
                      {slot.status === "checked_in" && (
                        <Button size="sm" variant="secondary">
                          View
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Calendar View */
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-slate-800">
                    {monthNames[month]} {year}
                  </h3>
                  <div className="flex gap-2">
                    <button
                      onClick={prevMonth}
                      className="p-2 hover:bg-slate-100 rounded-lg"
                    >
                      <ChevronLeft className="w-5 h-5 text-slate-600" />
                    </button>
                    <button
                      onClick={nextMonth}
                      className="p-2 hover:bg-slate-100 rounded-lg"
                    >
                      <ChevronRight className="w-5 h-5 text-slate-600" />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                    (day) => (
                      <div
                        key={day}
                        className="text-center text-sm font-medium text-slate-500 py-2"
                      >
                        {day}
                      </div>
                    ),
                  )}
                  {Array.from({ length: firstDay }).map((_, i) => (
                    <div key={`empty-${i}`} className="p-2" />
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1;
                    const isToday =
                      day === new Date().getDate() &&
                      month === new Date().getMonth() &&
                      year === new Date().getFullYear();
                    const hasAppointments =
                      todaySchedule.length > 0 && day <= 7;

                    return (
                      <button
                        key={day}
                        className={`p-2 rounded-lg text-sm transition-all ${
                          isToday
                            ? "bg-blue-500 text-white font-bold"
                            : "hover:bg-slate-100 text-slate-700"
                        }`}
                      >
                        {day}
                        {hasAppointments && (
                          <span className="block w-1 h-1 bg-green-500 rounded-full mx-auto mt-1" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </Card>

          {/* Weekly Overview */}
          <Card title="Weekly Overview">
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={weeklyAppointments}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#0ea5e9"
                  strokeWidth={3}
                  dot={{ fill: "#0ea5e9" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Quick Booking */}
          <Card title="Quick Actions">
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowNewPatientModal(true)}
                className="flex flex-col items-center gap-2 p-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors"
              >
                <div className="p-3 bg-blue-500 rounded-xl">
                  <UserPlus className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-slate-700">
                  Register Patient
                </span>
              </button>
              <button
                onClick={() => setShowBookingModal(true)}
                className="flex flex-col items-center gap-2 p-4 bg-green-50 hover:bg-green-100 rounded-xl transition-colors"
              >
                <div className="p-3 bg-green-500 rounded-xl">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-slate-700">
                  Book Appointment
                </span>
              </button>
              <Link
                href="/patients"
                className="flex flex-col items-center gap-2 p-4 bg-purple-50 hover:bg-purple-100 rounded-xl transition-colors"
              >
                <div className="p-3 bg-purple-500 rounded-xl">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-slate-700">
                  Patient List
                </span>
              </Link>
              <Link
                href="/appointments"
                className="flex flex-col items-center gap-2 p-4 bg-orange-50 hover:bg-orange-100 rounded-xl transition-colors"
              >
                <div className="p-3 bg-orange-500 rounded-xl">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-slate-700">
                  All Appointments
                </span>
              </Link>
            </div>
          </Card>

          {/* Doctor Availability */}
          <Card title="Doctor Availability">
            <div className="space-y-3">
              {doctors.map((doctor) => (
                <div
                  key={doctor.id}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <Avatar name={doctor.name} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-800 text-sm truncate">
                      {doctor.name}
                    </p>
                    <p className="text-xs text-slate-500">{doctor.specialty}</p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium ${
                        doctor.available ? "text-green-600" : "text-red-500"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${doctor.available ? "bg-green-500" : "bg-red-500"}`}
                      />
                      {doctor.available ? "Available" : "Busy"}
                    </span>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Next: {doctor.nextSlot}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Button
              variant="secondary"
              className="w-full mt-4"
              icon={Stethoscope}
            >
              View All Doctors
            </Button>
          </Card>

          {/* Recent Patients */}
          <Card title="Recent Patients">
            <div className="space-y-3">
              {recentPatients.map((patient) => (
                <div
                  key={patient.id}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <Avatar name={patient.name} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-800 text-sm truncate">
                      {patient.name}
                    </p>
                    <p className="text-xs text-slate-500">{patient.phone}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Upcoming Appointments */}
      <Card title="Upcoming Appointments">
        <Table
          columns={[
            {
              header: "Patient",
              render: (row) => (
                <div className="flex items-center gap-3">
                  <Avatar name={row.patient} size="sm" />
                  <span className="font-medium text-slate-800">
                    {row.patient}
                  </span>
                </div>
              ),
            },
            { header: "Doctor", key: "doctor" },
            { header: "Date", key: "date" },
            { header: "Time", key: "time" },
            {
              header: "Status",
              render: (row) => <StatusBadge status={row.status} />,
            },
            {
              header: "Actions",
              render: (row) => (
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost">
                    Edit
                  </Button>
                  <Button size="sm" variant="ghost">
                    Cancel
                  </Button>
                </div>
              ),
            },
          ]}
          data={upcomingAppointments}
        />
      </Card>

      {/* New Patient Modal */}
      <Modal
        isOpen={showNewPatientModal}
        onClose={() => setShowNewPatientModal(false)}
        title="Register New Patient"
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              placeholder="Enter full name"
              icon={Users}
            />
            <Input
              label="Phone Number"
              placeholder="+92 300 1234567"
              icon={Phone}
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <Input label="Email" placeholder="email@example.com" icon={Mail} />
            <Input label="Date of Birth" type="date" />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Gender
              </label>
              <select className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none bg-white">
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <Input label="Address" placeholder="Enter address" icon={MapPin} />
          </div>
          <Input
            label="Medical History"
            placeholder="Any known conditions, allergies, etc."
          />
          <div className="flex gap-3 pt-4">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => setShowNewPatientModal(false)}
            >
              Cancel
            </Button>
            <Button className="flex-1" icon={CheckCircle}>
              Register Patient
            </Button>
          </div>
        </div>
      </Modal>

      {/* Booking Modal */}
      <Modal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        title="Book Appointment"
        size="lg"
      >
        <div className="space-y-4">
          <Input
            label="Patient Name"
            placeholder="Search patient..."
            icon={Search}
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
          <div className="grid md:grid-cols-2 gap-4">
            <Input label="Time" type="time" icon={Clock} />
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Appointment Type
              </label>
              <select className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none bg-white">
                <option>New Patient</option>
                <option>Follow-up</option>
                <option>Consultation</option>
                <option>Emergency</option>
                <option>Checkup</option>
              </select>
            </div>
          </div>
          <Input
            label="Reason for Visit"
            placeholder="Describe the symptoms or reason"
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
