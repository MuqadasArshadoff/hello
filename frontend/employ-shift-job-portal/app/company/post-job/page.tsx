"use client"

import type React from "react"

import { useState } from "react"

export default function PostJobPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Post a New Job</h1>
      <p className="text-gray-600 mb-8">Fill in the details below to create a new job posting</p>

      <div className="max-w-2xl bg-white rounded-lg shadow-md border border-gray-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Job Title</label>
            <input
              type="text"
              placeholder="e.g., Senior React Developer"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg input-focus text-gray-900 placeholder-gray-400"
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Job Category</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg input-focus text-gray-900">
                <option>Frontend</option>
                <option>Backend</option>
                <option>Full Stack</option>
                <option>Design</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Job Type</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg input-focus text-gray-900">
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Location</label>
              <input
                type="text"
                placeholder="e.g., San Francisco, CA"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg input-focus text-gray-900 placeholder-gray-400"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Salary Range</label>
              <input
                type="text"
                placeholder="e.g., $100,000 - $150,000"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg input-focus text-gray-900 placeholder-gray-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">Job Description</label>
            <textarea
              placeholder="Describe the job, responsibilities, and requirements..."
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg input-focus text-gray-900 placeholder-gray-400"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitted}
            className="w-full py-3 bg-gradient-primary text-white font-bold rounded-lg transition-smooth gradient-primary-hover disabled:opacity-50"
          >
            {submitted ? "✓ Job Posted Successfully!" : "Post Job"}
          </button>
        </form>
      </div>
    </div>
  )
}
