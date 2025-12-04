"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"

export default function Home() {
  const router = useRouter()

  const features = [
    { icon: "💼", title: "Find Your Job", desc: "Browse thousands of job opportunities" },
    { icon: "🏢", title: "Post Jobs", desc: "Hire talented professionals easily" },
    { icon: "📊", title: "Analytics", desc: "Track applications and insights" },
    { icon: "🔔", title: "Smart Alerts", desc: "Get notified about perfect matches" },
  ]

  const stats = [
    { number: "10K+", label: "Job Postings" },
    { number: "50K+", label: "Registered Users" },
    { number: "1000+", label: "Companies" },
  ]

  return (
    <main className="bg-white">
      <Navbar />

      {/* Hero */}
      <section className="min-h-[calc(100vh-64px)] bg-gradient-to-b from-gray-50 to-white flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-bold text-gray-900 mb-6">Find Your Dream Job Today</h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            EmployShift connects talented professionals with innovative companies. Join thousands of users already
            finding success.
          </p>
          <button
            onClick={() => router.push("/select-role?mode=register")}
            className="px-8 py-4 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg text-lg transition-smooth hover:shadow-lg hover:shadow-[#FF0FB7]/30 shadow-lg"
          >
            Get Started
          </button>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-20">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-4xl font-bold bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <p className="text-gray-600 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Why Choose EmployShift?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-lg p-8 border border-gray-200 transition-smooth hover:shadow-lg hover:scale-105"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-primary">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-lg mb-8 opacity-90">Join EmployShift today and transform your career journey</p>
          <Link
            href="/select-role?mode=register"
            className="inline-block px-8 py-4 bg-white text-gray-900 font-bold rounded-lg transition-smooth hover:bg-gray-100"
          >
            Sign Up Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">EmployShift</h3>
              <p className="text-gray-400 text-sm">The modern job portal for your future</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Blog
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <hr className="border-gray-700 mb-6" />
          <p className="text-gray-400 text-center text-sm">© 2025 EmployShift. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
