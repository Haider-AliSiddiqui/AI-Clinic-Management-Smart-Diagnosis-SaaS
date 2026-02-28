"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../lib/firebase";
import {
  Stethoscope,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle,
  XCircle,
  Loader2,
} from "lucide-react";

const ROLES = [
  {
    id: "admin",
    label: "Admin",
    icon: "🔐",
    description: "Full system access and analytics dashboard",
    color: "#f59e0b",
  },
  {
    id: "patient",
    label: "Patient",
    icon: "👤",
    description: "Book appointments and view medical records",
    color: "#22c55e",
  },
  {
    id: "doctor",
    label: "Doctor",
    icon: "⚕️",
    description: "View patients, create prescriptions, and AI diagnosis",
    color: "#8b5cf6",
  },
  {
    id: "receptionist",
    label: "Receptionist",
    icon: "📋",
    description: "Manage appointments and patient registration",
    color: "#0ea5e9",
  },
];

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
    role: "patient",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleRoleSelect = (roleId) => {
    setFormData({ ...formData, role: roleId });
  };

  const validateForm = () => {
    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      return false;
    }

    if (!isLogin && formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return false;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }

    if (!isLogin && !formData.name) {
      setError("Please enter your name");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      if (isLogin) {
        // Login
        const userCredential = await signInWithEmailAndPassword(
          auth,
          formData.email,
          formData.password,
        );

        // Check user role in Firestore
        const userDoc = await getDoc(doc(db, "users", userCredential.user.uid));
        if (userDoc.exists()) {
          const userData = userDoc.data();
          // Redirect based on role
          redirectToDashboard(userData.role);
        } else {
          setError("User data not found. Please contact admin.");
        }
      } else {
        // Signup
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          formData.email,
          formData.password,
        );

        // Update profile with name
        await updateProfile(userCredential.user, {
          displayName: formData.name,
        });

        // Store user data in Firestore
        await setDoc(doc(db, "users", userCredential.user.uid), {
          email: formData.email,
          name: formData.name,
          role: formData.role,
          subscriptionPlan: "free",
          createdAt: serverTimestamp(),
        });

        // Redirect based on role directly
        redirectToDashboard(formData.role);
      }
    } catch (err) {
      console.error("Auth error:", err);
      switch (err.code) {
        case "auth/email-already-in-use":
          setError("This email is already registered");
          break;
        case "auth/invalid-email":
          setError("Invalid email address");
          break;
        case "auth/wrong-password":
          setError("Incorrect password");
          break;
        case "auth/user-not-found":
          setError("No account found with this email");
          break;
        case "auth/weak-password":
          setError("Password is too weak");
          break;
        default:
          setError("An error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const router = useRouter();

  const redirectToDashboard = (role) => {
    // Map roles to their respective dashboard routes
    const dashboards = {
      admin: "/dashboard/admin",
      doctor: "/dashboard/doctor",
      receptionist: "/dashboard/receptionist",
      patient: "/dashboard/patient",
    };

    const redirectPath = dashboards[role] || "/dashboard";
    
    // Show success message before redirect
    setSuccess("Account created successfully! Redirecting...");
    
    // Redirect to the appropriate dashboard
    router.push(redirectPath);
  };

  const selectedRole = ROLES.find((r) => r.id === formData.role);

  return (
    <div className="w-full max-w-md">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-[#0ea5e9] to-[#22c55e] rounded-2xl mb-4">
          <Stethoscope className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-[#1e293b] mb-2">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h1>
        <p className="text-[#64748b]">
          {isLogin
            ? "Sign in to access your dashboard"
            : "Join AI Clinic Management System"}
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name (Signup only) */}
        {!isLogin && (
          <div>
            <label className="block text-sm font-medium text-[#1e293b] mb-2">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full pl-12 pr-4 py-3 border-2 border-[#e2e8f0] rounded-xl focus:border-[#0ea5e9] focus:outline-none transition-colors"
              />
            </div>
          </div>
        )}

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-[#1e293b] mb-2">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full pl-12 pr-4 py-3 border-2 border-[#e2e8f0] rounded-xl focus:border-[#0ea5e9] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-[#1e293b] mb-2">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full pl-12 pr-12 py-3 border-2 border-[#e2e8f0] rounded-xl focus:border-[#0ea5e9] focus:outline-none transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-[#1e293b]"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Confirm Password (Signup only) */}
        {!isLogin && (
          <div>
            <label className="block text-sm font-medium text-[#1e293b] mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                className="w-full pl-12 pr-4 py-3 border-2 border-[#e2e8f0] rounded-xl focus:border-[#0ea5e9] focus:outline-none transition-colors"
              />
            </div>
          </div>
        )}

        {/* Role Selection (Signup only) */}
        {!isLogin && (
          <div>
            <label className="block text-sm font-medium text-[#1e293b] mb-3">
              Select Your Role
            </label>
            <div className="grid grid-cols-2 gap-3">
              {ROLES.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => handleRoleSelect(role.id)}
                  className={`p-3 rounded-xl border-2 transition-all text-left ${
                    formData.role === role.id
                      ? "border-[#0ea5e9] bg-[#e0f2fe]"
                      : "border-[#e2e8f0] hover:border-[#94a3b8]"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{role.icon}</span>
                    <span
                      className={`font-semibold text-sm ${
                        formData.role === role.id
                          ? "text-[#0ea5e9]"
                          : "text-[#1e293b]"
                      }`}
                    >
                      {role.label}
                    </span>
                  </div>
                  <p className="text-xs text-[#64748b] line-clamp-1">
                    {role.description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600">
            <XCircle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-xl text-green-600">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm">{success}</span>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#0ea5e9] to-[#22c55e] text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg hover:shadow-[#0ea5e9]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              {isLogin ? "Sign In" : "Create Account"}
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>

      {/* Toggle Login/Signup */}
      <div className="mt-6 text-center">
        <p className="text-[#64748b]">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
              setSuccess("");
            }}
            className="text-[#0ea5e9] font-semibold hover:underline"
          >
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </p>
      </div>

      {/* Demo Accounts Info */}
      <div className="mt-8 p-4 bg-[#f8fafc] rounded-xl border border-[#e2e8f0]">
        <p className="text-sm font-semibold text-[#1e293b] mb-2">
          Demo Accounts:
        </p>
        <div className="space-y-1 text-xs text-[#64748b]">
          <p>👤 Patient: patient@demo.com</p>
          <p>📋 Receptionist: receptionist@demo.com</p>
          <p>⚕️ Doctor: doctor@demo.com</p>
          <p>🔐 Admin: admin@demo.com</p>
          <p className="mt-2 text-[#0ea5e9]">Password for all: demo123</p>
        </div>
      </div>
    </div>
  );
}
