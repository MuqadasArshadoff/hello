"use client"

import { dummyCompanies } from "@/data/dummy-data"

export default function ApprovalsPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Company Approvals</h1>

      <div className="space-y-4">
        {dummyCompanies.map((company) => (
          <div
            key={company.id}
            className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-smooth"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {company.logo}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{company.name}</h3>
                  <p className="text-gray-600 text-sm">{company.jobsPosted} jobs posted</p>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${company.verified ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}
              >
                {company.verified ? "Verified" : "Pending"}
              </span>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 px-4 py-2 bg-gradient-primary text-white font-medium rounded-lg hover:opacity-90 transition-smooth text-sm">
                Approve
              </button>
              <button className="flex-1 px-4 py-2 border border-red-300 text-red-600 font-medium rounded-lg hover:bg-red-50 transition-smooth text-sm">
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
