"use client"

import { StatCard } from "@/components/stat-card"
import { BarChart } from "@/components/chart-bar"
import Link from "next/link"
import { dummyChartData } from "@/data/dummy-data"

export default function CompanyDashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Company Dashboard 🏢</h1>
        <p className="text-gray-600 mt-2">Manage your jobs and applicants</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <StatCard label="Active Jobs" value="5" icon="💼" />
        <StatCard label="Total Applicants" value="24" icon="👥" />
        <StatCard label="Interviews Scheduled" value="8" icon="🎥" />
        <StatCard label="Hired" value="3" icon="✓" />
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Link
          href="/company/post-job"
          className="bg-gradient-primary text-white p-8 rounded-lg shadow-md hover:shadow-lg transition-smooth"
        >
          <div className="text-4xl mb-3">✍️</div>
          <h3 className="font-bold text-lg mb-2">Post New Job</h3>
          <p className="opacity-90">Create a new job posting</p>
        </Link>
        <Link
          href="/company/applicants"
          className="bg-white border border-gray-200 p-8 rounded-lg shadow-md hover:shadow-lg transition-smooth"
        >
          <div className="text-4xl mb-3">👥</div>
          <h3 className="font-bold text-lg mb-2">View Applicants</h3>
          <p className="text-gray-600">Review applications</p>
        </Link>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h2 className="font-bold text-lg mb-6">Applications This Month</h2>
        <BarChart data={dummyChartData} />
      </div>
    </div>
  )
}
