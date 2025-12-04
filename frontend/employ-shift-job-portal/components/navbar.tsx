"use client"

import Link from "next/link"
import { useState } from "react"

export function Navbar() {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 transition-smooth hover:opacity-80">
            <div className="w-12 h-12 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] rounded-lg flex items-center justify-center font-bold text-white text-lg">
              E
            </div>
            <span className="font-bold text-xl text-[#1A1A1A]">EmployShift</span>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/select-role?mode=login"
              className="px-6 py-2 border-2 border-[#1A1A1A] text-[#1A1A1A] rounded-lg font-bold transition-smooth hover:bg-[#1A1A1A]/5"
            >
              Login
            </Link>
            <Link
              href="/select-role?mode=register"
              className="px-6 py-2 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white rounded-lg font-bold transition-smooth hover:shadow-lg hover:shadow-[#FF0FB7]/30"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
