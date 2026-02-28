"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Stethoscope,
  Calendar,
  FileText,
  Users,
  Activity,
  Brain,
  Shield,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Zap,
  Target,
  Heart,
  Mic,
  Building2,
  Rocket,
  Lightbulb,
  Clock,
  BarChart3,
  DollarSign,
  Globe,
  ChevronDown,
  ChevronUp,
  Smartphone,
  MessageCircle,
  CreditCard,
  Video,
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
} from "recharts";

// Color palette
const colors = {
  blue: "#0ea5e9",
  blueLight: "#e0f2fe",
  blueDark: "#0369a1",
  green: "#22c55e",
  greenLight: "#dcfce7",
  white: "#ffffff",
  gray: "#64748b",
  dark: "#1e293b",
};

// Sample data for charts
const analyticsData = [
  { name: "Jan", patients: 120, appointments: 180 },
  { name: "Feb", patients: 150, appointments: 220 },
  { name: "Mar", patients: 180, appointments: 280 },
  { name: "Apr", patients: 220, appointments: 320 },
  { name: "May", patients: 280, appointments: 380 },
  { name: "Jun", patients: 320, appointments: 420 },
];

const revenueData = [
  { name: "Free", value: 60, color: "#94a3b8" },
  { name: "Pro", value: 30, color: "#0ea5e9" },
  { name: "Enterprise", value: 10, color: "#22c55e" },
];

const riskData = [
  { name: "Low Risk", value: 65, color: "#22c55e" },
  { name: "Medium Risk", value: 25, color: "#f59e0b" },
  { name: "High Risk", value: 10, color: "#ef4444" },
];

// Slide Component
function Slide({ children, className = "", id = "" }) {
  return (
    <section
      id={id}
      className={`min-h-screen flex items-center justify-center p-4 md:p-8 lg:p-12 ${className}`}
      style={{
        background:
          "linear-gradient(180deg, #ffffff 0%, #f0f9ff 50%, #ffffff 100%)",
      }}
    >
      <div className="max-w-6xl w-full">{children}</div>
    </section>
  );
}

