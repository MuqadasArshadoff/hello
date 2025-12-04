"use client"

import { useState } from "react"
import { dummyUsers } from "@/data/dummy-data"

export default function ManageUsersPage() {
  const [filterRole, setFilterRole] = useState("All")
  const [selectedUser, setSelectedUser] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [users, setUsers] = useState(dummyUsers)
  const [showNotification, setShowNotification] = useState(false)
  const [notificationMessage, setNotificationMessage] = useState("")

  const roles = ["All", "Admin", "Company", "Job Applier"]
  const filteredUsers = filterRole === "All" ? users : users.filter((user) => user.role === filterRole)

  const handleVerify = (userId) => {
    setUsers(users.map((u) => (u.id === userId ? { ...u, status: "Verified" } : u)))
    setNotificationMessage("User verified successfully!")
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 3000)
  }

  const handleSuspend = (userId) => {
    setUsers(users.map((u) => (u.id === userId ? { ...u, status: "Suspended" } : u)))
    setNotificationMessage("User suspended successfully!")
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 3000)
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Manage Users</h1>
      <p className="text-[#A1A1A1] mb-8">Total users: {users.length}</p>

      <div className="mb-6 flex gap-2 flex-wrap">
        {roles.map((role) => (
          <button
            key={role}
            onClick={() => setFilterRole(role)}
            className={`px-4 py-2 rounded-lg font-medium transition-smooth ${
              filterRole === role
                ? "bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white"
                : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
            }`}
          >
            {role}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Email</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Role</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, i) => (
              <tr key={i} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-[#1A1A1A]">{user.name}</td>
                <td className="px-6 py-4 text-gray-600">{user.email}</td>
                <td className="px-6 py-4 text-[#1A1A1A]">{user.role}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${user.status === "Active" ? "bg-green-100 text-green-700" : user.status === "Suspended" ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"}`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => {
                      setSelectedUser(user)
                      setShowModal(true)
                    }}
                    className="text-sm font-medium bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] bg-clip-text text-transparent hover:underline"
                  >
                    Manage
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-8">
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">Manage User</h2>

            <div className="space-y-4 mb-6">
              <div>
                <p className="text-sm text-gray-600">Name</p>
                <p className="font-bold text-[#1A1A1A]">{selectedUser.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-bold text-[#1A1A1A]">{selectedUser.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Role</p>
                <p className="font-bold text-[#1A1A1A]">{selectedUser.role}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  handleVerify(selectedUser.id)
                  setShowModal(false)
                }}
                className="flex-1 py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-smooth"
              >
                ✓ Verify
              </button>
              <button
                onClick={() => {
                  handleSuspend(selectedUser.id)
                  setShowModal(false)
                }}
                className="flex-1 py-2 border-2 border-red-300 text-red-600 font-bold rounded-lg hover:bg-red-50 transition-smooth"
              >
                ✕ Suspend
              </button>
            </div>
            <button
              onClick={() => setShowModal(false)}
              className="w-full py-2 mt-3 border-2 border-gray-300 text-[#1A1A1A] font-bold rounded-lg hover:bg-gray-100 transition-smooth"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {showNotification && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg font-bold animate-pulse">
          ✓ {notificationMessage}
        </div>
      )}
    </div>
  )
}
