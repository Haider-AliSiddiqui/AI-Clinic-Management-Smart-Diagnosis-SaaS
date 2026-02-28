// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { 
//   FileText,
//   Search,
//   Plus,
//   Trash2,
//   Download,
//   Printer,
//   Send,
//   Pill,
//   Clock,
//   Calendar,
//   Users,
//   Stethoscope,
//   AlertCircle,
//   CheckCircle,
//   MoreVertical,
//   ChevronRight,
//   RefreshCw,
//   FileSignature,
//   FlaskConical,
//   Activity
// } from "lucide-react";
// import { Card, Avatar, Button, Input, Modal, StatusBadge, Table } from "../components/ui";

// // Mock Data
// const prescriptions = [
//   { 
//     id: 1, 
//     patient: "Muhammad Ali", 
//     age: 45,
//     doctor: "Dr. Sarah Ahmed", 
//     date: "2025-01-15", 
//     diagnosis: "Hypertension, Type 2 Diabetes",
//     medicines: [
//       { name: "Metformin 500mg", dosage: "1 tablet twice daily", duration: "30 days" },
//       { name: "Amlodipine 5mg", dosage: "1 tablet once daily", duration: "30 days" },
//       { name: "Aspirin 75mg", dosage: "1 tablet once daily", duration: "30 days" }
//     ],
//     notes: "Regular monitoring required. Follow up after 1 month.",
//     status: "active"
//   },
//   { 
//     id: 2, 
//     patient: "Fatima Khan", 
//     age: 32,
//     doctor: "Dr. Ahmad Raza", 
//     date: "2025-01-14", 
//     diagnosis: "Upper Respiratory Infection",
//     medicines: [
//       { name: "Panadol 500mg", dosage: "1 tablet 3 times daily", duration: "5 days" },
//       { name: "Amoxicillin 250mg", dosage: "2 capsules twice daily", duration: "7 days" }
//     ],
//     notes: "Complete full course of antibiotics.",
//     status: "completed"
//   },
//   { 
//     id: 3, 
//     patient: "Ahmad Hassan", 
//     age: 28,
//     doctor: "Dr. Sarah Ahmed", 
//     date: "2025-01-13", 
//     diagnosis: "Acute Bronchitis",
//     medicines: [
//       { name: "Azithromycin 250mg", dosage: "1 tablet once daily", duration: "5 days" },
//       { name: "Broncholin Syrup", dosage: "2 tsp 3 times daily", duration: "7 days" },
//       { name: "Panadol Extra", dosage: "1 tablet as needed", duration: "5 days" }
//     ],
//     notes: "Rest and plenty of fluids recommended.",
//     status: "completed"
//   },
//   { 
//     id: 4, 
//     patient: "Sara Ahmed", 
//     age: 55,
//     doctor: "Dr. Maryam Sultana", 
//     date: "2025-01-12", 
//     diagnosis: "Seasonal Allergies",
//     medicines: [
//       { name: "Cetirizine 10mg", dosage: "1 tablet once daily", duration: "14 days" },
//       { name: "Fluticasone Nasal Spray", dosage: "2 sprays in each nostril daily", duration: "14 days" }
//     ],
//     notes: "Avoid known allergens.",
//     status: "active"
//   },
// ];

// const quickMedicines = [
//   { name: "Panadol 500mg", category: "Pain Relief" },
//   { name: "Metformin 500mg", category: "Diabetes" },
//   { name: "Amlodipine 5mg", category: "Blood Pressure" },
//   { name: "Omeprazole 20mg", category: "Acid Reflux" },
//   { name: "Cetirizine 10mg", category: "Allergies" },
//   { name: "Amoxicillin 250mg", category: "Antibiotic" },
//   { name: "Aspirin 75mg", category: "Blood Thinner" },
//   { name: "Atorvastatin 20mg", category: "Cholesterol" },
// ];

// export default function PrescriptionsPage() {
//   const [searchQuery, setSearchQuery] = useState("");
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [showViewModal, setShowViewModal] = useState(false);
//   const [selectedPrescription, setSelectedPrescription] = useState(null);
//   const [medicines, setMedicines] = useState([
//     { name: "", dosage: "", duration: "" }
//   ]);

//   const filteredPrescriptions = prescriptions.filter(rx => 
//     rx.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     rx.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     rx.diagnosis.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   const viewPrescription = (prescription) => {
//     setSelectedPrescription(prescription);
//     setShowViewModal(true);
//   };

//   const addMedicineRow = () => {
//     setMedicines([...medicines, { name: "", dosage: "", duration: "" }]);
//   };

//   const removeMedicineRow = (index) => {
//     setMedicines(medicines.filter((_, i) => i !== index));
//   };

//   const updateMedicine = (index, field, value) => {
//     const updated = [...medicines];
//     updated[index][field] = value;
//     setMedicines(updated);
//   };

