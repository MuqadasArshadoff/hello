"use client"

import { useRouter, useSearchParams } from "next/navigation"

export default function SelectRolePage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const mode = searchParams.get("mode") || "login"

  const handleRoleSelect = (role: string) => {
    router.push(`/${mode}/${role}`)
  }

  return (
    <main className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-gray-50 to-white flex items-center justify-center px-4 py-12">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Choose Your Role</h1>
          <p className="text-gray-600">Select the role that best describes you</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Job Applier */}
          <button
            onClick={() => handleRoleSelect("job-applier")}
            className="group bg-white rounded-lg shadow-md hover:shadow-lg transition-smooth overflow-hidden border border-gray-200 hover:border-gradient-primary cursor-pointer transform hover:scale-105"
          >
            <div className="p-8 text-center">
              <div className="text-6xl mb-4">👤</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Job Applier</h2>
              <p className="text-gray-600 mb-6">Browse jobs, apply, and manage your applications</p>
              <div className="space-y-2 text-sm text-gray-600 text-left">
                <p>✓ Search for jobs</p>
                <p>✓ Track applications</p>
                <p>✓ Upload resume</p>
                <p>✓ Get notifications</p>
              </div>
            </div>
            <div className="h-1 bg-gradient-primary transform scale-x-0 group-hover:scale-x-100 transition-transform" />
          </button>

          {/* Company */}
          <button
            onClick={() => handleRoleSelect("company")}
            className="group bg-white rounded-lg shadow-md hover:shadow-lg transition-smooth overflow-hidden border border-gray-200 hover:border-gradient-primary cursor-pointer transform hover:scale-105"
          >
            <div className="p-8 text-center">
              <div className="text-6xl mb-4">🏢</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Company</h2>
              <p className="text-gray-600 mb-6">Post jobs and find talented professionals</p>
              <div className="space-y-2 text-sm text-gray-600 text-left">
                <p>✓ Post jobs</p>
                <p>✓ Manage applicants</p>
                <p>✓ View analytics</p>
                <p>✓ Company profile</p>
              </div>
            </div>
            <div className="h-1 bg-gradient-primary transform scale-x-0 group-hover:scale-x-100 transition-transform" />
          </button>

          {/* Admin */}
          <button
            onClick={() => handleRoleSelect("admin")}
            className="group bg-white rounded-lg shadow-md hover:shadow-lg transition-smooth overflow-hidden border border-gray-200 hover:border-gradient-primary cursor-pointer transform hover:scale-105"
          >
            <div className="p-8 text-center">
              <div className="text-6xl mb-4">⚙️</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Admin</h2>
              <p className="text-gray-600 mb-6">Manage platform and monitor activity</p>
              <div className="space-y-2 text-sm text-gray-600 text-left">
                <p>✓ Manage users</p>
                <p>✓ Approve companies</p>
                <p>✓ View reports</p>
                <p>✓ System settings</p>
              </div>
            </div>
            <div className="h-1 bg-gradient-primary transform scale-x-0 group-hover:scale-x-100 transition-transform" />
          </button>
        </div>
      </div>
    </main>
  )
}
