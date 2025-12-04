"use client"

import { useState } from "react"

export default function CompanyProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [showNotification, setShowNotification] = useState(false)

  const handleSave = () => {
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 3000)
    setIsEditing(false)
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Company Profile</h1>
      <p className="text-[#A1A1A1] mb-8">Manage your company information</p>

      <div className="max-w-2xl bg-white rounded-lg shadow-md border border-gray-200 p-8">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Company Name</label>
            <input
              type="text"
              defaultValue="TechCorp Inc."
              disabled={!isEditing}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A] disabled:bg-gray-100 disabled:opacity-75"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Industry</label>
            <select
              disabled={!isEditing}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A] disabled:bg-gray-100 disabled:opacity-75"
            >
              <option>Technology</option>
              <option>Finance</option>
              <option>Healthcare</option>
              <option>Retail</option>
              <option>Manufacturing</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-[#1A1A1A] mb-2">About Company</label>
            <textarea
              defaultValue="We are a leading technology company focused on innovative solutions for enterprise clients."
              disabled={!isEditing}
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A] disabled:bg-gray-100 disabled:opacity-75"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Website</label>
            <input
              type="url"
              defaultValue="https://techcorp.com"
              disabled={!isEditing}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A] disabled:bg-gray-100 disabled:opacity-75"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Location</label>
            <input
              type="text"
              defaultValue="San Francisco, CA"
              disabled={!isEditing}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A] disabled:bg-gray-100 disabled:opacity-75"
            />
          </div>

          <div className="flex gap-3 pt-4">
            {!isEditing ? (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="flex-1 py-3 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg transition-smooth hover:shadow-lg hover:shadow-[#FF0FB7]/30"
              >
                Edit Profile
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleSave}
                  className="flex-1 py-3 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg transition-smooth hover:shadow-lg hover:shadow-[#FF0FB7]/30"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 py-3 border-2 border-gray-300 text-[#1A1A1A] font-bold rounded-lg transition-smooth hover:bg-gray-100"
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </form>
      </div>

      {showNotification && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg font-bold animate-pulse">
          ✓ Profile updated successfully!
        </div>
      )}
    </div>
  )
}
