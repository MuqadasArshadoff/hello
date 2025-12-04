"use client"

import { StatCard } from "@/components/stat-card"
import { BarChart } from "@/components/chart-bar"
import Link from "next/link"
import { dummyChartData } from "@/data/dummy-data"

export default function JobApplierDashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome Back, John! 👋</h1>
        <p className="text-gray-600 mt-2">Here's your job search summary</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <StatCard label="Applications" value="12" icon="📝" trend="+2 this week" />
        <StatCard label="Interviews" value="3" icon="🎥" trend="+1 pending" />
        <StatCard label="Saved Jobs" value="28" icon="❤️" trend="20 active" />
        <StatCard label="Profile Views" value="145" icon="👁️" trend="+12 today" />
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Link
          href="/job-applier/browse-jobs"
          className="bg-gradient-primary text-white p-8 rounded-lg shadow-md hover:shadow-lg transition-smooth"
        >
          <div className="text-4xl mb-3">💼</div>
          <h3 className="font-bold text-lg mb-2">Browse Jobs</h3>
          <p className="opacity-90">Explore available opportunities</p>
        </Link>
        <Link
          href="/job-applier/resume"
          className="bg-white border border-gray-200 p-8 rounded-lg shadow-md hover:shadow-lg transition-smooth"
        >
          <div className="text-4xl mb-3">📄</div>
          <h3 className="font-bold text-lg mb-2">Upload Resume</h3>
          <p className="text-gray-600">Update your resume</p>
        </Link>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h2 className="font-bold text-lg mb-6">Applications Over Time</h2>
        <BarChart data={dummyChartData} />
      </div>
    </div>
  )
}