// Cover Slide
function CoverSlide() {
  const router = useRouter();
  
  return (
    <Slide id="cover">
      <div className="text-center">
        {/* Logo & Badge */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-3 bg-gradient-to-r from-[#0ea5e9] to-[#22c55e] p-3 rounded-2xl animate-pulse-glow">
            <Stethoscope className="w-10 h-10 text-white" />
            <span className="text-white font-bold text-xl">AI Clinic</span>
          </div>
        </div>

        {/* Main Title */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="gradient-text">AI Clinic Management</span>
          <br />
          <span className="text-[#1e293b]">+ Smart Diagnosis SaaS</span>
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-[#64748b] mb-8 max-w-3xl mx-auto">
          Digitizing Clinics with AI-Powered Smart Diagnosis and Automation.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => router.push('/login?mode=signup')}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#0ea5e9] to-[#0ea5e9] text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-[#0ea5e9]/30 transition-all cursor-pointer"
          >
            <Rocket className="w-5 h-5" />
            Get Started
          </button>
          <button className="flex items-center justify-center gap-2 border-2 border-[#0ea5e9] text-[#0ea5e9] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#0ea5e9] hover:text-white transition-all">
            <Target className="w-5 h-5" />
            View Demo
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 animate-bounce">
          <ChevronDown className="w-8 h-8 text-[#64748b] mx-auto" />
        </div>
      </div>
    </Slide>
  );
}

// Problem Statement Slide
function ProblemSlide() {
  const problems = [
    {
      icon: FileText,
      title: "Paper-based Prescriptions",
      desc: "Manual, illegible, and prone to errors",
    },
    {
      icon: Users,
      title: "Manual Records",
      desc: "Hard to search and maintain",
    },
    {
      icon: BarChart3,
      title: "No Analytics",
      desc: "No insights for better decisions",
    },
    {
      icon: Calendar,
      title: "No Appointment Tracking",
      desc: "Missed appointments, chaos",
    },
    {
      icon: Clock,
      title: "Inefficient Workflow",
      desc: "Time-consuming processes",
    },
  ];

  return (
    <Slide id="problem">
      <div className="text-center mb-12">
        <span className="text-[#0ea5e9] font-semibold text-lg">
          THE PROBLEM
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] mt-2">
          Clinics Face Critical Challenges
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {problems.map((problem, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-3xl shadow-lg border border-red-100 card-hover animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mb-4">
              <problem.icon className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-xl font-bold text-[#1e293b] mb-2">
              {problem.title}
            </h3>
            <p className="text-[#64748b]">{problem.desc}</p>
          </div>
        ))}
      </div>
    </Slide>
  );
}

// Solution Slide
function SolutionSlide() {
  const solutions = [
    { icon: Users, title: "Patient Records", desc: "Digital & searchable" },
    { icon: Calendar, title: "Appointments", desc: "Smart scheduling" },
    { icon: FileText, title: "Prescriptions", desc: "PDF generation" },
    { icon: BarChart3, title: "Analytics", desc: "Real-time insights" },
    { icon: Brain, title: "AI Diagnosis", desc: "Smart recommendations" },
  ];

  return (
    <Slide id="solution">
      <div className="text-center mb-12">
        <span className="text-[#22c55e] font-semibold text-lg">
          OUR SOLUTION
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] mt-2">
          Complete Digital Transformation
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
        {solutions.map((solution, index) => (
          <div
            key={index}
            className="bg-gradient-to-b from-white to-[#f0fdf4] p-6 rounded-3xl shadow-lg border border-[#22c55e]/20 card-hover text-center"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-[#22c55e] to-[#16a34a] rounded-2xl flex items-center justify-center mb-4 mx-auto">
              <solution.icon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-[#1e293b] mb-1">
              {solution.title}
            </h3>
            <p className="text-sm text-[#64748b]">{solution.desc}</p>
          </div>
        ))}
      </div>
    </Slide>
  );
}

// Product Overview Slide
function ProductOverviewSlide() {
  const steps = [
    { icon: Users, label: "Receptionist", color: "#0ea5e9" },
    { icon: ArrowRight, label: "", color: "#64748b" },
    { icon: Stethoscope, label: "Doctor", color: "#22c55e" },
    { icon: ArrowRight, label: "", color: "#64748b" },
    { icon: Brain, label: "AI Analysis", color: "#8b5cf6" },
    { icon: ArrowRight, label: "", color: "#64748b" },
    { icon: Heart, label: "Patient", color: "#ef4444" },
  ];

  return (
    <Slide id="overview">
      <div className="text-center mb-12">
        <span className="text-[#8b5cf6] font-semibold text-lg">
          PRODUCT OVERVIEW
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] mt-2">
          How It Works
        </h2>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center">
            <div className="bg-white p-6 rounded-3xl shadow-lg border-2 border-dashed border-[#e2e8f0] min-w-[140px] text-center">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3"
                style={{ backgroundColor: `${step.color}20` }}
              >
                <step.icon className="w-8 h-8" style={{ color: step.color }} />
              </div>
              {step.label && (
                <p className="font-semibold text-[#1e293b]">{step.label}</p>
              )}
            </div>
            {index < steps.length - 1 && (
              <ArrowRight className="w-6 h-6 text-[#64748b] mx-2" />
            )}
          </div>
        ))}
      </div>

      <p className="text-center text-[#64748b] mt-12 text-lg">
        Seamless workflow from patient check-in to AI-powered diagnosis and
        treatment.
      </p>
    </Slide>
  );
}

