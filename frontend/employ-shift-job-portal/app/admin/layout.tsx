"use client"

import type React from "react"

import { Sidebar } from "@/components/sidebar"

const adminMenu = [
  { label: "Dashboard", href: "/admin", icon: "📊" },
  { label: "Manage Users", href: "/admin/manage-users", icon: "👥" },
  { label: "Manage Jobs", href: "/admin/manage-jobs", icon: "💼" },
  { label: "Company Approvals", href: "/admin/approvals", icon: "✓" },
  { label: "Reports", href: "/admin/reports", icon: "📈" },
  { label: "Settings", href: "/admin/settings", icon: "⚙️" },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-[calc(100vh-64px)]">
      <Sidebar items={adminMenu} role="admin" />
      <main className="flex-1 overflow-y-auto bg-gray-50">{children}</main>
    </div>
  )
}
