"use client"

import { useState } from "react"
import { dummyJobs, dummyCompanies } from "@/data/dummy-data"

export default function ManageJobsPage() {
  const [selectedCompany, setSelectedCompany] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [deletedJobs, setDeletedJobs] = useState<number[]>([])
  const [selectedJobForApplicants, setSelectedJobForApplicants] = useState<number | null>(null)
  const [showApplicantsModal, setShowApplicantsModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [jobToDelete, setJobToDelete] = useState<number | null>(null)

  const filteredCompanies = dummyCompanies.filter((company) =>
    company.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const companyJobs = selectedCompany
    ? dummyJobs.filter((job) => {
        const company = dummyCompanies.find((c) => c.id === selectedCompany)
        return company && job.company === company.name && !deletedJobs.includes(job.id)
      })
    : dummyJobs.filter((job) => !deletedJobs.includes(job.id))

  const filteredJobs = companyJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSearch
  })

  const dummyApplicants = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", status: "Shortlisted", experience: "5 years" },
    { id: 2, name: "Bob Smith", email: "bob@example.com", status: "Pending", experience: "3 years" },
    { id: 3, name: "Carol Davis", email: "carol@example.com", status: "Pending", experience: "4 years" },
    { id: 4, name: "David Wilson", email: "david@example.com", status: "Rejected", experience: "6 years" },
    { id: 5, name: "Emma Brown", email: "emma@example.com", status: "Shortlisted", experience: "2 years" },
    { id: 6, name: "Frank Thomas", email: "frank@example.com", status: "Pending", experience: "5 years" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Shortlisted":
        return "bg-green-100 text-green-700"
      case "Pending":
        return "bg-yellow-100 text-yellow-700"
      case "Rejected":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const handleDeleteJob = (jobId: number) => {
    setJobToDelete(jobId)
    setShowDeleteConfirm(true)
  }

  const confirmDelete = () => {
    if (jobToDelete) {
      setDeletedJobs([...deletedJobs, jobToDelete])
    }
    setShowDeleteConfirm(false)
    setJobToDelete(null)
  }

  const handleViewApplicants = (jobId: number) => {
    setSelectedJobForApplicants(jobId)
    setShowApplicantsModal(true)
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-[#1A1A1A] mb-8">Manage Jobs</h1>

      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 mb-8">
        <h2 className="text-lg font-bold text-[#1A1A1A] mb-4">Filter by Company</h2>

        <div className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Search Company</label>
            <input
              type="text"
              placeholder="Search company name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A] placeholder-[#A1A1A1]"
            />
          </div>
          <button
            onClick={() => {
              setSelectedCompany(null)
              setSearchTerm("")
            }}
            className="px-6 py-2 bg-gray-200 text-[#1A1A1A] font-bold rounded-lg hover:bg-gray-300 transition-smooth"
          >
            Clear Filter
          </button>
        </div>

        {searchTerm && (
          <div className="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredCompanies.map((company) => (
              <button
                key={company.id}
                onClick={() => setSelectedCompany(company.id)}
                className={`p-4 rounded-lg font-bold transition-smooth ${
                  selectedCompany === company.id
                    ? "bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white shadow-lg shadow-[#FF0FB7]/30"
                    : "bg-gray-100 text-[#1A1A1A] hover:bg-gray-200"
                }`}
              >
                <div className="text-sm">{company.name}</div>
                <div className="text-xs opacity-75 mt-1">{company.jobsPosted} jobs</div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Jobs List */}
      <div className="space-y-4">
        {selectedCompany && (
          <div className="bg-gradient-to-r from-[#FF0FB7]/10 to-[#7A1FFF]/10 p-4 rounded-lg border border-[#FF0FB7]/20">
            <p className="text-sm font-bold text-[#1A1A1A]">
              Showing {companyJobs.length} job(s) from{" "}
              <span className="bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] bg-clip-text text-transparent">
                {dummyCompanies.find((c) => c.id === selectedCompany)?.name}
              </span>
            </p>
          </div>
        )}

        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-smooth"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg text-[#1A1A1A]">{job.title}</h3>
                  <p className="bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] bg-clip-text text-transparent font-bold mt-1">
                    {job.company}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">📍 {job.location}</p>
                </div>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Active</span>
              </div>

              <div className="grid md:grid-cols-4 gap-4 mb-4 text-sm">
                <div>
                  <p className="text-[#A1A1A1] font-bold">Posted</p>
                  <p className="font-bold text-[#1A1A1A]">{job.posted}</p>
                </div>
                <div>
                  <p className="text-[#A1A1A1] font-bold">Applicants</p>
                  <p className="font-bold text-[#1A1A1A]">{job.applicants}</p>
                </div>
                <div>
                  <p className="text-[#A1A1A1] font-bold">Type</p>
                  <p className="font-bold text-[#1A1A1A]">{job.type}</p>
                </div>
                <div>
                  <p className="text-[#A1A1A1] font-bold">Salary</p>
                  <p className="font-bold text-[#1A1A1A]">{job.salary}</p>
                </div>
              </div>

              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() => setShowEditModal(true)}
                  className="px-4 py-2 border-2 border-gray-300 text-[#1A1A1A] font-bold rounded-lg hover:bg-gray-100 transition-smooth text-sm"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => handleViewApplicants(job.id)}
                  className="px-4 py-2 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg hover:shadow-lg hover:shadow-[#FF0FB7]/30 transition-smooth text-sm"
                >
                  👥 View Applicants
                </button>
                <button
                  onClick={() => handleDeleteJob(job.id)}
                  className="px-4 py-2 border-2 border-red-300 text-red-600 font-bold rounded-lg hover:bg-red-50 transition-smooth text-sm"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-12 text-center">
            <p className="text-[#A1A1A1] font-semibold">No jobs available</p>
          </div>
        )}
      </div>

      {showApplicantsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[600px] overflow-y-auto hide-scrollbar p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-[#1A1A1A]">Job Applicants</h2>
                <p className="text-gray-600 mt-1">{dummyJobs.find((j) => j.id === selectedJobForApplicants)?.title}</p>
              </div>
              <button onClick={() => setShowApplicantsModal(false)} className="text-2xl font-bold hover:opacity-70">
                ✕
              </button>
            </div>

            <div className="space-y-4">
              {dummyApplicants.map((applicant) => (
                <div key={applicant.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-[#1A1A1A]">{applicant.name}</h3>
                      <p className="text-sm text-gray-600">{applicant.email}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(applicant.status)}`}>
                      {applicant.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">Experience: {applicant.experience}</p>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 border-2 border-green-300 text-green-600 font-bold rounded text-xs hover:bg-green-50 transition-smooth">
                      Accept
                    </button>
                    <button className="px-3 py-1 border-2 border-red-300 text-red-600 font-bold rounded text-xs hover:bg-red-50 transition-smooth">
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowApplicantsModal(false)}
              className="w-full py-3 mt-6 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg hover:shadow-lg transition-smooth"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[600px] overflow-y-auto hide-scrollbar p-8">
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-2xl font-bold text-[#1A1A1A]">Edit Job</h2>
              <button onClick={() => setShowEditModal(false)} className="text-2xl font-bold hover:opacity-70">
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Job Title</label>
                <input
                  type="text"
                  placeholder="Senior Developer"
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Description</label>
                <textarea
                  placeholder="Job description..."
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none h-24"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Salary</label>
                <input
                  type="text"
                  placeholder="$100,000 - $150,000"
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 py-3 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg hover:shadow-lg transition-smooth"
              >
                Save Changes
              </button>
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 py-3 border-2 border-gray-300 text-[#1A1A1A] font-bold rounded-lg hover:bg-gray-100 transition-smooth"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-8">
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">Delete Job?</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this job posting? This action cannot be undone.
            </p>

            <div className="flex gap-3">
              <button
                onClick={confirmDelete}
                className="flex-1 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-smooth"
              >
                Delete
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 py-3 border-2 border-gray-300 text-[#1A1A1A] font-bold rounded-lg hover:bg-gray-100 transition-smooth"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
