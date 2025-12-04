"use client"

import { useState } from "react"

interface AppliedJob {
  id: number
  jobId: number
  title: string
  company: string
  appliedDate: string
  status: "Active" | "Pending" | "Rejected"
  salary: string
  location: string
}

export default function AppliedJobsPage() {
  const [activeTab, setActiveTab] = useState("All")
  const [selectedJob, setSelectedJob] = useState<AppliedJob | null>(null)
  const [showModal, setShowModal] = useState(false)

  const appliedJobs: AppliedJob[] = [
    {
      id: 1,
      jobId: 1,
      title: "Senior React Developer",
      company: "TechCorp",
      appliedDate: "2024-01-15",
      status: "Active",
      salary: "$120,000 - $160,000",
      location: "San Francisco, CA",
    },
    {
      id: 2,
      jobId: 2,
      title: "Full Stack Engineer",
      company: "StartupXYZ",
      appliedDate: "2024-01-10",
      status: "Pending",
      salary: "$100,000 - $140,000",
      location: "Remote",
    },
    {
      id: 3,
      jobId: 3,
      title: "UX/UI Designer",
      company: "DesignStudio",
      appliedDate: "2024-01-05",
      status: "Rejected",
      salary: "$80,000 - $110,000",
      location: "New York, NY",
    },
    {
      id: 4,
      jobId: 4,
      title: "DevOps Engineer",
      company: "CloudTech",
      appliedDate: "2024-01-12",
      status: "Active",
      salary: "$110,000 - $150,000",
      location: "Remote",
    },
    {
      id: 5,
      jobId: 5,
      title: "Data Analyst",
      company: "AnalyticsHub",
      appliedDate: "2024-01-08",
      status: "Pending",
      salary: "$90,000 - $130,000",
      location: "Boston, MA",
    },
    {
      id: 6,
      jobId: 6,
      title: "Backend Python Developer",
      company: "TechCorp",
      appliedDate: "2024-01-14",
      status: "Active",
      salary: "$110,000 - $150,000",
      location: "San Francisco, CA",
    },
    {
      id: 7,
      jobId: 7,
      title: "Frontend Vue.js Developer",
      company: "StartupXYZ",
      appliedDate: "2024-01-11",
      status: "Pending",
      salary: "$95,000 - $135,000",
      location: "Remote",
    },
    {
      id: 8,
      jobId: 8,
      title: "Mobile App Developer",
      company: "CloudTech",
      appliedDate: "2024-01-09",
      status: "Active",
      salary: "$100,000 - $140,000",
      location: "Remote",
    },
    {
      id: 9,
      jobId: 9,
      title: "Product Designer",
      company: "DesignStudio",
      appliedDate: "2024-01-07",
      status: "Rejected",
      salary: "$85,000 - $120,000",
      location: "New York, NY",
    },
    {
      id: 10,
      jobId: 10,
      title: "Machine Learning Engineer",
      company: "AnalyticsHub",
      appliedDate: "2024-01-13",
      status: "Pending",
      salary: "$120,000 - $170,000",
      location: "Boston, MA",
    },
  ]

  const tabs = ["All", "Active", "Pending", "Rejected"]
  const filteredJobs = activeTab === "All" ? appliedJobs : appliedJobs.filter((job) => job.status === activeTab)

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700"
      case "Pending":
        return "bg-yellow-100 text-yellow-700"
      case "Rejected":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-200"
    }
  }

  const handleViewJob = (job: AppliedJob) => {
    setSelectedJob(job)
    setShowModal(true)
  }

  const handleCheckStatus = (job: AppliedJob) => {
    setSelectedJob(job)
    setShowModal(true)
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-[#1A1A1A] mb-8">Applied Jobs</h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 font-semibold transition-smooth border-b-2 ${
              activeTab === tab
                ? "border-[#FF0FB7] text-[#FF0FB7]"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Jobs List */}
      <div className="space-y-4">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-smooth"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-[#1A1A1A]">{job.title}</h3>
                  <p className="text-[#FF0FB7] font-semibold mt-1">{job.company}</p>
                  <p className="text-sm text-gray-600 mt-2">Applied on {job.appliedDate}</p>
                  <p className="text-sm text-gray-600">📍 {job.location}</p>
                  <p className="text-sm font-semibold text-[#7A1FFF] mt-2">{job.salary}</p>
                </div>
                <span className={`px-4 py-2 rounded-full font-semibold text-sm ${getStatusBadgeClass(job.status)}`}>
                  {job.status}
                </span>
              </div>
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => handleViewJob(job)}
                  className="px-4 py-2 border-2 border-gray-300 text-[#1A1A1A] font-medium rounded-lg hover:bg-gray-100 transition-smooth text-sm"
                >
                  View Job
                </button>
                <button
                  onClick={() => handleCheckStatus(job)}
                  className="px-4 py-2 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-medium rounded-lg hover:opacity-90 transition-smooth text-sm"
                >
                  Check Status
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">📭</div>
            <p className="text-gray-600">No jobs in this category</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && selectedJob && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[600px] overflow-y-auto p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-[#1A1A1A]">{selectedJob.title}</h2>
                <p className="text-[#FF0FB7] font-semibold mt-2">{selectedJob.company}</p>
              </div>
              <button onClick={() => setShowModal(false)} className="text-2xl">
                ✕
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Location</h3>
                <p className="text-gray-600">{selectedJob.location}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Salary Range</h3>
                <p className="text-gray-600">{selectedJob.salary}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Applied Date</h3>
                <p className="text-gray-600">{selectedJob.appliedDate}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Application Status</h3>
                <p
                  className={`mt-2 px-4 py-2 rounded-full font-semibold text-sm inline-block ${getStatusBadgeClass(selectedJob.status)}`}
                >
                  {selectedJob.status}
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowModal(false)}
              className="w-full py-3 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg hover:shadow-lg transition-smooth"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
