"use client"

import type React from "react"

import { Sidebar } from "@/components/sidebar"

const jobApplierMenu = [
  { label: "Dashboard", href: "/job-applier", icon: "📊" },
  { label: "Browse Jobs", href: "/job-applier/browse-jobs", icon: "💼" },
  { label: "Saved Jobs", href: "/job-applier/saved-jobs", icon: "❤️" },
  { label: "Resume Upload", href: "/job-applier/resume", icon: "📄" },
  { label: "Applied Jobs", href: "/job-applier/applied-jobs", icon: "✅" },
  { label: "Messages", href: "/job-applier/messages", icon: "💬" },
  { label: "Reviews", href: "/job-applier/reviews", icon: "⭐" },
  { label: "Notifications", href: "/job-applier/notifications", icon: "🔔" },
  { label: "Profile", href: "/job-applier/profile", icon: "👤" },
  { label: "Analytics", href: "/job-applier/analytics", icon: "📈" },
]

export default function JobApplierLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-[calc(100vh-64px)]">
      <Sidebar items={jobApplierMenu} role="job-applier" />
      <main className="flex-1 overflow-y-auto bg-gray-50">{children}</main>
    </div>
  )
}
