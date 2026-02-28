"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Users,
  Calendar,
  FileText,
  Heart,
  Activity,
  Clock,
  Download,
  Printer,
  Send,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Stethoscope,
  Pill,
  AlertCircle,
  CheckCircle,
  Clock3,
  ArrowRight,
  Sparkles,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  Camera,
  FileSignature,
  MessageSquare,
  Shield,
  CreditCard,
  TrendingUp,
  Droplets,
  Scale,
  Thermometer,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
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
const patientInfo = {
  name: "Muhammad Ali",
  email: "muhammad.ali@email.com",
  phone: "+92 300 1234567",
  age: 45,
  gender: "Male",
  bloodType: "A+",
  weight: "78 kg",
  height: "175 cm",
  address: "123 Main Street, Lahore, Pakistan",
  emergencyContact: "+92 300 9876543 (Wife)",
  allergies: ["Penicillin", "Pollen"],
  conditions: ["Hypertension", "Type 2 Diabetes"],
};

const appointments = [
  {
    id: 1,
    doctor: "Dr. Sarah Ahmed",
    specialty: "Cardiologist",
    date: "2025-01-20",
    time: "10:00 AM",
    status: "confirmed",
    type: "Follow-up",
  },
  {
    id: 2,
    doctor: "Dr. Ahmad Raza",
    specialty: "General Physician",
    date: "2025-01-15",
    time: "02:30 PM",
    status: "completed",
    type: "Checkup",
  },
  {
    id: 3,
    doctor: "Dr. Maryam Sultana",
    specialty: "Dermatologist",
    date: "2025-01-10",
    time: "11:00 AM",
    status: "completed",
    type: "Consultation",
  },
];

const prescriptions = [
  {
    id: 1,
    doctor: "Dr. Sarah Ahmed",
    date: "2025-01-15",
    medicines: ["Metformin 500mg", "Amlodipine 5mg", "Aspirin 75mg"],
    status: "active",
  },
  {
    id: 2,
    doctor: "Dr. Ahmad Raza",
    date: "2025-01-05",
    medicines: ["Panadol 500mg", "Vitamin D"],
    status: "completed",
  },
  {
    id: 3,
    doctor: "Dr. Sarah Ahmed",
    date: "2024-12-20",
    medicines: ["Metformin 500mg", "Lisinopril 10mg"],
    status: "completed",
  },
];

const healthMetrics = [
  { month: "Aug", bp: "130/85", sugar: "142", weight: 80 },
  { month: "Sep", bp: "128/82", sugar: "138", weight: 79 },
  { month: "Oct", bp: "125/80", sugar: "135", weight: 78 },
  { month: "Nov", bp: "122/78", sugar: "130", weight: 78 },
  { month: "Dec", bp: "120/75", sugar: "128", weight: 77 },
  { month: "Jan", bp: "118/75", sugar: "125", weight: 78 },
];

const notifications = [
  {
    id: 1,
    title: "Appointment Reminder",
    message: "Your appointment with Dr. Sarah Ahmed is tomorrow at 10:00 AM",
    time: "2 hours ago",
    unread: true,
  },
  {
    id: 2,
    title: "Prescription Ready",
    message: "Your prescription from Dr. Ahmad Raza is ready for pickup",
    time: "1 day ago",
    unread: true,
  },
  {
    id: 3,
    title: "Health Tips",
    message: "Remember to take your medications regularly",
    time: "2 days ago",
    unread: false,
  },
];

