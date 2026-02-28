"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Users,
  Stethoscope,
  Calendar,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  MoreVertical,
  UserPlus,
  FileText,
  CreditCard,
  Settings,
  Bell,
  Search,
  Download,
  Filter,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  BarChart3,
  PieChart,
  TrendingDown,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RePieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import {
  StatCard,
  Card,
  StatusBadge,
  Avatar,
  Button,
  Table,
} from "../../components/ui";

// Mock Data
const statsData = [
  {
    title: "Total Patients",
    value: "2,847",
    icon: Users,
    trend: "up",
    trendValue: "+12%",
    color: "blue",
  },
  {
    title: "Total Doctors",
    value: "24",
    icon: Stethoscope,
    trend: "up",
    trendValue: "+2",
    color: "purple",
  },
  {
    title: "Monthly Appointments",
    value: "1,234",
    icon: Calendar,
    trend: "up",
    trendValue: "+18%",
    color: "green",
  },
  {
    title: "Revenue (Monthly)",
    value: "$48,500",
    icon: DollarSign,
    trend: "up",
    trendValue: "+8%",
    color: "orange",
  },
];

const monthlyData = [
  { month: "Jan", patients: 180, appointments: 240, revenue: 32000 },
  { month: "Feb", patients: 220, appointments: 290, revenue: 38000 },
  { month: "Mar", patients: 280, appointments: 350, revenue: 42000 },
  { month: "Apr", patients: 320, appointments: 410, revenue: 45000 },
  { month: "May", patients: 380, appointments: 480, revenue: 52000 },
  { month: "Jun", patients: 420, appointments: 540, revenue: 58000 },
];

const diseaseData = [
  { name: "Flu/Cold", cases: 342, percentage: 28 },
  { name: "Hypertension", cases: 186, percentage: 15 },
  { name: "Diabetes", cases: 154, percentage: 12 },
  { name: "Respiratory", cases: 128, percentage: 10 },
  { name: "Other", cases: 412, percentage: 35 },
];

const pieColors = ["#0ea5e9", "#8b5cf6", "#22c55e", "#f59e0b", "#64748b"];

const recentAppointments = [
  {
    id: 1,
    patient: "Muhammad Ali",
    doctor: "Dr. Sarah Ahmed",
    time: "10:00 AM",
    status: "confirmed",
  },
  {
    id: 2,
    patient: "Fatima Khan",
    doctor: "Dr. Ahmad Raza",
    time: "10:30 AM",
    status: "pending",
  },
  {
    id: 3,
    patient: "Ahmad Hassan",
    doctor: "Dr. Maryam Sultana",
    time: "11:00 AM",
    status: "completed",
  },
  {
    id: 4,
    patient: "Sara Ahmed",
    doctor: "Dr. Sarah Ahmed",
    time: "11:30 AM",
    status: "confirmed",
  },
  {
    id: 5,
    patient: "Omer Farooq",
    doctor: "Dr. Ahmad Raza",
    time: "12:00 PM",
    status: "cancelled",
  },
];

const recentPatients = [
  {
    id: 1,
    name: "Bilal Ahmed",
    age: 45,
    phone: "+92 300 1234567",
    lastVisit: "Today",
    status: "active",
  },
  {
    id: 2,
    name: "Aisha Malik",
    age: 32,
    phone: "+92 300 2345678",
    lastVisit: "Yesterday",
    status: "active",
  },
  {
    id: 3,
    name: "Hassan Khan",
    age: 28,
    phone: "+92 300 3456789",
    lastVisit: "2 days ago",
    status: "inactive",
  },
  {
    id: 4,
    name: " Fatima Noor",
    age: 55,
    phone: "+92 300 4567890",
    lastVisit: "Today",
    status: "active",
  },
];

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Ahmed",
    specialty: "Cardiologist",
    patients: 180,
    appointments: 145,
    rating: 4.9,
  },
  {
    id: 2,
    name: "Dr. Ahmad Raza",
    specialty: "General Physician",
    patients: 245,
    appointments: 198,
    rating: 4.8,
  },
  {
    id: 3,
    name: "Dr. Maryam Sultana",
    specialty: "Pediatrician",
    patients: 156,
    appointments: 132,
    rating: 4.7,
  },
  {
    id: 4,
    name: "Dr. Ali Hassan",
    specialty: "Dermatologist",
    patients: 98,
    appointments: 87,
    rating: 4.6,
  },
];

const subscriptionPlans = [
  {
    name: "Free",
    patients: "100",
    price: "$0",
    features: ["Basic Features", "Email Support"],
    color: "gray",
  },
  {
    name: "Pro",
    patients: "Unlimited",
    price: "$49",
    features: ["AI Diagnosis", "Analytics", "Priority Support"],
    color: "blue",
    popular: true,
  },
  {
    name: "Enterprise",
    patients: "Unlimited",
    price: "$149",
    features: ["Custom Integrations", "Dedicated Support", "Multi-branch"],
    color: "purple",
  },
];

