"use client"

import { useState } from "react"
import { dummySupportTickets } from "@/data/dummy-data"

export default function SupportTicketsPage() {
  const [tickets, setTickets] = useState(dummySupportTickets)
  const [selectedTicket, setSelectedTicket] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [filterStatus, setFilterStatus] = useState("All")

  const statuses = ["All", "Open", "In Progress", "Closed"]
  const filteredTickets = filterStatus === "All" ? tickets : tickets.filter((ticket) => ticket.status === filterStatus)

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-700"
      case "Medium":
        return "bg-yellow-100 text-yellow-700"
      case "Low":
        return "bg-green-100 text-green-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open":
        return "bg-red-100 text-red-700"
      case "In Progress":
        return "bg-blue-100 text-blue-700"
      case "Closed":
        return "bg-green-100 text-green-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const handleViewTicket = (ticket) => {
    setSelectedTicket(ticket)
    setShowModal(true)
  }

  const handleUpdateStatus = (ticketId, newStatus) => {
    setTickets(tickets.map((t) => (t.id === ticketId ? { ...t, status: newStatus } : t)))
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Support Tickets</h1>
      <p className="text-[#A1A1A1] mb-8">
        Total tickets: {tickets.length} | Open: {tickets.filter((t) => t.status === "Open").length}
      </p>

      <div className="mb-6 flex gap-2 flex-wrap">
        {statuses.map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-lg font-medium transition-smooth ${
              filterStatus === status
                ? "bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white"
                : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredTickets.length > 0 ? (
          filteredTickets.map((ticket) => (
            <div
              key={ticket.id}
              className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-smooth"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-[#1A1A1A]">{ticket.title}</h3>
                  <p className="text-gray-600 text-sm mt-1">From: {ticket.email}</p>
                  <p className="text-gray-600 text-sm">Submitted: {ticket.date}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(ticket.status)}`}>
                    {ticket.status}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${getPriorityColor(ticket.priority)}`}>
                    {ticket.priority}
                  </span>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4">{ticket.description}</p>

              <button
                onClick={() => handleViewTicket(ticket)}
                className="px-4 py-2 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-medium rounded-lg hover:shadow-lg transition-smooth text-sm"
              >
                View & Respond
              </button>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-12 text-center">
            <p className="text-[#A1A1A1] font-semibold">No tickets in this category</p>
          </div>
        )}
      </div>

      {showModal && selectedTicket && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[600px] overflow-y-auto p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-[#1A1A1A]">{selectedTicket.title}</h2>
                <p className="text-gray-600 mt-2">Ticket ID: #{selectedTicket.id}</p>
              </div>
              <button onClick={() => setShowModal(false)} className="text-2xl">
                ✕
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <h3 className="font-bold text-[#1A1A1A]">From</h3>
                <p className="text-gray-600">{selectedTicket.email}</p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Priority</h3>
                <p
                  className={`px-3 py-1 rounded-full text-xs font-bold inline-block ${getPriorityColor(selectedTicket.priority)}`}
                >
                  {selectedTicket.priority}
                </p>
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A]">Description</h3>
                <p className="text-gray-600">{selectedTicket.description}</p>
              </div>
            </div>

            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-bold text-[#1A1A1A] mb-3">Update Status</h3>
              <div className="flex gap-2">
                {["Open", "In Progress", "Closed"].map((status) => (
                  <button
                    key={status}
                    onClick={() => {
                      handleUpdateStatus(selectedTicket.id, status)
                      setSelectedTicket({ ...selectedTicket, status })
                    }}
                    className={`px-3 py-2 rounded-lg font-bold text-sm transition-smooth ${
                      selectedTicket.status === status
                        ? "bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setShowModal(false)}
              className="w-full py-3 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg hover:shadow-lg transition-smooth"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
