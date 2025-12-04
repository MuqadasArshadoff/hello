"use client"

import type React from "react"
import { useRouter, useParams } from "next/navigation"
import { useState } from "react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"

export default function RegisterPage() {
  const router = useRouter()
  const params = useParams()
  const role = params.role as string
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const roleConfig = {
    admin: {
      title: "Admin Registration",
      icon: "⚙️",
      desc: "Create an admin account to manage the EmployShift platform",
    },
    company: {
      title: "Company Registration",
      icon: "🏢",
      desc: "Sign up your company to post jobs and find talented professionals",
    },
    "job-applier": {
      title: "Job Applier Registration",
      icon: "👤",
      desc: "Create your account to browse and apply for amazing job opportunities",
    },
  }

  const config = roleConfig[role as keyof typeof roleConfig] || roleConfig["job-applier"]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      router.push(`/${role}`)
    }, 1000)
  }

  return (
    <>
      <Navbar />

      <main className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 bg-[#F7F7F7]">
        <div className="w-full max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="hidden md:flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#FF0FB7]/10 to-[#7A1FFF]/10 rounded-2xl border-2 border-[#FF0FB7]/20">
              <div className="text-7xl mb-6">{config.icon}</div>
              <h3 className="text-2xl font-bold text-[#1A1A1A] text-center mb-3">{config.title}</h3>
              <p className="text-center text-gray-600 leading-relaxed">{config.desc}</p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200 max-h-[600px] overflow-y-auto hide-scrollbar">
              <h2 className="text-3xl font-bold text-[#1A1A1A] mb-2">Create Account</h2>
              <p className="text-[#A1A1A1] mb-8">Join EmployShift and start your journey today</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-[#1A1A1A] mb-2">First Name</label>
                    <input
                      type="text"
                      placeholder="John"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A] placeholder-[#A1A1A1] bg-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Last Name</label>
                    <input
                      type="text"
                      placeholder="Doe"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A] placeholder-[#A1A1A1] bg-white"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Email Address</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A] placeholder-[#A1A1A1] bg-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A] placeholder-[#A1A1A1] bg-white"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-3.5 text-[#A1A1A1] hover:text-[#1A1A1A] transition-smooth"
                    >
                      {showPassword ? "👁️" : "🙈"}
                    </button>
                  </div>
                </div>

                {role === "company" && (
                  <div>
                    <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Company Name</label>
                    <input
                      type="text"
                      placeholder="Your Company Name"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A] placeholder-[#A1A1A1] bg-white"
                      required
                    />
                  </div>
                )}

                <label className="flex items-start gap-3 text-sm text-[#1A1A1A]">
                  <input type="checkbox" className="w-4 h-4 mt-1 rounded border-gray-300" required />
                  <span>I agree to the Terms of Service and Privacy Policy</span>
                </label>

                <button
                  type="submit"
                  disabled={submitted}
                  className="w-full py-3 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg transition-smooth hover:shadow-lg hover:shadow-[#FF0FB7]/30 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitted ? "Creating account..." : "Create Account"}
                </button>

                <div className="text-center text-sm text-[#A1A1A1]">
                  Already have an account?{" "}
                  <Link href={`/login/${role}`} className="font-bold text-[#FF0FB7] hover:underline">
                    Login here
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
