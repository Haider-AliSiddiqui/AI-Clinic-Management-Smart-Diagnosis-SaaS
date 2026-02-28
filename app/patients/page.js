"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Users,
  Search,
  Filter,
  Download,
  Plus,
  MoreVertical,
  Phone,
  Mail,
  Calendar,
  MapPin,
  Clock,
  ChevronLeft,
  ChevronRight,
  Edit,
  Trash2,
  Eye,
  Activity,
  Heart,
  AlertCircle,
  CheckCircle,
  XCircle,
  UserPlus,
  FileText,
  Stethoscope,
  ArrowRight,
  RefreshCw,
  Grid3X3,
  List,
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
const patients = [
  {
    id: 1,
    name: "Muhammad Ali",
    age: 45,
    gender: "Male",
    phone: "+92 300 1234567",
    email: "muhammad.ali@email.com",
    bloodType: "A+",
    lastVisit: "2025-01-15",
    status: "active",
    conditions: ["Hypertension", "Diabetes"],
  },
  {
    id: 2,
    name: "Fatima Khan",
    age: 32,
    gender: "Female",
    phone: "+92 300 2345678",
    email: "fatima.khan@email.com",
    bloodType: "O-",
    lastVisit: "2025-01-14",
    status: "active",
    conditions: ["None"],
  },
  {
    id: 3,
    name: "Ahmad Hassan",
    age: 28,
    gender: "Male",
    phone: "+92 300 3456789",
    email: "ahmad.hassan@email.com",
    bloodType: "B+",
    lastVisit: "2025-01-10",
    status: "active",
    conditions: ["Asthma"],
  },
  {
    id: 4,
    name: "Sara Ahmed",
    age: 55,
    gender: "Female",
    phone: "+92 300 4567890",
    email: "sara.ahmed@email.com",
    bloodType: "AB+",
    lastVisit: "2025-01-12",
    status: "inactive",
    conditions: ["Heart Disease"],
  },
  {
    id: 5,
    name: "Omer Farooq",
    age: 40,
    gender: "Male",
    phone: "+92 300 5678901",
    email: "omer.farooq@email.com",
    bloodType: "A-",
    lastVisit: "2025-01-08",
    status: "active",
    conditions: ["Back Pain"],
  },
  {
    id: 6,
    name: "Bilal Shah",
    age: 50,
    gender: "Male",
    phone: "+92 300 6789012",
    email: "bilal.shah@email.com",
    bloodType: "O+",
    lastVisit: "2025-01-05",
    status: "active",
    conditions: ["Diabetes", "Hypertension"],
  },
  {
    id: 7,
    name: "Aisha Malik",
    age: 28,
    gender: "Female",
    phone: "+92 300 7890123",
    email: "aisha.malik@email.com",
    bloodType: "A+",
    lastVisit: "2025-01-03",
    status: "active",
    conditions: ["Migraine"],
  },
  {
    id: 8,
    name: "Hassan Khan",
    age: 35,
    gender: "Male",
    phone: "+92 300 8901234",
    email: "hassan.khan@email.com",
    bloodType: "B-",
    lastVisit: "2024-12-28",
    status: "inactive",
    conditions: ["Anxiety"],
  },
];

const totalPatients = 2847;
const activePatients = 2156;
const newPatientsThisMonth = 156;

