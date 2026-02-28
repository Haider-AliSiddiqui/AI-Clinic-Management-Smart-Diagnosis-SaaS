"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Users,
  Calendar,
  FileText,
  Brain,
  Activity,
  Clock,
  TrendingUp,
  Stethoscope,
  Pill,
  AlertCircle,
  CheckCircle,
  MessageSquare,
  Video,
  Phone,
  MapPin,
  ChevronRight,
  Heart,
  Thermometer,
  Activity as HeartRate,
  Droplets,
  Scale,
  Search,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  Sparkles,
  FlaskConical,
  FileSignature,
  ClipboardList,
  UserPlus,
  ArrowRight,
  Download,
  Printer,
  Send,
  RefreshCw,
  Star,
  Clock3,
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
  PieChart,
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
  Input,
  Modal,
  ProgressBar,
} from "../../components/ui";

// Mock Data
const todayAppointments = [
  {
    id: 1,
    patient: "Muhammad Ali",
    age: 45,
    time: "09:00 AM",
    type: "Follow-up",
    status: "completed",
    reason: "Blood pressure check",
  },
  {
    id: 2,
    patient: "Fatima Khan",
    age: 32,
    time: "09:30 AM",
    type: "New Patient",
    status: "in_progress",
    reason: "General checkup",
  },
  {
    id: 3,
    patient: "Ahmad Hassan",
    age: 28,
    time: "10:00 AM",
    type: "Consultation",
    status: "confirmed",
    reason: "Chest pain",
  },
  {
    id: 4,
    patient: "Sara Ahmed",
    age: 55,
    time: "10:30 AM",
    type: "Follow-up",
    status: "confirmed",
    reason: "Diabetes review",
  },
  {
    id: 5,
    patient: "Omer Farooq",
    age: 40,
    time: "11:00 AM",
    type: "Emergency",
    status: "pending",
    reason: "Acute symptoms",
  },
  {
    id: 6,
    patient: "Bilal Shah",
    age: 50,
    time: "11:30 AM",
    type: "Follow-up",
    status: "confirmed",
    reason: "Cardiac review",
  },
];

const recentPatients = [
  {
    id: 1,
    name: "Hassan Khan",
    age: 35,
    condition: "Hypertension",
    lastVisit: "2 days ago",
    avatar: "HK",
  },
  {
    id: 2,
    name: "Aisha Malik",
    age: 28,
    condition: "Flu",
    lastVisit: "1 week ago",
    avatar: "AM",
  },
  {
    id: 3,
    name: "Rashid Ahmed",
    age: 52,
    condition: "Diabetes Type 2",
    lastVisit: "3 days ago",
    avatar: "RA",
  },
  {
    id: 4,
    name: " Fatima Noor",
    age: 45,
    condition: "Asthma",
    lastVisit: "Yesterday",
    avatar: "FN",
  },
];

const monthlyStats = [
  { week: "Week 1", patients: 28, appointments: 35 },
  { week: "Week 2", patients: 32, appointments: 42 },
  { week: "Week 3", patients: 25, appointments: 38 },
  { week: "Week 4", patients: 30, appointments: 45 },
];

const patientRiskData = [
  { name: "Low Risk", value: 65, color: "#22c55e" },
  { name: "Medium Risk", value: 25, color: "#f59e0b" },
  { name: "High Risk", value: 10, color: "#ef4444" },
];

const upcomingTasks = [
  {
    id: 1,
    title: "Review lab results - Fatima Khan",
    type: "lab",
    urgent: true,
  },
  {
    id: 2,
    title: "Complete prescription - Ahmad Hassan",
    type: "prescription",
    urgent: false,
  },
  { id: 3, title: "Follow-up call - Sara Ahmed", type: "call", urgent: false },
  { id: 4, title: "Update medical records", type: "records", urgent: false },
];

const quickPrescriptions = [
  {
    id: 1,
    name: "Panadol 500mg",
    dosage: "1 tablet 3x daily",
    duration: "5 days",
  },
  { id: 2, name: "Amoxicillin 250mg", dosage: "2x daily", duration: "7 days" },
  {
    id: 3,
    name: "Omeprazole 20mg",
    dosage: "1 tablet before breakfast",
    duration: "14 days",
  },
  {
    id: 4,
    name: "Metformin 500mg",
    dosage: "1 tablet with dinner",
    duration: "30 days",
  },
];

