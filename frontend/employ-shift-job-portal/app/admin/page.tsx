"use client"

import { StatCard } from "@/components/stat-card"
import { BarChart } from "@/components/chart-bar"
import { dummyChartData } from "@/data/dummy-data"
import Link from "next/link"

export default function AdminDashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard ⚙️</h1>
        <p className="text-gray-600 mt-2">System overview and management tools</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <StatCard label="Total Users" value="5,234" icon="👥" trend="+234 this month" />
        <StatCard label="Companies" value="1,023" icon="🏢" trend="+45 pending" />
        <StatCard label="Job Posts" value="10,234" icon="💼" />
        <StatCard label="Applications" value="45,234" icon="📋" />
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Link
          href="/admin/approvals"
          className="bg-gradient-primary text-white p-8 rounded-lg shadow-md hover:shadow-lg transition-smooth"
        >
          <div className="text-4xl mb-3">✓</div>
          <h3 className="font-bold text-lg mb-2">Approve Companies</h3>
          <p className="opacity-90">Review pending company approvals</p>
        </Link>
        <Link
          href="/admin/manage-users"
          className="bg-white border border-gray-200 p-8 rounded-lg shadow-md hover:shadow-lg transition-smooth"
        >
          <div className="text-4xl mb-3">👥</div>
          <h3 className="font-bold text-lg mb-2">Manage Users</h3>
          <p className="text-gray-600">View and manage all users</p>
        </Link>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h2 className="font-bold text-lg mb-6">System Activity</h2>
        <BarChart data={dummyChartData} />
      </div>
    </div>
  )
}
