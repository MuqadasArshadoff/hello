"use client"

import { useState } from "react"
import { dummyPendingCompanies } from "@/data/dummy-data"

export default function CompanyApprovalsPage() {
  const [companies, setCompanies] = useState(dummyPendingCompanies)
  const [showNotification, setShowNotification] = useState(false)
  const [notificationMessage, setNotificationMessage] = useState("")

  const handleApprove = (id: number) => {
    setCompanies(companies.map((company) => (company.id === id ? { ...company, status: "Approved" } : company)))
    setNotificationMessage("✓ Company approved! They can now post jobs and access the platform.")
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 3000)
  }

  const handleReject = (id: number) => {
    setCompanies(companies.map((company) => (company.id === id ? { ...company, status: "Rejected" } : company)))
    setNotificationMessage("✕ Company rejected! Notification sent to them.")
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 3000)
  }

  const pendingCompanies = companies.filter((c) => c.status === "Pending")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700"
      case "Rejected":
        return "bg-red-100 text-red-700"
      case "Pending":
        return "bg-yellow-100 text-yellow-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Company Approvals</h1>
      <p className="text-[#A1A1A1] mb-4">
        Pending: {pendingCompanies.length} | Total: {companies.length}
      </p>
      <p className="text-[#A1A1A1] mb-8 text-sm bg-blue-50 border border-blue-200 p-3 rounded-lg">
        Purpose: Verify and approve new company registrations. Approved companies can post jobs and hire candidates.
        Rejected companies are notified and cannot access the platform.
      </p>

      <div className="bg-gradient-to-r from-[#FF0FB7]/10 to-[#7A1FFF]/10 p-4 rounded-lg border border-[#FF0FB7]/20 mb-8">
        <p className="text-sm font-bold text-[#1A1A1A]">
          Pending approvals: <span className="text-[#FF0FB7]">{pendingCompanies.length}</span>
        </p>
      </div>

      <div className="space-y-4">
        {companies.length > 0 ? (
          companies.map((company) => (
            <div
              key={company.id}
              className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-smooth"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-[#1A1A1A]">{company.name}</h3>
                  <p className="text-gray-600 text-sm mt-1">{company.email}</p>
                  <p className="text-gray-600 text-sm">{company.website}</p>
                </div>
                <span className={`px-4 py-2 rounded-full font-bold text-sm ${getStatusColor(company.status)}`}>
                  {company.status}
                </span>
              </div>

              <p className="text-gray-600 mb-6">{company.description}</p>

              {company.status === "Pending" && (
                <div className="flex gap-3">
                  <button
                    onClick={() => handleApprove(company.id)}
                    className="flex-1 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-lg transition-smooth hover:shadow-lg hover:shadow-green-500/30"
                  >
                    ✓ Approve
                  </button>
                  <button
                    onClick={() => handleReject(company.id)}
                    className="flex-1 py-3 border-2 border-red-300 text-red-600 font-bold rounded-lg transition-smooth hover:bg-red-50"
                  >
                    ✕ Reject
                  </button>
                </div>
              )}

              {company.status !== "Pending" && (
                <div className="text-center py-3 bg-gray-50 rounded-lg font-bold text-gray-600">
                  {company.status === "Approved" ? "✓ Approved" : "✕ Rejected"}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-12 text-center">
            <p className="text-[#A1A1A1] font-semibold">No companies to approve</p>
          </div>
        )}
      </div>

      {showNotification && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg font-bold animate-pulse">
          {notificationMessage}
        </div>
      )}
    </div>
  )
}
