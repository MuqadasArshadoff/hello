"use client"

import { useState } from "react"
import { dummyJobs } from "@/data/dummy-data"

interface SavedJob {
  id: number
  title: string
  company: string
  location: string
  salary: string
  type: string
  description: string
  posted: string
  applicants: number
}

export default function SavedJobsPage() {
  const [selectedJob, setSelectedJob] = useState<SavedJob | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [appliedJobs, setAppliedJobs] = useState<number[]>([])

  const savedJobs: SavedJob[] = dummyJobs.slice(0, 12).map((job) => ({
    id: job.id,
    title: job.title,
    company: job.company,
    location: job.location,
    salary: job.salary,
    type: job.type,
    description: job.description,
    posted: job.posted,
    applicants: job.applicants,
  }))

  const handleViewDetails = (job: SavedJob) => {
    setSelectedJob(job)
    setShowModal(true)
  }

  const handleApplyNow = (job: SavedJob) => {
    setSelectedJob(job)
    setShowModal(true)
  }

  const handleApplyFromModal = () => {
    if (selectedJob && !appliedJobs.includes(selectedJob.id)) {
      setAppliedJobs([...appliedJobs, selectedJob.id])
    }
  }

  return (
    <div className="p-8 bg-[#F7F7F7] min-h-screen">
      <h1 className="text-3xl font-bold text-[#1A1A1A] mb-8">Saved Jobs</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {savedJobs.map((job) => (
          <div
            key={job.id}
            className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-smooth"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-lg text-[#1A1A1A] flex-1">{job.title}</h3>
              <button className="text-2xl hover:scale-125 transition-transform">❤️</button>
            </div>
            <p className="text-[#FF0FB7] font-semibold mb-3">{job.company}</p>
            <p className="text-gray-600 text-sm mb-2">📍 {job.location}</p>
            <div className="flex items-center justify-between mb-4">
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">{job.type}</span>
              <span className="font-bold bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] bg-clip-text text-transparent">
                {job.salary}
              </span>
            </div>
            <div className="space-y-2">
              <button
                onClick={() => handleViewDetails(job)}
                className="w-full py-2 border-2 border-[#FF0FB7] text-[#FF0FB7] font-bold rounded-lg transition-smooth hover:bg-[#FF0FB7]/10"
              >
                View Details
              </button>
              <button
                onClick={() => handleApplyNow(job)}
                disabled={appliedJobs.includes(job.id)}
                className="w-full py-2 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg transition-smooth hover:shadow-lg hover:shadow-[#FF0FB7]/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {appliedJobs.includes(job.id) ? "✓ Applied" : "Apply Now"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && selectedJob && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[600px] overflow-y-auto hide-scrollbar p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-[#1A1A1A]">{selectedJob.title}</h2>
                <p className="text-[#FF0FB7] font-semibold mt-2">{selectedJob.company}</p>
              </div>
              <button onClick={() => setShowModal(false)} className="text-2xl font-bold hover:opacity-70">
                ✕
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Location</h3>
                <p className="text-gray-600">{selectedJob.location}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Job Type</h3>
                <p className="text-gray-600">{selectedJob.type}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Salary Range</h3>
                <p className="text-gray-600">{selectedJob.salary}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Posted</h3>
                <p className="text-gray-600">{selectedJob.posted}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Description</h3>
                <p className="text-gray-600">{selectedJob.description}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Applicants</h3>
                <p className="text-gray-600">{selectedJob.applicants} professionals applied</p>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => {
                  handleApplyFromModal()
                  setShowModal(false)
                }}
                disabled={appliedJobs.includes(selectedJob.id)}
                className="w-full py-3 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg hover:shadow-lg transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {appliedJobs.includes(selectedJob.id) ? "✓ Already Applied" : "Apply Now"}
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="w-full py-3 border-2 border-gray-300 text-[#1A1A1A] font-bold rounded-lg hover:bg-gray-100 transition-smooth"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
