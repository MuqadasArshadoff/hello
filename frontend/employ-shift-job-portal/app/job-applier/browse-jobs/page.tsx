"use client"

import { useState } from "react"
import { dummyJobs, dummyBookmarks } from "@/data/dummy-data"

export default function BrowseJobsPage() {
  const [selectedJob, setSelectedJob] = useState(dummyJobs[0])
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState("All")
  const [appliedJobs, setAppliedJobs] = useState<number[]>([])
  const [bookmarkedJobs, setBookmarkedJobs] = useState<number[]>(dummyBookmarks.map((b) => b.jobId))
  const [showApplySuccess, setShowApplySuccess] = useState(false)
  const [showBookmarkSuccess, setShowBookmarkSuccess] = useState(false)
  const [bookmarkMessage, setBookmarkMessage] = useState("")

  const categories = ["All", "Frontend", "Backend", "Full Stack", "Design", "Data Science"]
  const filteredJobs = dummyJobs.filter(
    (job) =>
      (filterCategory === "All" || job.category === filterCategory) &&
      (job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const handleApplyNow = () => {
    if (!appliedJobs.includes(selectedJob.id)) {
      setAppliedJobs([...appliedJobs, selectedJob.id])
      setShowApplySuccess(true)
      setTimeout(() => setShowApplySuccess(false), 3000)
    }
  }

  const handleBookmark = () => {
    if (bookmarkedJobs.includes(selectedJob.id)) {
      setBookmarkedJobs(bookmarkedJobs.filter((id) => id !== selectedJob.id))
      setBookmarkMessage("Removed from bookmarks")
    } else {
      setBookmarkedJobs([...bookmarkedJobs, selectedJob.id])
      setBookmarkMessage("Added to bookmarks")
    }
    setShowBookmarkSuccess(true)
    setTimeout(() => setShowBookmarkSuccess(false), 2000)
  }

  return (
    <div className="p-6 h-screen flex flex-col bg-[#F7F7F7] gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-[#1A1A1A]">Browse Jobs</h1>
        <div className="text-sm text-[#A1A1A1]">
          Showing <span className="font-bold text-[#1A1A1A]">{filteredJobs.length}</span> jobs
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-6 flex-1 min-h-0 overflow-hidden">
        {/* Left - Job List */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-md border border-gray-200 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <input
              type="text"
              placeholder="Search jobs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A] placeholder-[#A1A1A1]"
            />
          </div>

          <div className="p-4 border-b border-gray-200 flex flex-wrap gap-2 overflow-y-auto hide-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-smooth whitespace-nowrap ${
                  filterCategory === cat
                    ? "bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white"
                    : "bg-gray-200 text-[#1A1A1A] hover:bg-gray-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto hide-scrollbar">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <button
                  key={job.id}
                  onClick={() => setSelectedJob(job)}
                  className={`w-full text-left p-4 border-b border-gray-200 transition-smooth hover:bg-gray-50 ${
                    selectedJob.id === job.id
                      ? "bg-gradient-to-r from-[#FF0FB7]/10 to-[#7A1FFF]/10 border-l-4 border-l-[#FF0FB7]"
                      : ""
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-1">
                      <h3 className="font-bold text-[#1A1A1A] text-sm">{job.title}</h3>
                      <p className="text-xs text-[#A1A1A1] mt-1">{job.company}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{job.location}</p>
                    </div>
                    {bookmarkedJobs.includes(job.id) && <span className="text-lg">📌</span>}
                  </div>
                  {appliedJobs.includes(job.id) && <p className="text-xs text-green-600 font-bold mt-1">✓ Applied</p>}
                </button>
              ))
            ) : (
              <div className="p-4 text-center text-[#A1A1A1]">No jobs found</div>
            )}
          </div>
        </div>

        {/* Right - Job Details */}
        <div className="lg:col-span-3 bg-white rounded-lg shadow-md border border-gray-200 p-6 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto hide-scrollbar pr-4">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-2">{selectedJob.title}</h2>
            <p className="text-lg bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] bg-clip-text text-transparent font-bold mb-6">
              {selectedJob.company}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-[#F7F7F7] p-4 rounded-lg border border-gray-200">
                <p className="text-xs text-[#A1A1A1] font-bold mb-1">LOCATION</p>
                <p className="font-bold text-[#1A1A1A]">{selectedJob.location}</p>
              </div>
              <div className="bg-[#F7F7F7] p-4 rounded-lg border border-gray-200">
                <p className="text-xs text-[#A1A1A1] font-bold mb-1">SALARY</p>
                <p className="font-bold text-[#1A1A1A]">{selectedJob.salary}</p>
              </div>
              <div className="bg-[#F7F7F7] p-4 rounded-lg border border-gray-200">
                <p className="text-xs text-[#A1A1A1] font-bold mb-1">JOB TYPE</p>
                <p className="font-bold text-[#1A1A1A]">{selectedJob.type}</p>
              </div>
              <div className="bg-[#F7F7F7] p-4 rounded-lg border border-gray-200">
                <p className="text-xs text-[#A1A1A1] font-bold mb-1">POSTED</p>
                <p className="font-bold text-[#1A1A1A]">{selectedJob.posted}</p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-bold text-[#1A1A1A] mb-3 text-lg">About This Job</h3>
              <p className="text-[#1A1A1A] leading-relaxed text-sm">{selectedJob.description}</p>
            </div>

            <div className="bg-gradient-to-r from-[#FF0FB7]/10 to-[#7A1FFF]/10 p-4 rounded-lg border border-[#FF0FB7]/20">
              <p className="text-sm text-[#1A1A1A]">
                <span className="font-bold bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] bg-clip-text text-transparent">
                  {selectedJob.applicants}
                </span>{" "}
                professionals have already applied for this position
              </p>
            </div>
          </div>

          <div className="flex gap-3 mt-6 border-t border-gray-200 pt-6">
            <button
              onClick={handleApplyNow}
              disabled={appliedJobs.includes(selectedJob.id)}
              className="flex-1 py-3 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg transition-smooth hover:shadow-lg hover:shadow-[#FF0FB7]/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {appliedJobs.includes(selectedJob.id) ? "✓ Applied" : "Apply Now"}
            </button>
            <button
              onClick={handleBookmark}
              className={`px-6 py-3 border-2 font-bold rounded-lg transition-smooth ${
                bookmarkedJobs.includes(selectedJob.id)
                  ? "bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white border-[#FF0FB7]"
                  : "border-gray-300 text-[#1A1A1A] hover:bg-gray-100"
              }`}
            >
              {bookmarkedJobs.includes(selectedJob.id) ? "📌 Bookmarked" : "📌 Save"}
            </button>
          </div>
        </div>
      </div>

      {showApplySuccess && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg font-bold animate-pulse">
          ✓ Applied successfully to {selectedJob.title}!
        </div>
      )}

      {showBookmarkSuccess && (
        <div className="fixed bottom-6 right-6 bg-blue-500 text-white px-6 py-3 rounded-lg shadow-lg font-bold animate-pulse">
          {bookmarkMessage}
        </div>
      )}
    </div>
  )
}
