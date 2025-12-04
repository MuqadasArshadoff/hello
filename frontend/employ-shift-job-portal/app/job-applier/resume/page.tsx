"use client"

import type React from "react"

import { useState } from "react"

export default function ResumePage() {
  const [selectedFile, setSelectedFile] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file.name)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedFile) {
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Resume Upload</h1>
      <p className="text-gray-600 mb-8">Upload or update your resume to improve your chances of getting hired</p>

      <div className="max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Upload Area */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-gradient-primary transition-colors">
            <div className="text-5xl mb-4">📄</div>
            <h3 className="font-bold text-lg text-gray-900 mb-2">Drag & drop your resume</h3>
            <p className="text-gray-600 mb-6">or</p>
            <label className="inline-block">
              <span className="px-6 py-3 bg-gradient-primary text-white font-bold rounded-lg cursor-pointer transition-smooth gradient-primary-hover">
                Choose File
              </span>
              <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileUpload} className="hidden" />
            </label>
            <p className="text-xs text-gray-500 mt-4">Supported formats: PDF, DOC, DOCX (Max 5MB)</p>
          </div>

          {/* Selected File */}
          {selectedFile && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <div className="flex items-center gap-4">
                <span className="text-3xl">✓</span>
                <div>
                  <p className="font-semibold text-gray-900">{selectedFile}</p>
                  <p className="text-sm text-gray-600">Ready to upload</p>
                </div>
              </div>
            </div>
          )}

          {/* Form Fields */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Professional Summary</label>
              <textarea
                placeholder="Tell us about yourself..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg input-focus text-gray-900 placeholder-gray-400"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Skills (comma-separated)</label>
              <input
                type="text"
                placeholder="React, JavaScript, TypeScript, Node.js"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg input-focus text-gray-900 placeholder-gray-400"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!selectedFile || submitted}
            className="w-full py-3 bg-gradient-primary text-white font-bold rounded-lg transition-smooth gradient-primary-hover disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitted ? "✓ Resume Updated Successfully!" : "Upload Resume"}
          </button>
        </form>
      </div>
    </div>
  )
}