export default function PatientsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const patientsPerPage = 8;

  const filteredPatients = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.phone.includes(searchQuery) ||
      patient.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const indexOfLastPatient = currentPage * patientsPerPage;
  const indexOfFirstPatient = indexOfLastPatient - patientsPerPage;
  const currentPatients = filteredPatients.slice(
    indexOfFirstPatient,
    indexOfLastPatient,
  );
  const totalPages = Math.ceil(filteredPatients.length / patientsPerPage);

  const viewPatient = (patient) => {
    setSelectedPatient(patient);
    setShowViewModal(true);
  };

  const editPatient = (patient) => {
    setSelectedPatient(patient);
    setShowAddModal(true);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-800">
            Patient Management
          </h1>
          <p className="text-slate-500 mt-1">
            Manage all patient records and information
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" icon={Download}>
            Export
          </Button>
          <Button icon={Plus} onClick={() => setShowAddModal(true)}>
            Add Patient
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-xl">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">
                {totalPatients.toLocaleString()}
              </p>
              <p className="text-sm text-slate-500">Total Patients</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-xl">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">
                {activePatients.toLocaleString()}
              </p>
              <p className="text-sm text-slate-500">Active Patients</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 rounded-xl">
              <UserPlus className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">
                +{newPatientsThisMonth}
              </p>
              <p className="text-sm text-slate-500">New This Month</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search patients by name, phone, or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-3 rounded-xl border-2 ${viewMode === "grid" ? "border-blue-500 bg-blue-50" : "border-slate-200"}`}
          >
            <Grid3X3
              className={`w-5 h-5 ${viewMode === "grid" ? "text-blue-600" : "text-slate-400"}`}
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

      {/* Patients Grid/List */}
      {viewMode === "grid" ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {currentPatients.map((patient) => (
            <div
              key={patient.id}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-blue-200 transition-all cursor-pointer"
              onClick={() => viewPatient(patient)}
            >
              <div className="flex items-center gap-4 mb-4">
                <Avatar name={patient.name} size="lg" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-800 truncate">
                    {patient.name}
                  </h3>
                  <p className="text-sm text-slate-500">
                    {patient.age} years • {patient.gender}
                  </p>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span className="truncate">{patient.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>Last: {patient.lastVisit}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1 mb-4">
                {patient.conditions.slice(0, 2).map((condition, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-full"
                  >
                    {condition}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    patient.status === "active"
                      ? "bg-green-100 text-green-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {patient.status === "active" ? "Active" : "Inactive"}
                </span>
                <span className="text-xs text-slate-500">
                  Blood: {patient.bloodType}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Card>
          <Table
            columns={[
              {
                header: "Patient",
                render: (row) => (
                  <div className="flex items-center gap-3">
                    <Avatar name={row.name} size="sm" />
                    <div>
                      <p className="font-medium text-slate-800">{row.name}</p>
                      <p className="text-xs text-slate-500">{row.email}</p>
                    </div>
                  </div>
                ),
              },
              {
                header: "Age/Gender",
                render: (row) => `${row.age} / ${row.gender}`,
              },
              { header: "Phone", key: "phone" },
              { header: "Blood Type", key: "bloodType" },
              { header: "Last Visit", key: "lastVisit" },
              {
                header: "Status",
                render: (row) => (
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      row.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {row.status === "active" ? "Active" : "Inactive"}
                  </span>
                ),
              },
              {
                header: "Actions",
                render: (row) => (
                  <div className="flex gap-2">
                    <button
                      onClick={() => viewPatient(row)}
                      className="p-2 hover:bg-slate-100 rounded-lg"
                    >
                      <Eye className="w-4 h-4 text-slate-400" />
                    </button>
                    <button
                      onClick={() => editPatient(row)}
                      className="p-2 hover:bg-slate-100 rounded-lg"
                    >
                      <Edit className="w-4 h-4 text-slate-400" />
                    </button>
                  </div>
                ),
              },
            ]}
            data={currentPatients}
          />
        </Card>
      )}

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Showing {indexOfFirstPatient + 1} to{" "}
          {Math.min(indexOfLastPatient, filteredPatients.length)} of{" "}
          {filteredPatients.length} patients
        </p>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-10 h-10 rounded-xl font-medium transition-colors ${
                currentPage === page
                  ? "bg-blue-500 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {page}
            </button>
          ))}
          <Button
            variant="secondary"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Add/Edit Patient Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          setSelectedPatient(null);
        }}
        title={selectedPatient ? "Edit Patient" : "Add New Patient"}
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              placeholder="Enter full name"
              icon={Users}
              defaultValue={selectedPatient?.name}
            />
            <Input
              label="Phone Number"
              placeholder="+92 300 1234567"
              icon={Phone}
              defaultValue={selectedPatient?.phone}
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              label="Email"
              placeholder="email@example.com"
              icon={Mail}
              defaultValue={selectedPatient?.email}
            />
            <Input
              label="Date of Birth"
              type="date"
              defaultValue={selectedPatient?.dob}
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Gender
              </label>
              <select
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none bg-white"
                defaultValue={selectedPatient?.gender}
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <Input
              label="Blood Type"
              placeholder="A+, O-, B+"
              defaultValue={selectedPatient?.bloodType}
            />
          </div>
          <Input
            label="Address"
            placeholder="Enter full address"
            icon={MapPin}
          />
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Medical Conditions
            </label>
            <textarea
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none"
              rows="3"
              placeholder="List any medical conditions..."
              defaultValue={selectedPatient?.conditions?.join(", ")}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Allergies
            </label>
            <textarea
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none"
              rows="2"
              placeholder="List any allergies..."
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => {
                setShowAddModal(false);
                setSelectedPatient(null);
              }}
            >
              Cancel
            </Button>
            <Button className="flex-1" icon={CheckCircle}>
              {selectedPatient ? "Update Patient" : "Add Patient"}
            </Button>
          </div>
        </div>
      </Modal>

      {/* View Patient Modal */}
      <Modal
        isOpen={showViewModal}
        onClose={() => {
          setShowViewModal(false);
          setSelectedPatient(null);
        }}
        title="Patient Details"
        size="lg"
      >
        {selectedPatient && (
          <div className="space-y-6">
            {/* Patient Header */}
            <div className="flex items-center gap-4">
              <Avatar name={selectedPatient.name} size="xl" />
              <div>
                <h3 className="text-xl font-bold text-slate-800">
                  {selectedPatient.name}
                </h3>
                <p className="text-slate-500">
                  {selectedPatient.age} years • {selectedPatient.gender} • Blood
                  Type: {selectedPatient.bloodType}
                </p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500">Phone</p>
                    <p className="font-medium text-slate-800">
                      {selectedPatient.phone}
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500">Email</p>
                    <p className="font-medium text-slate-800">
                      {selectedPatient.email}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Medical Info */}
            <div className="p-4 bg-blue-50 rounded-xl">
              <h4 className="font-semibold text-blue-800 mb-3">
                Medical Information
              </h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-blue-500" />
                  <span className="text-sm text-slate-700">
                    Conditions: {selectedPatient.conditions.join(", ")}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  <span className="text-sm text-slate-700">
                    Last Visit: {selectedPatient.lastVisit}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button variant="secondary" className="flex-1" icon={FileText}>
                View Medical History
              </Button>
              <Button variant="secondary" className="flex-1" icon={Calendar}>
                Book Appointment
              </Button>
              <Button className="flex-1" icon={Edit}>
                Edit Patient
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
