"use client";

import AuthForm from "../components/AuthForm";
import { Stethoscope, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Back Button */}
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-[#64748b] hover:text-[#1e293b] mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
          
          {/* Auth Form */}
          <AuthForm />
        </div>
      </div>

      {/* Right Side - Image/Branding */}
      <div className="hidden lg:flex flex-1 items-center justify-center p-12 relative overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0ea5e9] via-[#8b5cf6] to-[#22c55e]" />
        
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-white/10 rounded-full blur-3xl" />
        
        {/* Content */}
        <div className="relative z-10 text-white text-center max-w-lg">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-white/20 backdrop-blur rounded-3xl mb-8">
            <Stethoscope className="w-12 h-12" />
          </div>
          
          <h2 className="text-4xl font-bold mb-4">
            AI Clinic Management
          </h2>
          
          <p className="text-xl opacity-90 mb-8">
            Digitizing Clinics with AI-Powered Smart Diagnosis and Automation
          </p>
          
          {/* Features List */}
          <div className="space-y-4 text-left bg-white/10 backdrop-blur rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">✓</span>
              <span>Role-based Access Control</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">✓</span>
              <span>AI-Powered Diagnosis</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">✓</span>
              <span>Appointment Scheduling</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">✓</span>
              <span>Patient Records Management</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">✓</span>
              <span>Analytics Dashboard</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
