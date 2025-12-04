"use client"

import { StatCard } from "@/components/stat-card"
import { BarChart } from "@/components/chart-bar"
import { LineChart } from "@/components/chart-line"
import { dummyChartData } from "@/data/dummy-data"

export default function CompanyAnalyticsPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Analytics</h1>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <StatCard label="Job Posts" value="5" icon="💼" />
        <StatCard label="Total Applicants" value="24" icon="👥" />
        <StatCard label="Avg. Response Time" value="2 days" icon="⏱️" />
        <StatCard label="Hire Rate" value="12%" icon="✓" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        <BarChart data={dummyChartData} title="Applications by Job" />
        <LineChart data={dummyChartData} title="Applicants Over Time" />
      </div>
    </div>
  )
}