// Custom Tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-xl shadow-lg border border-slate-200">
        <p className="font-semibold text-slate-800">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function DoctorDashboard() {
  const [showAIPanel, setShowAIPanel] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleStartConsultation = (appointment) => {
    setSelectedPatient(appointment);
    setShowAIPanel(true);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-800">
            Doctor Dashboard
          </h1>
          <p className="text-slate-500 mt-1">
            Welcome Dr. Sarah Ahmed! You have{" "}
            {
              todayAppointments.filter(
                (a) => a.status === "confirmed" || a.status === "pending",
              ).length
            }{" "}
            appointments today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/ai-diagnosis">
            <Button variant="secondary" icon={Sparkles}>
              AI Symptom Checker
            </Button>
          </Link>
          <Button icon={Calendar}>My Schedule</Button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Today's Appointments"
          value={todayAppointments.length}
          icon={Calendar}
          trend="up"
          trendValue="+3"
          color="blue"
        />
        <StatCard
          title="Patients This Month"
          value="142"
          icon={Users}
          trend="up"
          trendValue="+12%"
          color="green"
        />
        <StatCard
          title="Pending Reviews"
          value="8"
          icon={FileText}
          trend="down"
          trendValue="-2"
          color="orange"
        />
        <StatCard
          title="Avg. Consultation Time"
          value="18 min"
          icon={Clock}
          color="purple"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <div className="lg:col-span-2 space-y-6">
          <Card
            title="Today's Schedule"
            action={
              <Link
                href="/schedule"
                className="text-sm text-blue-600 font-medium hover:text-blue-700"
              >
                View Full Schedule
              </Link>
            }
          >
            <div className="space-y-3">
              {todayAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-sm transition-all"
                >
                  <div className="text-center min-w-[60px]">
                    <p className="text-lg font-bold text-slate-800">
                      {appointment.time}
                    </p>
                    <p className="text-xs text-slate-500">{appointment.type}</p>
                  </div>
                  <div className="w-px h-12 bg-slate-200" />
                  <Avatar name={appointment.patient} />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-800">
                      {appointment.patient}
                    </p>
                    <p className="text-sm text-slate-500">
                      {appointment.reason} • {appointment.age} years
                    </p>
                  </div>
                  <StatusBadge status={appointment.status} />
                  <div className="flex gap-2">
                    {appointment.status === "confirmed" && (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => handleStartConsultation(appointment)}
                      >
                        Start
                      </Button>
                    )}
                    {appointment.status === "in_progress" && (
                      <Button size="sm" variant="success">
                        Continue
                      </Button>
                    )}
                    {appointment.status === "completed" && (
                      <Button size="sm" variant="secondary">
                        View
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Performance Chart */}
          <Card title="Monthly Performance">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="week" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="patients"
                  fill="#0ea5e9"
                  radius={[8, 8, 0, 0]}
                  name="Patients"
                />
                <Bar
                  dataKey="appointments"
                  fill="#22c55e"
                  radius={[8, 8, 0, 0]}
                  name="Appointments"
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Quick Tasks */}
          <Card title="Tasks & Reminders">
            <div className="space-y-3">
              {upcomingTasks.map((task) => (
                <div
                  key={task.id}
                  className={`flex items-center gap-3 p-3 rounded-xl ${
                    task.urgent
                      ? "bg-red-50 border border-red-200"
                      : "bg-slate-50"
                  }`}
                >
                  <div
                    className={`p-2 rounded-lg ${task.urgent ? "bg-red-100" : "bg-slate-200"}`}
                  >
                    <AlertCircle
                      className={`w-4 h-4 ${task.urgent ? "text-red-600" : "text-slate-600"}`}
                    />
                  </div>
                  <p
                    className={`text-sm flex-1 ${task.urgent ? "text-red-800 font-medium" : "text-slate-700"}`}
                  >
                    {task.title}
                  </p>
                  {task.urgent && (
                    <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-full">
                      Urgent
                    </span>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Prescriptions */}
          <Card
            title="Quick Prescriptions"
            action={
              <Link
                href="/prescriptions/new"
                className="text-sm text-blue-600 font-medium hover:text-blue-700"
              >
                New Rx
              </Link>
            }
          >
            <div className="space-y-2">
              {quickPrescriptions.map((rx) => (
                <div
                  key={rx.id}
                  className="p-3 bg-slate-50 rounded-xl hover:bg-slate-100 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Pill className="w-4 h-4 text-blue-500" />
                    <span className="font-medium text-slate-800 text-sm">
                      {rx.name}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {rx.dosage} • {rx.duration}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          {/* Patient Risk Distribution */}
          <Card title="Patient Risk Overview">
            <div className="flex items-center gap-4">
              <ResponsiveContainer width="50%" height={120}>
                <PieChart>
                  <Pie
                    data={patientRiskData}
                    cx="50%"
                    cy="50%"
                    innerRadius={30}
                    outerRadius={50}
                    dataKey="value"
                  >
                    {patientRiskData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {patientRiskData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-slate-600">{item.name}</span>
                    <span className="text-sm font-semibold text-slate-800 ml-auto">
                      {item.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Recent Patients */}
      <Card
        title="Recent Patients"
        action={
          <Link
            href="/patients"
            className="text-sm text-blue-600 font-medium hover:text-blue-700"
          >
            View All Patients
          </Link>
        }
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {recentPatients.map((patient) => (
            <div
              key={patient.id}
              className="p-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-3">
                <Avatar name={patient.name} color="blue" />
                <div>
                  <p className="font-semibold text-slate-800">{patient.name}</p>
                  <p className="text-sm text-slate-500">{patient.age} years</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 mb-2">{patient.condition}</p>
              <p className="text-xs text-slate-400">{patient.lastVisit}</p>
              <div className="flex gap-2 mt-3">
                <Button
                  size="sm"
                  variant="secondary"
                  className="flex-1"
                  icon={FileText}
                >
                  Records
                </Button>
                <Button
                  size="sm"
                  variant="primary"
                  className="flex-1"
                  icon={ClipboardList}
                >
                  New Rx
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* AI Assistant Panel Modal */}
      <Modal
        isOpen={showAIPanel}
        onClose={() => setShowAIPanel(false)}
        title="AI Diagnosis Assistant"
        size="xl"
      >
        {selectedPatient && (
          <div className="space-y-6">
            {/* Patient Info */}
            <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl">
              <Avatar name={selectedPatient.patient} size="lg" />
              <div>
                <p className="text-lg font-semibold text-slate-800">
                  {selectedPatient.patient}
                </p>
                <p className="text-sm text-slate-600">
                  {selectedPatient.age} years • {selectedPatient.reason}
                </p>
              </div>
            </div>

            {/* AI Analysis */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-purple-50 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  <h4 className="font-semibold text-purple-800">
                    Possible Conditions
                  </h4>
                </div>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <span className="w-2 h-2 bg-purple-500 rounded-full" />
                    Upper Respiratory Infection (75%)
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <span className="w-2 h-2 bg-slate-400 rounded-full" />
                    Allergic Rhinitis (45%)
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <span className="w-2 h-2 bg-slate-400 rounded-full" />
                    Viral Pharyngitis (30%)
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-green-50 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-5 h-5 text-green-600" />
                  <h4 className="font-semibold text-green-800">
                    Risk Assessment
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    Low Risk
                  </span>
                  <span className="text-sm text-slate-600">
                    No immediate concern
                  </span>
                </div>
              </div>
            </div>

            {/* Suggested Tests */}
            <div className="p-4 bg-slate-50 rounded-xl">
              <div className="flex items-center gap-2 mb-3">
                <FlaskConical className="w-5 h-5 text-slate-600" />
                <h4 className="font-semibold text-slate-800">
                  Suggested Tests
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  "Complete Blood Count",
                  "CRP Test",
                  "Chest X-Ray",
                  "Throat Swab",
                ].map((test, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm"
                  >
                    {test}
                  </span>
                ))}
              </div>
            </div>

            {/* Patient-Friendly Explanation */}
            <div className="p-4 bg-blue-50 rounded-xl">
              <div className="flex items-center gap-2 mb-3">
                <MessageSquare className="w-5 h-5 text-blue-600" />
                <h4 className="font-semibold text-blue-800">
                  Patient Explanation
                </h4>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                Based on the symptoms (fever, cough, fatigue), the patient
                likely has a common viral infection. Rest, plenty of fluids, and
                over-the-counter medication for symptom relief are recommended.
                If symptoms persist for more than 7 days, please follow up.
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-xs text-slate-500">Language:</span>
                <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">
                  English
                </span>
                <button className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded hover:bg-slate-200">
                  Translate to Urdu
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                variant="secondary"
                className="flex-1"
                icon={FileSignature}
                onClick={() => setShowAIPanel(false)}
              >
                Create Prescription
              </Button>
              <Button className="flex-1" icon={CheckCircle}>
                Confirm Diagnosis
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