// Key Features Slide
function KeyFeaturesSlide() {
  const features = [
    {
      icon: Users,
      title: "Role-based Dashboards",
      desc: "Custom views for doctors, receptionists, and admins",
    },
    {
      icon: Users,
      title: "Patient Management",
      desc: "Complete patient records and history",
    },
    {
      icon: Calendar,
      title: "Appointment Scheduling",
      desc: "Calendar with smart reminders",
    },
    {
      icon: FileText,
      title: "Prescription PDF",
      desc: "Generate professional prescriptions",
    },
    {
      icon: Activity,
      title: "Medical Timeline",
      desc: "Visual patient journey history",
    },
    {
      icon: Shield,
      title: "Secure Authentication",
      desc: "Role-based access control",
    },
  ];

  return (
    <Slide id="features">
      <div className="text-center mb-12">
        <span className="text-[#0ea5e9] font-semibold text-lg">
          KEY FEATURES
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] mt-2">
          Everything You Need
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[#e2e8f0] card-hover"
          >
            <div className="w-14 h-14 bg-[#e0f2fe] rounded-2xl flex items-center justify-center mb-4">
              <feature.icon className="w-7 h-7 text-[#0ea5e9]" />
            </div>
            <h3 className="text-xl font-bold text-[#1e293b] mb-2">
              {feature.title}
            </h3>
            <p className="text-[#64748b]">{feature.desc}</p>
          </div>
        ))}
      </div>
    </Slide>
  );
}

// AI Features Slide
function AISlide() {
  const aiFeatures = [
    {
      icon: Brain,
      title: "Smart Symptom Checker",
      desc: "AI analyzes symptoms and suggests possible conditions",
    },
    {
      icon: Activity,
      title: "Risk Detection",
      desc: "Identify high-risk patients early",
    },
    {
      icon: TrendingUp,
      title: "Predictive Insights",
      desc: "Forecast patient trends and needs",
    },
    {
      icon: Lightbulb,
      title: "Patient-Friendly Explanation",
      desc: "Simple language for patients",
    },
    {
      icon: Mic,
      title: "Urdu AI Mode",
      desc: "Local language support (Optional)",
    },
  ];

  return (
    <Slide id="ai">
      <div className="text-center mb-12">
        <span className="text-[#8b5cf6] font-semibold text-lg">
          AI FEATURES
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] mt-2">
          Powered by Intelligence
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          {aiFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg border border-[#8b5cf6]/20 flex items-start gap-4 card-hover"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#8b5cf6] to-[#6366f1] rounded-xl flex items-center justify-center flex-shrink-0">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1e293b] mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-[#64748b]">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* AI Demo Card */}
        <div className="bg-gradient-to-br from-[#8b5cf6] to-[#6366f1] p-8 rounded-3xl text-white">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-8 h-8" />
            <h3 className="text-2xl font-bold">AI Diagnosis Demo</h3>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-2xl p-4 mb-4">
            <p className="text-sm opacity-80 mb-2">Patient Symptoms:</p>
            <p className="font-semibold">"Fever, cough, fatigue for 3 days"</p>
          </div>

          <div className="bg-white rounded-2xl p-4">
            <p className="text-sm text-[#8b5cf6] mb-2">AI Analysis:</p>
            <p className="text-[#1e293b] font-medium">
              Possible: Upper Respiratory Infection
            </p>
            <p className="text-sm text-[#64748b] mt-2">
              Recommended: Rest, fluids, paracetamol
            </p>
            <div className="mt-3 flex gap-2">
              <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
                Low Risk
              </span>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}

// Technology Stack Slide
function TechStackSlide() {
  const tech = [
    { name: "Next.js", desc: "Frontend Framework", color: "#000000" },
    { name: "Firebase", desc: "Authentication", color: "#ffca28" },
    { name: "Firestore", desc: "Database", color: "#ffca28" },
    { name: "Storage", desc: "File Storage", color: "#ffca28" },
    { name: "Gemini AI", desc: "AI/ML", color: "#0ea5e9" },
    { name: "Recharts", desc: "Data Visualization", color: "#22c55e" },
  ];

  return (
    <Slide id="tech">
      <div className="text-center mb-12">
        <span className="text-[#64748b] font-semibold text-lg">
          TECHNOLOGY STACK
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] mt-2">
          Modern & Scalable
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tech.map((item, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[#e2e8f0] text-center card-hover"
          >
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: `${item.color}20` }}
            >
              <Zap className="w-10 h-10" style={{ color: item.color }} />
            </div>
            <h3 className="text-xl font-bold text-[#1e293b]">{item.name}</h3>
            <p className="text-[#64748b]">{item.desc}</p>
          </div>
        ))}
      </div>
    </Slide>
  );
}

