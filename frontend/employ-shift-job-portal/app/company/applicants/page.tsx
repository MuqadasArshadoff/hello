"use client"

import { useState } from "react"

interface Applicant {
  id: number
  jobId: number
  jobTitle: string
  name: string
  email: string
  status: "Shortlisted" | "Pending" | "Rejected"
  appliedDate: string
  experience: string
  skills: string
}

export default function ApplicantsPage() {
  const [applicants, setApplicants] = useState<Applicant[]>([
    {
      id: 1,
      jobId: 1,
      jobTitle: "Senior React Developer",
      name: "Alice Johnson",
      email: "alice@example.com",
      status: "Shortlisted",
      appliedDate: "2024-01-18",
      experience: "5 years",
      skills: "React, TypeScript, Node.js",
    },
    {
      id: 2,
      jobId: 1,
      jobTitle: "Senior React Developer",
      name: "Bob Smith",
      email: "bob@example.com",
      status: "Pending",
      appliedDate: "2024-01-17",
      experience: "3 years",
      skills: "React, JavaScript, CSS",
    },
    {
      id: 3,
      jobId: 2,
      jobTitle: "Full Stack Engineer",
      name: "Carol Davis",
      email: "carol@example.com",
      status: "Rejected",
      appliedDate: "2024-01-16",
      experience: "2 years",
      skills: "Node.js, MongoDB, React",
    },
    {
      id: 4,
      jobId: 2,
      jobTitle: "Full Stack Engineer",
      name: "David Wilson",
      email: "david@example.com",
      status: "Shortlisted",
      appliedDate: "2024-01-15",
      experience: "6 years",
      skills: "Java, Spring Boot, React",
    },
    {
      id: 5,
      jobId: 1,
      jobTitle: "Senior React Developer",
      name: "Emma Brown",
      email: "emma@example.com",
      status: "Pending",
      appliedDate: "2024-01-14",
      experience: "4 years",
      skills: "React, Vue.js, Angular",
    },
    {
      id: 6,
      jobId: 3,
      jobTitle: "UX/UI Designer",
      name: "Frank Thomas",
      email: "frank@example.com",
      status: "Shortlisted",
      appliedDate: "2024-01-13",
      experience: "3 years",
      skills: "Figma, UI Design, Prototyping",
    },
    {
      id: 7,
      jobId: 2,
      jobTitle: "Full Stack Engineer",
      name: "Grace Martinez",
      email: "grace@example.com",
      status: "Pending",
      appliedDate: "2024-01-12",
      experience: "5 years",
      skills: "Python, Django, PostgreSQL",
    },
    {
      id: 8,
      jobId: 4,
      jobTitle: "DevOps Engineer",
      name: "Henry Lee",
      email: "henry@example.com",
      status: "Shortlisted",
      appliedDate: "2024-01-11",
      experience: "7 years",
      skills: "Docker, Kubernetes, AWS",
    },
    {
      id: 9,
      jobId: 1,
      jobTitle: "Senior React Developer",
      name: "Isabella Adams",
      email: "isabella@example.com",
      status: "Rejected",
      appliedDate: "2024-01-10",
      experience: "1 year",
      skills: "React, HTML, CSS",
    },
    {
      id: 10,
      jobId: 3,
      jobTitle: "UX/UI Designer",
      name: "Jack Robinson",
      email: "jack@example.com",
      status: "Pending",
      appliedDate: "2024-01-09",
      experience: "2 years",
      skills: "Adobe XD, Sketch, UI/UX",
    },
    {
      id: 11,
      jobId: 2,
      jobTitle: "Full Stack Engineer",
      name: "Karen White",
      email: "karen@example.com",
      status: "Shortlisted",
      appliedDate: "2024-01-08",
      experience: "4 years",
      skills: "JavaScript, Node.js, MongoDB",
    },
    {
      id: 12,
      jobId: 4,
      jobTitle: "DevOps Engineer",
      name: "Leo Harris",
      email: "leo@example.com",
      status: "Pending",
      appliedDate: "2024-01-07",
      experience: "6 years",
      skills: "Linux, Jenkins, GitLab",
    },
  ])

  const [filterStatus, setFilterStatus] = useState("All")
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null)
  const [showModal, setShowModal] = useState(false)

  const statuses = ["All", "Shortlisted", "Pending", "Rejected"]
  const filteredApplicants = filterStatus === "All" ? applicants : applicants.filter((a) => a.status === filterStatus)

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

  const handleStatusChange = (applicantId: number, newStatus: "Shortlisted" | "Pending" | "Rejected") => {
    setApplicants(applicants.map((a) => (a.id === applicantId ? { ...a, status: newStatus } : a)))
    if (selectedApplicant && selectedApplicant.id === applicantId) {
      setSelectedApplicant({ ...selectedApplicant, status: newStatus })
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Job Applicants</h1>
      <p className="text-[#A1A1A1] mb-8">Total applicants: {applicants.length}</p>

      <div className="mb-6 flex gap-2 flex-wrap">
        {statuses.map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-lg font-medium transition-smooth ${
              filterStatus === status
                ? "bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white"
                : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Job Position</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Applied Date</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredApplicants.map((applicant) => (
              <tr key={applicant.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-[#1A1A1A]">{applicant.name}</td>
                <td className="px-6 py-4 text-gray-600">{applicant.jobTitle}</td>
                <td className="px-6 py-4 text-gray-600">{applicant.appliedDate}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(applicant.status)}`}>
                    {applicant.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => {
                      setSelectedApplicant(applicant)
                      setShowModal(true)
                    }}
                    className="text-sm font-medium text-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] bg-clip-text text-transparent hover:underline"
                  >
                    View Profile
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && selectedApplicant && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[600px] overflow-y-auto p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-[#1A1A1A]">{selectedApplicant.name}</h2>
                <p className="text-gray-600 mt-1">{selectedApplicant.jobTitle}</p>
              </div>
              <button onClick={() => setShowModal(false)} className="text-2xl">
                ✕
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Email</h3>
                <p className="text-gray-600">{selectedApplicant.email}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Experience</h3>
                <p className="text-gray-600">{selectedApplicant.experience}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Skills</h3>
                <p className="text-gray-600">{selectedApplicant.skills}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Applied Date</h3>
                <p className="text-gray-600">{selectedApplicant.appliedDate}</p>
              </div>
            </div>

            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-bold text-[#1A1A1A] mb-3">Update Status</h3>
              <div className="flex gap-2">
                {["Shortlisted", "Pending", "Rejected"].map((status) => (
                  <button
                    key={status}
                    onClick={() => {
                      handleStatusChange(selectedApplicant.id, status as any)
                    }}
                    className={`px-3 py-2 rounded-lg font-bold text-sm transition-smooth ${
                      selectedApplicant.status === status
                        ? "bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    {status}
                  </button>
                ))}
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
