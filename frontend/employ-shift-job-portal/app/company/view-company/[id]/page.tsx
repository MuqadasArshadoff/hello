"use client"

export default function ViewCompanyPage({ params }: { params: { id: string } }) {
  const companyData = {
    name: "TechCorp Inc.",
    industry: "Technology",
    location: "San Francisco, CA",
    website: "techcorp.com",
    description: "Leading technology solutions provider for enterprise clients",
    founded: "2015",
    employees: 250,
    jobsPosted: 12,
    applicants: 156,
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-[#1A1A1A] mb-8">Company Information</h1>

      <div className="max-w-3xl bg-white rounded-lg shadow-md border border-gray-200 p-8 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-[#1A1A1A]">{companyData.name}</h2>
          <p className="text-gray-600 mt-2">{companyData.description}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-[#FF0FB7]/10 to-[#7A1FFF]/10 p-4 rounded-lg">
            <p className="text-sm text-[#A1A1A1] font-bold mb-1">INDUSTRY</p>
            <p className="font-bold text-[#1A1A1A] text-lg">{companyData.industry}</p>
          </div>
          <div className="bg-gradient-to-r from-[#FF0FB7]/10 to-[#7A1FFF]/10 p-4 rounded-lg">
            <p className="text-sm text-[#A1A1A1] font-bold mb-1">LOCATION</p>
            <p className="font-bold text-[#1A1A1A] text-lg">{companyData.location}</p>
          </div>
          <div className="bg-gradient-to-r from-[#FF0FB7]/10 to-[#7A1FFF]/10 p-4 rounded-lg">
            <p className="text-sm text-[#A1A1A1] font-bold mb-1">EMPLOYEES</p>
            <p className="font-bold text-[#1A1A1A] text-lg">{companyData.employees}</p>
          </div>
          <div className="bg-gradient-to-r from-[#FF0FB7]/10 to-[#7A1FFF]/10 p-4 rounded-lg">
            <p className="text-sm text-[#A1A1A1] font-bold mb-1">FOUNDED</p>
            <p className="font-bold text-[#1A1A1A] text-lg">{companyData.founded}</p>
          </div>
          <div className="bg-gradient-to-r from-[#FF0FB7]/10 to-[#7A1FFF]/10 p-4 rounded-lg">
            <p className="text-sm text-[#A1A1A1] font-bold mb-1">JOBS POSTED</p>
            <p className="font-bold text-[#1A1A1A] text-lg">{companyData.jobsPosted}</p>
          </div>
          <div className="bg-gradient-to-r from-[#FF0FB7]/10 to-[#7A1FFF]/10 p-4 rounded-lg">
            <p className="text-sm text-[#A1A1A1] font-bold mb-1">APPLICANTS</p>
            <p className="font-bold text-[#1A1A1A] text-lg">{companyData.applicants}</p>
          </div>
        </div>

        <div>
          <p className="text-sm text-[#A1A1A1] font-bold mb-2">WEBSITE</p>
          <p className="text-[#FF0FB7] font-bold">{companyData.website}</p>
        </div>

        <button className="w-full py-3 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg hover:shadow-lg transition-smooth">
          Back to My Companies
        </button>
      </div>
    </div>
  )
}