// Business Model Slide
function BusinessModelSlide() {
  return (
    <Slide id="business">
      <div className="text-center mb-12">
        <span className="text-[#22c55e] font-semibold text-lg">
          BUSINESS MODEL
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] mt-2">
          SaaS Pricing Plans
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {/* Free Plan */}
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-[#e2e8f0]">
          <h3 className="text-2xl font-bold text-[#1e293b] mb-2">Free</h3>
          <p className="text-4xl font-bold text-[#1e293b] mb-4">
            $0<span className="text-lg font-normal text-[#64748b]">/month</span>
          </p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 text-[#64748b]">
              <CheckCircle className="w-5 h-5 text-[#22c55e]" /> Up to 100
              patients
            </li>
            <li className="flex items-center gap-2 text-[#64748b]">
              <CheckCircle className="w-5 h-5 text-[#22c55e]" /> Basic features
            </li>
            <li className="flex items-center gap-2 text-[#64748b]">
              <CheckCircle className="w-5 h-5 text-[#22c55e]" /> Email support
            </li>
          </ul>
          <button className="w-full py-3 border-2 border-[#0ea5e9] text-[#0ea5e9] rounded-full font-semibold hover:bg-[#0ea5e9] hover:text-white transition-all">
            Get Started
          </button>
        </div>

        {/* Pro Plan */}
        <div className="bg-gradient-to-b from-[#0ea5e9] to-[#0369a1] p-8 rounded-3xl shadow-xl text-white transform scale-105">
          <div className="bg-white/20 inline-block px-4 py-1 rounded-full text-sm mb-4">
            Most Popular
          </div>
          <h3 className="text-2xl font-bold mb-2">Pro</h3>
          <p className="text-4xl font-bold mb-4">
            $49<span className="text-lg font-normal opacity-80">/month</span>
          </p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 opacity-90">
              <CheckCircle className="w-5 h-5" /> Unlimited patients
            </li>
            <li className="flex items-center gap-2 opacity-90">
              <CheckCircle className="w-5 h-5" /> AI Diagnosis
            </li>
            <li className="flex items-center gap-2 opacity-90">
              <CheckCircle className="w-5 h-5" /> Analytics
            </li>
            <li className="flex items-center gap-2 opacity-90">
              <CheckCircle className="w-5 h-5" /> Priority support
            </li>
          </ul>
          <button className="w-full py-3 bg-white text-[#0ea5e9] rounded-full font-semibold hover:bg-opacity-90 transition-all">
            Upgrade Now
          </button>
        </div>

        {/* Enterprise Plan */}
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-[#e2e8f0]">
          <h3 className="text-2xl font-bold text-[#1e293b] mb-2">Enterprise</h3>
          <p className="text-4xl font-bold text-[#1e293b] mb-4">
            $149
            <span className="text-lg font-normal text-[#64748b]">/month</span>
          </p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 text-[#64748b]">
              <CheckCircle className="w-5 h-5 text-[#22c55e]" /> Everything in
              Pro
            </li>
            <li className="flex items-center gap-2 text-[#64748b]">
              <CheckCircle className="w-5 h-5 text-[#22c55e]" /> Multi-branch
            </li>
            <li className="flex items-center gap-2 text-[#64748b]">
              <CheckCircle className="w-5 h-5 text-[#22c55e]" /> Custom
              integrations
            </li>
            <li className="flex items-center gap-2 text-[#64748b]">
              <CheckCircle className="w-5 h-5 text-[#22c55e]" /> Dedicated
              support
            </li>
          </ul>
          <button className="w-full py-3 border-2 border-[#1e293b] text-[#1e293b] rounded-full font-semibold hover:bg-[#1e293b] hover:text-white transition-all">
            Contact Sales
          </button>
        </div>
      </div>

      {/* MRR Chart */}
      <div className="bg-white p-8 rounded-3xl shadow-lg">
        <h3 className="text-xl font-bold text-[#1e293b] mb-6">
          Projected Monthly Recurring Revenue
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={analyticsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="appointments"
              stroke="#0ea5e9"
              strokeWidth={3}
              dot={{ fill: "#0ea5e9" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Slide>
  );
}

// Market Opportunity Slide
function MarketSlide() {
  return (
    <Slide id="market">
      <div className="text-center mb-12">
        <span className="text-[#f59e0b] font-semibold text-lg">
          MARKET OPPORTUNITY
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] mt-2">
          Massive Potential
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-[#0ea5e9] to-[#0369a1] p-8 rounded-3xl text-white">
          <Globe className="w-12 h-12 mb-4" />
          <h3 className="text-2xl font-bold mb-4">Target Market</h3>
          <p className="text-lg opacity-90 mb-6">
            Focus on local clinics in Pakistan and emerging markets across South
            Asia, Middle East, and Africa.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold">50,000+</p>
              <p className="text-sm opacity-80">Clinics in Pakistan</p>
            </div>
            <div className="bg-white/10 rounded-2xl p-4 text-center">
              <p className="text-3xl font-bold">$2B</p>
              <p className="text-sm opacity-80">Healthcare SaaS Market</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-[#1e293b]">
                Market Growth
              </h3>
              <span className="text-[#22c55e] font-semibold">+18% YoY</span>
            </div>
            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={analyticsData}>
                <Bar dataKey="patients" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-[#f0fdf4] p-6 rounded-3xl border border-[#22c55e]/20">
            <Target className="w-10 h-10 text-[#22c55e] mb-3" />
            <h3 className="text-xl font-bold text-[#1e293b] mb-2">
              Key Opportunity
            </h3>
            <p className="text-[#64748b]">
              Small to medium clinics lack affordable, AI-powered solutions.
              We're bridging this gap.
            </p>
          </div>
        </div>
      </div>
    </Slide>
  );
}

// Competitive Advantage Slide
function CompetitiveSlide() {
  const advantages = [
    {
      title: "AI-Powered",
      desc: "First-mover with Gemini AI integration",
      icon: Brain,
    },
    {
      title: "Local Language",
      desc: "Urdu support for local patients",
      icon: Mic,
    },
    {
      title: "Affordable",
      desc: "Flexible pricing for small clinics",
      icon: DollarSign,
    },
    {
      title: "Scalable",
      desc: "Cloud-based, grows with you",
      icon: TrendingUp,
    },
    { title: "Cloud-Based", desc: "Access anywhere, any time", icon: Globe },
  ];

  return (
    <Slide id="competitive">
      <div className="text-center mb-12">
        <span className="text-[#ef4444] font-semibold text-lg">
          COMPETITIVE ADVANTAGE
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] mt-2">
          Why Choose Us
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
        {advantages.map((adv, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-3xl shadow-lg border border-[#e2e8f0] text-center card-hover"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-[#0ea5e9] to-[#22c55e] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <adv.icon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-[#1e293b] mb-2">
              {adv.title}
            </h3>
            <p className="text-sm text-[#64748b]">{adv.desc}</p>
          </div>
        ))}
      </div>
    </Slide>
  );
}

// Future Vision Slide
function FutureSlide() {
  const visions = [
    {
      icon: Smartphone,
      title: "Mobile App",
      desc: "iOS & Android apps for patients and staff",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp Reminders",
      desc: "Automated appointment reminders via WhatsApp",
    },
    {
      icon: CreditCard,
      title: "Billing & Payments",
      desc: "Integrated payment processing",
    },
    {
      icon: Video,
      title: "Telemedicine",
      desc: "Video consultations with patients",
    },
  ];

  return (
    <Slide id="future">
      <div className="text-center mb-12">
        <span className="text-[#8b5cf6] font-semibold text-lg">
          FUTURE VISION
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] mt-2">
          Roadmap to the Future
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {visions.map((vision, index) => (
          <div
            key={index}
            className="bg-gradient-to-b from-[#8b5cf6]/5 to-[#8b5cf6]/10 p-6 rounded-3xl border border-[#8b5cf6]/20 card-hover"
          >
            <div className="w-14 h-14 bg-[#8b5cf6] rounded-2xl flex items-center justify-center mb-4">
              <vision.icon className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-lg font-bold text-[#1e293b] mb-2">
              {vision.title}
            </h3>
            <p className="text-sm text-[#64748b]">{vision.desc}</p>
          </div>
        ))}
      </div>
    </Slide>
  );
}

// Demo Screens Slide
function DemoSlide() {
  return (
    <Slide id="demo">
      <div className="text-center mb-12">
        <span className="text-[#0ea5e9] font-semibold text-lg">
          DEMO SCREENS
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] mt-2">
          Product Preview
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Dashboard Mockup */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 border border-[#e2e8f0]">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            <span className="ml-4 text-sm text-[#64748b]">Admin Dashboard</span>
          </div>
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-[#e0f2fe] p-3 rounded-xl text-center">
              <p className="text-2xl font-bold text-[#0ea5e9]">1,240</p>
              <p className="text-xs text-[#64748b]">Patients</p>
            </div>
            <div className="bg-[#dcfce7] p-3 rounded-xl text-center">
              <p className="text-2xl font-bold text-[#22c55e]">89</p>
              <p className="text-xs text-[#64748b]">Today</p>
            </div>
            <div className="bg-[#fef3c7] p-3 rounded-xl text-center">
              <p className="text-2xl font-bold text-[#f59e0b]">12</p>
              <p className="text-xs text-[#64748b]">Pending</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <LineChart data={analyticsData}>
              <Line
                type="monotone"
                dataKey="appointments"
                stroke="#0ea5e9"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* AI Interface Mockup */}
        <div className="bg-gradient-to-br from-[#8b5cf6] to-[#6366f1] rounded-3xl shadow-2xl p-6 text-white">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5" />
            <span className="font-semibold">AI Assistant</span>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-xl p-4 mb-3">
            <p className="text-sm opacity-80">Patient: Ahmad Khan</p>
            <p className="font-medium">
              Symptoms: Chest pain, shortness of breath
            </p>
          </div>
          <div className="bg-white rounded-xl p-4">
            <p className="text-sm text-[#8b5cf6] font-semibold mb-2">
              AI Analysis
            </p>
            <p className="text-[#1e293b]">
              Possible: Cardiac evaluation recommended
            </p>
            <div className="mt-3 flex gap-2">
              <span className="bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full">
                High Priority
              </span>
              <span className="bg-yellow-100 text-yellow-700 text-xs px-3 py-1 rounded-full">
                ECG Test
              </span>
            </div>
          </div>
        </div>

        {/* Prescription Mockup */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 border border-[#e2e8f0]">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-[#22c55e]" />
            <span className="font-semibold text-[#1e293b]">Prescription</span>
          </div>
          <div className="border-2 border-dashed border-[#e2e8f0] rounded-xl p-4">
            <div className="flex justify-between mb-4 pb-4 border-b border-[#e2e8f0]">
              <div>
                <p className="font-bold text-[#1e293b]">Dr. Sarah Ahmed</p>
                <p className="text-sm text-[#64748b]">MBBS, FCPS</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-[#64748b]">Date: Jan 15, 2025</p>
                <p className="text-sm text-[#64748b]">Reg # 12345</p>
              </div>
            </div>
            <p className="text-sm text-[#64748b] mb-2">Patient: Muhammad Ali</p>
            <div className="space-y-2 mt-4">
              <p className="text-[#1e293b] font-medium">
                1. Panadol 500mg - 1 tablet 3x daily
              </p>
              <p className="text-[#1e293b] font-medium">
                2. Amoxicillin 250mg - 2x daily
              </p>
              <p className="text-[#1e293b] font-medium">
                3. Plenty of fluids, rest
              </p>
            </div>
          </div>
        </div>

        {/* Analytics Mockup */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 border border-[#e2e8f0]">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-[#f59e0b]" />
            <span className="font-semibold text-[#1e293b]">Analytics</span>
          </div>
          <div className="flex gap-4 mb-4">
            <ResponsiveContainer width="50%" height={150}>
              <PieChart>
                <Pie
                  data={riskData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                >
                  {riskData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {riskData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-sm text-[#64748b]">{item.name}</span>
                  <span className="text-sm font-semibold text-[#1e293b] ml-auto">
                    {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}

// Go-to-Market Slide
function GTMSlide() {
  const strategies = [
    {
      icon: Building2,
      title: "Partner with Clinics",
      desc: "Direct partnerships with local clinics",
    },
    {
      icon: Rocket,
      title: "Live Demos",
      desc: "On-site demonstrations and training",
    },
    {
      icon: Target,
      title: "Subscription Model",
      desc: "Monthly recurring revenue",
    },
  ];

  return (
    <Slide id="gtm">
      <div className="text-center mb-12">
        <span className="text-[#f59e0b] font-semibold text-lg">
          GO-TO-MARKET STRATEGY
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] mt-2">
          How We Grow
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {strategies.map((strategy, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-3xl shadow-lg border border-[#e2e8f0] text-center card-hover"
          >
            <div className="w-20 h-20 bg-[#fef3c7] rounded-2xl flex items-center justify-center mx-auto mb-6">
              <strategy.icon className="w-10 h-10 text-[#f59e0b]" />
            </div>
            <h3 className="text-xl font-bold text-[#1e293b] mb-3">
              {strategy.title}
            </h3>
            <p className="text-[#64748b]">{strategy.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-gradient-to-r from-[#0ea5e9] to-[#22c55e] p-8 rounded-3xl text-white text-center">
        <h3 className="text-2xl font-bold mb-4">Launch Timeline</h3>
        <div className="flex flex-wrap justify-center gap-8">
          <div>
            <p className="text-3xl font-bold">Q1 2025</p>
            <p className="opacity-80">Beta Launch</p>
          </div>
          <div>
            <p className="text-3xl font-bold">Q2 2025</p>
            <p className="opacity-80">Public Launch</p>
          </div>
          <div>
            <p className="text-3xl font-bold">Q4 2025</p>
            <p className="opacity-80">Scale Up</p>
          </div>
        </div>
      </div>
    </Slide>
  );
}

// Team Slide
function TeamSlide() {
  const team = [
    { name: "CEO & Founder", role: "Healthcare Visionary", color: "#0ea5e9" },
    { name: "CTO", role: "Tech Lead", color: "#22c55e" },
    { name: "Lead Developer", role: "Full-Stack Expert", color: "#8b5cf6" },
    {
      name: "Medical Advisor",
      role: "Healthcare Professional",
      color: "#ef4444",
    },
  ];

  return (
    <Slide id="team">
      <div className="text-center mb-12">
        <span className="text-[#64748b] font-semibold text-lg">
          TEAM & VISION
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] mt-2">
          Meet Our Team
        </h2>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-12">
        {team.map((member, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-3xl shadow-lg border border-[#e2e8f0] text-center card-hover"
          >
            <div
              className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center"
              style={{ backgroundColor: `${member.color}20` }}
            >
              <Users className="w-10 h-10" style={{ color: member.color }} />
            </div>
            <h3 className="text-lg font-bold text-[#1e293b]">{member.name}</h3>
            <p className="text-sm text-[#64748b]">{member.role}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-8 rounded-3xl text-white text-center">
        <Heart className="w-12 h-12 text-[#ef4444] mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
        <p className="text-lg opacity-90 max-w-2xl mx-auto">
          We are passionate about transforming healthcare through technology.
          Our mission is to make quality healthcare accessible to everyone
          through AI-powered solutions.
        </p>
      </div>
    </Slide>
  );
}

// Thank You Slide
function ThankYouSlide() {
  return (
    <Slide id="thankyou">
      <div className="text-center">
        <div className="w-24 h-24 bg-gradient-to-br from-[#0ea5e9] to-[#22c55e] rounded-full flex items-center justify-center mx-auto mb-8 animate-float">
          <Sparkles className="w-12 h-12 text-white" />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-[#1e293b] mb-6">
          Thank You!
        </h1>

        <p className="text-xl md:text-2xl text-[#64748b] mb-8 max-w-2xl mx-auto">
          Join us in transforming healthcare with AI.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#0ea5e9] to-[#22c55e] text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-[#0ea5e9]/30 transition-all">
            <Rocket className="w-5 h-5" />
            Get Started Today
          </button>
          <button className="flex items-center justify-center gap-2 border-2 border-[#1e293b] text-[#1e293b] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#1e293b] hover:text-white transition-all">
            <Globe className="w-5 h-5" />
            Visit Website
          </button>
        </div>

        <div className="text-[#64748b]">
          <p className="font-semibold">Contact Us</p>
          <p>hello@aiclinic.com | +92 300 1234567</p>
        </div>
      </div>
    </Slide>
  );
}

// Navigation Component
function Navigation({ currentSlide, totalSlides, onNavigate }) {
  const slides = [
    { id: "cover", label: "Home" },
    { id: "problem", label: "Problem" },
    { id: "solution", label: "Solution" },
    { id: "overview", label: "Overview" },
    { id: "features", label: "Features" },
    { id: "ai", label: "AI" },
    { id: "tech", label: "Tech" },
    { id: "business", label: "Business" },
    { id: "market", label: "Market" },
    { id: "competitive", label: " Advantage" },
    { id: "future", label: "Future" },
    { id: "demo", label: "Demo" },
    { id: "gtm", label: "GTM" },
    { id: "team", label: "Team" },
    { id: "thankyou", label: "Thanks" },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-lg px-6 py-3 rounded-full shadow-xl border border-[#e2e8f0] z-50">
      <div className="flex items-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => onNavigate(slide.id)}
            className={`w-3 h-3 rounded-full transition-all ${
              currentSlide === index
                ? "bg-gradient-to-r from-[#0ea5e9] to-[#22c55e]"
                : "bg-[#cbd5e1] hover:bg-[#94a3b8]"
            }`}
            title={slide.label}
          />
        ))}
      </div>
    </div>
  );
}

// Main Component
export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  const handleNavigate = (slideId) => {
    const element = document.getElementById(slideId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    const sections = document.querySelectorAll("section");
    sections.forEach((section, index) => {
      const rect = section.getBoundingClientRect();
      if (rect.top >= 0 && rect.top < window.innerHeight / 2) {
        setCurrentSlide(index);
      }
    });
  };

  return (
    <div className="scroll-container" onScroll={handleScroll}>
      <CoverSlide />
      <ProblemSlide />
      <SolutionSlide />
      <ProductOverviewSlide />
      <KeyFeaturesSlide />
      <AISlide />
      <TechStackSlide />
      <BusinessModelSlide />
      <MarketSlide />
      <CompetitiveSlide />
      <FutureSlide />
      <DemoSlide />
      <GTMSlide />
      <TeamSlide />
      <ThankYouSlide />

      <Navigation
        currentSlide={currentSlide}
        totalSlides={15}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
