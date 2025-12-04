"use client"

import { useState } from "react"
import Link from "next/link"

interface Company {
  id: number
  userId: number
  name: string
  email: string
  website: string
  industry: string
  location: string
  employees: number
  description: string
  status: "Active" | "Pending"
  jobsPosted: number
}

const CURRENT_USER_ID = 1 // Simulated current logged-in user

export default function MyCompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([
    {
      id: 1,
      userId: CURRENT_USER_ID,
      name: "TechCorp Inc.",
      email: "admin@techcorp.com",
      website: "https://techcorp.com",
      industry: "Technology",
      location: "San Francisco, CA",
      employees: 250,
      description: "Leading technology solutions provider",
      status: "Active",
      jobsPosted: 12,
    },
    {
      id: 2,
      userId: CURRENT_USER_ID,
      name: "StartupXYZ",
      email: "info@startupxyz.com",
      website: "https://startupxyz.com",
      industry: "Software",
      location: "Remote",
      employees: 50,
      description: "Innovative startup focused on SaaS",
      status: "Active",
      jobsPosted: 8,
    },
  ])

  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState<number | null>(null)
  const [newCompanyData, setNewCompanyData] = useState({
    name: "",
    email: "",
    website: "",
    industry: "Technology",
    location: "",
    employees: 0,
    description: "",
  })
  const [showNotification, setShowNotification] = useState(false)
  const [notificationMessage, setNotificationMessage] = useState("")

  const showNotif = (message: string) => {
    setNotificationMessage(message)
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 3000)
  }

  const handleCreateCompany = () => {
    if (newCompanyData.name.trim() && newCompanyData.email.trim()) {
      const newCompany: Company = {
        id: Math.max(...companies.map((c) => c.id), 0) + 1,
        userId: CURRENT_USER_ID,
        ...newCompanyData,
        employees: Number.parseInt(newCompanyData.employees.toString()) || 0,
        status: "Pending",
        jobsPosted: 0,
      }
      setCompanies([...companies, newCompany])
      setNewCompanyData({
        name: "",
        email: "",
        website: "",
        industry: "Technology",
        location: "",
        employees: 0,
        description: "",
      })
      setShowCreateModal(false)
      showNotif("✓ Company created successfully!")
    }
  }

  const handleDeleteCompany = (id: number) => {
    setCompanies(companies.filter((c) => c.id !== id))
    setShowDeleteModal(null)
    showNotif("✓ Company deleted successfully!")
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700"
      case "Pending":
        return "bg-yellow-100 text-yellow-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#1A1A1A]">My Companies</h1>
          <p className="text-[#A1A1A1] mt-2">Total companies: {companies.length}</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-6 py-3 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg transition-smooth hover:shadow-lg hover:shadow-[#FF0FB7]/30"
        >
          + Create Company
        </button>
      </div>

      {companies.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-12 text-center">
          <p className="text-gray-500 text-lg">No companies created yet. Start by creating your first company!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {companies.map((company) => (
            <div
              key={company.id}
              className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-smooth"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-[#1A1A1A]">{company.name}</h3>
                  <p className="text-gray-600 text-sm mt-1">📧 {company.email}</p>
                  <p className="text-gray-600 text-sm">📍 {company.location}</p>
                  <p className="text-gray-600 text-sm">Industry: {company.industry}</p>
                  <p className="text-gray-600 text-sm mt-2">{company.description}</p>
                </div>
                <span
                  className={`px-4 py-2 rounded-full font-bold text-sm whitespace-nowrap ${getStatusColor(company.status)}`}
                >
                  {company.status}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                <div>
                  <p className="text-[#A1A1A1] font-bold">Employees</p>
                  <p className="font-bold text-[#1A1A1A]">{company.employees}</p>
                </div>
                <div>
                  <p className="text-[#A1A1A1] font-bold">Jobs Posted</p>
                  <p className="font-bold text-[#1A1A1A]">{company.jobsPosted}</p>
                </div>
                <div>
                  <p className="text-[#A1A1A1] font-bold">Website</p>
                  <p className="font-bold text-[#1A1A1A] text-xs">{company.website}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Link
                  href={`/company/view-company/${company.id}`}
                  className="flex-1 px-4 py-2 border-2 border-gray-300 text-[#1A1A1A] font-bold rounded-lg hover:bg-gray-100 transition-smooth text-sm text-center"
                >
                  View Details
                </Link>
                <Link
                  href={`/company/edit-company/${company.id}`}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg hover:shadow-lg transition-smooth text-sm text-center"
                >
                  Edit
                </Link>
                <button
                  onClick={() => setShowDeleteModal(company.id)}
                  className="flex-1 px-4 py-2 border-2 border-red-300 text-red-600 font-bold rounded-lg hover:bg-red-50 transition-smooth text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Company Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-8 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-6">Create New Company</h2>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Company Name *</label>
                <input
                  type="text"
                  placeholder="Enter company name..."
                  value={newCompanyData.name}
                  onChange={(e) => setNewCompanyData({ ...newCompanyData, name: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Email *</label>
                <input
                  type="email"
                  placeholder="company@example.com"
                  value={newCompanyData.email}
                  onChange={(e) => setNewCompanyData({ ...newCompanyData, email: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Website</label>
                <input
                  type="url"
                  placeholder="https://example.com"
                  value={newCompanyData.website}
                  onChange={(e) => setNewCompanyData({ ...newCompanyData, website: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Industry</label>
                <select
                  value={newCompanyData.industry}
                  onChange={(e) => setNewCompanyData({ ...newCompanyData, industry: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]"
                >
                  <option>Technology</option>
                  <option>Finance</option>
                  <option>Healthcare</option>
                  <option>Retail</option>
                  <option>Manufacturing</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Location</label>
                <input
                  type="text"
                  placeholder="City, Country"
                  value={newCompanyData.location}
                  onChange={(e) => setNewCompanyData({ ...newCompanyData, location: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Number of Employees</label>
                <input
                  type="number"
                  placeholder="0"
                  value={newCompanyData.employees}
                  onChange={(e) =>
                    setNewCompanyData({ ...newCompanyData, employees: Number.parseInt(e.target.value) || 0 })
                  }
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Description</label>
                <textarea
                  placeholder="Brief description of your company..."
                  value={newCompanyData.description}
                  onChange={(e) => setNewCompanyData({ ...newCompanyData, description: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]"
                  rows={3}
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleCreateCompany}
                className="flex-1 py-3 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg hover:shadow-lg transition-smooth"
              >
                Create
              </button>
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 py-3 border-2 border-gray-300 text-[#1A1A1A] font-bold rounded-lg hover:bg-gray-100 transition-smooth"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-sm w-full p-8">
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">Delete Company?</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this company? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => handleDeleteCompany(showDeleteModal)}
                className="flex-1 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-smooth"
              >
                Delete
              </button>
              <button
                onClick={() => setShowDeleteModal(null)}
                className="flex-1 py-3 border-2 border-gray-300 text-[#1A1A1A] font-bold rounded-lg hover:bg-gray-100 transition-smooth"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {showNotification && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg font-bold animate-pulse">
          {notificationMessage}
        </div>
      )}
    </div>
  )
}
