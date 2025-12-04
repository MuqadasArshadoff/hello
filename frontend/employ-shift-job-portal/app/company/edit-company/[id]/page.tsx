"use client"

import { useState } from "react"

export default function EditCompanyPage({ params }: { params: { id: string } }) {
  const [showNotification, setShowNotification] = useState(false)

  const handleSave = () => {
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 3000)
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-[#1A1A1A] mb-8">Edit Company</h1>

      <div className="max-w-2xl bg-white rounded-lg shadow-md border border-gray-200 p-8">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Company Name</label>
            <input
              type="text"
              defaultValue="TechCorp Inc."
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Industry</label>
            <select className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]">
              <option>Technology</option>
              <option>Finance</option>
              <option>Healthcare</option>
              <option>Design</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Location</label>
            <input
              type="text"
              defaultValue="San Francisco, CA"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Description</label>
            <textarea
              defaultValue="Leading technology solutions provider for enterprise clients"
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Website</label>
            <input
              type="url"
              defaultValue="techcorp.com"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={handleSave}
              className="flex-1 py-3 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg hover:shadow-lg transition-smooth"
            >
              Save Changes
            </button>
            <button
              type="button"
              className="flex-1 py-3 border-2 border-gray-300 text-[#1A1A1A] font-bold rounded-lg hover:bg-gray-100 transition-smooth"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      {showNotification && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg font-bold animate-pulse">
          ✓ Company updated successfully!
        </div>
      )}
    </div>
  )
}
