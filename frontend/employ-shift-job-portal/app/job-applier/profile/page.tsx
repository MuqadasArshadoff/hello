"use client"

import { useState } from "react"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Profile Settings</h1>

      <div className="max-w-2xl bg-white rounded-lg shadow-md border border-gray-200 p-8">
        {/* Avatar */}
        <div className="flex justify-center mb-8">
          <div className="w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center text-white text-4xl">
            JD
          </div>
        </div>

        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">First Name</label>
              <input
                type="text"
                defaultValue="John"
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 disabled:opacity-50"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Last Name</label>
              <input
                type="text"
                defaultValue="Doe"
                disabled={!isEditing}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 disabled:opacity-50"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Email</label>
            <input
              type="email"
              defaultValue="john@example.com"
              disabled={!isEditing}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 disabled:opacity-50"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Bio</label>
            <textarea
              defaultValue="Passionate developer with 5 years of experience"
              disabled={!isEditing}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 disabled:opacity-50"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Skills</label>
            <input
              type="text"
              defaultValue="React, TypeScript, Node.js"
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
                Edit Profile
              </button>
            ) : (
              <>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-primary text-white font-bold rounded-lg transition-smooth gradient-primary-hover"
                >
                  Save Changes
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
    </div>
  )
}
