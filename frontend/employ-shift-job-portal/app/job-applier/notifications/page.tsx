"use client"

import { useState } from "react"
import { dummyNotifications } from "@/data/dummy-data"

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(dummyNotifications)

  const markAsRead = (id: number) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "job_posted":
        return "💼"
      case "success":
        return "✓"
      case "failure":
        return "✕"
      case "job_matched":
        return "🎯"
      case "viewed":
        return "👁️"
      case "message":
        return "💬"
      default:
        return "📢"
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "success":
        return "border-green-200 bg-green-50"
      case "failure":
        return "border-red-200 bg-red-50"
      case "job_posted":
        return "border-blue-200 bg-blue-50"
      case "job_matched":
        return "border-purple-200 bg-purple-50"
      default:
        return "border-gray-200 bg-white"
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Notifications</h1>
      <p className="text-[#A1A1A1] mb-8">Stay updated with job matches and application updates</p>

      <div className="max-w-2xl space-y-3">
        {notifications.map((notification) => (
          <button
            key={notification.id}
            onClick={() => markAsRead(notification.id)}
            className={`w-full text-left p-6 rounded-lg border transition-smooth ${
              notification.read
                ? "bg-white border-gray-200 hover:shadow-md"
                : `${getNotificationColor(notification.type)} hover:shadow-md border-2`
            }`}
          >
            <div className="flex justify-between items-start gap-4">
              <div className="flex items-start gap-4 flex-1">
                <span className="text-2xl">{getNotificationIcon(notification.type)}</span>
                <div className="flex-1">
                  <p className={`font-semibold ${notification.read ? "text-gray-700" : "text-[#1A1A1A] font-bold"}`}>
                    {notification.message}
                  </p>
                  <p className="text-sm text-gray-500 mt-2">{notification.time}</p>
                </div>
              </div>
              {!notification.read && (
                <div className="w-3 h-3 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] rounded-full flex-shrink-0 mt-2" />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
