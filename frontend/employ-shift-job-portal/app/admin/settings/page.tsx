"use client"

import { useState } from "react"

export default function SettingsPage() {
  const [isEditing, setIsEditing] = useState(false)

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">System Settings</h1>

      <div className="max-w-2xl space-y-6">
        {/* General Settings */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-8">
          <h2 className="text-lg font-bold text-gray-900 mb-6">General Settings</h2>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Platform Name</label>
              <input
                type="text"
                defaultValue="EmployShift"
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Support Email</label>
              <input
                type="email"
                defaultValue="support@employshift.com"
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Platform URL</label>
              <input
                type="url"
                defaultValue="https://employshift.com"
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 disabled:opacity-50"
              />
            </div>

            <div className="flex gap-3 pt-4">
              {!isEditing ? (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="flex-1 py-3 bg-gradient-primary text-white font-bold rounded-lg transition-smooth gradient-primary-hover"
                >
                  Edit Settings
                </button>
              ) : (
                <>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-gradient-primary text-white font-bold rounded-lg transition-smooth gradient-primary-hover"
                  >
                    Save Settings
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="flex-1 py-3 border-2 border-gray-300 text-gray-900 font-bold rounded-lg transition-smooth hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                </>
              )}
            </div>
          </form>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-8">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Security</h2>
          <button className="px-6 py-3 bg-gradient-primary text-white font-medium rounded-lg hover:opacity-90 transition-smooth">
            Reset Admin Password
          </button>
        </div>
      </div>
    </div>
  )
}