//   return (
//     <div className="space-y-8">
//       {/* Page Header */}
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//         <div>
//           <h1 className="text-2xl lg:text-3xl font-bold text-slate-800">Prescription Management</h1>
//           <p className="text-slate-500 mt-1">Create and manage patient prescriptions</p>
//         </div>
//         <div className="flex items-center gap-3">
//           <Button variant="secondary" icon={Download}>
//             Export
//           </Button>
//           <Button icon={Plus} onClick={() => setShowCreateModal(true)}>
//             New Prescription
//           </Button>
//         </div>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         <div className="bg-white p-4 rounded-xl border border-slate-200">
//           <div className="flex items-center gap-3">
//             <div className="p-2 bg-blue-100 rounded-lg">
//               <FileText className="w-5 h-5 text-blue-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-800">{prescriptions.length}</p>
//               <p className="text-sm text-slate-500">Total</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white p-4 rounded-xl border border-slate-200">
//           <div className="flex items-center gap-3">
//             <div className="p-2 bg-green-100 rounded-lg">
//               <Activity className="w-5 h-5 text-green-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-800">{prescriptions.filter(rx => rx.status === 'active').length}</p>
//               <p className="text-sm text-slate-500">Active</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white p-4 rounded-xl border border-slate-200">
//           <div className="flex items-center gap-3">
//             <div className="p-2 bg-purple-100 rounded-lg">
//               <CheckCircle className="w-5 h-5 text-purple-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-800">{prescriptions.filter(rx => rx.status === 'completed').length}</p>
//               <p className="text-sm text-slate-500">Completed</p>
//             </div>
//           </div>
//         </div>
//         <div className="bg-white p-4 rounded-xl border border-slate-200">
//           <div className="flex items-center gap-3">
//             <div className="p-2 bg-orange-100 rounded-lg">
//               <Pill className="w-5 h-5 text-orange-600" />
//             </div>
//             <div>
//               <p className="text-xl font-bold text-slate-800">
//                 {prescriptions.reduce((acc, rx) => acc + rx.medicines.length, 0)}
//               </p>
//               <p className="text-sm text-slate-500">Medicines</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Search */}
//       <div className="relative max-w-md">
//         <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
//         <input
//           type="text"
//           placeholder="Search prescriptions by patient, doctor, or diagnosis..."
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//           className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none"
//         />
//       </div>

//       {/* Prescriptions List */}
//       <div className="space-y-4">
//         {filteredPrescriptions.map((prescription) => (
//           <Card key={prescription.id} className="hover:shadow-md transition-shadow">
//             <div className="flex flex-col md:flex-row md:items-center gap-4">
//               <div className="flex items-center gap-4 flex-1">
//                 <Avatar name={prescription.patient} />
//                 <div>
//                   <h3 className="font-semibold text-slate-800">{prescription.patient}</h3>
//                   <p className="text-sm text-slate-500">{prescription.age} years • {prescription.diagnosis}</p>
//                 </div>
//               </div>
              
//               <div className="flex items-center gap-6 text-sm text-slate-600">
//                 <div className="flex items-center gap-2">
//                   <Stethoscope className="w-4 h-4 text-slate-400" />
//                   <span>{prescription.doctor}</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Calendar className="w-4 h-4 text-slate-400" />
//                   <span>{prescription.date}</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <Pill className="w-4 h-4 text-slate-400" />
//                   <span>{prescription.medicines.length} medicines</span>
//                 </div>
//               </div>

//               <div className="flex items-center gap-3">
//                 <StatusBadge status={prescription.status} />
//                 <Button 
//                   variant="secondary" 
//                   size="sm"
//                   onClick={() => viewPrescription(prescription)}
//                 >
//                   View
//                 </Button>
//                 <Button size="sm" icon={Download}>
//                   PDF
//                 </Button>
//               </div>
//             </div>
//           </Card>
//         ))}
//       </div>

//       {/* Create Prescription Modal */}
//       <Modal 
//         isOpen={showCreateModal} 
//         onClose={() => setShowCreateModal(false)}
//         title="Create New Prescription"
//         size="xl"
//       >
//         <div className="space-y-6">
//           {/* Patient & Doctor Info */}
//           <div className="grid md:grid-cols-2 gap-4">
//             <Input label="Patient Name" placeholder="Search patient..." icon={Users} />
//             <Input label="Prescribed By" placeholder="Doctor name" icon={Stethoscope} />
//           </div>
          
//           <Input label="Diagnosis" placeholder="Enter diagnosis..." />
          
//           {/* Medicines */}
//           <div>
//             <div className="flex items-center justify-between mb-4">
//               <label className="block text-sm font-medium text-slate-700">Medicines</label>
//               <Button variant="secondary" size="sm" icon={Plus} onClick={addMedicineRow}>
//                 Add Medicine
//               </Button>
//             </div>
            
