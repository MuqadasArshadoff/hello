"use client"

import type React from "react"

import { Sidebar } from "@/components/sidebar"

const companyMenu = [
  { label: "Dashboard", href: "/company", icon: "📊" },
  { label: "Post Job", href: "/company/post-job", icon: "✍️" },
  { label: "Manage Jobs", href: "/company/manage-jobs", icon: "💼" },
  { label: "Applicants", href: "/company/applicants", icon: "👥" },
  { label: "Search Appliers", href: "/company/search-appliers", icon: "🔍" },
  { label: "My Companies", href: "/company/my-companies", icon: "🏢" },
  { label: "Messages", href: "/company/messages", icon: "💬" },
  { label: "Reviews", href: "/company/company-reviews", icon: "⭐" },
  { label: "Company Profile", href: "/company/profile", icon: "📝" },
  { label: "Analytics", href: "/company/analytics", icon: "📈" },
]

export default function CompanyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-[calc(100vh-64px)]">
      <Sidebar items={companyMenu} role="company" />
      <main className="flex-1 overflow-y-auto bg-gray-50">{children}</main>
    </div>
  )
}