export default function PatientDashboard() {
  const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);
  const [selectedPrescription, setSelectedPrescription] = useState(null);

  const viewPrescription = (prescription) => {
    setSelectedPrescription(prescription);
    setShowPrescriptionModal(true);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar name={patientInfo.name} size="xl" />
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-800">
              {patientInfo.name}
            </h1>
            <p className="text-slate-500">
              {patientInfo.age} years • {patientInfo.gender} • Blood Type:{" "}
              {patientInfo.bloodType}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" icon={Bell}>
            Notifications
          </Button>
          <Button variant="secondary" icon={Settings}>
            Settings
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Upcoming Appointments"
          value={appointments.filter((a) => a.status === "confirmed").length}
          icon={Calendar}
          color="blue"
        />
        <StatCard
          title="Active Prescriptions"
          value={prescriptions.filter((p) => p.status === "active").length}
          icon={Pill}
          color="green"
        />
        <StatCard
          title="Total Visits"
          value="12"
          icon={Stethoscope}
          color="purple"
        />
        <StatCard
          title="Health Score"
          value="85%"
          icon={Activity}
          trend="up"
          trendValue="+5%"
          color="orange"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upcoming Appointments */}
          <Card
            title="My Appointments"
            action={
              <Link
                href="/appointments"
                className="text-sm text-blue-600 font-medium hover:text-blue-700"
              >
                View All
              </Link>
            }
          >
            <div className="space-y-4">
              {appointments
                .filter((a) => a.status !== "completed")
                .map((appointment) => (
                  <div
                    key={appointment.id}
                    className="flex items-center gap-4 p-4 rounded-xl border border-slate-200"
                  >
                    <div className="p-3 bg-blue-100 rounded-xl">
                      <Calendar className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-800">
                        {appointment.doctor}
                      </p>
                      <p className="text-sm text-slate-500">
                        {appointment.specialty}
                      </p>
                      <div className="flex items-center gap-3 mt-2 text-sm text-slate-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {appointment.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {appointment.time}
                        </span>
                      </div>
                    </div>
                    <StatusBadge status={appointment.status} />
                  </div>
                ))}
              {appointments.filter((a) => a.status !== "completed").length ===
                0 && (
                <p className="text-center text-slate-500 py-4">
                  No upcoming appointments
                </p>
              )}
            </div>
          </Card>

          {/* Prescriptions */}
          <Card
            title="My Prescriptions"
            action={
              <Link
                href="/prescriptions"
                className="text-sm text-blue-600 font-medium hover:text-blue-700"
              >
                View All
              </Link>
            }
          >
            <div className="space-y-4">
              {prescriptions.map((prescription) => (
                <div
                  key={prescription.id}
                  className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-blue-300 transition-colors"
                >
                  <div
                    className={`p-3 rounded-xl ${prescription.status === "active" ? "bg-green-100" : "bg-slate-100"}`}
                  >
                    <FileText
                      className={`w-6 h-6 ${prescription.status === "active" ? "text-green-600" : "text-slate-600"}`}
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-800">
                      {prescription.doctor}
                    </p>
                    <p className="text-sm text-slate-500">
                      {prescription.date}
                    </p>
                    <p className="text-sm text-slate-600 mt-1">
                      {prescription.medicines.length} medicines
                    </p>
                  </div>
                  <StatusBadge status={prescription.status} />
                  <Button
                    size="sm"
                    variant="secondary"
                    icon={Download}
                    onClick={() => viewPrescription(prescription)}
                  >
                    PDF
                  </Button>
                </div>
              ))}
            </div>
          </Card>

          {/* Health Metrics */}
          <Card title="Health Trends">
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={healthMetrics}>
                <defs>
                  <linearGradient id="colorSugar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} domain={[100, 160]} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="sugar"
                  stroke="#22c55e"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorSugar)"
                  name="Blood Sugar"
                />
              </AreaChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-100">
              <div className="text-center">
                <p className="text-sm text-slate-500">Blood Pressure</p>
                <p className="text-lg font-bold text-slate-800">
                  {healthMetrics[healthMetrics.length - 1].bp}
                </p>
                <p className="text-xs text-green-600">Normal</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-slate-500">Blood Sugar</p>
                <p className="text-lg font-bold text-slate-800">
                  {healthMetrics[healthMetrics.length - 1].sugar}
                </p>
                <p className="text-xs text-green-600">Controlled</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-slate-500">Weight</p>
                <p className="text-lg font-bold text-slate-800">
                  {healthMetrics[healthMetrics.length - 1].weight} kg
                </p>
                <p className="text-xs text-green-600">Stable</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Profile Info */}
          <Card title="My Information">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-slate-400" />
                <span className="text-slate-700">{patientInfo.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-slate-400" />
                <span className="text-slate-700">{patientInfo.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-slate-400" />
                <span className="text-slate-700 text-sm">
                  {patientInfo.address}
                </span>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <p className="text-sm font-medium text-slate-700 mb-2">
                  Emergency Contact
                </p>
                <p className="text-slate-600">{patientInfo.emergencyContact}</p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <p className="text-sm font-medium text-slate-700 mb-2">
                  Allergies
                </p>
                <div className="flex flex-wrap gap-2">
                  {patientInfo.allergies.map((allergy, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm"
                    >
                      {allergy}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <p className="text-sm font-medium text-slate-700 mb-2">
                  Conditions
                </p>
                <div className="flex flex-wrap gap-2">
                  {patientInfo.conditions.map((condition, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm"
                    >
                      {condition}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <Button variant="secondary" className="w-full mt-4" icon={Settings}>
              Edit Profile
            </Button>
          </Card>

          {/* AI Health Insights */}
          <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <h3 className="font-semibold text-purple-800">
                AI Health Insights
              </h3>
            </div>
            <p className="text-sm text-slate-700 mb-4">
              Your blood pressure has been stable. Continue maintaining your
              current lifestyle and medications.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-slate-700">Exercise regularly</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-slate-700">Low salt diet</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                <span className="text-slate-700">Schedule eye checkup</span>
              </div>
            </div>
            <Button className="w-full mt-4" icon={MessageSquare}>
              Get AI Explanation
            </Button>
          </Card>

          {/* Notifications */}
          <Card title="Recent Notifications">
            <div className="space-y-3">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-3 rounded-xl ${notification.unread ? "bg-blue-50 border border-blue-200" : "bg-slate-50"}`}
                >
                  <div className="flex items-start gap-2">
                    {notification.unread && (
                      <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                    )}
                    <div>
                      <p className="font-medium text-slate-800 text-sm">
                        {notification.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        {notification.message}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        {notification.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Prescription PDF Modal */}
      <Modal
        isOpen={showPrescriptionModal}
        onClose={() => setShowPrescriptionModal(false)}
        title="Prescription Details"
        size="lg"
      >
        {selectedPrescription && (
          <div className="space-y-6">
            {/* Prescription Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div>
                <h3 className="text-xl font-bold text-slate-800">AI Clinic</h3>
                <p className="text-sm text-slate-500">
                  123 Medical Center, Lahore
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-slate-800">
                  {selectedPrescription.doctor}
                </p>
                <p className="text-sm text-slate-500">
                  {selectedPrescription.date}
                </p>
              </div>
            </div>

            {/* Patient Info */}
            <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-xl">
              <div>
                <p className="text-sm text-slate-500">Patient Name</p>
                <p className="font-semibold text-slate-800">
                  {patientInfo.name}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Age/Gender</p>
                <p className="font-semibold text-slate-800">
                  {patientInfo.age} years / {patientInfo.gender}
                </p>
              </div>
            </div>

            {/* Medicines */}
            <div>
              <h4 className="font-semibold text-slate-800 mb-3">
                Prescribed Medicines
              </h4>
              <div className="space-y-3">
                {selectedPrescription.medicines.map((medicine, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl"
                  >
                    <Pill className="w-5 h-5 text-blue-500" />
                    <span className="font-medium text-slate-800">
                      {medicine}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Instructions */}
            <div className="p-4 bg-blue-50 rounded-xl">
              <h4 className="font-semibold text-blue-800 mb-2">Instructions</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Take medicines as prescribed</li>
                <li>• Follow up after completion</li>
                <li>• Contact doctor if any side effects</li>
              </ul>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button variant="secondary" className="flex-1" icon={Printer}>
                Print
              </Button>
              <Button className="flex-1" icon={Download}>
                Download PDF
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
