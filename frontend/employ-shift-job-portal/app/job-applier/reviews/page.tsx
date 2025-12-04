"use client"

import type React from "react"

import { useState } from "react"
import { dummyReviews } from "@/data/dummy-data"

export default function ReviewsPage() {
  const [reviews, setReviews] = useState(dummyReviews)
  const [showForm, setShowForm] = useState(false)
  const [selectedRating, setSelectedRating] = useState(5)
  const [formData, setFormData] = useState({ title: "", comment: "" })
  const [selectedCompany, setSelectedCompany] = useState("")

  const userReviews = reviews

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.title && formData.comment && selectedCompany) {
      const newReview = {
        id: reviews.length + 1,
        jobApplierId: 1,
        companyId: Number.parseInt(selectedCompany),
        jobId: 1,
        rating: selectedRating,
        title: formData.title,
        comment: formData.comment,
        createdAt: new Date().toISOString().split("T")[0],
        status: "approved",
      }
      const updatedReviews = [...reviews, newReview]
      setReviews(updatedReviews)

      if (typeof window !== "undefined") {
        window.employShiftReviews = updatedReviews
      }

      setFormData({ title: "", comment: "" })
      setSelectedRating(5)
      setShowForm(false)
      alert("Review posted successfully!")
    }
  }

  return (
    <div className="p-6 bg-[#F7F7F7] min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-[#1A1A1A]">Company Reviews</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-2 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg hover:shadow-lg"
        >
          Write a Review
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
          <h2 className="text-xl font-bold text-[#1A1A1A] mb-4">Write Your Review</h2>
          <form onSubmit={handleSubmitReview} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Select Company</label>
              <select
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value)}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A]"
              >
                <option value="">Choose a company...</option>
                <option value="1">TechCorp</option>
                <option value="2">StartupXYZ</option>
                <option value="3">DesignStudio</option>
                <option value="4">CloudTech</option>
                <option value="5">AnalyticsHub</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setSelectedRating(star)}
                    className={`text-3xl transition-transform ${selectedRating >= star ? "text-yellow-400" : "text-gray-300"}`}
                  >
                    ⭐
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Review Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Great company culture"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A] placeholder-[#A1A1A1]"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-[#1A1A1A] mb-2">Your Review</label>
              <textarea
                value={formData.comment}
                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                placeholder="Share your experience..."
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A] placeholder-[#A1A1A1] resize-none h-24"
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="px-6 py-2 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg hover:shadow-lg"
              >
                Submit Review
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-6 py-2 border-2 border-gray-300 text-[#1A1A1A] font-bold rounded-lg hover:bg-gray-100"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid gap-4">
        {userReviews.length > 0 ? (
          userReviews.map((review) => (
            <div key={review.id} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-lg text-[#1A1A1A]">{review.title}</h3>
                  <div className="flex gap-2 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < review.rating ? "text-yellow-400" : "text-gray-300"}>
                        ⭐
                      </span>
                    ))}
                  </div>
                </div>
                <span className="text-xs text-[#A1A1A1]">{review.createdAt}</span>
              </div>
              <p className="text-[#1A1A1A]">{review.comment}</p>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center border border-gray-200">
            <p className="text-[#A1A1A1] text-lg">No reviews yet. Be the first to share your experience!</p>
          </div>
        )}
      </div>
    </div>
  )
}
