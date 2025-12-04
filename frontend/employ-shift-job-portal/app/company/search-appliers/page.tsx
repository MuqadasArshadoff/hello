"use client"

import { useState } from "react"

interface Applier {
  id: number
  name: string
  skills: string[]
  experience: string
  email: string
  phone: string
  resume: string
}

export default function SearchAppliersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [searchType, setSearchType] = useState("all") // all, name, skills, experience
  const [selectedApplier, setSelectedApplier] = useState<Applier | null>(null)
  const [showModal, setShowModal] = useState(false)

  const allAppliers: Applier[] = [
    {
      id: 1,
      name: "Alice Johnson",
      skills: ["React", "TypeScript", "Node.js", "Tailwind CSS"],
      experience: "5 years",
      email: "alice@example.com",
      phone: "+1 (555) 123-4567",
      resume: "Senior Developer with expertise in full-stack web development",
    },
    {
      id: 2,
      name: "Bob Smith",
      skills: ["Python", "Django", "PostgreSQL", "AWS"],
      experience: "3 years",
      email: "bob@example.com",
      phone: "+1 (555) 234-5678",
      resume: "Backend developer specialized in scalable systems",
    },
    {
      id: 3,
      name: "Carol Davis",
      skills: ["Vue.js", "JavaScript", "CSS", "Firebase"],
      experience: "4 years",
      email: "carol@example.com",
      phone: "+1 (555) 345-6789",
      resume: "Frontend developer with design-focused approach",
    },
    {
      id: 4,
      name: "David Wilson",
      skills: ["Java", "Spring Boot", "Microservices", "Docker"],
      experience: "6 years",
      email: "david@example.com",
      phone: "+1 (555) 456-7890",
      resume: "Enterprise application developer",
    },
    {
      id: 5,
      name: "Emma Brown",
      skills: ["UI/UX Design", "Figma", "JavaScript", "Animation"],
      experience: "3 years",
      email: "emma@example.com",
      phone: "+1 (555) 567-8901",
      resume: "Creative designer focused on user experience",
    },
    {
      id: 6,
      name: "Frank Thomas",
      skills: ["PHP", "Laravel", "MySQL", "Git"],
      experience: "7 years",
      email: "frank@example.com",
      phone: "+1 (555) 678-9012",
      resume: "Full-stack developer with PHP expertise",
    },
    {
      id: 7,
      name: "Grace Martinez",
      skills: ["C++", "JavaScript", "WebGL", "Graphics"],
      experience: "5 years",
      email: "grace@example.com",
      phone: "+1 (555) 789-0123",
      resume: "Game developer and graphics programmer",
    },
    {
      id: 8,
      name: "Henry Lee",
      skills: ["Machine Learning", "Python", "TensorFlow", "Data Science"],
      experience: "4 years",
      email: "henry@example.com",
      phone: "+1 (555) 890-1234",
      resume: "ML Engineer with AI expertise",
    },
    {
      id: 9,
      name: "Isabel Green",
      skills: ["React", "Node.js", "MongoDB", "Express"],
      experience: "3 years",
      email: "isabel@example.com",
      phone: "+1 (555) 901-2345",
      resume: "MERN stack specialist",
    },
    {
      id: 10,
      name: "Jack Wilson",
      skills: ["AWS", "Kubernetes", "Docker", "DevOps"],
      experience: "6 years",
      email: "jack@example.com",
      phone: "+1 (555) 012-3456",
      resume: "DevOps engineer with cloud expertise",
    },
  ]

  const filteredResults = allAppliers.filter((applier) => {
    const searchLower = searchTerm.toLowerCase()

    if (!searchTerm) return true

    if (searchType === "all") {
      return (
        applier.name.toLowerCase().includes(searchLower) ||
        applier.skills.some((skill) => skill.toLowerCase().includes(searchLower)) ||
        applier.experience.toLowerCase().includes(searchLower)
      )
    } else if (searchType === "name") {
      return applier.name.toLowerCase().includes(searchLower)
    } else if (searchType === "skills") {
      return applier.skills.some((skill) => skill.toLowerCase().includes(searchLower))
    } else if (searchType === "experience") {
      return applier.experience.toLowerCase().includes(searchLower)
    }
    return true
  })

  const handleViewProfile = (applier: Applier) => {
    setSelectedApplier(applier)
    setShowModal(true)
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Search Job Appliers</h1>
      <p className="text-[#A1A1A1] mb-8">Find talented candidates by name, skills, or experience</p>

      <div className="max-w-2xl mb-8 space-y-4">
        <div className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Search Term</label>
            <input
              type="text"
              placeholder="Type to search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A] placeholder-[#A1A1A1]"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Search Type</label>
          <div className="flex gap-3 flex-wrap">
            {[
              { value: "all", label: "All" },
              { value: "name", label: "By Name" },
              { value: "skills", label: "By Skills" },
              { value: "experience", label: "By Experience" },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setSearchType(option.value)}
                className={`px-4 py-2 rounded-lg font-bold transition-smooth ${
                  searchType === option.value
                    ? "bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white"
                    : "bg-gray-200 text-[#1A1A1A] hover:bg-gray-300"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {filteredResults.length > 0 ? (
          filteredResults.map((result) => (
            <div
              key={result.id}
              className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-smooth"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-[#1A1A1A]">{result.name}</h3>
                  <p className="text-sm text-gray-600">📧 {result.email}</p>
                  <p className="text-sm text-gray-600">📱 {result.phone}</p>
                </div>
              </div>
              <p className="text-gray-600 mb-3">
                <span className="font-semibold">Skills:</span> {result.skills.join(", ")}
              </p>
              <p className="text-gray-600 mb-4">
                <span className="font-semibold">Experience:</span> {result.experience}
              </p>
              <button
                onClick={() => handleViewProfile(result)}
                className="px-6 py-2 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-medium rounded-lg hover:shadow-lg hover:shadow-[#FF0FB7]/30 transition-smooth text-sm"
              >
                View Profile
              </button>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🔍</div>
            <p className="text-gray-600">
              {searchTerm ? "No appliers found. Try different search terms." : "Enter search criteria to find appliers"}
            </p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && selectedApplier && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[600px] overflow-y-auto p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-[#1A1A1A]">{selectedApplier.name}</h2>
              </div>
              <button onClick={() => setShowModal(false)} className="text-2xl">
                ✕
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Email</h3>
                <p className="text-gray-600">{selectedApplier.email}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Phone</h3>
                <p className="text-gray-600">{selectedApplier.phone}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Skills</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedApplier.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-gradient-to-r from-[#FF0FB7]/10 to-[#7A1FFF]/10 px-3 py-1 rounded-full text-sm text-[#1A1A1A] border border-[#FF0FB7]/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Experience</h3>
                <p className="text-gray-600">{selectedApplier.experience}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Summary</h3>
                <p className="text-gray-600">{selectedApplier.resume}</p>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => setShowModal(false)}
                className="w-full py-3 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg hover:shadow-lg transition-smooth"
              >
                Send Message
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
