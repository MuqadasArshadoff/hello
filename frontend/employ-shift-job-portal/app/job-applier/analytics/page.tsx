"use client"

import { StatCard } from "@/components/stat-card"
import { BarChart } from "@/components/chart-bar"
import { LineChart } from "@/components/chart-line"
import { PieChart } from "@/components/chart-pie"
import { dummyChartData } from "@/data/dummy-data"

export default function AnalyticsPage() {
  const pieData = [
    { name: "Accepted", value: 2 },
    { name: "Pending", value: 5 },
    { name: "Rejected", value: 3 },
  ]

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Analytics</h1>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <StatCard label="Total Applications" value="12" icon="📋" />
        <StatCard label="Avg. Response Time" value="3 days" icon="⏱️" />
        <StatCard label="Success Rate" value="15%" icon="📈" />
        <StatCard label="Profile Views" value="256" icon="👁️" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-8">
        <BarChart data={dummyChartData} title="Applications by Month" />
        <PieChart data={pieData} title="Application Status" />
      </div>

      <div className="mt-8">
        <LineChart data={dummyChartData} title="Profile Views Over Time" />
      </div>
    </div>
  )
}
