"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

interface SidebarItem {
  label: string
  href: string
  icon: string
}

interface SidebarProps {
  items: SidebarItem[]
  role: "admin" | "company" | "job-applier"
}

export function Sidebar({ items, role }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-white border-r border-gray-200 shadow-sm h-screen sticky top-16 overflow-y-auto">
      <div className="p-6">
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-6">
          {role === "admin" ? "Admin Panel" : role === "company" ? "Company Portal" : "Job Portal"}
        </h2>

        <nav className="space-y-2">
          {items.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-smooth ${
                  isActive ? "bg-gradient-primary text-white shadow-md" : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium text-sm">{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <hr className="my-6 border-gray-200" />

        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-smooth text-sm"
        >
          <span>🏠</span>
          <span>Home</span>
        </Link>
      </div>
    </aside>
  )
}
