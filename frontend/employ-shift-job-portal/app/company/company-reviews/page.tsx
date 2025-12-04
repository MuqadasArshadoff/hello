"use client"

import { useState, useEffect } from "react"
import { dummyReviews } from "@/data/dummy-data"

export default function CompanyReviewsPage() {
  const [reviews, setReviews] = useState(dummyReviews)
  const [selectedRating, setSelectedRating] = useState<number | null>(null)

  useEffect(() => {
    const handleStorageChange = () => {
      if (typeof window !== "undefined" && window.employShiftReviews) {
        setReviews(window.employShiftReviews)
      }
    }
    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const filteredReviews = selectedRating ? reviews.filter((r) => r.rating === selectedRating) : reviews

  return (
    <div className="p-6 bg-[#F7F7F7] min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#1A1A1A] mb-4">Company Reviews</h1>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setSelectedRating(null)}
            className={`px-4 py-2 rounded-lg font-bold transition-smooth ${
              selectedRating === null
                ? "bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white"
                : "bg-white text-[#1A1A1A] border-2 border-gray-300 hover:bg-gray-100"
            }`}
          >
            All Reviews
          </button>
          {[5, 4, 3, 2, 1].map((star) => (
            <button
              key={star}
              onClick={() => setSelectedRating(star)}
              className={`px-4 py-2 rounded-lg font-bold transition-smooth ${
                selectedRating === star
                  ? "bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white"
                  : "bg-white text-[#1A1A1A] border-2 border-gray-300 hover:bg-gray-100"
              }`}
            >
              {Array(star).fill("⭐").join("")} ({reviews.filter((r) => r.rating === star).length})
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4">
        {filteredReviews.length > 0 ? (
          filteredReviews.map((review) => (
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
            <p className="text-[#A1A1A1] text-lg">No reviews found</p>
          </div>
        )}
      </div>
    </div>
  )
}
