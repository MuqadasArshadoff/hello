"use client"

import { StatCard } from "@/components/stat-card"
import { BarChart } from "@/components/chart-bar"
import { LineChart } from "@/components/chart-line"
import { PieChart } from "@/components/chart-pie"
import { dummyChartData } from "@/data/dummy-data"

export default function ReportsPage() {
  const userTypeData = [
    { name: "Companies", value: 1200 },
    { name: "Job Appliers", value: 4500 },
    { name: "Admins", value: 50 },
  ]

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Reports & Analytics</h1>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <StatCard label="Total Revenue" value="$245K" icon="💰" />
        <StatCard label="Active Users" value="5,234" icon="👥" />
        <StatCard label="Job Posts" value="10.2K" icon="💼" />
        <StatCard label="Conversions" value="12.5%" icon="📈" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        <BarChart data={dummyChartData} title="Monthly Revenue" />
        <PieChart data={userTypeData} title="User Distribution" />
      </div>

      <LineChart data={dummyChartData} title="Platform Growth" />
    </div>
  )
}