// Custom Tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 rounded-xl shadow-lg border border-slate-200">
        <p className="font-semibold text-slate-800">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AdminDashboard() {
  const [timeRange, setTimeRange] = useState("month");

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-800">
            Admin Dashboard
          </h1>
          <p className="text-slate-500 mt-1">
            Welcome back! Here's what's happening at your clinic.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" icon={Download}>
            Export Report
          </Button>
          <Button icon={RefreshCw}>Refresh</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <Card
          className="lg:col-span-2"
          title="Appointments & Patients Overview"
          action={
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 bg-slate-100 rounded-lg text-sm font-medium text-slate-600"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
          }
        >
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                </linearGradient>
                <linearGradient
                  id="colorAppointments"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="patients"
                stroke="#0ea5e9"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorPatients)"
              />
              <Area
                type="monotone"
                dataKey="appointments"
                stroke="#22c55e"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorAppointments)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Disease Distribution */}
        <Card title="Most Common Diseases">
          <div className="space-y-4">
            {diseaseData.map((disease, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-slate-700">
                      {disease.name}
                    </span>
                    <span className="text-sm text-slate-500">
                      {disease.cases}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${disease.percentage}%`,
                        backgroundColor: pieColors[index],
                      }}
                    />
                  </div>
                </div>
                <span className="text-sm font-semibold text-slate-600 w-12 text-right">
                  {disease.percentage}%
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Revenue & Doctor Performance */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card title="Revenue Trend">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="revenue" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Doctor Performance */}
        <Card
          title="Top Performing Doctors"
          action={
            <Link
              href="/doctors"
              className="text-sm text-blue-600 font-medium hover:text-blue-700"
            >
              View All
            </Link>
          }
        >
          <div className="space-y-4">
            {doctors.map((doctor, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors"
              >
                <Avatar name={doctor.name} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-800 truncate">
                    {doctor.name}
                  </p>
                  <p className="text-sm text-slate-500">{doctor.specialty}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-800">
                    {doctor.appointments}
                  </p>
                  <p className="text-xs text-slate-500">Appointments</p>
                </div>
                <div className="flex items-center gap-1 text-amber-500">
                  <span className="text-sm font-semibold">{doctor.rating}</span>
                  <span>★</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Activity & Subscription */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Appointments */}
        <Card
          className="lg:col-span-2"
          title="Recent Appointments"
          action={
            <Link
              href="/appointments"
              className="text-sm text-blue-600 font-medium hover:text-blue-700"
            >
              View All
            </Link>
          }
        >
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
              { header: "Time", key: "time" },
              {
                header: "Status",
                render: (row) => <StatusBadge status={row.status} />,
              },
            ]}
            data={recentAppointments}
          />
        </Card>

        {/* Subscription Plans */}
        <Card title="Subscription Plans">
          <div className="space-y-4">
            {subscriptionPlans.map((plan, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl border-2 transition-all ${
                  plan.popular
                    ? "border-blue-500 bg-blue-50/50"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-slate-800">
                    {plan.name}
                  </span>
                  {plan.popular && (
                    <span className="px-2 py-0.5 bg-blue-500 text-white text-xs rounded-full">
                      Popular
                    </span>
                  )}
                </div>
                <p className="text-2xl font-bold text-slate-800">
                  {plan.price}
                  <span className="text-sm font-normal text-slate-500">
                    /month
                  </span>
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  {plan.patients} patients
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {plan.features.slice(0, 2).map((feature, i) => (
                    <span
                      key={i}
                      className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-lg"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <Button variant="secondary" className="w-full mt-4" icon={CreditCard}>
            Manage Subscription
          </Button>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card title="Quick Actions">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Link
            href="/patients/new"
            className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-blue-50 hover:bg-blue-100 transition-colors group"
          >
            <div className="p-3 bg-blue-500 rounded-xl group-hover:scale-110 transition-transform">
              <UserPlus className="w-6 h-6 text-white" />
            </div>
            <span className="font-medium text-slate-700">Add Patient</span>
          </Link>
          <Link
            href="/doctors/new"
            className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-purple-50 hover:bg-purple-100 transition-colors group"
          >
            <div className="p-3 bg-purple-500 rounded-xl group-hover:scale-110 transition-transform">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <span className="font-medium text-slate-700">Add Doctor</span>
          </Link>
          <Link
            href="/appointments/new"
            className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-green-50 hover:bg-green-100 transition-colors group"
          >
            <div className="p-3 bg-green-500 rounded-xl group-hover:scale-110 transition-transform">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <span className="font-medium text-slate-700">New Appointment</span>
          </Link>
          <Link
            href="/analytics"
            className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-orange-50 hover:bg-orange-100 transition-colors group"
          >
            <div className="p-3 bg-orange-500 rounded-xl group-hover:scale-110 transition-transform">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <span className="font-medium text-slate-700">View Analytics</span>
          </Link>
        </div>
      </Card>
    </div>
  );
}
