"use client"

import { useState } from "react"

export default function SettingsPage() {
  const [passwordReset, setPasswordReset] = useState(false)
  const [showResetModal, setShowResetModal] = useState(false)

  const handleResetPassword = () => {
    setShowResetModal(true)
    setTimeout(() => {
      setPasswordReset(true)
      setShowResetModal(false)
    }, 1500)
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-[#1A1A1A] mb-8">Settings</h1>

      <div className="grid gap-8 max-w-2xl">
        {/* General Settings */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-[#1A1A1A] mb-6">General Settings</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Company Name</label>
              <input
                type="text"
                placeholder="Your Company"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Company Email</label>
              <input
                type="email"
                placeholder="company@example.com"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]"
              />
            </div>

            <button className="w-full py-3 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg transition-smooth hover:shadow-lg">
              Save Changes
            </button>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-[#1A1A1A] mb-6">Security Settings</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Current Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-[#1A1A1A] mb-2">New Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Confirm New Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]"
              />
            </div>

            <button
              onClick={handleResetPassword}
              className="w-full py-3 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg transition-smooth hover:shadow-lg"
            >
              Update Password
            </button>

            {passwordReset && (
              <div className="bg-green-100 border-2 border-green-300 text-green-700 px-4 py-3 rounded-lg font-bold text-sm">
                ✓ Password updated successfully!
              </div>
            )}
          </div>
        </div>

        {/* Admin Password Reset */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-[#1A1A1A] mb-6">Admin Access</h2>
          <p className="text-gray-600 mb-4">Reset admin password for emergency access</p>
          <button
            onClick={() => setShowResetModal(true)}
            className="w-full py-3 border-2 border-red-300 text-red-600 font-bold rounded-lg transition-smooth hover:bg-red-50"
          >
            Reset Admin Password
          </button>
        </div>
      </div>

      {showResetModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-8 text-center">
            <div className="text-5xl mb-4">🔄</div>
            <h3 className="text-2xl font-bold text-[#1A1A1A] mb-2">Password Reset</h3>
            <p className="text-gray-600 mb-6">Processing your request...</p>
            <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] animate-pulse"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
