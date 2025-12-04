"use client"

import { useState } from "react"
import { dummyJobs } from "@/data/dummy-data"

export default function AdminManageJobsPage() {
  const [selectedJob, setSelectedJob] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [jobs, setJobs] = useState(dummyJobs)

  const handleViewJob = (job) => {
    setSelectedJob(job)
    setShowModal(true)
  }

  const handleRemoveJob = (jobId) => {
    setJobs(jobs.filter((job) => job.id !== jobId))
    setShowModal(false)
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Manage All Jobs</h1>
      <p className="text-[#A1A1A1] mb-8">Total jobs: {jobs.length}</p>

      <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Job Title</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Company</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Category</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Applicants</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-[#1A1A1A]">{job.title}</td>
                <td className="px-6 py-4 text-gray-600">{job.company}</td>
                <td className="px-6 py-4 text-gray-600">{job.category}</td>
                <td className="px-6 py-4 text-gray-600">{job.applicants}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleViewJob(job)}
                    className="text-sm font-medium bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] bg-clip-text text-transparent hover:underline"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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
                <h3 className="font-bold text-[#1A1A1A]">Salary</h3>
                <p className="text-gray-600">{selectedJob.salary}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Category</h3>
                <p className="text-gray-600">{selectedJob.category}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Description</h3>
                <p className="text-gray-600">{selectedJob.description}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Applicants</h3>
                <p className="text-gray-600">{selectedJob.applicants} people applied</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-3 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg hover:shadow-lg transition-smooth"
              >
                Close
              </button>
              <button
                onClick={() => handleRemoveJob(selectedJob.id)}
                className="flex-1 py-3 border-2 border-red-300 text-red-600 font-bold rounded-lg hover:bg-red-50 transition-smooth"
              >
                ✕ Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