//             <div className="space-y-4">
//               {medicines.map((medicine, index) => (
//                 <div key={index} className="flex gap-4 items-start">
//                   <div className="flex-1">
//                     <select 
//                       className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none bg-white"
//                       value={medicine.name}
//                       onChange={(e) => updateMedicine(index, "name", e.target.value)}
//                     >
//                       <option value="">Select medicine</option>
//                       {quickMedicines.map((med) => (
//                         <option key={med.name} value={med.name}>
//                           {med.name} ({med.category})
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div className="flex-1">
//                     <input
//                       type="text"
//                       placeholder="Dosage (e.g., 1 tablet 3x daily)"
//                       className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none"
//                       value={medicine.dosage}
//                       onChange={(e) => updateMedicine(index, "dosage", e.target.value)}
//                     />
//                   </div>
//                   <div className="w-32">
//                     <input
//                       type="text"
//                       placeholder="Duration"
//                       className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none"
//                       value={medicine.duration}
//                       onChange={(e) => updateMedicine(index, "duration", e.target.value)}
//                     />
//                   </div>
//                   {medicines.length > 1 && (
//                     <button 
//                       onClick={() => removeMedicineRow(index)}
//                       className="p-3 text-red-500 hover:bg-red-50 rounded-xl"
//                     >
//                       <Trash2 className="w-5 h-5" />
//                     </button>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Notes */}
//           <div>
//             <label className="block text-sm font-medium text-slate-700 mb-2">Doctor's Notes</label>
//             <textarea 
//               className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none"
//               rows="3"
//               placeholder="Additional instructions for the patient..."
//             />
//           </div>

//           {/* Actions */}
//           <div className="flex gap-3 pt-4">
//             <Button variant="secondary" className="flex-1" onClick={() => setShowCreateModal(false)}>
//               Cancel
//             </Button>
//             <Button variant="secondary" className="flex-1" icon={Printer}>
//               Print
//             </Button>
//             <Button className="flex-1" icon={Download}>
//               Save PDF
//             </Button>
//           </div>
//         </div>
//       </Modal>

//       {/* View Prescription Modal */}
//       <Modal 
//         isOpen={showViewModal} 
//         onClose={() => setShowViewModal(false)}
//         title="Prescription Details"
//         size="lg"
//       >
//         {selectedPrescription && (
//           <div className="space-y-6">
//             {/* Prescription Header */}
//             <div className="flex items-center justify-between pb-4 border-b border-slate-200">
//               <div>
//                 <h3 className="text-xl font-bold text-slate-800">AI Clinic</h3>
//                 <p className="text-sm text-slate-500">123 Medical Center, Lahore</p>
//               </div>
//               <div className="text-right">
//                 <p className="font-semibold text-slate-800">{selectedPrescription.doctor}</p>
//                 <p className="text-sm text-slate-500">{selectedPrescription.date}</p>
//               </div>
//             </div>

//             {/* Patient Info */}
//             <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-xl">
//               <div>
//                 <p className="text-sm text-slate-500">Patient Name</p>
//                 <p className="font-semibold text-slate-800">{selectedPrescription.patient}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-slate-500">Age</p>
//                 <p className="font-semibold text-slate-800">{selectedPrescription.age} years</p>
//               </div>
//             </div>

//             {/* Diagnosis */}
//             <div className="p-4 bg-blue-50 rounded-xl">
//               <p className="text-sm text-blue-600 font-medium mb-1">Diagnosis</p>
//               <p className="text-slate-800">{selectedPrescription.diagnosis}</p>
//             </div>

//             {/* Medicines */}
//             <div>
//               <h4 className="font-semibold text-slate-800 mb-3">Prescribed Medicines</h4>
// Name="space-y              <div class-3">
//                 {selectedPrescription.medicines.map((medicine, i) => (
//                   <div key={i} className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
//                     <div className="p-2 bg-blue-100 rounded-lg">
//                       <Pill className="w-5 h-5 text-blue-600" />
//                     </div>
//                     <div className="flex-1">
//                       <p className="font-semibold text-slate-800">{medicine.name}</p>
//                       <p className="text-sm text-slate-600">{medicine.dosage}</p>
//                       <p className="text-sm text-slate-500">Duration: {medicine.duration}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Notes */}
//             <div className="p-4 bg-amber-50 rounded-xl">
//               <div className="flex items-center gap-2 mb-2">
//                 <AlertCircle className="w-5 h-5 text-amber-600" />
//                 <span className="font-semibold text-amber-800">Doctor's Notes</span>
//               </div>
//               <p className="text-sm text-amber-900">{selectedPrescription.notes}</p>
//             </div>

//             {/* Actions */}
//             <div className="flex gap-3">
//               <Button variant="secondary" className="flex-1" icon={Printer}>
//                 Print
//               </Button>
//               <Button className="flex-1" icon={Download}>
//                 Download PDF
//               </Button>
//             </div>
//           </div>
//         )}
//       </Modal>
//     </div>
//   );
// }
